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
    controllerTitle: string;
    controllerBody: string;
    dataTitle: string;
    data1: string;
    data2: string;
    retentionTitle: string;
    retentionBody: string;
    rightsTitle: string;
    rightsBody: string;
    cookiesTitle: string;
    cookiesBody: string;
  }
> = {
  en: {
    pageTitle: "Privacy policy",
    back: "← Back to home",
    eyebrow: "Personal data",
    title: "Privacy policy",
    lead: "How WyZiCaps collects, uses, and protects your personal data when browsing or placing an order.",
    controllerTitle: "Data controller",
    controllerBody: `${LEGAL.publisher.name}, ${LEGAL.publisher.postalAddress} (${LEGAL.publisher.registration}), reachable at ${LEGAL.privacy.contact}${LEGAL.publisher.phone ? ` or ${LEGAL.publisher.phone}` : ""}.`,
    dataTitle: "Data & purposes",
    data1: "When you place an order, we collect only the details needed to process, ship, and invoice it: full name, email address, phone number, shipping address, and selected packs. Payments are processed exclusively by Stripe (WyZiCaps never stores card numbers). Order fulfillment records are stored in Sanity, transactional receipts and tracking updates are sent via Resend, and the store is hosted on Vercel. On-site search runs locally in your browser without collecting personal data.",
    data2: "Legal basis: performance of the sales contract (order processing and shipping), compliance with legal obligations (invoicing and accounting), and legitimate interest (site security and fraud prevention).",
    retentionTitle: "Recipients & retention",
    retentionBody: "Recipients are WyZiCorp / Dorthe Logan and strictly necessary technical providers (Stripe, Sanity, Resend, Vercel). Order and invoice records are retained for the statutory legal period and then deleted or anonymized.",
    rightsTitle: "Your rights",
    rightsBody: "Under GDPR, you may request access, rectification, erasure, restriction, objection, or portability of your personal data, and lodge a complaint with your supervisory authority (CNIL in France).",
    cookiesTitle: "Cookies & storage",
    cookiesBody: "Your cart stays in browser localStorage (key wyzicaps:panier:v1), and your selected language (wyzicaps_lang) and currency (wyzicaps_currency) are stored in strictly functional cookies. When advertising measurement tools (Google Ads Consent Mode v2 or Meta Pixel) are enabled, their optional cookies remain strictly disabled by default until you accept them in our cookie banner. You can change or withdraw consent anytime via Cookie settings in the footer (stored in wyzicaps_consent).",
  },
  fr: {
    pageTitle: "Confidentialité",
    back: "← Retour à l’accueil",
    eyebrow: "Données personnelles",
    title: "Confidentialité",
    lead: "Comment WyZiCaps collecte, utilise et protège vos données personnelles lors de votre navigation et de vos commandes.",
    controllerTitle: "Responsable du traitement",
    controllerBody: `${LEGAL.publisher.name}, ${LEGAL.publisher.postalAddress} (${LEGAL.publisher.registration}), joignable à ${LEGAL.privacy.contact}${LEGAL.publisher.phone ? ` ou au ${LEGAL.publisher.phone}` : ""}.`,
    dataTitle: "Données et finalités",
    data1: "Lors d’une commande, nous collectons uniquement les données nécessaires au traitement, à la facturation et à l’expédition : nom, adresse e-mail, téléphone, adresse de livraison et articles commandés. Le paiement est traité exclusivement par Stripe (WyZiCaps n’a jamais accès à vos coordonnées bancaires). Les commandes sont gérées dans Sanity, les e-mails de confirmation et de suivi sont envoyés via Resend, et le site est hébergé sur Vercel. La recherche produit fonctionne localement dans votre navigateur.",
    data2: "Bases juridiques : exécution du contrat de vente (préparation et livraison de la commande), obligations légales (facturation et comptabilité) et intérêt légitime (sécurité du site et prévention de la fraude).",
    retentionTitle: "Destinataires et conservation",
    retentionBody: `Les destinataires sont l’éditeur (WyZiCorp — Dorthe Logan) et ses sous-traitants techniques strictement nécessaires (Stripe, Sanity, Resend, Vercel). ${LEGAL.privacy.retention}`,
    rightsTitle: "Vos droits",
    rightsBody: "Conformément au RGPD, vous pouvez demander l’accès, la rectification, l’effacement, la limitation ou l’opposition au traitement de vos données, ainsi que leur portabilité. Vous pouvez également saisir la CNIL.",
    cookiesTitle: "Cookies et traceurs",
    cookiesBody: `${LEGAL.tracking.statement} Lorsque des balises publicitaires (Google Ads Consent Mode v2 ou Meta Pixel) sont actives, leurs traceurs optionnels restent strictement refusés par défaut tant que vous n’avez pas donné votre accord dans le bandeau dédié. Vous pouvez modifier ou retirer votre choix à tout moment via « Gestion des cookies » en pied de page (cookie wyzicaps_consent).`,
  },
  de: {
    pageTitle: "Datenschutz",
    back: "← Zurück zur Startseite",
    eyebrow: "Datenschutz",
    title: "Datenschutzerklärung",
    lead: "Wie WyZiCaps deine personenbezogenen Daten beim Besuch des Shops und bei Bestellungen verarbeitet und schützt.",
    controllerTitle: "Verantwortlicher",
    controllerBody: `${LEGAL.publisher.name}, ${LEGAL.publisher.postalAddress} (${LEGAL.publisher.registration}), erreichbar unter ${LEGAL.privacy.contact}${LEGAL.publisher.phone ? ` oder ${LEGAL.publisher.phone}` : ""}.`,
    dataTitle: "Daten & Zwecke",
    data1: "Bei einer Bestellung erfassen wir nur die für Abwicklung, Rechnung und Versand nötigen Angaben: Name, E-Mail-Adresse, Telefonnummer, Lieferadresse und ausgewählte Sets. Zahlungen laufen ausschließlich über Stripe (WyZiCaps speichert keine Kartendaten). Bestellungen werden in Sanity verwaltet, Bestätigungs- und Versand-E-Mails über Resend versendet und die Website auf Vercel gehostet. Die Produktsuche läuft lokal im Browser.",
    data2: "Rechtsgrundlagen: Vertragserfüllung (Bestellung und Versand), gesetzliche Pflichten (Rechnungsstellung und Buchführung) sowie berechtigtes Interesse (Sicherheit und Betrugsprävention).",
    retentionTitle: "Empfänger & Speicherdauer",
    retentionBody: "Empfänger sind der Betreiber (WyZiCorp — Dorthe Logan) sowie technisch erforderliche Dienstleister (Stripe, Sanity, Resend, Vercel). Bestelldaten werden gemäß gesetzlichen Aufbewahrungsfristen gespeichert.",
    rightsTitle: "Deine Rechte",
    rightsBody: "Du hast gemäß DSGVO das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch sowie Datenübertragbarkeit und kannst dich bei einer Datenschutz-Aufsichtsbehörde (z. B. CNIL) beschweren.",
    cookiesTitle: "Cookies & lokaler Speicher",
    cookiesBody: "Der Warenkorb bleibt im localStorage (wyzicaps:panier:v1) und Sprach- sowie Währungswahl (wyzicaps_lang, wyzicaps_currency) werden in rein funktionalen Cookies gespeichert. Sofern Werbe-Tags (Google Ads Consent Mode v2 oder Meta Pixel) aktiv sind, bleiben optionale Cookies standardmäßig deaktiviert, bis du im Cookie-Banner zustimmst. Deine Auswahl (wyzicaps_consent) kannst du jederzeit über „Cookie-Einstellungen“ im Footer ändern.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: COPY[locale].pageTitle, alternates: { canonical: "/confidentialite" } };
}

export default async function PrivacyPage() {
  const locale = await getLocale();
  const c = COPY[locale];
  return (
    <main className="legal-page shell" id="contenu" tabIndex={-1}>
      <Link className="legal-page__back" href="/">{c.back}</Link>
      <p className="eyebrow">{c.eyebrow}</p>
      <h1>{c.title}</h1>
      <p className="lead">{c.lead}</p>

      <section aria-labelledby="controller-title">
        <h2 id="controller-title">{c.controllerTitle}</h2>
        <p>{c.controllerBody}</p>
      </section>

      <section aria-labelledby="data-title">
        <h2 id="data-title">{c.dataTitle}</h2>
        <p>{c.data1}</p>
        <p>{c.data2}</p>
      </section>

      <section aria-labelledby="retention-title">
        <h2 id="retention-title">{c.retentionTitle}</h2>
        <p>{c.retentionBody}</p>
      </section>

      <section aria-labelledby="rights-title">
        <h2 id="rights-title">{c.rightsTitle}</h2>
        <p>{c.rightsBody}</p>
      </section>

      <section aria-labelledby="cookies-title">
        <h2 id="cookies-title">{c.cookiesTitle}</h2>
        <p>{c.cookiesBody}</p>
      </section>
    </main>
  );
}
