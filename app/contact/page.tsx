import { ContactForm } from "@/app/components/contact-form";
import { SiteHeader } from "@/app/components/site-header";
import { pageMetadata } from "@/content/pages";

export const metadata = pageMetadata("/contact");

export default function ContactPage() {
  return (
    <>
      <SiteHeader current="/contact" />
      <main id="contenu" tabIndex={-1} className="shell">
        <div className="section-heading section section--tight">
          <p className="eyebrow">Contact</p>
          <h1>Écrire à l’atelier</h1>
          <p className="lead">Une question sur un profil, une compatibilité ou une commande ? Écrivez-nous : nous répondons en quelques jours, entre deux parties.</p>
        </div>
        <section className="form-panel" aria-labelledby="contact-title">
          <h2 id="contact-title">Votre message</h2>
          <ContactForm />
        </section>
      </main>
    </>
  );
}
