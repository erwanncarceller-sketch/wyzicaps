import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PrintButton } from "@/app/components/orders/print-button";
import { SiteHeader } from "@/app/components/site-header";
import type { OrderRecord } from "@/app/lib/order-emails";
import { formatPrice } from "@/content/products";
import { client } from "@/sanity/lib/client";

export const metadata: Metadata = {
  title: "Bon de préparation",
  robots: { index: false, follow: false },
};

const PACKING_SLIP_QUERY = `*[_type == "order" && stripeSessionId == $sid][0]{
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
  internalNotes,
  invoiceNumber,
  invoicePdfUrl,
  invoiceHostedUrl,
  stripeSessionId
}`;

const STATUS_LABELS: Record<string, string> = {
  paid: "Payée — À préparer",
  processing: "En préparation",
  shipped: "Expédiée",
  delivered: "Livrée",
  refunded: "Remboursée",
  canceled: "Annulée",
};

function isSafeHttps(url: string | undefined): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}

export default async function PackingSlipPage({
  params,
}: {
  params: Promise<{ sessionId: string }>;
}) {
  const { sessionId } = await params;
  const cleanSid = decodeURIComponent(sessionId).trim();
  if (!cleanSid.startsWith("cs_")) {
    notFound();
  }

  const token = process.env.SANITY_API_TOKEN?.trim();
  const order = await client
    .withConfig({ token: token || undefined, useCdn: false })
    .fetch<(OrderRecord & { internalNotes?: string }) | null>(PACKING_SLIP_QUERY, { sid: cleanSid }, { cache: "no-store" });

  if (!order) {
    notFound();
  }

  const ref = order.orderNumber || cleanSid.slice(-8).toUpperCase();
  const invoiceHref = isSafeHttps(order.invoicePdfUrl) || isSafeHttps(order.invoiceHostedUrl);
  const createdDate = order.createdAt
    ? new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short" }).format(new Date(order.createdAt))
    : "—";

  return (
    <>
      <SiteHeader current="/panier" />
      <main id="contenu" tabIndex={-1} className="shell">
        <div className="packing-slip__toolbar no-print">
          <Link className="button" href="/studio">
            ← Retour à /studio
          </Link>
          <div className="packing-slip__toolbar-actions">
            {invoiceHref ? (
              <a className="button" href={invoiceHref} target="_blank" rel="noopener noreferrer">
                Facture Stripe PDF
              </a>
            ) : null}
            <PrintButton />
          </div>
        </div>

        <article className="packing-slip">
          <header className="packing-slip__header">
            <div>
              <p className="packing-slip__brand">WyZiCaps</p>
              <h1>Bon de préparation #{ref}</h1>
              <p>Date : {createdDate}</p>
              {order.invoiceNumber ? <p>Facture n° : {order.invoiceNumber}</p> : null}
            </div>
            <div className="packing-slip__badge">
              <span>{STATUS_LABELS[order.status || "paid"] || order.status}</span>
            </div>
          </header>

          <div className="packing-slip__parties">
            <section>
              <h2>Destinataire</h2>
              <p><strong>{order.customerName || "Client"}</strong></p>
              {order.shippingAddress?.line1 ? <p>{order.shippingAddress.line1}</p> : null}
              {order.shippingAddress?.line2 ? <p>{order.shippingAddress.line2}</p> : null}
              {order.shippingAddress?.postalCode || order.shippingAddress?.city ? (
                <p>{[order.shippingAddress.postalCode, order.shippingAddress.city].filter(Boolean).join(" ")}</p>
              ) : null}
              {order.shippingAddress?.country ? <p>{order.shippingAddress.country}</p> : null}
            </section>
            <section>
              <h2>Contact & Expédition</h2>
              <p>E-mail : {order.customerEmail || "—"}</p>
              <p>Tél : {order.customerPhone || "—"}</p>
              <p>Transporteur : {order.carrier || "À renseigner"}</p>
              <p>Suivi : {order.trackingNumber || "—"}</p>
            </section>
          </div>

          <table className="packing-slip__table">
            <thead>
              <tr>
                <th>Prêt</th>
                <th>Produit</th>
                <th>Pack</th>
                <th>Qté</th>
                <th>Montant</th>
              </tr>
            </thead>
            <tbody>
              {(order.items ?? []).map((item, idx) => {
                const qty = item.qty ?? 1;
                const lineTotal = (item.unitPriceCents ?? 0) * qty;
                return (
                  <tr key={`${item.slug || item.name || "row"}-${idx}`}>
                    <td className="packing-slip__check" aria-hidden="true">☐</td>
                    <td>{item.name || "Keycap set"}</td>
                    <td>{item.variantLabel || "—"}</td>
                    <td>{qty}</td>
                    <td>{formatPrice(lineTotal, order.currency)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="packing-slip__totals">
            <p>Sous-total : <strong>{formatPrice(order.subtotalCents ?? 0, order.currency)}</strong></p>
            <p>Livraison : <strong>{order.shippingCents ? formatPrice(order.shippingCents, order.currency) : "Offerte"}</strong></p>
            <p className="packing-slip__grand">Total payé : <strong>{formatPrice(order.totalCents ?? 0, order.currency)}</strong></p>
          </div>

          {order.internalNotes ? (
            <aside className="packing-slip__notes no-print">
              <strong>Notes internes SAV :</strong> {order.internalNotes}
            </aside>
          ) : null}

          <footer className="packing-slip__footer">
            <p>Merci pour votre commande chez WyZiCaps ! Pensez à vérifier la présence de l’extracteur de touches et du sachet de protection.</p>
          </footer>
        </article>
      </main>
    </>
  );
}
