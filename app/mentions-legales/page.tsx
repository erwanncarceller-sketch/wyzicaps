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
    lead: "Publisher, business registration, and hosting details for the WyZiCaps online store (operated by WyZiCorp — Dorthe Logan).",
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
    lead: "Informations légales de l’éditeur, immatriculation et hébergement de la boutique WyZiCaps (exploitée par WyZiCorp — Dorthe Logan).",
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
    lead: "Angaben zum Betreiber, zur Unternehmensregistrierung und zum Hosting des WyZiCaps Online-Shops (betrieben durch WyZiCorp — Dorthe Logan).",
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

function localizeLegalField(value: string, locale: Locale): string {
  if (locale === "fr") return value;
  if (locale === "de") {
    return value
      .replace("Entrepreneur individuel (EI)", "Einzelunternehmen (Entrepreneur individuel, Frankreich)")
      .replace("TVA non applicable, art. 293 B du CGI", "Nicht mehrwertsteuerpflichtig gemäß franz. Art. 293 B CGI")
      .replace("Support en ligne (vercel.com/contact)", "Online-Support (vercel.com/contact)");
  }
  return value
    .replace("Entrepreneur individuel (EI)", "Sole Proprietorship (Entrepreneur individuel, France)")
    .replace("TVA non applicable, art. 293 B du CGI", "VAT not applicable (France Art. 293 B CGI)")
    .replace("Support en ligne (vercel.com/contact)", "Online support (vercel.com/contact)");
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
          <div><dt>{c.legalForm}</dt><dd>{localizeLegalField(LEGAL.publisher.legalForm, locale)}</dd></div>
          <div><dt>{c.address}</dt><dd>{LEGAL.publisher.postalAddress}</dd></div>
          <div><dt>{c.registration}</dt><dd>{LEGAL.publisher.registration}</dd></div>
          <div><dt>{c.vat}</dt><dd>{localizeLegalField(LEGAL.publisher.vatNumber, locale)}</dd></div>
          <div><dt>{c.email}</dt><dd>{LEGAL.publisher.email}</dd></div>
          {LEGAL.publisher.phone ? <div><dt>{c.phone}</dt><dd>{LEGAL.publisher.phone}</dd></div> : null}
          {LEGAL.publisher.publicationDirector ? <div><dt>{c.director}</dt><dd>{LEGAL.publisher.publicationDirector}</dd></div> : null}
        </dl>
      </section>

      <section aria-labelledby="hosting-title">
        <h2 id="hosting-title">{c.hostingTitle}</h2>
        <dl>
          <div><dt>{c.provider}</dt><dd>{LEGAL.hosting.provider}</dd></div>
          <div><dt>{c.companyName}</dt><dd>{LEGAL.hosting.legalName}</dd></div>
          <div><dt>{c.address}</dt><dd>{LEGAL.hosting.postalAddress}</dd></div>
          <div><dt>{c.phone}</dt><dd>{localizeLegalField(LEGAL.hosting.phone, locale)}</dd></div>
          <div><dt>{c.email}</dt><dd>{LEGAL.hosting.email}</dd></div>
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
