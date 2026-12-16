import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getTrackingConfig } from "@/app/lib/catalog";
import { buildOrderNumber, sendOrderConfirmationEmails, type OrderRecord } from "@/app/lib/order-emails";
import { getStripe } from "@/app/lib/stripe";
import { sendMetaCapiPurchase } from "@/lib/meta-capi";
import { client } from "@/sanity/lib/client";

function isProductObject(
  product: string | Stripe.Product | Stripe.DeletedProduct | null | undefined
): product is Stripe.Product {
  return typeof product === "object" && product !== null && !("deleted" in product && product.deleted);
}

export async function POST(request: Request) {
  const stripe = getStripe();
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET?.trim();
  if (!stripe || !webhookSecret || webhookSecret === "replace_me") {
    return NextResponse.json({ error: "stripe_webhook_not_configured" }, { status: 503 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "missing_signature" }, { status: 400 });
  }

  const rawBody = await request.text();
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (err) {
    console.error("[Stripe Webhook] Signature verification failed:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "invalid_signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const session = event.data.object as Stripe.Checkout.Session;
    if (session.payment_status !== "paid") {
      return NextResponse.json({ received: true, skipped: "unpaid" });
    }

    const sanityToken = process.env.SANITY_API_TOKEN?.trim();
    if (!sanityToken || sanityToken === "replace_me") {
      console.error("[Stripe Webhook] SANITY_API_TOKEN is missing; cannot record order", session.id);
      return NextResponse.json({ error: "sanity_write_token_missing" }, { status: 500 });
    }

    const sanityWrite = client.withConfig({ token: sanityToken, useCdn: false });

    const [lineItems, existingOrder] = await Promise.all([
      stripe.checkout.sessions.listLineItems(session.id, {
        expand: ["data.price.product"],
        limit: 100,
      }),
      sanityWrite.fetch<{
        _id?: string;
        orderNumber?: string;
        confirmationEmailSentAt?: string;
        metaCapiSentAt?: string;
      } | null>(`*[_type == "order" && _id == $id][0]{ _id, orderNumber, confirmationEmailSentAt, metaCapiSentAt }`, {
        id: `order-${session.id}`,
      }),
    ]);

    const invoiceId = typeof session.invoice === "string" ? session.invoice : session.invoice?.id;
    let invoiceNumber: string | undefined;
    let invoicePdfUrl: string | undefined;
    let invoiceHostedUrl: string | undefined;

    if (invoiceId) {
      try {
        const invoice = await stripe.invoices.retrieve(invoiceId);
        if (invoice.number) invoiceNumber = invoice.number;
        if (invoice.invoice_pdf) invoicePdfUrl = invoice.invoice_pdf;
        if (invoice.hosted_invoice_url) invoiceHostedUrl = invoice.hosted_invoice_url;
      } catch (err) {
        console.warn("[Stripe Webhook] Invoice retrieve failed:", err instanceof Error ? err.message : err);
      }
    }

    const orderNumber = existingOrder?.orderNumber || invoiceNumber || buildOrderNumber(session.id, session.created);

    const items = lineItems.data.map((item) => {
      const product = isProductObject(item.price?.product) ? item.price.product : undefined;
      const meta = product?.metadata ?? {};
      return {
        _type: "orderItem",
        _key: item.id,
        slug: meta.slug || "",
        name: product?.name || item.description || "Keycap set",
        variantId: meta.variantId || "",
        variantLabel: meta.variantLabel || "",
        qty: item.quantity ?? 1,
        unitPriceCents: item.price?.unit_amount ?? 0,
      };
    });

    const shippingDetails = session.collected_information?.shipping_details;
    const address = shippingDetails?.address ?? session.customer_details?.address;

    const paymentIntentId =
      typeof session.payment_intent === "string"
        ? session.payment_intent
        : session.payment_intent?.id;

    const subtotalCents =
      session.amount_subtotal ??
      (Number.isFinite(Number(session.metadata?.subtotalCents))
        ? Number(session.metadata?.subtotalCents)
        : 0);
    const shippingCents =
      session.shipping_cost?.amount_total ??
      (Number.isFinite(Number(session.metadata?.shippingCents))
        ? Number(session.metadata?.shippingCents)
        : 0);

    const orderDoc = {
      _id: `order-${session.id}`,
      _type: "order",
      orderNumber,
      stripeSessionId: session.id,
      ...(paymentIntentId ? { stripePaymentIntentId: paymentIntentId } : {}),
      ...(invoiceId ? { invoiceId } : {}),
      ...(invoiceNumber ? { invoiceNumber } : {}),
      ...(invoicePdfUrl ? { invoicePdfUrl } : {}),
      ...(invoiceHostedUrl ? { invoiceHostedUrl } : {}),
      status: "paid",
      locale: session.metadata?.locale || session.locale || "en",
      customerEmail: session.customer_details?.email || "",
      customerName: shippingDetails?.name || session.customer_details?.name || "",
      customerPhone: session.customer_details?.phone || "",
      ...(address
        ? {
            shippingAddress: {
              line1: address.line1 || "",
              line2: address.line2 || "",
              postalCode: address.postal_code || "",
              city: address.city || "",
              country: address.country || "",
            },
          }
        : {}),
      items,
      subtotalCents,
      shippingCents,
      totalCents: session.amount_total ?? subtotalCents + shippingCents,
      currency: session.currency || "usd",
      createdAt: new Date(session.created * 1000).toISOString(),
    };

    await sanityWrite.createIfNotExists(orderDoc);

    if (invoicePdfUrl || invoiceHostedUrl || invoiceNumber || !existingOrder?.orderNumber) {
      await sanityWrite
        .patch(orderDoc._id)
        .set({
          orderNumber,
          ...(invoiceId ? { invoiceId } : {}),
          ...(invoiceNumber ? { invoiceNumber } : {}),
          ...(invoicePdfUrl ? { invoicePdfUrl } : {}),
          ...(invoiceHostedUrl ? { invoiceHostedUrl } : {}),
        })
        .commit();
    }

    const origin = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || new URL(request.url).origin).replace(/\/+$/, "");

    if (!existingOrder?.confirmationEmailSentAt) {
      try {
        const emailResult = await sendOrderConfirmationEmails(orderDoc as OrderRecord, origin);
        if (emailResult.sent) {
          await sanityWrite
            .patch(orderDoc._id)
            .set({ confirmationEmailSentAt: new Date().toISOString() })
            .commit();
        }
      } catch (err) {
        console.error("[Stripe Webhook] Order email error:", err instanceof Error ? err.message : err);
      }
    }

    if (!existingOrder?.metaCapiSentAt) {
      try {
        const trackingConfig = await getTrackingConfig();
        const capiItems = lineItems.data.map((item) => {
          const product = isProductObject(item.price?.product) ? item.price.product : undefined;
          const meta = product?.metadata ?? {};
          const fallbackId =
            meta.slug && meta.variantId
              ? `${meta.slug}-${meta.variantId}`
              : meta.slug || product?.name || "item";
          return {
            id: meta.feedItemId || fallbackId,
            quantity: item.quantity ?? 1,
            unitPriceCents: item.price?.unit_amount ?? 0,
          };
        });
        const capiResult = await sendMetaCapiPurchase({
          pixelId: trackingConfig.metaPixelId,
          eventId: orderNumber,
          eventTimeSeconds: session.created,
          eventSourceUrl: `${origin}/panier/merci`,
          currency: orderDoc.currency,
          totalCents: orderDoc.totalCents,
          items: capiItems,
          customerEmail: orderDoc.customerEmail,
          customerPhone: orderDoc.customerPhone,
          customerName: orderDoc.customerName,
          city: address?.city ?? undefined,
          postalCode: address?.postal_code ?? undefined,
          country: address?.country ?? undefined,
          fbp: session.metadata?.metaFbp,
          fbc: session.metadata?.metaFbc,
          consent: session.metadata?.metaConsent,
        });
        if (capiResult.sent) {
          await sanityWrite
            .patch(orderDoc._id)
            .set({ metaCapiSentAt: new Date().toISOString() })
            .commit();
        }
      } catch (err) {
        console.error("[Stripe Webhook] Meta CAPI error:", err instanceof Error ? err.message : err);
      }
    }
  }

  return NextResponse.json({ received: true });
}
