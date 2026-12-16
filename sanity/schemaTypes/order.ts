import { defineArrayMember, defineField, defineType } from "sanity";

const STATUS_BADGE: Record<string, string> = {
  paid: "🟡",
  processing: "🔵",
  shipped: "🚚",
  delivered: "✅",
  refunded: "↩️",
  canceled: "❌",
};

export const orderType = defineType({
  name: "order",
  title: "Commande",
  type: "document",
  groups: [
    { name: "fulfillment", title: "1. Traitement & Expédition", default: true },
    { name: "items", title: "2. Articles & Montants" },
    { name: "customer", title: "3. Client & Livraison" },
    { name: "billing", title: "4. Facture & Stripe" },
  ],
  fieldsets: [
    { name: "statusRow", title: "Suivi & Numéro", options: { columns: 2 } },
    { name: "trackingRow", title: "Expédition & Transporteur", options: { columns: 2 } },
    { name: "amountsRow", title: "Montants", options: { columns: 2 } },
    { name: "emailLogs", title: "E-mails envoyés", options: { columns: 2 } },
  ],
  fields: [
    // --- TAB 1 : TRAITEMENT & EXPEDITION ---
    defineField({
      name: "orderNumber",
      title: "N° de commande",
      group: "fulfillment",
      fieldset: "statusRow",
      type: "string",
    }),
    defineField({
      name: "status",
      title: "Statut de traitement",
      group: "fulfillment",
      fieldset: "statusRow",
      type: "string",
      initialValue: "paid",
      options: {
        list: [
          { title: "Payée — À préparer", value: "paid" },
          { title: "En préparation", value: "processing" },
          { title: "Expédiée", value: "shipped" },
          { title: "Livrée", value: "delivered" },
          { title: "Remboursée", value: "refunded" },
          { title: "Annulée", value: "canceled" },
        ],
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "carrier",
      title: "Transporteur",
      group: "fulfillment",
      fieldset: "trackingRow",
      type: "string",
      options: {
        list: [
          "Colissimo",
          "Mondial Relay",
          "Chronopost",
          "La Poste",
          "DHL",
          "UPS",
          "GLS",
          "DPD",
          "Autre",
        ],
      },
    }),
    defineField({
      name: "trackingNumber",
      title: "Numéro de suivi",
      group: "fulfillment",
      fieldset: "trackingRow",
      type: "string",
    }),
    defineField({
      name: "trackingUrl",
      title: "Lien de suivi transporteur",
      group: "fulfillment",
      type: "url",
    }),
    defineField({
      name: "shippedAt",
      title: "Date d’expédition",
      group: "fulfillment",
      type: "datetime",
    }),
    defineField({
      name: "internalNotes",
      title: "Notes internes SAV (non visibles par le client)",
      group: "fulfillment",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "confirmationEmailSentAt",
      title: "E-mail confirmation envoyé le",
      group: "fulfillment",
      fieldset: "emailLogs",
      type: "datetime",
      readOnly: true,
    }),
    defineField({
      name: "metaCapiSentAt",
      title: "Achat envoyé à Meta (CAPI) le",
      group: "fulfillment",
      fieldset: "emailLogs",
      type: "datetime",
      readOnly: true,
    }),
    defineField({
      name: "shippedEmailSentAt",
      title: "E-mail expédition envoyé le",
      group: "fulfillment",
      fieldset: "emailLogs",
      type: "datetime",
      readOnly: true,
    }),

    // --- TAB 2 : ARTICLES & MONTANTS ---
    defineField({
      name: "items",
      title: "Articles commandés",
      group: "items",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "orderItem",
          fields: [
            defineField({ name: "slug", title: "Slug produit", type: "string" }),
            defineField({ name: "name", title: "Produit", type: "string" }),
            defineField({ name: "variantId", title: "Pack ID", type: "string" }),
            defineField({ name: "variantLabel", title: "Pack", type: "string" }),
            defineField({ name: "qty", title: "Quantité", type: "number" }),
            defineField({ name: "unitPriceCents", title: "Prix unitaire (centimes)", type: "number" }),
          ],
          preview: {
            select: {
              name: "name",
              variantLabel: "variantLabel",
              qty: "qty",
              unitPriceCents: "unitPriceCents",
            },
            prepare({ name, variantLabel, qty, unitPriceCents }) {
              const price = typeof unitPriceCents === "number" ? `${(unitPriceCents / 100).toFixed(2)} €` : "";
              return {
                title: `${qty ?? 1}× ${name || "Article"}`,
                subtitle: [variantLabel, price].filter(Boolean).join(" · "),
              };
            },
          },
        }),
      ],
    }),
    defineField({
      name: "subtotalCents",
      title: "Sous-total (centimes)",
      group: "items",
      fieldset: "amountsRow",
      type: "number",
    }),
    defineField({
      name: "shippingCents",
      title: "Livraison (centimes)",
      group: "items",
      fieldset: "amountsRow",
      type: "number",
    }),
    defineField({
      name: "totalCents",
      title: "Total payé (centimes)",
      group: "items",
      fieldset: "amountsRow",
      type: "number",
    }),
    defineField({
      name: "currency",
      title: "Devise",
      group: "items",
      fieldset: "amountsRow",
      type: "string",
      initialValue: "eur",
    }),
    defineField({
      name: "createdAt",
      title: "Date de commande",
      group: "items",
      type: "datetime",
    }),
    defineField({
      name: "locale",
      title: "Langue du client",
      group: "items",
      type: "string",
    }),

    // --- TAB 3 : CLIENT & LIVRAISON ---
    defineField({ name: "customerName", title: "Nom complet", group: "customer", type: "string" }),
    defineField({ name: "customerEmail", title: "E-mail", group: "customer", type: "string" }),
    defineField({ name: "customerPhone", title: "Téléphone (transporteur)", group: "customer", type: "string" }),
    defineField({
      name: "shippingAddress",
      title: "Adresse de livraison",
      group: "customer",
      type: "object",
      fields: [
        defineField({ name: "line1", title: "Adresse", type: "string" }),
        defineField({ name: "line2", title: "Complément", type: "string" }),
        defineField({ name: "postalCode", title: "Code postal", type: "string" }),
        defineField({ name: "city", title: "Ville", type: "string" }),
        defineField({ name: "country", title: "Pays", type: "string" }),
      ],
    }),

    // --- TAB 4 : FACTURE & STRIPE ---
    defineField({
      name: "invoiceNumber",
      title: "N° de facture Stripe",
      group: "billing",
      type: "string",
      readOnly: true,
    }),
    defineField({
      name: "invoicePdfUrl",
      title: "Facture PDF (Stripe)",
      group: "billing",
      type: "url",
      readOnly: true,
    }),
    defineField({
      name: "invoiceHostedUrl",
      title: "Facture en ligne (Stripe)",
      group: "billing",
      type: "url",
      readOnly: true,
    }),
    defineField({
      name: "invoiceId",
      title: "ID Facture Stripe",
      group: "billing",
      type: "string",
      readOnly: true,
    }),
    defineField({
      name: "stripeSessionId",
      title: "ID Session Stripe",
      group: "billing",
      type: "string",
      readOnly: true,
      validation: (r) => r.required(),
    }),
    defineField({
      name: "stripePaymentIntentId",
      title: "ID Paiement Stripe",
      group: "billing",
      type: "string",
      readOnly: true,
    }),
  ],
  orderings: [
    { title: "Plus récentes d’abord", name: "createdDesc", by: [{ field: "createdAt", direction: "desc" }] },
    { title: "Statut", name: "statusAsc", by: [{ field: "status", direction: "asc" }] },
  ],
  preview: {
    select: {
      orderNumber: "orderNumber",
      customerName: "customerName",
      email: "customerEmail",
      totalCents: "totalCents",
      status: "status",
      date: "createdAt",
      trackingNumber: "trackingNumber",
    },
    prepare({ orderNumber, customerName, email, totalCents, status, date, trackingNumber }) {
      const icon = STATUS_BADGE[status || "paid"] || "🟡";
      const eur = typeof totalCents === "number" ? `${(totalCents / 100).toFixed(2)} €` : "";
      const day = date ? String(date).slice(0, 10) : "";
      const ref = orderNumber ? `#${orderNumber}` : email || "Client";
      const who = customerName || email || "Client";
      return {
        title: `${icon} ${ref} — ${eur}`,
        subtitle: [who, day, trackingNumber ? `Suivi: ${trackingNumber}` : ""].filter(Boolean).join(" · "),
      };
    },
  },
});
