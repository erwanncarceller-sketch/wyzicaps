export type Universe = "lol" | "valorant";
export type ProductCategory = "sets" | "touches-uniques" | "tableaux";
export type ArtKind = "set" | "keycap" | "spacebar" | "numpad" | "tableau";
export type ArtMotif = "poro" | "hex" | "blade" | "spike" | "arrow" | "chevron";

export type ProductMedia = {
  readonly kind?: "image" | "video";
  readonly src: string;
  readonly label: string;
  readonly width: number;
  readonly height: number;
  readonly poster?: string;
};

export type ProductPhoto = ProductMedia;

export type ProductVariant = {
  readonly id: string;
  readonly label: string;
  readonly keyCount?: number;
  readonly priceCents: number;
  readonly layout?: string;
  readonly includes: readonly string[];
  readonly media?: readonly ProductMedia[];
};

export type Product = {
  readonly slug: string;
  readonly name: string;
  readonly universe: Universe;
  readonly category: ProductCategory;
  readonly figure: string;
  readonly scene?: string;
  readonly tagline: string;
  readonly description: string[];
  readonly priceCents: number;
  readonly badge?: "Nouveau" | "Édition limitée";
  readonly material: string;
  readonly profile?: "Cherry" | "OEM" | "XDA" | "SA" | "MT3";
  readonly layout?: string;
  readonly compatibility: string;
  readonly includes: readonly string[];
  readonly photo?: string;
  readonly photos?: readonly ProductPhoto[];
  readonly variants?: readonly ProductVariant[];
  readonly sharedMedia?: readonly ProductMedia[];
  readonly art: {
    kind: ArtKind;
    colors: readonly [string, string, string];
    mods?: string;
    accent?: boolean | "escape";
    motif?: ArtMotif;
    label?: string;
  };
  readonly featured?: boolean;
};

export type UniverseInfo = {
  readonly id: Universe;
  readonly name: string;
  readonly route: string;
  readonly tagline: string;
  readonly blurb: string;
  readonly figureLabel: string;
};

export const UNIVERSES: readonly UniverseInfo[] = [
  {
    id: "lol",
    name: "League of Legends",
    route: "/league-of-legends",
    tagline: "Des touches dignes de la Faille.",
    blurb: "Jeux de touches inspirés des champions de League of Legends.",
    figureLabel: "Champion",
  },
  {
    id: "valorant",
    name: "Valorant",
    route: "/valorant",
    tagline: "Des touches taillées pour le clutch.",
    blurb: "Des keycaps inspirées des agents de Valorant.",
    figureLabel: "Agent",
  },
];

export const CATEGORIES: readonly { id: ProductCategory; label: string; blurb: string }[] = [
  {
    id: "sets",
    label: "Jeux de touches",
    blurb: "Des packs de 12, 14 ou 30 touches illustrées aux couleurs d’un personnage, compatibles ISO-FR et ANSI.",
  },
  {
    id: "touches-uniques",
    label: "Touches uniques",
    blurb: "Une seule touche pour une seule signature : Échap, Entrée ou barre d’espace.",
  },
];

export function getUniverse(id: Universe): UniverseInfo {
  const universe = UNIVERSES.find((item) => item.id === id);
  if (!universe) throw new Error(`Univers inconnu : ${id}`);
  return universe;
}

export function getVariant(product: Product, variantId?: string): ProductVariant | undefined {
  if (!product.variants || product.variants.length === 0) return undefined;
  return (variantId ? product.variants.find((variant) => variant.id === variantId) : undefined) ?? product.variants[0];
}

export function getVariantMedia(product: Product, variant?: ProductVariant): readonly ProductMedia[] {
  const base = variant?.media && variant.media.length > 0 ? variant.media : (product.photos ?? []);
  const shared = product.sharedMedia ?? [];
  const seen = new Set<string>();
  const combined: ProductMedia[] = [];
  for (const item of [...base, ...shared]) {
    if (seen.has(item.src)) continue;
    seen.add(item.src);
    combined.push(item);
  }
  return combined;
}

export function getVariantPhoto(product: Product, variant?: ProductVariant): string | undefined {
  const firstImage = getVariantMedia(product, variant).find((item) => item.kind !== "video");
  return firstImage?.src ?? product.photo;
}

export function getMinPriceCents(product: Product): number {
  if (!product.variants || product.variants.length === 0) return product.priceCents;
  return Math.min(...product.variants.map((variant) => variant.priceCents));
}

export function getLinePriceCents(product: Product, variantId?: string): number {
  return getVariant(product, variantId)?.priceCents ?? product.priceCents;
}

const eurFormatter = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });
const usdFormatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function formatPrice(cents: number, currency?: string): string {
  const formatter = currency?.toUpperCase() === "USD" ? usdFormatter : eurFormatter;
  return formatter.format(cents / 100);
}

export function getProductCardPrice(product: Product): string {
  const min = getMinPriceCents(product);
  const distinctPrices = new Set(product.variants?.map((variant) => variant.priceCents) ?? [product.priceCents]);
  return distinctPrices.size > 1 ? `Dès ${formatPrice(min)}` : formatPrice(min);
}

export type ShippingRule = {
  readonly flatCents: number;
  readonly freeFromCents: number;
};

export type ShippingConfig = {
  readonly USD: ShippingRule;
  readonly EUR: ShippingRule;
};

export const SHIPPING = { freeFromCents: 8000, flatCents: 490 } as const;

export const DEFAULT_SHIPPING_CONFIG: ShippingConfig = {
  USD: { flatCents: SHIPPING.flatCents, freeFromCents: SHIPPING.freeFromCents },
  EUR: { flatCents: SHIPPING.flatCents, freeFromCents: SHIPPING.freeFromCents },
};

export function computeShippingCents(subtotalCents: number, rule: ShippingRule): number {
  if (rule.flatCents <= 0) return 0;
  if (rule.freeFromCents > 0 && subtotalCents >= rule.freeFromCents) return 0;
  return rule.flatCents;
}
