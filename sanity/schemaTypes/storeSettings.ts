import { defineField, defineType } from "sanity";
import { ShippingAmountInput } from "../components/ShippingAmountInput";

export const storeSettingsType = defineType({
  name: "storeSettings",
  title: "Livraison & Frais de port",
  type: "document",
  groups: [
    { name: "us", title: "États-Unis & International ($ USD)", default: true },
    { name: "eu", title: "Europe (€ EUR)" },
  ],
  fields: [
    defineField({
      name: "usdFlatCents",
      title: "Frais de port US / International ($ USD)",
      type: "number",
      group: "us",
      initialValue: 490,
      description: "Tarif de livraison standard en $ USD (mettre 0 pour offrir la livraison partout).",
      validation: (Rule) => Rule.required().min(0).integer(),
      options: {
        currencySymbol: "$",
        presets: [
          { label: "Gratuit", cents: 0 },
          { label: "$4.90", cents: 490 },
          { label: "$7.90", cents: 790 },
          { label: "$9.90", cents: 990 },
        ],
      } as Record<string, unknown>,
      components: { input: ShippingAmountInput },
    }),
    defineField({
      name: "usdFreeFromCents",
      title: "Livraison gratuite US dès ($ USD)",
      type: "number",
      group: "us",
      initialValue: 8000,
      description: "Montant du panier en $ USD pour débloquer la livraison gratuite (mettre 0 pour désactiver le seuil).",
      validation: (Rule) => Rule.required().min(0).integer(),
      options: {
        currencySymbol: "$",
        presets: [
          { label: "Désactivé", cents: 0 },
          { label: "$60", cents: 6000 },
          { label: "$80", cents: 8000 },
          { label: "$100", cents: 10000 },
        ],
      } as Record<string, unknown>,
      components: { input: ShippingAmountInput },
    }),
    defineField({
      name: "eurFlatCents",
      title: "Frais de port Europe (€ EUR)",
      type: "number",
      group: "eu",
      initialValue: 490,
      description: "Tarif de livraison standard en € EUR (mettre 0 pour offrir la livraison partout).",
      validation: (Rule) => Rule.required().min(0).integer(),
      options: {
        currencySymbol: "€",
        presets: [
          { label: "Gratuit", cents: 0 },
          { label: "4,90 €", cents: 490 },
          { label: "6,90 €", cents: 690 },
          { label: "9,90 €", cents: 990 },
        ],
      } as Record<string, unknown>,
      components: { input: ShippingAmountInput },
    }),
    defineField({
      name: "eurFreeFromCents",
      title: "Livraison gratuite Europe dès (€ EUR)",
      type: "number",
      group: "eu",
      initialValue: 8000,
      description: "Montant du panier en € EUR pour débloquer la livraison gratuite (mettre 0 pour désactiver le seuil).",
      validation: (Rule) => Rule.required().min(0).integer(),
      options: {
        currencySymbol: "€",
        presets: [
          { label: "Désactivé", cents: 0 },
          { label: "60 €", cents: 6000 },
          { label: "80 €", cents: 8000 },
          { label: "100 €", cents: 10000 },
        ],
      } as Record<string, unknown>,
      components: { input: ShippingAmountInput },
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Livraison & Frais de port",
        subtitle: "Paramètres US ($ USD) et Europe (€ EUR)",
      };
    },
  },
});
