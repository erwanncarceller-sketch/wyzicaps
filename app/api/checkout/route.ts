import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getCatalog, getShippingConfig } from "@/app/lib/catalog";
import { getStripe } from "@/app/lib/stripe";
import { parseCurrency, type Locale } from "@/content/i18n";
import { localizeProduct } from "@/content/product-i18n";
import { computeShippingCents, getLinePriceCents, getVariant, getVariantPhoto } from "@/content/products";

type CheckoutItemInput = {
  slug: string;
  variantId?: string;
  qty: number;
};

const SHIPPING_LABELS: Record<Locale, { free: string; standard: string }> = {
  en: { free: "Free shipping", standard: "Standard shipping" },
  fr: { free: "Livraison offerte", standard: "Livraison standard" },
  de: { free: "Kostenloser Versand", standard: "Standardversand" },
};

function normalizeLocale(value: unknown): Locale {
  return value === "fr" || value === "de" ? value : "en";
}

function resolveHttpsImage(photo: string | undefined, origin: string): string | null {
  if (!photo) return null;
  try {
    const resolved = new URL(photo, origin);
    return resolved.protocol === "https:" ? resolved.toString() : null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ error: "stripe_not_configured" }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const rawItems = (body as { items?: unknown })?.items;
  const locale = normalizeLocale((body as { locale?: unknown })?.locale);
  const rawCurrency = (body as { currency?: unknown })?.currency;
  const currency = parseCurrency(typeof rawCurrency === "string" ? rawCurrency : undefined, locale);
  const stripeCurrency = currency.toLowerCase();

  if (!Array.isArray(rawItems) || rawItems.length < 1 || rawItems.length > 20) {
    return NextResponse.json({ error: "invalid_items" }, { status: 400 });
  }

  const items: CheckoutItemInput[] = [];
  for (const entry of rawItems) {
    if (typeof entry !== "object" || entry === null) {
      return NextResponse.json({ error: "invalid_item" }, { status: 400 });
    }
    const { slug, variantId, qty } = entry as Record<string, unknown>;
    if (typeof slug !== "string" || slug.trim().length === 0) {
      return NextResponse.json({ error: "invalid_slug" }, { status: 400 });
    }
    if (typeof qty !== "number" || !Number.isInteger(qty) || qty < 1 || qty > 10) {
      return NextResponse.json({ error: "invalid_qty" }, { status: 400 });
    }
    items.push({
      slug: slug.trim(),
      variantId: typeof variantId === "string" && variantId.trim().length > 0 ? variantId.trim() : undefined,
      qty,
    });
  }

  const [{ products, translations }, shippingConfig] = await Promise.all([getCatalog(), getShippingConfig()]);
  const origin = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || new URL(request.url).origin).replace(/\/+$/, "");

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
  let subtotalCents = 0;

  for (const item of items) {
    const raw = products.find((p) => p.slug === item.slug);
    if (!raw) {
      return NextResponse.json({ error: "unknown_product", slug: item.slug }, { status: 400 });
    }
    const product = localizeProduct(raw, locale, translations);
    const variant = getVariant(product, item.variantId);
    const unitPriceCents = Math.round(getLinePriceCents(product, variant?.id, currency));
    const photo = getVariantPhoto(product, variant);
    const absPhoto = resolveHttpsImage(photo, origin);

    subtotalCents += unitPriceCents * item.qty;

    const itemName = variant ? `${product.name} — ${variant.label}` : product.name;
    lineItems.push({
      quantity: item.qty,
      price_data: {
        currency: stripeCurrency,
        unit_amount: unitPriceCents,
        product_data: {
          name: itemName,
          ...(product.tagline ? { description: product.tagline } : {}),
          ...(absPhoto ? { images: [absPhoto] } : {}),
          metadata: {
            slug: raw.slug,
            variantId: variant?.id ?? "",
            variantLabel: variant?.label ?? "",
          },
        },
      },
    });
  }

  const shippingCents = computeShippingCents(subtotalCents, shippingConfig[currency]);
  const shippingLabel = shippingCents === 0 ? SHIPPING_LABELS[locale].free : SHIPPING_LABELS[locale].standard;

  const sessionParams: Stripe.Checkout.SessionCreateParams = {
    mode: "payment",
    locale,
    line_items: lineItems,
    shipping_options: [
      {
        shipping_rate_data: {
          type: "fixed_amount",
          fixed_amount: { amount: shippingCents, currency: stripeCurrency },
          display_name: shippingLabel,
        },
      },
    ],
    allow_promotion_codes: true,
    invoice_creation: { enabled: true },
    phone_number_collection: { enabled: true },
    billing_address_collection: "auto",
    shipping_address_collection: {
      allowed_countries: [
        "US",
        "CA",
        "GB",
        "AU",
        "NZ",
        "FR",
        "DE",
        "BE",
        "CH",
        "LU",
        "NL",
        "ES",
        "IT",
        "PT",
        "AT",
        "IE",
        "PL",
        "SE",
        "DK",
        "FI",
        "NO",
      ],
    },
    metadata: {
      locale,
      currency,
      subtotalCents: String(subtotalCents),
      shippingCents: String(shippingCents),
    },
    success_url: `${origin}/panier/merci?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/panier?canceled=1`,
  };

  try {
    const session = await stripe.checkout.sessions.create(sessionParams);
    return NextResponse.json({ url: session.url, id: session.id });
  } catch (err) {
    if (err instanceof Error && /No valid payment method types/i.test(err.message)) {
      try {
        // stripe@23 omits payment_method_types from TS types even though the Checkout API accepts it as fallback.
        const fallbackParams = {
          ...sessionParams,
          payment_method_types: ["card"],
        } as unknown as Stripe.Checkout.SessionCreateParams;
        const fallbackSession = await stripe.checkout.sessions.create(fallbackParams);
        return NextResponse.json({ url: fallbackSession.url, id: fallbackSession.id });
      } catch (fallbackErr) {
        console.error(
          "[Stripe] Checkout card fallback error:",
          fallbackErr instanceof Error ? fallbackErr.message : fallbackErr
        );
        return NextResponse.json({ error: "stripe_session_failed" }, { status: 500 });
      }
    }
    console.error("[Stripe] Checkout session error:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "stripe_session_failed" }, { status: 500 });
  }
}
