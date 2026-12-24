"use client";

import { useState, type FormEvent } from "react";
import { useLocale } from "@/app/components/locale-provider";
import type { Locale } from "@/content/i18n";

const FORM_COPY: Record<
  Locale,
  {
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    orderLabel: string;
    orderPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    submitting: string;
    success: string;
    errorInvalid: string;
    errorRateLimit: string;
    errorGeneric: string;
  }
> = {
  en: {
    nameLabel: "Full name",
    namePlaceholder: "Alex Mercer",
    emailLabel: "Email address",
    emailPlaceholder: "you@example.com",
    orderLabel: "Order number (optional)",
    orderPlaceholder: "WZ-2026-...",
    subjectLabel: "Subject",
    subjectPlaceholder: "Question about compatibility, shipping, or return",
    messageLabel: "Message",
    messagePlaceholder: "How can we help? Please include your keyboard model or order number if relevant.",
    submit: "Send message",
    submitting: "Sending…",
    success: "Message sent! Our support team replies within 1 business day (Mon–Fri).",
    errorInvalid: "Please fill in your name, a valid email, a subject (3+ chars), and a message (10+ chars).",
    errorRateLimit: "Too many messages sent recently. Please try again in a few minutes.",
    errorGeneric: "Unable to send your message right now. Please email us directly at contact@wyzicaps.com.",
  },
  fr: {
    nameLabel: "Nom complet",
    namePlaceholder: "Lucas Martin",
    emailLabel: "Adresse e-mail",
    emailPlaceholder: "vous@exemple.com",
    orderLabel: "Numéro de commande (optionnel)",
    orderPlaceholder: "WZ-2026-...",
    subjectLabel: "Objet",
    subjectPlaceholder: "Compatibilité, livraison ou retour",
    messageLabel: "Message",
    messagePlaceholder: "Comment pouvons-nous vous aider ? Précisez votre modèle de clavier ou n° de commande si besoin.",
    submit: "Envoyer le message",
    submitting: "Envoi…",
    success: "Message envoyé ! Notre équipe répond sous 24h ouvrées (lun–ven).",
    errorInvalid: "Merci de renseigner votre nom, un e-mail valide, un objet (3+ car.) et un message (10+ car.).",
    errorRateLimit: "Trop d’envois récents. Veuillez réessayer dans quelques minutes.",
    errorGeneric: "Envoi impossible pour le moment. Écrivez-nous directement à contact@wyzicaps.com.",
  },
  de: {
    nameLabel: "Vollständiger Name",
    namePlaceholder: "Jonas Weber",
    emailLabel: "E-Mail-Adresse",
    emailPlaceholder: "du@beispiel.de",
    orderLabel: "Bestellnummer (optional)",
    orderPlaceholder: "WZ-2026-...",
    subjectLabel: "Betreff",
    subjectPlaceholder: "Frage zu Kompatibilität, Versand oder Rückgabe",
    messageLabel: "Nachricht",
    messagePlaceholder: "Wie können wir helfen? Nenne gern dein Tastaturmodell oder deine Bestellnummer.",
    submit: "Nachricht senden",
    submitting: "Wird gesendet…",
    success: "Nachricht gesendet! Unser Support antwortet innerhalb eines Werktags (Mo–Fr).",
    errorInvalid: "Bitte gib Name, gültige E-Mail, Betreff (ab 3 Zeichen) und Nachricht (ab 10 Zeichen) ein.",
    errorRateLimit: "Zu viele Anfragen in kurzer Zeit. Bitte versuche es gleich erneut.",
    errorGeneric: "Senden derzeit nicht möglich. Schreib uns direkt an contact@wyzicaps.com.",
  },
};

export function ContactForm() {
  const locale = useLocale();
  const c = FORM_COPY[locale];

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: "success" | "error"; text: string } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setFeedback(null);

    if (
      name.trim().length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      subject.trim().length < 3 ||
      message.trim().length < 10
    ) {
      setFeedback({ kind: "error", text: c.errorInvalid });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          orderNumber: orderNumber.trim(),
          subject: subject.trim(),
          message: message.trim(),
          website,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };

      if (!res.ok) {
        setFeedback({
          kind: "error",
          text:
            data.error === "rate_limited"
              ? c.errorRateLimit
              : data.error === "invalid_fields"
                ? c.errorInvalid
                : c.errorGeneric,
        });
        return;
      }

      setFeedback({ kind: "success", text: c.success });
      setName("");
      setEmail("");
      setOrderNumber("");
      setSubject("");
      setMessage("");
    } catch {
      setFeedback({ kind: "error", text: c.errorGeneric });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="review-form__honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {feedback ? (
        <p
          className={`product-reviews__feedback product-reviews__feedback--${feedback.kind}`}
          role="status"
          aria-live="polite"
        >
          {feedback.text}
        </p>
      ) : null}

      <div className="review-form__grid">
        <label className="review-form__field">
          <span className="review-form__label">{c.nameLabel}</span>
          <input
            type="text"
            required
            minLength={2}
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={c.namePlaceholder}
            autoComplete="name"
          />
        </label>
        <label className="review-form__field">
          <span className="review-form__label">{c.emailLabel}</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={c.emailPlaceholder}
            autoComplete="email"
          />
        </label>
      </div>

      <div className="review-form__grid">
        <label className="review-form__field">
          <span className="review-form__label">{c.subjectLabel}</span>
          <input
            type="text"
            required
            minLength={3}
            maxLength={120}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder={c.subjectPlaceholder}
          />
        </label>
        <label className="review-form__field">
          <span className="review-form__label">{c.orderLabel}</span>
          <input
            type="text"
            maxLength={60}
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            placeholder={c.orderPlaceholder}
          />
        </label>
      </div>

      <label className="review-form__field">
        <span className="review-form__label">{c.messageLabel}</span>
        <textarea
          required
          rows={5}
          minLength={10}
          maxLength={3000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={c.messagePlaceholder}
        />
      </label>

      <div className="review-form__actions">
        <button type="submit" className="button" disabled={submitting}>
          {submitting ? c.submitting : c.submit}
        </button>
      </div>
    </form>
  );
}
