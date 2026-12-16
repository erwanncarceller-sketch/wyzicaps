import type { Metadata } from "next";
import type Stripe from "stripe";
import { CheckoutSuccess, type CheckoutSuccessProps } from "@/app/components/cart/checkout-success";
import { SiteHeader } from "@/app/components/site-header";
import { buildOrderNumber, type OrderRecord } from "@/app/lib/order-emails";
import { getStripe } from "@/app/lib/stripe";
import { client } from "@/sanity/lib/client";

export const metadata: Metadata = {
  title: "Order tracking",
  robots: { index: false, follow: false },
};

const ORDER_BY_SESSION_QUERY = `*[_type == "order" && stripeSessionId == $sid][0]{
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
  invoiceNumber,
  invoicePdfUrl,
  invoiceHostedUrl,
  stripeSessionId
}`;

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>;
}) {
  const params = await searchParams;
  const sessionId = typeof params.session_id === "string" ? params.session_id.trim() : "";

  let viewProps: CheckoutSuccessProps = {
    paid: false,
    hasSessionParam: sessionId.startsWith("cs_"),
  };

  if (sessionId.startsWith("cs_")) {
    let sanityOrder: OrderRecord | null = null;
    try {
      sanityOrder = await client
        .withConfig({ token: process.env.SANITY_API_TOKEN?.trim() || undefined, useCdn: false })
        .fetch<OrderRecord | null>(ORDER_BY_SESSION_QUERY, { sid: sessionId }, { cache: "no-store" });
    } catch (err) {
      console.warn("[Sanity] Order lookup fallback:", err instanceof Error ? err.message : err);
    }

    if (sanityOrder) {
      viewProps = {
        paid: sanityOrder.status !== "canceled",
        status: sanityOrder.status || "paid",
        orderNumber: sanityOrder.orderNumber || sessionId.slice(-8).toUpperCase(),
        orderRef: sessionId.slice(-8).toUpperCase(),
        subtotalCents: sanityOrder.subtotalCents,
        shippingCents: sanityOrder.shippingCents,
        totalCents: sanityOrder.totalCents,
        currency: sanityOrder.currency,
        email: sanityOrder.customerEmail,
        customerName: sanityOrder.customerName,
        customerPhone: sanityOrder.customerPhone,
        shippingAddress: sanityOrder.shippingAddress,
        items: sanityOrder.items,
        carrier: sanityOrder.carrier,
        trackingNumber: sanityOrder.trackingNumber,
        trackingUrl: sanityOrder.trackingUrl,
        invoiceNumber: sanityOrder.invoiceNumber,
        invoicePdfUrl: sanityOrder.invoicePdfUrl,
        invoiceHostedUrl: sanityOrder.invoiceHostedUrl,
        hasSessionParam: true,
      };
    }

    const stripe = getStripe();
    if (stripe && (!sanityOrder || (!sanityOrder.invoicePdfUrl && !sanityOrder.invoiceHostedUrl))) {
      try {
        const session = await stripe.checkout.sessions.retrieve(sessionId, {
          expand: ["invoice", "line_items.data.price.product"],
        });
        const invoiceObj =
          typeof session.invoice === "object" && session.invoice !== null
            ? (session.invoice as Stripe.Invoice)
            : null;

        if (sanityOrder) {
          viewProps = {
            ...viewProps,
            invoiceNumber: viewProps.invoiceNumber || invoiceObj?.number || undefined,
            invoicePdfUrl: viewProps.invoicePdfUrl || invoiceObj?.invoice_pdf || undefined,
            invoiceHostedUrl: viewProps.invoiceHostedUrl || invoiceObj?.hosted_invoice_url || undefined,
          };
        } else {
          const shippingDetails = session.collected_information?.shipping_details;
          const addr = shippingDetails?.address ?? session.customer_details?.address;
          const items = (session.line_items?.data ?? []).map((item) => {
            const prod = item.price?.product;
            const meta =
              typeof prod === "object" && prod !== null && !("deleted" in prod && prod.deleted)
                ? prod.metadata
                : undefined;
            return {
              slug: meta?.slug || undefined,
              variantId: meta?.variantId || undefined,
              variantLabel: meta?.variantLabel || undefined,
              name: item.description || "Keycap set",
              qty: item.quantity ?? 1,
              unitPriceCents: item.price?.unit_amount ?? 0,
            };
          });

          viewProps = {
            paid: session.payment_status === "paid",
            status: "paid",
            orderNumber: invoiceObj?.number || buildOrderNumber(session.id, session.created),
            orderRef: session.id.slice(-8).toUpperCase(),
            subtotalCents: session.amount_subtotal ?? undefined,
            shippingCents: session.shipping_cost?.amount_total ?? undefined,
            totalCents: session.amount_total ?? undefined,
            currency: session.currency || undefined,
            email: session.customer_details?.email || undefined,
            customerName: shippingDetails?.name || session.customer_details?.name || undefined,
            customerPhone: session.customer_details?.phone || undefined,
            shippingAddress: addr
              ? {
                  line1: addr.line1 || "",
                  line2: addr.line2 || "",
                  postalCode: addr.postal_code || "",
                  city: addr.city || "",
                  country: addr.country || "",
                }
              : undefined,
            items,
            invoiceNumber: invoiceObj?.number || undefined,
            invoicePdfUrl: invoiceObj?.invoice_pdf || undefined,
            invoiceHostedUrl: invoiceObj?.hosted_invoice_url || undefined,
            hasSessionParam: true,
          };
        }
      } catch (err) {
        console.warn("[Stripe] Could not retrieve checkout session:", err instanceof Error ? err.message : err);
      }
    }
  }

  return (
    <>
      <SiteHeader current="/panier" />
      <main id="contenu" tabIndex={-1} className="shell">
        <CheckoutSuccess {...viewProps} />
      </main>
    </>
  );
}
