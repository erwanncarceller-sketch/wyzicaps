import { defineArrayMember, defineField, defineType } from "sanity";
import { PriceEurosInput } from "../components/PriceEurosInput";
import { ShippingAmountInput } from "../components/ShippingAmountInput";

export const productType = defineType({
  name: "product",
  title: "Produit",
  type: "document",
  groups: [
    { name: "general", title: "1. Essentiel", default: true },
    { name: "packs", title: "2. Packs & Photos" },
    { name: "content", title: "3. Textes & Langues" },
    { name: "specs", title: "4. Technique" },
  ],
  fieldsets: [
    {
      name: "universeBlock",
      title: "Univers & Personnage",
      options: { columns: 2 },
    },
    {
      name: "displayBlock",
      title: "Publication & Affichage",
      options: { columns: 2 },
    },
    {
      name: "specsBlock",
      title: "Caractéristiques",
      options: { columns: 2 },
    },
  ],
  fields: [
    // --- TAB 1 : ESSENTIEL ---
    defineField({
      name: "name",
      title: "Nom du produit",
      group: ["general", "content"],
      type: "object",
      fields: [
        defineField({
          name: "en",
          title: "Anglais (langue principale)",
          type: "string",
          validation: (r) => r.required(),
        }),
        defineField({
          name: "fr",
          title: "Français (optionnel)",
          description: "Laisse vide pour reprendre le nom anglais.",
          type: "string",
        }),
        defineField({
          name: "de",
          title: "Allemand (optionnel)",
          description: "Laisse vide pour reprendre le nom anglais.",
          type: "string",
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL du produit (slug)",
      description: "Adresse de la fiche (ex. epee-des-darkin). Clique sur « Generate » après avoir saisi le nom.",
      group: "general",
      type: "slug",
      options: { source: "name.en", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "universe",
      title: "Univers",
      group: "general",
      fieldset: "universeBlock",
      type: "string",
      options: {
        list: [
          { title: "League of Legends", value: "lol" },
          { title: "Valorant", value: "valorant" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "figure",
      title: "Champion / Agent",
      description: "Identifiant du personnage (ex. Ahri, Jinx, LeeSin, Jett, Reyna). Optionnel.",
      group: "general",
      fieldset: "universeBlock",
      type: "string",
    }),
    defineField({
      name: "scene",
      title: "Carte Valorant (fond)",
      group: "general",
      type: "string",
      hidden: ({ document }) => document?.universe !== "valorant",
      options: {
        list: [
          "Abyss",
          "Ascent",
          "Bind",
          "Breeze",
          "Fracture",
          "Haven",
          "Icebox",
          "Lotus",
          "Pearl",
          "Split",
          "Sunset",
        ],
      },
    }),
    defineField({
      name: "inStock",
      title: "Visible en boutique (En stock)",
      description: "Décoche pour masquer le produit sans le supprimer.",
      group: "general",
      fieldset: "displayBlock",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "featured",
      title: "À la une (Page d’accueil)",
      description: "Affiche ce produit dans la sélection de la page d’accueil.",
      group: "general",
      fieldset: "displayBlock",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "Ordre d’affichage",
      description: "1 = tout premier, 100 = fin de liste.",
      group: "general",
      fieldset: "displayBlock",
      type: "number",
      initialValue: 100,
    }),
    defineField({
      name: "badge",
      title: "Badge (optionnel)",
      group: "general",
      fieldset: "displayBlock",
      type: "string",
      options: {
        list: [
          { title: "Nouveau", value: "Nouveau" },
          { title: "Édition limitée", value: "Édition limitée" },
        ],
      },
    }),

    // --- TAB 2 : PACKS & PHOTOS ---
    defineField({
      name: "variants",
      title: "Packs disponibles (12 / 14 / 30 touches)",
      description: "Photo 1 = clavier complet (affiché en premier). Photo 2 = planche des touches.",
      group: "packs",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "packVariant",
          fieldsets: [
            { name: "formatRow", title: "Format & Prix", options: { columns: 2 } },
            { name: "photosRow", title: "Photos du pack", options: { columns: 2 } },
          ],
          fields: [
            defineField({
              name: "id",
              title: "Identifiant",
              type: "string",
              initialValue: "14-touches",
              hidden: true,
            }),
            defineField({
              name: "keyCount",
              title: "Format",
              fieldset: "formatRow",
              type: "number",
              initialValue: 14,
              options: {
                list: [
                  { title: "12 touches", value: 12 },
                  { title: "14 touches", value: 14 },
                  { title: "30 touches", value: 30 },
                ],
                layout: "radio",
                direction: "horizontal",
              },
              validation: (r) => r.required().integer().positive(),
            }),
            defineField({
              name: "priceCents",
              title: "Prix Europe (€)",
              fieldset: "formatRow",
              type: "number",
              initialValue: 4500,
              components: { input: PriceEurosInput },
              validation: (r) => r.required().integer().positive(),
            }),
            defineField({
              name: "usdPriceCents",
              title: "Prix US ($ USD — optionnel)",
              fieldset: "formatRow",
              type: "number",
              options: {
                currencySymbol: "$",
                presets: [
                  { label: "$45", cents: 4500 },
                  { label: "$60", cents: 6000 },
                ],
              } as Record<string, unknown>,
              components: { input: ShippingAmountInput },
            }),
            defineField({
              name: "compareAtPriceCents",
              title: "Prix barré Europe (€ — optionnel)",
              fieldset: "formatRow",
              type: "number",
              options: {
                currencySymbol: "€",
                presets: [
                  { label: "Aucun", cents: 0 },
                  { label: "60 €", cents: 6000 },
                ],
              } as Record<string, unknown>,
              components: { input: ShippingAmountInput },
            }),
            defineField({
              name: "usdCompareAtPriceCents",
              title: "Prix barré US ($ — optionnel)",
              fieldset: "formatRow",
              type: "number",
              options: {
                currencySymbol: "$",
                presets: [
                  { label: "Aucun", cents: 0 },
                  { label: "$60", cents: 6000 },
                ],
              } as Record<string, unknown>,
              components: { input: ShippingAmountInput },
            }),
            defineField({
              name: "keyboardImage",
              title: "Photo 1 — Clavier complet",
              fieldset: "photosRow",
              type: "image",
              options: { hotspot: false },
            }),
            defineField({
              name: "detailsImage",
              title: "Photo 2 — Planche des touches",
              fieldset: "photosRow",
              type: "image",
              options: { hotspot: false },
            }),
            defineField({
              name: "fallbackKbdSrc",
              title: "Chemin local repli (clavier)",
              type: "string",
              hidden: true,
            }),
            defineField({
              name: "fallbackDetailsSrc",
              title: "Chemin local repli (détail)",
              type: "string",
              hidden: true,
            }),
          ],
          preview: {
            select: {
              keyCount: "keyCount",
              priceCents: "priceCents",
              media: "keyboardImage",
              hasKbd: "keyboardImage.asset._ref",
              hasDet: "detailsImage.asset._ref",
              fallbackKbd: "fallbackKbdSrc",
              fallbackDet: "fallbackDetailsSrc",
            },
            prepare({ keyCount, priceCents, media, hasKbd, hasDet, fallbackKbd, fallbackDet }) {
              const euros = typeof priceCents === "number" ? (priceCents / 100).toFixed(2) : "—";
              const photoCount = (hasKbd || fallbackKbd ? 1 : 0) + (hasDet || fallbackDet ? 1 : 0);
              const photoStatus = `${photoCount}/2 photos${photoCount < 2 ? " ⚠" : ""}`;
              return {
                title: keyCount ? `Pack ${keyCount} touches` : "Pack",
                subtitle: `${euros} € · ${photoStatus}`,
                media,
              };
            },
          },
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "sharedVideo",
      title: "Vidéo produit (optionnel)",
      group: "packs",
      type: "object",
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({ name: "src", title: "Chemin vidéo", type: "string" }),
        defineField({ name: "poster", title: "Poster", type: "string" }),
        defineField({ name: "width", title: "Largeur", type: "number" }),
        defineField({ name: "height", title: "Hauteur", type: "number" }),
      ],
    }),

    // --- TAB 3 : TEXTES & LANGUES ---
    defineField({
      name: "tagline",
      title: "Accroche courte (affichée sur les cartes)",
      group: "content",
      type: "object",
      fields: [
        defineField({
          name: "en",
          title: "Anglais (langue principale)",
          type: "string",
          validation: (r) => r.required(),
        }),
        defineField({
          name: "fr",
          title: "Français (optionnel)",
          description: "Laisse vide pour reprendre l’accroche anglaise.",
          type: "string",
        }),
        defineField({
          name: "de",
          title: "Allemand (optionnel)",
          description: "Laisse vide pour reprendre l’accroche anglaise.",
          type: "string",
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description détaillée (fiche produit)",
      group: "content",
      type: "object",
      fields: [
        defineField({
          name: "en",
          title: "Anglais (langue principale)",
          type: "array",
          of: [defineArrayMember({ type: "text", rows: 3 })],
          validation: (r) => r.required().min(1),
        }),
        defineField({
          name: "fr",
          title: "Français (optionnel)",
          type: "array",
          of: [defineArrayMember({ type: "text", rows: 3 })],
        }),
        defineField({
          name: "de",
          title: "Allemand (optionnel)",
          type: "array",
          of: [defineArrayMember({ type: "text", rows: 3 })],
        }),
      ],
    }),

    // --- TAB 4 : TECHNIQUE ---
    defineField({
      name: "category",
      title: "Catégorie",
      group: "specs",
      fieldset: "specsBlock",
      type: "string",
      initialValue: "sets",
      options: {
        list: [
          { title: "Jeux de touches", value: "sets" },
          { title: "Touches uniques", value: "touches-uniques" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "profile",
      title: "Profil",
      group: "specs",
      fieldset: "specsBlock",
      type: "string",
      initialValue: "OEM",
      options: {
        list: ["Cherry", "OEM", "XDA", "SA", "MT3"],
      },
    }),
    defineField({
      name: "material",
      title: "Matière",
      group: "specs",
      type: "string",
      initialValue: "PBT sublimation (dye-sub), 1,5 mm",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "compatibility",
      title: "Compatibilité",
      group: "specs",
      type: "string",
      initialValue: "Switches à tige MX (Cherry MX, Gateron, Kailh). Non compatible Topre / Alps.",
    }),
    defineField({
      name: "art",
      title: "Couleurs de repli & lueur (avancé)",
      group: "specs",
      type: "object",
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({ name: "kind", title: "Type", type: "string", initialValue: "set" }),
        defineField({
          name: "colors",
          title: "Couleurs [fond, légende, lueur]",
          type: "array",
          of: [defineArrayMember({ type: "string" })],
        }),
        defineField({ name: "mods", title: "Couleur modificateurs", type: "string" }),
        defineField({ name: "accent", title: "Accent Échap/Entrée", type: "string" }),
      ],
    }),
  ],
  orderings: [
    { title: "Ordre d’affichage (1 → 99)", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
    {
      title: "À la une d’abord",
      name: "featuredFirst",
      by: [
        { field: "featured", direction: "desc" },
        { field: "order", direction: "asc" },
      ],
    },
    { title: "Nom (A → Z)", name: "nameAsc", by: [{ field: "name.en", direction: "asc" }] },
    {
      title: "Univers puis ordre",
      name: "universeOrder",
      by: [
        { field: "universe", direction: "asc" },
        { field: "order", direction: "asc" },
      ],
    },
  ],
  preview: {
    select: {
      enName: "name.en",
      frName: "name.fr",
      universe: "universe",
      order: "order",
      featured: "featured",
      inStock: "inStock",
      figure: "figure",
      media: "variants.0.keyboardImage",
      v0Keys: "variants.0.keyCount",
      v1Keys: "variants.1.keyCount",
      v2Keys: "variants.2.keyCount",
      v0Price: "variants.0.priceCents",
    },
    prepare({
      enName,
      frName,
      universe,
      order,
      featured,
      inStock,
      figure,
      media,
      v0Keys,
      v1Keys,
      v2Keys,
      v0Price,
    }) {
      const packs = [v0Keys, v1Keys, v2Keys].filter((k): k is number => typeof k === "number").join("/");
      const price = typeof v0Price === "number" ? `${(v0Price / 100).toFixed(0)} €` : "—";
      return {
        title: `${featured ? "★ " : ""}${enName || frName || figure || "Nouveau produit"}`,
        subtitle: `${universe === "lol" ? "LoL" : "Valorant"} · #${order ?? "—"} · ${packs || "0"} touches · ${price}${inStock === false ? " · Hors stock" : ""}`,
        media,
      };
    },
  },
});
