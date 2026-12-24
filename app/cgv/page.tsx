import type { Metadata } from "next";
import Link from "next/link";
import { getShippingConfig } from "@/app/lib/catalog";
import { getLocale } from "@/app/lib/locale-server";
import { formatLocalizedPrice, type Currency, type Locale } from "@/content/i18n";
import { LEGAL } from "@/content/legal";
import type { ShippingRule } from "@/content/products";

function formatShippingRule(locale: Locale, currency: Currency, rule: ShippingRule): string {
  const flat = formatLocalizedPrice(rule.flatCents, locale, currency);
  const free = formatLocalizedPrice(rule.freeFromCents, locale, currency);

  if (locale === "fr") {
    if (rule.flatCents <= 0) return "Livraison offerte sur toutes les commandes.";
    if (rule.freeFromCents > 0) return `${flat} forfaitaire, offerte dès ${free} d’achat.`;
    return `${flat} forfaitaire.`;
  }
  if (locale === "de") {
    if (rule.flatCents <= 0) return "Kostenloser Versand für alle Bestellungen.";
    if (rule.freeFromCents > 0) return `${flat} pauschal, kostenlos ab ${free} Bestellwert.`;
    return `${flat} pauschal.`;
  }
  if (rule.flatCents <= 0) return "Free tracked shipping on all orders.";
  if (rule.freeFromCents > 0) return `${flat} flat rate, free on orders from ${free}.`;
  return `${flat} flat rate.`;
}

const COPY: Record<
  Locale,
  {
    pageTitle: string;
    back: string;
    eyebrow: string;
    title: string;
    lead: string;
    sellerTitle: string;
    sellerText: string;
    productsTitle: string;
    productsText: string;
    pricingTitle: string;
    pricingText: string;
    shippingTitle: string;
    shippingUsLabel: string;
    shippingEuLabel: string;
    shippingDispatchText: string;
    returnsTitle: string;
    returnsText: string;
    warrantyTitle: string;
    warrantyText: string;
  }
