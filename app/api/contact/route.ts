import { NextResponse } from "next/server";
import { Resend } from "resend";
import { SITE } from "@/content/site";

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

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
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
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  const now = Date.now();
  const ip = getClientIp(request);
  if (isRateLimited(ip, now)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  const name = typeof record.name === "string" ? record.name.trim() : "";
  const email = typeof record.email === "string" ? record.email.trim().toLowerCase() : "";
  const orderNumber = typeof record.orderNumber === "string" ? record.orderNumber.trim() : "";
  const subject = typeof record.subject === "string" ? record.subject.trim() : "";
  const message = typeof record.message === "string" ? record.message.trim() : "";

  if (
    name.length < 2 ||
    name.length > 80 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    subject.length < 3 ||
    subject.length > 120 ||
    message.length < 10 ||
    message.length > 3000 ||
    orderNumber.length > 60
  ) {
    return NextResponse.json({ error: "invalid_fields" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey || apiKey === "replace_me") {
    return NextResponse.json({ error: "email_unavailable" }, { status: 503 });
  }

  const fromAddress = process.env.ORDER_EMAIL_FROM?.trim() || `${SITE.name} <${SITE.email}>`;
  const toAddress = process.env.ORDER_NOTIFICATION_EMAIL?.trim() || SITE.email;

  const resend = new Resend(apiKey);
  const textBody = [
    `Name: ${name}`,
    `Email: ${email}`,
    ...(orderNumber ? [`Order number: ${orderNumber}`] : []),
    `Subject: ${subject}`,
    "",
    message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family:system-ui,-apple-system,sans-serif;color:#111827;line-height:1.5;">
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      ${orderNumber ? `<p><strong>Order number:</strong> ${escapeHtml(orderNumber)}</p>` : ""}
      <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
      <hr style="border:none;border-top:1px solid #e5e7eb;margin:16px 0;" />
      <p style="white-space:pre-line;">${escapeHtml(message)}</p>
    </div>
  `;

  try {
    const { error } = await resend.emails.send({
      from: fromAddress,
      to: [toAddress],
      replyTo: email,
      subject: `[WyZiCaps Contact] ${subject}`,
      text: textBody,
      html: htmlBody,
    });
    if (error) {
      console.error("[Contact] Resend error:", error);
      return NextResponse.json({ error: "email_unavailable" }, { status: 503 });
    }
  } catch (err) {
    console.error("[Contact] Send failed:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "email_unavailable" }, { status: 503 });
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
