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
    lead: "This page describes how the demo storefront operates. It must be updated if forms, analytics, or third-party services are added.",
    controllerTitle: "Data controller",
    controllerBody: `${LEGAL.publisher.name}, reachable at ${LEGAL.privacy.contact}.`,
    dataTitle: "Data & purposes",
    data1: "This demo store has no forms, user accounts, or payment processing. Product search runs entirely in your browser; the search term only appears in the results URL and is not linked to any personal data. Any email sent to the contact address above is used solely to reply. Technical server logs may be processed by the hosting provider for security and uptime.",
    data2: "Legal basis: legitimate interest in securing the site; for incoming emails, pre-contractual steps or consent depending on the inquiry.",
    retentionTitle: "Recipients & retention",
    retentionBody: "Recipients are the publisher and strictly necessary technical providers. Retained only as long as strictly required to process the request and comply with legal obligations.",
    rightsTitle: "Your rights",
    rightsBody: "Under GDPR, you may request access, rectification, erasure, restriction, objection, or portability of your personal data, and lodge a complaint with your supervisory authority.",
    cookiesTitle: "Cookies & storage",
    cookiesBody: "No advertising or tracking cookies are set. Your cart stays in browser localStorage (key wyzicaps:panier:v1), and your selected language (EN/FR/DE) is stored in the strictly functional cookie wyzicaps_lang. Neither contains personal tracking data and no consent banner is required.",
  },
  fr: {
    pageTitle: "Confidentialité",
    back: "← Retour à l’accueil",
    eyebrow: "Données personnelles",
    title: "Confidentialité",
    lead: "Cette page décrit le fonctionnement de la boutique de démonstration. Elle doit être révisée dès qu’un service de formulaire, une mesure d’audience ou tout autre service externe est ajouté.",
    controllerTitle: "Responsable du traitement",
    controllerBody: `${LEGAL.publisher.name}, joignable à l’adresse ${LEGAL.privacy.contact}.`,
    dataTitle: "Données et finalités",
    data1: "Le site ne propose ni formulaire, ni compte, ni paiement. La recherche s’effectue dans votre navigateur ; le terme recherché apparaît seulement dans l’adresse de la page de résultats et n’est associé à aucune donnée personnelle. Un e-mail adressé à l’adresse ci-dessus sert uniquement à y répondre. L’hébergeur peut traiter des journaux techniques nécessaires à la sécurité et au fonctionnement du service.",
    data2: "Base juridique : intérêt légitime à assurer la sécurité du site ; pour un e-mail reçu, mesures précontractuelles ou consentement selon la nature du message.",
    retentionTitle: "Destinataires et conservation",
    retentionBody: `Les destinataires sont l’éditeur et ses prestataires techniques strictement nécessaires. ${LEGAL.privacy.retention}`,
    rightsTitle: "Vos droits",
    rightsBody: "Vous pouvez demander l’accès, la rectification, l’effacement, la limitation ou l’opposition au traitement de vos données, ainsi que leur portabilité lorsque ce droit s’applique. Vous pouvez aussi saisir la CNIL.",
    cookiesTitle: "Cookies et traceurs",
    cookiesBody: `${LEGAL.tracking.statement} Le choix de langue (EN/FR/DE) est enregistré dans le cookie strictement fonctionnel wyzicaps_lang. Aucune donnée de suivi n’est collectée et une bannière de consentement n’est donc pas affichée.`,
  },
  de: {
    pageTitle: "Datenschutz",
    back: "← Zurück zur Startseite",
    eyebrow: "Datenschutz",
    title: "Datenschutzerklärung",
    lead: "Diese Seite beschreibt den Betrieb des Demo-Shops und muss angepasst werden, sobald Formulare, Analyse-Tools oder externe Dienste hinzukommen.",
    controllerTitle: "Verantwortlicher",
    controllerBody: `${LEGAL.publisher.name}, erreichbar unter ${LEGAL.privacy.contact}.`,
    dataTitle: "Daten & Zwecke",
    data1: "Diese Website bietet weder Formulare noch Benutzerkonten oder Zahlungsabwicklung. Die Produktsuche läuft vollständig lokal in deinem Browser; der Suchbegriff erscheint nur in der URL und wird nicht mit personenbezogenen Daten verknüpft. E-Mails an die genannte Adresse dienen ausschließlich der Beantwortung. Der Hosting-Anbieter kann technische Server-Logs zur Systemsicherheit verarbeiten.",
    data2: "Rechtsgrundlage: berechtigtes Interesse an der Sicherheit der Website sowie bei E-Mail-Anfragen vorvertragliche Maßnahmen oder Einwilligung.",
    retentionTitle: "Empfänger & Speicherdauer",
    retentionBody: "Empfänger sind der Betreiber und technisch notwendige Dienstleister. Die Speicherung erfolgt nur so lange, wie es zur Bearbeitung und gemäß gesetzlicher Vorgaben erforderlich ist.",
    rightsTitle: "Deine Rechte",
    rightsBody: "Du hast gemäß DSGVO das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch sowie Datenübertragbarkeit und kannst dich bei einer Datenschutz-Aufsichtsbehörde beschweren.",
    cookiesTitle: "Cookies & lokaler Speicher",
    cookiesBody: "Es werden keine Tracking- oder Werbe-Cookies gesetzt. Der Warenkorb wird im localStorage (wyzicaps:panier:v1) gespeichert und die Sprachwahl (EN/FR/DE) im rein funktionalen Cookie wyzicaps_lang. Ein Cookie-Banner ist daher nicht erforderlich.",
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
