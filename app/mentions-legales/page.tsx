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
    publisherTitle: string;
    name: string;
    legalForm: string;
    address: string;
    registration: string;
    vat: string;
    email: string;
    phone: string;
    director: string;
    hostingTitle: string;
    provider: string;
    companyName: string;
    rightsTitle: string;
    rightsText: string;
    liabilityTitle: string;
    liabilityText: string;
  }
> = {
  en: {
    pageTitle: "Legal notice",
    back: "← Back to home",
    eyebrow: "Legal information",
    title: "Legal notice",
    lead: "The details below must be reviewed and completed before any public launch.",
    publisherTitle: "Publisher",
    name: "Name",
    legalForm: "Legal form",
    address: "Postal address",
    registration: "Registration number",
    vat: "VAT ID",
    email: "Email",
    phone: "Phone",
    director: "Publication director",
    hostingTitle: "Hosting",
    provider: "Hosting provider",
    companyName: "Registered entity",
    rightsTitle: "Intellectual property",
    rightsText: "Texts, imagery, visual identities, and other site content are protected. Any reproduction or adaptation requires prior permission from the rights holder unless allowed by law.",
    liabilityTitle: "Liability",
    liabilityText: "The publisher strives to ensure accurate information but cannot guarantee the complete absence of errors or uninterrupted availability. External links remain the responsibility of their respective publishers.",
  },
  fr: {
    pageTitle: "Mentions légales",
    back: "← Retour à l’accueil",
    eyebrow: "Informations légales",
    title: "Mentions légales",
    lead: "Les informations ci-dessous doivent être vérifiées et complétées avant toute publication.",
    publisherTitle: "Éditeur du site",
    name: "Nom",
    legalForm: "Statut ou forme juridique",
    address: "Adresse",
    registration: "Immatriculation",
    vat: "TVA intracommunautaire",
    email: "Adresse électronique",
    phone: "Téléphone",
    director: "Direction de la publication",
    hostingTitle: "Hébergement",
    provider: "Prestataire",
    companyName: "Raison sociale",
    rightsTitle: "Propriété intellectuelle",
    rightsText: "Les textes, images, identités visuelles et autres contenus du site sont protégés. Toute reproduction ou adaptation nécessite l’autorisation préalable du titulaire des droits, sauf exception prévue par la loi.",
    liabilityTitle: "Responsabilité",
    liabilityText: "L’éditeur veille à l’exactitude des informations publiées, sans pouvoir garantir l’absence absolue d’erreur ou l’accès permanent au site. Les liens externes relèvent de la responsabilité de leurs éditeurs respectifs.",
  },
  de: {
    pageTitle: "Impressum",
    back: "← Zurück zur Startseite",
    eyebrow: "Rechtliche Hinweise",
    title: "Impressum",
    lead: "Die nachstehenden Angaben müssen vor einer öffentlichen Freischaltung geprüft und vervollständigt werden.",
    publisherTitle: "Herausgeber",
    name: "Name",
    legalForm: "Rechtsform",
    address: "Anschrift",
    registration: "Handelsregister / Registernummer",
    vat: "USt-IdNr.",
    email: "E-Mail-Adresse",
    phone: "Telefon",
    director: "Verantwortlich für den Inhalt",
    hostingTitle: "Hosting",
    provider: "Hosting-Anbieter",
    companyName: "Firmenname",
    rightsTitle: "Urheberrecht",
    rightsText: "Texte, Bilder, visuelle Identitäten und sonstige Inhalte dieser Website sind urheberrechtlich geschützt. Jede Vervielfältigung oder Bearbeitung bedarf der vorherigen Zustimmung der Rechteinhaber, sofern nicht gesetzlich gestattet.",
    liabilityTitle: "Haftung",
    liabilityText: "Der Herausgeber bemüht sich um korrekte Informationen, übernimmt jedoch keine Gewähr für Vollständigkeit oder ständige Verfügbarkeit. Für externe Links sind ausschließlich deren Betreiber verantwortlich.",
  },
};

function placeholderText(value: string, locale: Locale): string {
  if (locale === "fr") return value;
  if (locale === "de") {
    return value
      .replace("À compléter avant publication", "Vor Veröffentlichung ergänzen")
      .replace("À compléter si applicable (SIREN, RCS ou RM)", "Bei Bedarf ergänzen (Handelsregister / Steuer-Nr.)")
      .replace("À compléter si applicable", "Bei Bedarf ergänzen");
  }
  return value
    .replace("À compléter avant publication", "To be completed before launch")
    .replace("À compléter si applicable (SIREN, RCS ou RM)", "To be completed if applicable (Company registration)")
    .replace("À compléter si applicable", "To be completed if applicable");
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: COPY[locale].pageTitle, alternates: { canonical: "/mentions-legales" } };
}

export default async function LegalNoticePage() {
  const locale = await getLocale();
  const c = COPY[locale];
  return (
    <main className="legal-page shell" id="contenu" tabIndex={-1}>
      <Link className="legal-page__back" href="/">{c.back}</Link>
      <p className="eyebrow">{c.eyebrow}</p>
      <h1>{c.title}</h1>
      <p className="lead">{c.lead}</p>

      <section aria-labelledby="publisher-title">
        <h2 id="publisher-title">{c.publisherTitle}</h2>
        <dl>
          <div><dt>{c.name}</dt><dd>{LEGAL.publisher.name}</dd></div>
          <div><dt>{c.legalForm}</dt><dd>{placeholderText(LEGAL.publisher.legalForm, locale)}</dd></div>
          <div><dt>{c.address}</dt><dd>{placeholderText(LEGAL.publisher.postalAddress, locale)}</dd></div>
          <div><dt>{c.registration}</dt><dd>{placeholderText(LEGAL.publisher.registration, locale)}</dd></div>
          <div><dt>{c.vat}</dt><dd>{placeholderText(LEGAL.publisher.vatNumber, locale)}</dd></div>
          <div><dt>{c.email}</dt><dd>{LEGAL.publisher.email}</dd></div>
          <div><dt>{c.phone}</dt><dd>{placeholderText(LEGAL.publisher.phone, locale)}</dd></div>
          <div><dt>{c.director}</dt><dd>{placeholderText(LEGAL.publisher.publicationDirector, locale)}</dd></div>
        </dl>
      </section>

      <section aria-labelledby="hosting-title">
        <h2 id="hosting-title">{c.hostingTitle}</h2>
        <dl>
          <div><dt>{c.provider}</dt><dd>{placeholderText(LEGAL.hosting.provider, locale)}</dd></div>
          <div><dt>{c.companyName}</dt><dd>{placeholderText(LEGAL.hosting.legalName, locale)}</dd></div>
          <div><dt>{c.address}</dt><dd>{placeholderText(LEGAL.hosting.postalAddress, locale)}</dd></div>
          <div><dt>{c.phone}</dt><dd>{placeholderText(LEGAL.hosting.phone, locale)}</dd></div>
          <div><dt>{c.email}</dt><dd>{placeholderText(LEGAL.hosting.email, locale)}</dd></div>
        </dl>
      </section>

      <section aria-labelledby="rights-title">
        <h2 id="rights-title">{c.rightsTitle}</h2>
        <p>{c.rightsText}</p>
      </section>

      <section aria-labelledby="liability-title">
        <h2 id="liability-title">{c.liabilityTitle}</h2>
        <p>{c.liabilityText}</p>
      </section>
    </main>
  );
}