> = {
  en: {
    pageTitle: "Terms, Shipping & Returns",
    back: "← Back to home",
    eyebrow: "Sales policy",
    title: "Terms of Sale, Shipping & Returns",
    lead: "Applicable terms for all orders placed on WyZiCaps, operated by WyZiCorp — Dorthe Logan.",
    sellerTitle: "1. Seller information",
    sellerText: `${LEGAL.publisher.name}, sole proprietorship (Entrepreneur individuel, France), registered at ${LEGAL.publisher.postalAddress}, ${LEGAL.publisher.registration}. Customer support: ${LEGAL.publisher.email}${LEGAL.publisher.phone ? ` · ${LEGAL.publisher.phone}` : ""}.`,
    productsTitle: "2. Products & keyboard compatibility",
    productsText: "WyZiCaps sells custom dye-sublimated PBT keycap sets only (12, 14, or 30 keys per pack, including a keycap puller and protective pouch). Mechanical keyboards shown in product photos are for illustration only. All keycaps fit standard cross-shaped MX stems (Cherry MX, Gateron, Kailh, Akko, Wooting, etc.) and are not compatible with membrane, proprietary low-profile, Topre, or Alps switches. All designs are unofficial fan-inspired custom accessories, not official licensed merchandise and not affiliated with or endorsed by Riot Games.",
    pricingTitle: "3. Pricing, currency & payment",
    pricingText: "Prices are displayed in US Dollars ($ USD) or Euros (€ EUR) according to your selected currency and confirmed prior to checkout. Payments are processed securely via Stripe by credit/debit card and supported wallets. VAT is not applicable under French tax article 293 B CGI. An official PDF invoice is generated automatically upon payment.",
    shippingTitle: "4. Shipping & delivery",
    shippingUsLabel: "US & International ($ USD)",
    shippingEuLabel: "Europe (€ EUR)",
    shippingDispatchText: "Orders are dispatched with free tracked delivery ($0.00) to the United States, Canada, the United Kingdom, Australia, and Europe. Processing / handling time: 2–4 business days. Carrier transit time: 9–18 days. Total estimated delivery time: 11–22 days. Once your parcel ships, your personal order tracking link updates automatically with your carrier tracking number and tracking URL.",
    returnsTitle: "5. Right of withdrawal, returns & refunds",
    returnsText: `In accordance with EU consumer protection rules, you have 14 calendar days from the delivery date to request a return for unused items in their original, undamaged packaging. Contact us first at ${LEGAL.publisher.email} with your order number before shipping items back. Return address: WyZiCorp — Dorthe Logan, ${LEGAL.publisher.postalAddress}. Return shipping costs are paid by the customer for change-of-mind returns, and covered by WyZiCaps for defective, incorrect, or transit-damaged items. Restocking fee: none ($0.00). Refunds are processed to your original Stripe payment method within 5–10 business days (maximum 14 days) after we receive and inspect the returned items.`,
    warrantyTitle: "6. Warranties & customer service",
    warrantyText: `All products benefit from statutory legal warranties against manufacturing defects or transit damage. If an item arrives damaged or incomplete, please email ${LEGAL.publisher.email} with photos of the parcel and keycaps so we can arrange a replacement or refund.`,
  },
  fr: {
    pageTitle: "CGV, Livraison & Retours",
    back: "← Retour à l’accueil",
    eyebrow: "Conditions de vente",
    title: "Conditions Générales de Vente, Livraison & Retours",
    lead: "Conditions applicables à toute commande passée sur la boutique WyZiCaps, exploitée par WyZiCorp — Dorthe Logan.",
    sellerTitle: "1. Identité du vendeur",
    sellerText: `${LEGAL.publisher.name}, ${LEGAL.publisher.legalForm}, domicilié au ${LEGAL.publisher.postalAddress}, ${LEGAL.publisher.registration}. Service client : ${LEGAL.publisher.email}${LEGAL.publisher.phone ? ` · ${LEGAL.publisher.phone}` : ""}.`,
    productsTitle: "2. Produits et compatibilité",
    productsText: "WyZiCaps vend uniquement des packs de touches (keycaps) en PBT par sublimation (12, 14 ou 30 touches selon le pack, avec extracteur de touches et pochette). Le clavier mécanique visible sur les photos sert uniquement d’illustration. Toutes les touches utilisent une tige en croix standard MX (Cherry MX, Gateron, Kailh, Akko, Wooting, etc.) et ne sont pas compatibles avec les claviers à membrane, low-profile propriétaires, Topre ou Alps. Tous les designs sont des créations personnalisées non officielles inspirées par la communauté, non licenciées et non affiliées ni approuvées par Riot Games.",
    pricingTitle: "3. Prix, devises et paiement",
    pricingText: `Les prix sont affichés en dollars américains ($ USD) ou en euros (€ EUR) selon la devise choisie avant paiement. ${LEGAL.publisher.vatNumber}. Le règlement s’effectue de manière sécurisée par carte bancaire via Stripe, avec émission automatique d’une facture PDF dès validation du paiement.`,
    shippingTitle: "4. Expédition et livraison",
    shippingUsLabel: "États-Unis & International ($ USD)",
    shippingEuLabel: "Europe (€ EUR)",
    shippingDispatchText: "Les commandes sont expédiées en envoi suivi gratuit (0,00 €) vers l’Europe, les États-Unis, le Canada, le Royaume-Uni et l’Australie. Délai de préparation : 2 à 4 jours ouvrés. Délai d’acheminement : 9 à 18 jours. Délai total de livraison estimé : 11 à 22 jours. Dès la remise au transporteur, vous recevez un e-mail contenant votre numéro et lien de suivi en direct, également accessibles depuis votre page de commande.",
    returnsTitle: "5. Droit de rétractation, retours et remboursements",
    returnsText: `Conformément à la réglementation en vigueur, vous disposez d’un délai de 14 jours calendaires à compter de la réception pour demander le retour d’un pack neuf, non monté et dans son emballage d’origine. Écrivez d’abord à ${LEGAL.publisher.email} avec votre numéro de commande avant tout renvoi. Adresse de retour : WyZiCorp — Dorthe Logan, ${LEGAL.publisher.postalAddress}. Les frais de retour sont à la charge du client en cas de rétractation, et pris en charge par WyZiCaps en cas d’article défectueux, erroné ou endommagé pendant le transport. Frais de restockage : aucun (0,00 €). Le remboursement intervient sur le moyen de paiement Stripe utilisé lors de la commande sous 5 à 10 jours ouvrés (14 jours maximum) après réception et contrôle du retour.`,
    warrantyTitle: "6. Garanties légales et SAV",
    warrantyText: `Les produits bénéficient des garanties légales de conformité et des vices cachés. En cas de colis endommagé ou d’article manquant à la réception, contactez-nous par e-mail à ${LEGAL.publisher.email} avec votre numéro de commande et des photos pour un remplacement ou un remboursement.`,
  },
  de: {
    pageTitle: "AGB, Versand & Rückgabe",
    back: "← Zurück zur Startseite",
    eyebrow: "Verkaufsbedingungen",
    title: "AGB, Versand- & Rückgabebedingungen",
    lead: "Geltende Bedingungen für alle Bestellungen im Online-Shop WyZiCaps (betrieben durch WyZiCorp — Dorthe Logan).",
    sellerTitle: "1. Anbieter",
    sellerText: `${LEGAL.publisher.name}, Einzelunternehmen (Frankreich), Anschrift: ${LEGAL.publisher.postalAddress}, ${LEGAL.publisher.registration}. Kundenservice: ${LEGAL.publisher.email}${LEGAL.publisher.phone ? ` · ${LEGAL.publisher.phone}` : ""}.`,
    productsTitle: "2. Produkte & Tastatur-Kompatibilität",
    productsText: "WyZiCaps verkauft ausschließlich illustrierte PBT-Keycap-Sets im Dye-Sub-Verfahren (12, 14 oder 30 Tasten je Pack, inkl. Keycap-Puller und Schutzbeutel). Abgebildete mechanische Tastaturen dienen nur der Darstellung. Alle Tasten passen auf Standard-MX-Kreuzstiele (Cherry MX, Gateron, Kailh, Akko, Wooting usw.) und sind nicht kompatibel mit Membran-, proprietären Low-Profile-, Topre- oder Alps-Tastaturen. Alle Designs sind inoffizielle, von Fans inspirierte Custom-Accessoires — keine offiziellen Lizenzprodukte und weder mit Riot Games verbunden noch von Riot Games unterstützt.",
    pricingTitle: "3. Preise, Währung & Zahlung",
    pricingText: "Die Preise werden je nach gewählter Währung in US-Dollar ($ USD) oder Euro (€ EUR) angezeigt. Nicht mehrwertsteuerpflichtig gemäß franz. Art. 293 B CGI. Die Zahlung erfolgt sicher über Stripe; eine PDF-Rechnung wird automatisch nach Zahlungsbestätigung erstellt.",
    shippingTitle: "4. Versand & Lieferung",
    shippingUsLabel: "USA & International ($ USD)",
    shippingEuLabel: "Europa (€ EUR)",
    shippingDispatchText: "Bestellungen werden kostenlos mit Sendungsverfolgung (0,00 €) in die USA, nach Kanada, Großbritannien, Australien und Europa versendet. Bearbeitungszeit: 2–4 Werktage. Laufzeit: 9–18 Tage. Geschätzte Gesamtlieferzeit: 11–22 Tage. Sobald dein Paket versendet wurde, aktualisiert sich deine persönliche Bestellstatus-Seite automatisch mit dem Tracking-Link.",
    returnsTitle: "5. Widerrufsrecht, Rückgabe & Erstattung",
    returnsText: `Gemäß geltendem EU-Verbraucherrecht hast du ab Lieferung 14 Kalendertage Zeit, unbenutzte Artikel in unbeschädigter Originalverpackung zurückzugeben. Kontaktiere uns vorab unter ${LEGAL.publisher.email} unter Angabe deiner Bestellnummer. Rücksendeadresse: WyZiCorp — Dorthe Logan, ${LEGAL.publisher.postalAddress}. Die Rücksendekosten trägt der Käufer bei Widerruf; bei defekten, falschen oder beschädigten Artikeln übernimmt WyZiCaps die Kosten. Wiedereinlagerungsgebühr: keine (0,00 €). Die Rückerstattung erfolgt innerhalb von 5–10 Werktagen (maximal 14 Tage) nach Wareneingang auf die ursprüngliche Stripe-Zahlungsmethode.`,
    warrantyTitle: "6. Gewährleistung & Kundenservice",
    warrantyText: `Es gelten die gesetzlichen Mängelhaftungsrechte. Sollte ein Paket beschädigt oder unvollständig ankommen, schreibe uns bitte an ${LEGAL.publisher.email} mit Fotos, damit wir Ersatz oder eine Erstattung veranlassen können.`,
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: COPY[locale].pageTitle, alternates: { canonical: "/cgv" } };
}

