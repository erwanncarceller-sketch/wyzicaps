"use client";

import { useState } from "react";
import type { DocumentActionComponent, DocumentActionProps } from "sanity";

type OrderDocShape = {
  _id: string;
  status?: string;
  stripeSessionId?: string;
  invoicePdfUrl?: string;
  invoiceHostedUrl?: string;
  shippedEmailSentAt?: string;
  customerName?: string;
  customerPhone?: string;
  shippingAddress?: {
    line1?: string;
    line2?: string;
    postalCode?: string;
    city?: string;
    country?: string;
  };
};

export const OpenPackingSlipAction: DocumentActionComponent = (props: DocumentActionProps) => {
  const doc = (props.draft || props.published) as OrderDocShape | null;
  const sessionId = doc?.stripeSessionId;

  if (!sessionId) return null;

  return {
    label: "Bon de préparation (PDF / Imprimer)",
    onHandle: () => {
      window.open(`/commandes/bon/${encodeURIComponent(sessionId)}`, "_blank", "noopener,noreferrer");
      props.onComplete();
    },
  };
};

export const OpenOrderTrackingAction: DocumentActionComponent = (props: DocumentActionProps) => {
  const doc = (props.draft || props.published) as OrderDocShape | null;
  const sessionId = doc?.stripeSessionId;

  if (!sessionId) return null;

  return {
    label: "Page de suivi client",
    onHandle: () => {
      window.open(`/panier/merci?session_id=${encodeURIComponent(sessionId)}`, "_blank", "noopener,noreferrer");
      props.onComplete();
    },
  };
};

export const CopyShippingAddressAction: DocumentActionComponent = (props: DocumentActionProps) => {
  const [copied, setCopied] = useState(false);
  const doc = (props.draft || props.published) as OrderDocShape | null;
  const addr = doc?.shippingAddress;

  const lines = [
    doc?.customerName,
    addr?.line1,
    addr?.line2,
    [addr?.postalCode, addr?.city].filter(Boolean).join(" "),
    addr?.country,
    doc?.customerPhone,
  ].filter((part): part is string => Boolean(part && part.trim()));

  if (lines.length === 0) return null;

  return {
    label: copied ? "Adresse copiée ✓" : "Copier adresse livraison",
    onHandle: async () => {
      const formatted = lines.join("\n");
      try {
        await navigator.clipboard.writeText(formatted);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2500);
      } catch {
        window.alert(formatted);
      }
      props.onComplete();
    },
  };
};

export const OpenInvoicePdfAction: DocumentActionComponent = (props: DocumentActionProps) => {
  const doc = (props.draft || props.published) as OrderDocShape | null;
  const invoiceUrl = doc?.invoicePdfUrl || doc?.invoiceHostedUrl;

  if (!invoiceUrl) return null;

  return {
    label: "Facture Stripe (PDF)",
    onHandle: () => {
      window.open(invoiceUrl, "_blank", "noopener,noreferrer");
      props.onComplete();
    },
  };
};

export const SendShippedEmailAction: DocumentActionComponent = (props: DocumentActionProps) => {
  const [sending, setSending] = useState(false);
  const published = props.published as OrderDocShape | null;
  const sessionId = published?.stripeSessionId;

  if (!published || !sessionId) return null;

  const isShipped = published.status === "shipped";
  const alreadySent = Boolean(published.shippedEmailSentAt);

  let label = "Envoyer e-mail d’expédition";
  if (sending) label = "Envoi en cours…";
  else if (alreadySent) label = "E-mail d’expédition déjà envoyé";
  else if (!isShipped) label = "Passer en « Expédiée » & Publier d’abord";

  return {
    label,
    disabled: sending || !isShipped || alreadySent,
    tone: isShipped && !alreadySent ? "positive" : undefined,
    onHandle: async () => {
      setSending(true);
      try {
        const res = await fetch("/api/orders/notify-shipped", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId: published._id, stripeSessionId: sessionId }),
        });
        const data = (await res.json().catch(() => null)) as { error?: string; sent?: boolean; alreadySent?: boolean } | null;
        if (res.status === 503 || data?.error === "resend_not_configured") {
          window.alert("Resend n’est pas encore configuré (ajoute RESEND_API_KEY sur Vercel).");
        } else if (!res.ok) {
          window.alert(`Erreur lors de l’envoi de l’e-mail : ${data?.error || res.status}`);
        } else if (data?.alreadySent) {
          window.alert("L’e-mail d’expédition avait déjà été envoyé.");
        } else {
          window.alert("E-mail d’expédition envoyé au client !");
        }
      } catch {
        window.alert("Erreur réseau lors de l’envoi de l’e-mail.");
      } finally {
        setSending(false);
        props.onComplete();
      }
    },
  };
};
