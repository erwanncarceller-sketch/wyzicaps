import { NextResponse } from "next/server";
import { sendOrderShippedEmail, type OrderRecord } from "@/app/lib/order-emails";
import { client } from "@/sanity/lib/client";

export async function POST(request: Request) {
  const sanityToken = process.env.SANITY_API_TOKEN?.trim();
  if (!sanityToken || sanityToken === "replace_me") {
    return NextResponse.json({ error: "sanity_write_token_missing" }, { status: 500 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const orderId = (body as { orderId?: unknown })?.orderId;
  const stripeSessionId = (body as { stripeSessionId?: unknown })?.stripeSessionId;

  if (
    typeof orderId !== "string" ||
    typeof stripeSessionId !== "string" ||
    !stripeSessionId.startsWith("cs_")
  ) {
    return NextResponse.json({ error: "invalid_params" }, { status: 400 });
  }

  const sanityWrite = client.withConfig({ token: sanityToken, useCdn: false });
  const order = await sanityWrite.fetch<OrderRecord & { shippedAt?: string } | null>(
    `*[_type == "order" && _id == $id && stripeSessionId == $sid][0]{
      _id,
      orderNumber,
      status,
      locale,
      customerEmail,
      customerName,
      customerPhone,
      shippingAddress,
      items,
      subtotalCents,
      shippingCents,
      totalCents,
      currency,
      createdAt,
      carrier,
      trackingNumber,
      trackingUrl,
      shippedAt,
      invoiceNumber,
      invoicePdfUrl,
      invoiceHostedUrl,
      stripeSessionId,
      shippedEmailSentAt
    }`,
    { id: orderId, sid: stripeSessionId }
  );

  if (!order) {
    return NextResponse.json({ error: "order_not_found" }, { status: 404 });
  }

  if (order.status !== "shipped") {
    return NextResponse.json({ error: "order_not_shipped" }, { status: 400 });
  }

  if (order.shippedEmailSentAt) {
    return NextResponse.json({ alreadySent: true });
  }

  const origin = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || new URL(request.url).origin).replace(/\/+$/, "");
  const result = await sendOrderShippedEmail(order, origin);

  if (result.skipped) {
    return NextResponse.json({ error: "resend_not_configured" }, { status: 503 });
  }

  if (!result.sent) {
    return NextResponse.json({ error: result.error || "email_send_failed" }, { status: 500 });
  }

  const nowIso = new Date().toISOString();
  await sanityWrite
    .patch(order._id)
    .set({
      shippedEmailSentAt: nowIso,
      ...(order.shippedAt ? {} : { shippedAt: nowIso }),
    })
    .commit();

  return NextResponse.json({ sent: true });
}