export default async function TermsShippingPage() {
  const [locale, shipping] = await Promise.all([getLocale(), getShippingConfig()]);
  const c = COPY[locale];

  return (
    <main className="legal-page shell" id="contenu" tabIndex={-1}>
      <Link className="legal-page__back" href="/">{c.back}</Link>
      <p className="eyebrow">{c.eyebrow}</p>
      <h1>{c.title}</h1>
      <p className="lead">{c.lead}</p>

      <section aria-labelledby="seller-title">
        <h2 id="seller-title">{c.sellerTitle}</h2>
        <p>{c.sellerText}</p>
      </section>

      <section aria-labelledby="products-title">
        <h2 id="products-title">{c.productsTitle}</h2>
        <p>{c.productsText}</p>
      </section>

      <section aria-labelledby="pricing-title">
        <h2 id="pricing-title">{c.pricingTitle}</h2>
        <p>{c.pricingText}</p>
      </section>

      <section id="shipping" aria-labelledby="shipping-title">
        <h2 id="shipping-title">{c.shippingTitle}</h2>
        <dl>
          <div>
            <dt>{c.shippingUsLabel}</dt>
            <dd>{formatShippingRule(locale, "USD", shipping.USD)}</dd>
          </div>
          <div>
            <dt>{c.shippingEuLabel}</dt>
            <dd>{formatShippingRule(locale, "EUR", shipping.EUR)}</dd>
          </div>
        </dl>
        <p>{c.shippingDispatchText}</p>
      </section>

      <section id="returns" aria-labelledby="returns-title">
        <h2 id="returns-title">{c.returnsTitle}</h2>
        <p>{c.returnsText}</p>
      </section>

      <section aria-labelledby="warranty-title">
        <h2 id="warranty-title">{c.warrantyTitle}</h2>
        <p>{c.warrantyText}</p>
      </section>
    </main>
  );
}
