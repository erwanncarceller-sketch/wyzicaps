import { NextResponse } from "next/server";
import { getCatalogProducts } from "@/app/lib/catalog";
import type { Locale } from "@/content/i18n";
import { client } from "@/sanity/lib/client";

const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_SUBMISSIONS = 5;
const rateBuckets = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string, now: number): boolean {
  const recent = (rateBuckets.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_SUBMISSIONS) {
    rateBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  if (rateBuckets.size > 1000) {
    for (const [key, timestamps] of rateBuckets) {
      if (timestamps.every((ts) => now - ts >= RATE_WINDOW_MS)) {
        rateBuckets.delete(key);
      }
    }
  }
  return false;
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_fields" }, { status: 400 });
  }

  if (!payload || typeof payload !== "object") {
    return NextResponse.json({ error: "invalid_fields" }, { status: 400 });
  }

  const record = payload as Record<string, unknown>;
  const website = typeof record.website === "string" ? record.website.trim() : "";
  if (website.length > 0) {
    // Honeypot rempli par un bot : réponse neutre sans écrire dans Sanity.
    return NextResponse.json({ ok: true, pendingModeration: true }, { status: 201 });
  }

  const now = Date.now();
  const ip = getClientIp(request);
  if (isRateLimited(ip, now)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  const productSlug = typeof record.productSlug === "string" ? record.productSlug.trim() : "";
  const author = typeof record.author === "string" ? record.author.trim() : "";
  const title = typeof record.title === "string" ? record.title.trim() : "";
  const body = typeof record.body === "string" ? record.body.trim() : "";
  const email = typeof record.email === "string" ? record.email.trim().toLowerCase() : "";
  const ratingRaw = Number(record.rating);
  const locale: Locale =
    record.locale === "fr" || record.locale === "de" ? record.locale : "en";

  const catalogProducts = await getCatalogProducts();
  const product = catalogProducts.find((item) => item.slug === productSlug);
  if (!product) {
    return NextResponse.json({ error: "invalid_product" }, { status: 400 });
  }

  if (
    !Number.isInteger(ratingRaw) ||
    ratingRaw < 1 ||
    ratingRaw > 5 ||
    author.length < 2 ||
    author.length > 50 ||
    body.length < 10 ||
    body.length > 1200 ||
    title.length > 120
  ) {
    return NextResponse.json({ error: "invalid_fields" }, { status: 400 });
  }

  const sanityToken = process.env.SANITY_API_TOKEN?.trim();
  if (!sanityToken || sanityToken === "replace_me") {
    return NextResponse.json({ error: "reviews_unavailable" }, { status: 503 });
  }

  const sanityWrite = client.withConfig({ token: sanityToken, useCdn: false });

  let verifiedPurchase = false;
  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    try {
      const matchedOrder = await sanityWrite.fetch<{ _id?: string } | null>(
        `*[_type == "order" && lower(customerEmail) == $email && status in ["paid", "processing", "shipped", "delivered"] && $slug in items[].slug][0]{ _id }`,
        { email, slug: product.slug }
      );
      verifiedPurchase = Boolean(matchedOrder?._id);
    } catch (err) {
      console.warn("[Reviews] Order verification lookup failed:", err instanceof Error ? err.message : err);
    }
  }

  try {
    await sanityWrite.create({
      _type: "review",
      productSlug: product.slug,
      productName: product.name,
      author,
      rating: ratingRaw,
      ...(title ? { title } : {}),
      body,
      verifiedPurchase,
      approved: false,
      locale,
      createdAt: new Date(now).toISOString(),
    });
  } catch (err) {
    console.error("[Reviews] Sanity create failed:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "reviews_unavailable" }, { status: 503 });
  }

  return NextResponse.json(
    { ok: true, verifiedPurchase, pendingModeration: true },
    { status: 201 }
  );
}
