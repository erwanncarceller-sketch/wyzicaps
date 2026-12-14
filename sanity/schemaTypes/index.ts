import type { SchemaTypeDefinition, Template } from "sanity";
import { orderType } from "./order";
import { productType } from "./product";
import { reviewType } from "./review";
import { storeSettingsType } from "./storeSettings";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [productType, orderType, reviewType, storeSettingsType],
};

export const productTemplates: Template[] = [
  {
    id: "product-lol",
    title: "Produit League of Legends",
    schemaType: "product",
    value: {
      universe: "lol",
      category: "sets",
      inStock: true,
      featured: false,
      order: 100,
      profile: "OEM",
      material: "PBT sublimation (dye-sub), 1,5 mm",
      compatibility: "Switches à tige MX (Cherry MX, Gateron, Kailh). Non compatible Topre / Alps.",
      variants: [{ _type: "packVariant", id: "14-touches", keyCount: 14, priceCents: 4500 }],
      art: { kind: "set", colors: ["#141D2E", "#F4EFE6", "#C89B3C"], mods: "#1E2A42", accent: "escape" },
    },
  },
  {
    id: "product-valorant",
    title: "Produit Valorant",
    schemaType: "product",
    value: {
      universe: "valorant",
      category: "sets",
      inStock: true,
      featured: false,
      order: 100,
      profile: "Cherry",
      material: "PBT sublimation (dye-sub), 1,5 mm",
      compatibility: "Switches à tige MX (Cherry MX, Gateron, Kailh). Non compatible Topre / Alps.",
      variants: [{ _type: "packVariant", id: "14-touches", keyCount: 14, priceCents: 4500 }],
      art: { kind: "set", colors: ["#1B1F2A", "#F6F7F9", "#FF4655"], mods: "#262B3A", accent: "escape" },
    },
  },
];
