import { defineField, defineType } from "sanity";

export const reviewType = defineType({
  name: "review",
  title: "Avis client",
  type: "document",
  fields: [
    defineField({
      name: "productSlug",
      title: "Slug du produit",
      type: "string",
      description: "Identifiant technique du pack (ex. faux-des-ombres).",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "productName",
      title: "Nom du produit",
      type: "string",
    }),
    defineField({
      name: "author",
      title: "Auteur (prénom / pseudo)",
      type: "string",
      validation: (Rule) => Rule.required().min(2).max(50),
    }),
    defineField({
      name: "rating",
      title: "Note (1 à 5)",
      type: "number",
      initialValue: 5,
      validation: (Rule) => Rule.required().integer().min(1).max(5),
    }),
    defineField({
      name: "title",
      title: "Titre (optionnel)",
      type: "string",
      validation: (Rule) => Rule.max(120),
    }),
    defineField({
      name: "body",
      title: "Commentaire",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.required().min(10).max(1200),
    }),
    defineField({
      name: "verifiedPurchase",
      title: "Achat vérifié",
      type: "boolean",
      initialValue: false,
      description: "Coché automatiquement si l’e-mail saisi correspond à une commande Stripe payée de ce pack.",
    }),
    defineField({
      name: "approved",
      title: "Approuvé (visible sur le site)",
      type: "boolean",
      initialValue: false,
      description: "Active cette case puis clique sur Publish pour afficher l’avis sur la fiche produit.",
    }),
    defineField({
      name: "locale",
      title: "Langue",
      type: "string",
      initialValue: "en",
      options: {
        list: [
          { title: "English", value: "en" },
          { title: "Français", value: "fr" },
          { title: "Deutsch", value: "de" },
        ],
      },
    }),
    defineField({
      name: "createdAt",
      title: "Date",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      author: "author",
      rating: "rating",
      productName: "productName",
      productSlug: "productSlug",
      approved: "approved",
      verifiedPurchase: "verifiedPurchase",
    },
    prepare({ author, rating, productName, productSlug, approved, verifiedPurchase }) {
      const stars = typeof rating === "number" && rating >= 1 && rating <= 5 ? "★".repeat(rating) : "★★★★★";
      const status = approved ? "Publié" : "En attente";
      const verified = verifiedPurchase ? " · Achat vérifié" : "";
      return {
        title: `${stars} · ${author || "Client"} (${status})`,
        subtitle: `${productName || productSlug || "Produit"}${verified}`,
      };
    },
  },
});
