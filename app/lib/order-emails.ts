import { Resend } from "resend";
import type { Locale } from "@/content/i18n";

export type OrderItemRecord = {
  slug?: string;
  name?: string;
  variantId?: string;
  variantLabel?: string;
  qty?: number;
  unitPriceCents?: number;
};

export type OrderAddressRecord = {
  line1?: string;
  line2?: string;
  postalCode?: string;
  city?: string;
  country?: string;
};

export type OrderRecord = {
  _id: string;
  orderNumber?: string;
  status?: string;
  locale?: string;
  customerEmail?: string;
  customerName?: string;
  customerPhone?: string;
  shippingAddress?: OrderAddressRecord;
  items?: OrderItemRecord[];
  subtotalCents?: number;
  shippingCents?: number;
  totalCents?: number;
  currency?: string;
  createdAt?: string;
  carrier?: string;
  trackingNumber?: string;
  trackingUrl?: string;
  invoiceNumber?: string;
  invoicePdfUrl?: string;
  invoiceHostedUrl?: string;
  stripeSessionId: string;
  confirmationEmailSentAt?: string;
  shippedEmailSentAt?: string;
};

let cachedResend: Resend | null = null;
let cachedApiKey: string | undefined;

function getResend(): Resend | null {
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key || key === "replace_me") return null;
  if (!cachedResend || cachedApiKey !== key) {
    cachedResend = new Resend(key);
    cachedApiKey = key;
  }
  return cachedResend;
}

function getFromAddress(): string {
  const configured = process.env.ORDER_EMAIL_FROM?.trim();
  return configured && configured !== "replace_me" ? configured : "WyZiCaps <orders@wyzicaps.com>";
}

function normalizeLocale(value: string | undefined): Locale {
  return value === "fr" || value === "de" ? value : "en";
}

