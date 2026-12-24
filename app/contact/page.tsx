import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/app/components/contact-form";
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
    detailsTitle: string;
    businessLabel: string;
    emailLabel: string;
    addressLabel: string;
    hoursLabel: string;
    hoursValue: string;
    responseNote: string;
    formTitle: string;
  }
> = {
  en: {
    pageTitle: "Contact Us",
    back: "← Back to home",
    eyebrow: "Customer support",
    title: "Contact WyZiCaps",
    lead: "Questions about keyboard compatibility, order tracking, shipping, or returns? Reach our team directly below.",
    detailsTitle: "Business details",
    businessLabel: "Operated by",
    emailLabel: "Support email",
    addressLabel: "Registered & return address",
    hoursLabel: "Support hours",
    hoursValue: "Monday – Friday, 9:00 AM – 6:00 PM CET",
    responseNote: "Typical reply time: within 24 business hours.",
    formTitle: "Send us a message",
  },
  fr: {
    pageTitle: "Contact",
    back: "← Retour à l’accueil",
    eyebrow: "Service client",
    title: "Contacter WyZiCaps",
    lead: "Une question sur la compatibilité de votre clavier, un suivi de commande, la livraison ou un retour ? Écrivez-nous ci-dessous.",
    detailsTitle: "Coordonnées de l’entreprise",
    businessLabel: "Exploité par",
    emailLabel: "E-mail support",
    addressLabel: "Adresse postale & retours",
    hoursLabel: "Horaires du support",
    hoursValue: "Lundi – Vendredi, 9h00 – 18h00 (heure de Paris)",
    responseNote: "Délai de réponse habituel : sous 24h ouvrées.",
    formTitle: "Nous écrire",
  },
  de: {
    pageTitle: "Kontakt",
    back: "← Zurück zur Startseite",
    eyebrow: "Kundenservice",
    title: "WyZiCaps kontaktieren",
    lead: "Fragen zur Tastatur-Kompatibilität, Sendungsverfolgung, Lieferung oder Rückgabe? Schreib uns direkt über das Formular.",
    detailsTitle: "Unternehmensdaten",
    businessLabel: "Betrieben durch",
    emailLabel: "Support-E-Mail",
    addressLabel: "Geschäfts- & Rücksendeadresse",
    hoursLabel: "Supportzeiten",
    hoursValue: "Montag – Freitag, 09:00 – 18:00 Uhr MEZ",
    responseNote: "Übliche Antwortzeit: innerhalb von 24 Stunden an Werktagen.",
    formTitle: "Nachricht senden",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { title: COPY[locale].pageTitle, alternates: { canonical: "/contact" } };
}

export default async function ContactPage() {
  const locale = await getLocale();
  const c = COPY[locale];

  return (
    <main className="legal-page shell" id="contenu" tabIndex={-1}>
      <Link className="legal-page__back" href="/">{c.back}</Link>
      <p className="eyebrow">{c.eyebrow}</p>
      <h1>{c.title}</h1>
      <p className="lead">{c.lead}</p>

      <div className="contact-layout">
        <section className="contact-card" aria-labelledby="contact-details-title">
          <h2 id="contact-details-title">{c.detailsTitle}</h2>
          <dl>
            <div>
              <dt>{c.businessLabel}</dt>
              <dd>
                {LEGAL.publisher.name}
                <br />
                {LEGAL.publisher.registration}
              </dd>
            </div>
            <div>
              <dt>{c.emailLabel}</dt>
              <dd>
                <a href={`mailto:${LEGAL.publisher.email}`}>{LEGAL.publisher.email}</a>
              </dd>
            </div>
            <div>
              <dt>{c.addressLabel}</dt>
              <dd>{LEGAL.publisher.postalAddress}</dd>
            </div>
            <div>
              <dt>{c.hoursLabel}</dt>
              <dd>
                {c.hoursValue}
                <br />
                <span className="contact-card__note">{c.responseNote}</span>
              </dd>
            </div>
          </dl>
        </section>

        <section className="contact-card" aria-labelledby="contact-form-title">
          <h2 id="contact-form-title">{c.formTitle}</h2>
          <ContactForm />
        </section>
      </div>
    </main>
  );
}
