"use client";

import { FormEvent, useRef, useState } from "react";
import { SITE } from "@/content/site";

const SUBJECTS = ["Question sur un produit", "Compatibilité avec mon clavier", "Suivi de commande", "Autre sujet"] as const;

function field(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const found: Record<string, string> = {};
    if (!field(formData, "name")) found.name = "Indiquez votre nom.";
    if (!/^\S+@\S+\.\S+$/.test(field(formData, "email"))) found.email = "Indiquez une adresse e-mail valide, par exemple nom@exemple.fr.";
    if (!field(formData, "message")) found.message = "Écrivez quelques mots pour que nous puissions vous répondre.";
    if (formData.get("privacy") !== "on") found.privacy = "Acceptez l’utilisation de ces informations pour recevoir une réponse.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      setNotice("");
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const order = field(formData, "order");
    const body = [
      "Bonjour,",
      "",
      field(formData, "message"),
      "",
      `Nom : ${field(formData, "name")}`,
      `E-mail : ${field(formData, "email")}`,
      `Numéro de commande : ${order || "Non renseigné"}`
    ].join("\n");
    const subject = `${field(formData, "subject") || SUBJECTS[0]} — ${field(formData, "name")}`;
    setNotice("Votre messagerie s’ouvre avec votre message prérempli. Vous pourrez le relire avant de l’envoyer.");
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const errorId = (key: string) => (errors[key] ? `${key}-error` : undefined);
  const message = (key: string) =>
    errors[key] ? <p className="form-error" id={`${key}-error`}>Erreur : {errors[key]}</p> : null;

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate ref={formRef}>
      <p className="form-note">Les champs marqués d’un astérisque (*) sont obligatoires.</p>
      <div className="form-grid">
        <label>
          Nom<span aria-hidden="true"> *</span>
          <input name="name" autoComplete="name" required aria-invalid={errors.name ? true : undefined} aria-describedby={errorId("name")} />
          {message("name")}
        </label>
        <label>
          E-mail<span aria-hidden="true"> *</span>
          <input name="email" type="email" autoComplete="email" required aria-invalid={errors.email ? true : undefined} aria-describedby={errorId("email")} />
          {message("email")}
        </label>
        <label>
          Sujet
          <select name="subject" defaultValue={SUBJECTS[0]}>
            {SUBJECTS.map((subject) => <option key={subject}>{subject}</option>)}
          </select>
        </label>
        <label>
          Numéro de commande (facultatif)
          <input name="order" autoComplete="off" />
        </label>
      </div>
      <label>
        Message<span aria-hidden="true"> *</span>
        <textarea name="message" rows={6} required aria-invalid={errors.message ? true : undefined} aria-describedby={errorId("message")} />
        {message("message")}
      </label>
      <div>
        <label className="form-consent">
          <input name="privacy" type="checkbox" required aria-invalid={errors.privacy ? true : undefined} aria-describedby={errorId("privacy")} />
          <span>J’accepte que ces informations servent uniquement à répondre à mon message. <a href="/confidentialite">Voir la politique de confidentialité</a>.<span aria-hidden="true"> *</span></span>
        </label>
        {message("privacy")}
      </div>
      <button className="button button--buy" type="submit">Préparer mon message</button>
      <p className="form-notice" role="status">{notice}</p>
    </form>
  );
}