export function buildOrderNumber(sessionId: string, createdUnix: number): string {
  const datePart = new Date(createdUnix * 1000).toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = sessionId.slice(-4).toUpperCase();
  return `WZC-${datePart}-${suffix}`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatMoney(cents: number | undefined, locale: Locale, currency?: string): string {
  const curr = currency?.toUpperCase() === "USD" ? "USD" : "EUR";
  const loc =
    locale === "fr"
      ? "fr-FR"
      : locale === "de"
        ? "de-DE"
        : curr === "USD"
          ? "en-US"
          : "en-IE";
  return new Intl.NumberFormat(loc, { style: "currency", currency: curr }).format((cents ?? 0) / 100);
}

function isSafeWebUrl(value: string | undefined): string | null {
  if (!value) return null;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}

function renderAddressHtml(address: OrderAddressRecord | undefined, phone: string | undefined): string {
  if (!address && !phone) return "";
  const lines = [
    address?.line1,
    address?.line2,
    [address?.postalCode, address?.city].filter(Boolean).join(" "),
    address?.country,
    phone,
  ]
    .filter((line): line is string => Boolean(line && line.trim()))
    .map((line) => escapeHtml(line));
  return lines.join("<br />");
}

function renderItemsRowsHtml(
  items: OrderItemRecord[] | undefined,
  locale: Locale,
  currency?: string
): string {
  return (items ?? [])
    .map((item) => {
      const qty = item.qty ?? 1;
      const lineTotal = (item.unitPriceCents ?? 0) * qty;
      const title = escapeHtml(item.name || "Keycap set");
      const variant = item.variantLabel ? `<br /><span style="color:#8b97ad;font-size:12px;">${escapeHtml(item.variantLabel)}</span>` : "";
      return `<tr>
        <td style="padding:10px 8px;border-bottom:1px solid #1e293b;">${title}${variant}</td>
        <td style="padding:10px 8px;border-bottom:1px solid #1e293b;text-align:center;">×${qty}</td>
        <td style="padding:10px 8px;border-bottom:1px solid #1e293b;text-align:right;white-space:nowrap;">${escapeHtml(formatMoney(lineTotal, locale, currency))}</td>
      </tr>`;
    })
    .join("");
}

function wrapEmailLayout(title: string, bodyHtml: string): string {
  return `<!DOCTYPE html>
<html>
<body style="margin:0;padding:24px;background:#070b14;color:#f0e6d2;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <div style="max-width:600px;margin:0 auto;background:#0e1726;border:1px solid #24324a;border-radius:12px;padding:28px;">
    <div style="font-size:20px;font-weight:800;letter-spacing:0.04em;margin-bottom:20px;">
      Wy<span style="color:#c8aa6e;">Z</span>iCaps
    </div>
    <h1 style="margin:0 0 14px;font-size:22px;color:#ffffff;">${escapeHtml(title)}</h1>
    ${bodyHtml}
    <p style="margin-top:28px;padding-top:16px;border-top:1px solid #1e293b;font-size:12px;color:#8b97ad;">
      WyZiCaps — Custom Gaming Keycaps
    </p>
  </div>
</body>
</html>`;
}

const CONFIRM_TEXT: Record<
  Locale,
  {
    subject: (ref: string) => string;
    heading: string;
    intro: (name: string) => string;
    items: string;
    total: string;
    address: string;
    trackBtn: string;
    invoiceBtn: string;
  }
> = {
  en: {
    subject: (ref) => `WyZiCaps — Order confirmed #${ref}`,
    heading: "Thank you for your order!",
    intro: (name) =>
      `Hi${name ? ` ${name}` : ""}, your payment has been confirmed. We are preparing your keycaps shortly.`,
    items: "Order summary",
    total: "Total paid",
    address: "Shipping address",
    trackBtn: "Track my order",
    invoiceBtn: "Download PDF invoice",
  },
  fr: {
    subject: (ref) => `WyZiCaps — Commande confirmée #${ref}`,
    heading: "Merci pour votre commande !",
    intro: (name) =>
      `Bonjour${name ? ` ${name}` : ""}, votre paiement est bien validé. Nous préparons votre pack de touches au plus vite.`,
    items: "Récapitulatif",
    total: "Total payé",
    address: "Adresse de livraison",
    trackBtn: "Suivre ma commande",
    invoiceBtn: "Télécharger la facture PDF",
  },
  de: {
    subject: (ref) => `WyZiCaps — Bestellung bestätigt #${ref}`,
    heading: "Vielen Dank für deine Bestellung!",
    intro: (name) =>
      `Hallo${name ? ` ${name}` : ""}, deine Zahlung wurde bestätigt. Wir bereiten dein Keycap-Set in Kürze vor.`,
    items: "Bestellübersicht",
    total: "Gesamtbetrag",
    address: "Lieferadresse",
    trackBtn: "Bestellung verfolgen",
    invoiceBtn: "PDF-Rechnung herunterladen",
  },
};

const SHIPPED_TEXT: Record<
  Locale,
  {
    subject: (ref: string) => string;
    heading: string;
    intro: (name: string) => string;
    carrier: string;
    tracking: string;
    trackPackage: string;
    viewOrder: string;
  }
> = {
  en: {
    subject: (ref) => `WyZiCaps — Order #${ref} has shipped`,
    heading: "Your package is on the way!",
    intro: (name) => `Hi${name ? ` ${name}` : ""}, your WyZiCaps order has just been handed over to the carrier.`,
    carrier: "Carrier",
    tracking: "Tracking number",
    trackPackage: "Track my parcel",
    viewOrder: "View order status",
  },
  fr: {
    subject: (ref) => `WyZiCaps — Votre commande #${ref} est expédiée`,
    heading: "Votre colis est en route !",
    intro: (name) => `Bonjour${name ? ` ${name}` : ""}, votre commande WyZiCaps vient d’être remise au transporteur.`,
    carrier: "Transporteur",
    tracking: "Numéro de suivi",
    trackPackage: "Suivre mon colis",
    viewOrder: "Voir l’état de ma commande",
  },
  de: {
    subject: (ref) => `WyZiCaps — Bestellung #${ref} wurde versendet`,
    heading: "Dein Paket ist unterwegs!",
    intro: (name) => `Hallo${name ? ` ${name}` : ""}, deine WyZiCaps-Bestellung wurde soeben an den Versanddienstleister übergeben.`,
    carrier: "Versanddienstleister",
    tracking: "Sendungsnummer",
    trackPackage: "Paket verfolgen",
    viewOrder: "Bestellstatus ansehen",
  },
};

export async function sendOrderConfirmationEmails(
  order: OrderRecord,
  origin: string
): Promise<{ sent: boolean; skipped?: boolean }> {
  const resend = getResend();
  if (!resend) return { sent: false, skipped: true };

  const from = getFromAddress();
  const locale = normalizeLocale(order.locale);
  const copy = CONFIRM_TEXT[locale];
  const ref = order.orderNumber || order.stripeSessionId.slice(-8).toUpperCase();
  const orderPageUrl = `${origin}/panier/merci?session_id=${encodeURIComponent(order.stripeSessionId)}`;
  const invoiceUrl = isSafeWebUrl(order.invoicePdfUrl) || isSafeWebUrl(order.invoiceHostedUrl);
  const packingSlipUrl = `${origin}/commandes/bon/${encodeURIComponent(order.stripeSessionId)}`;
  const studioUrl = `${origin}/studio`;

  let customerSent = false;

  if (order.customerEmail) {
    const addrHtml = renderAddressHtml(order.shippingAddress, order.customerPhone);
    const bodyHtml = `
      <p style="line-height:1.55;color:#d6deeb;">${escapeHtml(copy.intro(order.customerName || ""))}</p>
      <h2 style="font-size:15px;margin:20px 0 8px;color:#c8aa6e;text-transform:uppercase;letter-spacing:0.06em;">${escapeHtml(copy.items)}</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        ${renderItemsRowsHtml(order.items, locale, order.currency)}
        <tr>
          <td colspan="2" style="padding:12px 8px;font-weight:700;">${escapeHtml(copy.total)}</td>
          <td style="padding:12px 8px;font-weight:700;text-align:right;color:#c8aa6e;">${escapeHtml(formatMoney(order.totalCents, locale, order.currency))}</td>
        </tr>
      </table>
      ${addrHtml ? `<h2 style="font-size:14px;margin:20px 0 6px;color:#c8aa6e;">${escapeHtml(copy.address)}</h2><p style="margin:0;line-height:1.5;font-size:14px;color:#d6deeb;">${addrHtml}</p>` : ""}
      <div style="margin-top:24px;">
        <a href="${escapeHtml(orderPageUrl)}" style="display:inline-block;background:#c8aa6e;color:#070b14;text-decoration:none;font-weight:700;padding:11px 18px;border-radius:6px;margin-right:10px;">${escapeHtml(copy.trackBtn)}</a>
        ${invoiceUrl ? `<a href="${escapeHtml(invoiceUrl)}" style="display:inline-block;border:1px solid #c8aa6e;color:#f0e6d2;text-decoration:none;font-weight:600;padding:10px 16px;border-radius:6px;">${escapeHtml(copy.invoiceBtn)}</a>` : ""}
      </div>
    `;

    const result = await resend.emails.send({
      from,
      to: order.customerEmail,
      subject: copy.subject(ref),
      html: wrapEmailLayout(copy.heading, bodyHtml),
    });
    if (!result.error) customerSent = true;
    else console.error("[Resend] Customer confirmation email error:", result.error);
  }

  const merchantEmail = process.env.ORDER_NOTIFICATION_EMAIL?.trim();
  if (merchantEmail && merchantEmail !== "replace_me") {
    const addrHtml = renderAddressHtml(order.shippingAddress, order.customerPhone);
    const merchantBody = `
      <p style="color:#d6deeb;">Nouvelle commande <strong>#${escapeHtml(ref)}</strong> reçue (${escapeHtml(formatMoney(order.totalCents, "fr", order.currency))}).</p>
      <p style="font-size:14px;color:#d6deeb;">Client : <strong>${escapeHtml(order.customerName || "—")}</strong> (${escapeHtml(order.customerEmail || "—")})</p>
      <table style="width:100%;border-collapse:collapse;font-size:14px;margin:14px 0;">
        ${renderItemsRowsHtml(order.items, "fr", order.currency)}
      </table>
      ${addrHtml ? `<p style="font-size:14px;color:#d6deeb;"><strong>Livraison :</strong><br />${addrHtml}</p>` : ""}
      <div style="margin-top:20px;">
        <a href="${escapeHtml(packingSlipUrl)}" style="display:inline-block;background:#c8aa6e;color:#070b14;text-decoration:none;font-weight:700;padding:10px 16px;border-radius:6px;margin-right:10px;">Ouvrir le bon de préparation</a>
        <a href="${escapeHtml(studioUrl)}" style="display:inline-block;border:1px solid #c8aa6e;color:#f0e6d2;text-decoration:none;font-weight:600;padding:9px 16px;border-radius:6px;">Gérer dans /studio</a>
      </div>
    `;
    const alertRes = await resend.emails.send({
      from,
      to: merchantEmail,
      subject: `[WyZiCaps] Nouvelle commande #${ref} — ${formatMoney(order.totalCents, "fr", order.currency)}`,
      html: wrapEmailLayout(`Nouvelle commande #${ref}`, merchantBody),
    });
    if (alertRes.error) console.error("[Resend] Merchant alert email error:", alertRes.error);
  }

  return { sent: customerSent };
}

export async function sendOrderShippedEmail(
  order: OrderRecord,
  origin: string
): Promise<{ sent: boolean; skipped?: boolean; error?: string }> {
  const resend = getResend();
  if (!resend) return { sent: false, skipped: true };
  if (!order.customerEmail) return { sent: false, error: "missing_customer_email" };

  const from = getFromAddress();
  const locale = normalizeLocale(order.locale);
  const copy = SHIPPED_TEXT[locale];
  const ref = order.orderNumber || order.stripeSessionId.slice(-8).toUpperCase();
  const orderPageUrl = `${origin}/panier/merci?session_id=${encodeURIComponent(order.stripeSessionId)}`;
  const safeTrackingUrl = isSafeWebUrl(order.trackingUrl);

  const bodyHtml = `
    <p style="line-height:1.55;color:#d6deeb;">${escapeHtml(copy.intro(order.customerName || ""))}</p>
    <div style="margin:18px 0;padding:14px 16px;border:1px solid #24324a;border-radius:8px;background:#0a1220;font-size:14px;line-height:1.6;">
      ${order.carrier ? `<div><strong>${escapeHtml(copy.carrier)} :</strong> ${escapeHtml(order.carrier)}</div>` : ""}
      ${order.trackingNumber ? `<div><strong>${escapeHtml(copy.tracking)} :</strong> <code style="color:#c8aa6e;">${escapeHtml(order.trackingNumber)}</code></div>` : ""}
    </div>
    <div style="margin-top:22px;">
      ${safeTrackingUrl ? `<a href="${escapeHtml(safeTrackingUrl)}" style="display:inline-block;background:#c8aa6e;color:#070b14;text-decoration:none;font-weight:700;padding:11px 18px;border-radius:6px;margin-right:10px;">${escapeHtml(copy.trackPackage)}</a>` : ""}
      <a href="${escapeHtml(orderPageUrl)}" style="display:inline-block;border:1px solid #c8aa6e;color:#f0e6d2;text-decoration:none;font-weight:600;padding:10px 16px;border-radius:6px;">${escapeHtml(copy.viewOrder)}</a>
    </div>
  `;

  const result = await resend.emails.send({
    from,
    to: order.customerEmail,
    subject: copy.subject(ref),
    html: wrapEmailLayout(copy.heading, bodyHtml),
  });

  if (result.error) {
    console.error("[Resend] Shipped email error:", result.error);
    return { sent: false, error: result.error.message };
  }

  return { sent: true };
}
