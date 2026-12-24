import type { Metadata } from "next";
import Link from "next/link";
import { getLocale } from "@/app/lib/locale-server";
import type { Locale } from "@/content/i18n";
import { LEGAL } from "@/content/legal";

const COPY: Record<
  Locale,
  {
    pageTitle: string;
    back: string;
    eyebrow: string;
    title: string;
    lead: string;
    whoTitle: string;
    whoText: string;
    whatTitle: string;
    whatText: string;
    howTitle: string;
    howPoints: readonly string[];
    linksTitle: string;
    contactLink: string;
    shippingLink: string;
    returnsLink: string;
    legalLink: string;
  }
> = {
  en: {
    pageTitle: "About Us",
    back: "← Back to home",
    eyebrow: "About WyZiCaps",
    title: "About WyZiCaps",
    lead: "WyZiCaps is an independent online store specializing in custom dye-sublimated PBT keycap sets for mechanical keyboards.",
    whoTitle: "Who we are",
    whoText: `WyZiCaps is operated by ${LEGAL.publisher.name}, a registered French sole proprietorship (Entrepreneur individuel, ${LEGAL.publisher.registration}) based at ${LEGAL.publisher.postalAddress}. You can reach our support team anytime at ${LEGAL.publisher.email}.`,
    whatTitle: "What we sell",
    whatText: "We design and offer curated 12, 14, and 30-key custom PBT keycap packs (1.5 mm thick, dye-sublimated legends) compatible with standard cross-stem MX mechanical switches. Keyboards shown in product photography are for illustration only — each order contains keycaps, a keycap puller, and a protective pouch. All designs are unofficial, fan-inspired custom accessories, not official licensed merchandise and not affiliated with or endorsed by Riot Games.",
    howTitle: "How orders work",
    howPoints: [
      "Secure payments processed exclusively by Stripe (card details are never stored by WyZiCaps).",
      "Free tracked shipping included on every order. Estimated total delivery: 11–22 days (2–4 business days processing + 9–18 days transit).",
      "Automatic PDF invoice and live order tracking link sent by email once your payment clears.",
      "14-day return window for unused packs in original packaging, with $0 restocking fee.",
    ],
    linksTitle: "Helpful links",
    contactLink: "Contact Us",
    shippingLink: "Shipping Policy",
    returnsLink: "Return & Refund Policy",
    legalLink: "Legal notice",
  },
  fr: {
    pageTitle: "À propos",
    back: "← Retour à l’accueil",
    eyebrow: "À propos de WyZiCaps",
    title: "À propos de WyZiCaps",
    lead: "WyZiCaps est une boutique en ligne indépendante spécialisée dans les packs de touches (keycaps) custom en PBT par sublimation pour claviers mécaniques.",
    whoTitle: "Qui sommes-nous ?",
    whoText: `WyZiCaps est exploitée par ${LEGAL.publisher.name}, ${LEGAL.publisher.legalForm} immatriculée en France (${LEGAL.publisher.registration}), domiciliée au ${LEGAL.publisher.postalAddress}. Notre service client est joignable à ${LEGAL.publisher.email}.`,
    whatTitle: "Ce que nous vendons",
    whatText: "Nous proposons des packs de 12, 14 ou 30 touches custom en PBT épais (1,5 mm, impression par sublimation) compatibles avec les switches mécaniques à tige en croix MX. Les claviers visibles sur les photos servent uniquement d’illustration : chaque commande contient les keycaps, un extracteur et une pochette de protection. Toutes nos créations sont non officielles, inspirées par la communauté, non licenciées et non affiliées à Riot Games.",
    howTitle: "Comment fonctionnent vos commandes",
    howPoints: [
      "Paiement sécurisé traité exclusivement par Stripe (aucune donnée bancaire stockée par WyZiCaps).",
      "Livraison suivie gratuite incluse sur toutes les commandes. Délai total estimé : 11 à 22 jours (2–4 jours ouvrés de préparation + 9–18 jours d’acheminement).",
      "Facture PDF automatique et page de suivi en direct envoyées par e-mail dès la commande validée.",
      "Retours acceptés sous 14 jours pour les packs non utilisés dans leur emballage d’origine, sans frais de restockage (0 €).",
    ],
    linksTitle: "Liens utiles",
    contactLink: "Nous contacter",
    shippingLink: "Politique de livraison",
    returnsLink: "Retours & remboursements",
    legalLink: "Mentions légales",
  },
  de: {
    pageTitle: "Über uns",
    back: "← Zurück zur Startseite",
    eyebrow: "Über WyZiCaps",
    title: "Über WyZiCaps",
    lead: "WyZiCaps ist ein unabhängiger Online-Shop für individuelle PBT-Dye-Sub-Keycap-Sets für mechanische Tastaturen.",
    whoTitle: "Wer wir sind",
    whoText: `WyZiCaps wird betrieben durch ${LEGAL.publisher.name}, ein in Frankreich eingetragenes Einzelunternehmen (${LEGAL.publisher.registration}) mit Sitz in ${LEGAL.publisher.postalAddress}. Unser Kundenservice ist unter ${LEGAL.publisher.email} erreichbar.`,
    whatTitle: "Was wir anbieten",
    whatText: "Wir bieten 12-, 14- und 30-teilige Custom-PBT-Keycap-Sets (1,5 mm stark, Dye-Sub-Verfahren) für Standard-MX-Kreuzschalter. Abgebildete Tastaturen dienen nur der Darstellung — geliefert werden Keycaps, Puller und Schutzbeutel. Alle Designs sind inoffizielle, von Fans inspirierte Custom-Accessoires und stehen in keiner Verbindung zu Riot Games.",
    howTitle: "So läuft deine Bestellung ab",
    howPoints: [
      "Sichere Zahlung ausschließlich über Stripe (WyZiCaps speichert keine Kartendaten).",
      "Kostenloser Versand mit Sendungsverfolgung für jede Bestellung. Geschätzte Lieferzeit: 11–22 Tage (2–4 Werktage Bearbeitung + 9–18 Tage Versand).",
      "Automatische PDF-Rechnung und Live-Tracking-Link per E-Mail nach Zahlungseingang.",
      "14-tägiges Rückgaberecht für unbenutzte Sets in Originalverpackung ohne Wiedereinlagerungsgebühr (0 €).",
    ],
    linksTitle: "Nützliche Links",
    contactLink: "Kontakt",
    shippingLink: "Versandbedingungen",
    returnsLink: "Rückgabe & Erstattung",
    legalLink: "Impressum",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: COPY[locale].pageTitle, alternates: { canonical: "/about" } };
}

export default async function AboutPage() {
  const locale = await getLocale();
  const c = COPY[locale];

  return (
    <main className="legal-page shell" id="contenu" tabIndex={-1}>
      <Link className="legal-page__back" href="/">{c.back}</Link>
      <p className="eyebrow">{c.eyebrow}</p>
      <h1>{c.title}</h1>
      <p className="lead">{c.lead}</p>

      <section aria-labelledby="about-who-title">
        <h2 id="about-who-title">{c.whoTitle}</h2>
        <p>{c.whoText}</p>
      </section>

      <section aria-labelledby="about-what-title">
        <h2 id="about-what-title">{c.whatTitle}</h2>
        <p>{c.whatText}</p>
      </section>

      <section aria-labelledby="about-how-title">
        <h2 id="about-how-title">{c.howTitle}</h2>
        <ul>
          {c.howPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="about-links-title">
        <h2 id="about-links-title">{c.linksTitle}</h2>
        <ul>
          <li><Link href="/contact">{c.contactLink}</Link></li>
          <li><Link href="/cgv#shipping">{c.shippingLink}</Link></li>
          <li><Link href="/cgv#returns">{c.returnsLink}</Link></li>
          <li><Link href="/mentions-legales">{c.legalLink}</Link></li>
        </ul>
      </section>
    </main>
  );
}
