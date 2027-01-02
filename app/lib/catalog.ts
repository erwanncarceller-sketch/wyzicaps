import { cache } from "react";
import type { ProductCopy } from "@/content/product-translations";
import { PRODUCT_TRANSLATIONS } from "@/content/product-translations";
import {
  DEFAULT_PRICING_CONFIG,
  DEFAULT_SHIPPING_CONFIG,
  PRODUCTS,
  type ArtKind,
  type PricingConfig,
  type Product,
  type ProductCategory,
  type ProductMedia,
  type ProductVariant,
  type ShippingConfig,
  type Universe
} from "@/content/products";
import { client } from "@/sanity/lib/client";
import {
  DEFAULT_GA4_ID,
  DEFAULT_GOOGLE_ADS_ID,
  DEFAULT_GOOGLE_ADS_PURCHASE_LABEL,
  DEFAULT_GTM_ID,
  DEFAULT_META_PIXEL_ID,
  sanitizeConversionLabel,
  sanitizeGa4Id,
  sanitizeGoogleAdsId,
  sanitizeGtmId,
  sanitizeMetaPixelId,
  type TrackingConfig,
} from "@/lib/tracking";

type SanityLocalizedText = { en?: string; fr?: string; de?: string };
type SanityLocalizedParagraphs = { en?: string[]; fr?: string[]; de?: string[] };
type SanityAssetRef = {
  url?: string;
  metadata?: { dimensions?: { width?: number; height?: number } };
};
type SanityVariantRow = {
  id?: string;
  keyCount?: number;
  priceCents?: number;
  usdPriceCents?: number;
  compareAtPriceCents?: number;
  usdCompareAtPriceCents?: number;
  keyboardImage?: { asset?: SanityAssetRef };
  detailsImage?: { asset?: SanityAssetRef };
  fallbackKbdSrc?: string;
  fallbackDetailsSrc?: string;
};
type SanityProductRow = {
  slug?: string;
  order?: number;
  universe?: Universe;
  category?: ProductCategory;
  figure?: string;
  scene?: string;
  featured?: boolean;
  inStock?: boolean;
  badge?: "Nouveau" | "Édition limitée";
  name?: SanityLocalizedText;
  tagline?: SanityLocalizedText;
  description?: SanityLocalizedParagraphs;
  material?: string;
  profile?: Product["profile"];
  compatibility?: string;
  variants?: SanityVariantRow[];
  sharedVideo?: { src?: string; poster?: string; width?: number; height?: number };
  art?: { kind?: ArtKind; colors?: string[]; mods?: string; accent?: string };
};

export type CatalogData = {
  products: readonly Product[];
  translations: Readonly<Record<string, { readonly en: ProductCopy; readonly de: ProductCopy }>>;
  source: "sanity" | "fallback";
};

const CATALOG_QUERY = `*[_type == "product"] | order(order asc) {
  "slug": slug.current,
  order,
  universe,
  category,
  figure,
  scene,
  featured,
  inStock,
  badge,
  name,
  tagline,
  description,
  material,
  profile,
  compatibility,
  variants[]{
    id,
    keyCount,
    priceCents,
    usdPriceCents,
    compareAtPriceCents,
    usdCompareAtPriceCents,
    fallbackKbdSrc,
    fallbackDetailsSrc,
    keyboardImage { asset->{ url, metadata { dimensions { width, height } } } },
    detailsImage { asset->{ url, metadata { dimensions { width, height } } } }
  },
  sharedVideo,
  art
}`;

function optimizeSanityImage(url: string | undefined, width: number, quality = 82): string | undefined {
  if (!url) return undefined;
  try {
    const parsed = new URL(url);
    if (parsed.hostname === "cdn.sanity.io") {
      parsed.searchParams.set("w", String(width));
      parsed.searchParams.set("auto", "format");
      parsed.searchParams.set("q", String(quality));
      return parsed.toString();
    }
  } catch {
    // URL relative locale conservée telle quelle.
  }
  return url;
}

function packIncludes(count: number, universe: Universe): readonly string[] {
  return [
    universe === "lol"
      ? `${count} touches illustrées (sorts, invocateur, barre d’espace et touches signatures)`
      : `${count} touches illustrées (capacités, armes, chibi et barre d’espace)`,
    "Compatible claviers mécaniques ISO-FR (AZERTY) et ANSI (QWERTY)",
    "1 extracteur de touches (keycap puller)",
    "Sachet de protection en tissu",
    "Clavier mécanique non inclus (keycaps seules)"
  ];
}

function resolvePackPricingFromGrid(
  keyCount: number | undefined,
  overrides: {
    priceCents?: number;
    usdPriceCents?: number;
    compareAtPriceCents?: number;
    usdCompareAtPriceCents?: number;
  },
  pricingConfig: PricingConfig
) {
  const isLarge = (keyCount ?? 14) >= 30;
  const eurRule = isLarge ? pricingConfig.EUR.largePack : pricingConfig.EUR.smallPack;
  const usdRule = isLarge ? pricingConfig.USD.largePack : pricingConfig.USD.smallPack;

  const isLegacyEur =
    typeof overrides.priceCents !== "number" ||
    (!isLarge && overrides.priceCents === 2900) ||
    (isLarge && overrides.priceCents === 4900);

  const priceCents = isLegacyEur ? eurRule.priceCents : overrides.priceCents!;
  const usdPriceCents =
    typeof overrides.usdPriceCents === "number" && overrides.usdPriceCents > 0
      ? overrides.usdPriceCents
      : isLegacyEur
        ? usdRule.priceCents
        : priceCents;

  const rawCompareEur =
    typeof overrides.compareAtPriceCents === "number"
      ? overrides.compareAtPriceCents
      : eurRule.compareAtCents;
  const compareAtPriceCents = rawCompareEur > priceCents ? rawCompareEur : undefined;

  const rawCompareUsd =
    typeof overrides.usdCompareAtPriceCents === "number"
      ? overrides.usdCompareAtPriceCents
      : usdRule.compareAtCents;
  const usdCompareAtPriceCents = rawCompareUsd > usdPriceCents ? rawCompareUsd : undefined;

  return {
    priceCents,
    usdPriceCents,
    ...(compareAtPriceCents ? { compareAtPriceCents } : {}),
    ...(usdCompareAtPriceCents ? { usdCompareAtPriceCents } : {}),
  };
}

const STATIC_BY_SLUG = new Map(PRODUCTS.map((p) => [p.slug, p]));

function mapSanityProduct(
  row: SanityProductRow,
  pricingConfig: PricingConfig
): { product: Product; translation: { en: ProductCopy; de: ProductCopy } } | null {
  const slug = row.slug?.trim();
  if (!slug || !row.universe) return null;

  const figure = row.figure?.trim() || slug;
  const universe: Universe = row.universe === "valorant" ? "valorant" : "lol";
  const category: ProductCategory = row.category === "touches-uniques" ? "touches-uniques" : "sets";

  const variants: ProductVariant[] = (row.variants ?? []).map((v) => {
    const keyCount = v.keyCount ?? 14;
    const id = v.keyCount ? `${v.keyCount}-touches` : (v.id || "14-touches");
    const resolvedPrices = resolvePackPricingFromGrid(keyCount, v, pricingConfig);
    const staticProd = STATIC_BY_SLUG.get(slug);
    const staticVar = staticProd?.variants?.find((sv) => sv.id === id) ?? staticProd?.variants?.[0];
    const staticImgs = (staticVar?.media ?? staticProd?.photos ?? []).filter((m) => m.kind !== "video");
    const kbdUrl = optimizeSanityImage(v.keyboardImage?.asset?.url, 1080) ?? v.fallbackKbdSrc ?? staticImgs[0]?.src;
    const detUrl = optimizeSanityImage(v.detailsImage?.asset?.url, 1080) ?? v.fallbackDetailsSrc ?? staticImgs[1]?.src;
    const kbdDims = v.keyboardImage?.asset?.metadata?.dimensions;
    const detDims = v.detailsImage?.asset?.metadata?.dimensions;

    const media: ProductMedia[] = [];
    if (kbdUrl) {
      media.push({
        src: kbdUrl,
        label: `Clavier complet (${keyCount} touches)`,
        width: kbdDims?.width ?? 1024,
        height: kbdDims?.height ?? 768
      });
    }
    if (detUrl) {
      media.push({
        src: detUrl,
        label: `Détail des ${keyCount} touches`,
        width: detDims?.width ?? 794,
        height: detDims?.height ?? 794
      });
    }

    return {
      id,
      label: `Pack ${keyCount} touches`,
      keyCount,
      ...resolvedPrices,
      layout: `${keyCount} touches · ISO-FR / ANSI`,
      includes: packIncludes(keyCount, universe),
      media
    };
  });

  const defaultVariant = variants[0];
  const defaultMedia = [...(defaultVariant?.media ?? [])];
  const sharedMedia: ProductMedia[] = [];
  if (row.sharedVideo?.src) {
    const videoItem: ProductMedia = {
      kind: "video",
      src: row.sharedVideo.src,
      poster: row.sharedVideo.poster ?? defaultMedia[0]?.src,
      label: "Vidéo du clavier (10 s)",
      width: row.sharedVideo.width ?? 1280,
      height: row.sharedVideo.height ?? 720
    };
    sharedMedia.push(videoItem);
    defaultMedia.push(videoItem);
  }

  const colors = row.art?.colors && row.art.colors.length >= 3
    ? ([row.art.colors[0], row.art.colors[1], row.art.colors[2]] as const)
    : (["#1C2538", "#F0E6D2", "#C8AA6E"] as const);

  const accentVal = row.art?.accent === "escape" ? "escape" : row.art?.accent === "true" ? true : undefined;

  const frName = row.name?.fr || row.name?.en || figure;
  const enName = row.name?.en || frName;
  const deName = row.name?.de || enName;

  const frTagline = row.tagline?.fr || row.tagline?.en || "";
  const enTagline = row.tagline?.en || frTagline;
  const deTagline = row.tagline?.de || enTagline;

  const frDesc = row.description?.fr?.length ? row.description.fr : row.description?.en ?? [frTagline];
  const enDesc = row.description?.en?.length ? row.description.en : frDesc;
  const deDesc = row.description?.de?.length ? row.description.de : enDesc;

  const defaultFallbackPrice = resolvePackPricingFromGrid(14, {}, pricingConfig);
  const product: Product = {
    slug,
    name: frName,
    universe,
    category,
    figure,
    ...(row.scene ? { scene: row.scene } : {}),
    tagline: frTagline,
    description: frDesc,
    priceCents: defaultVariant?.priceCents ?? defaultFallbackPrice.priceCents,
    usdPriceCents: defaultVariant?.usdPriceCents ?? defaultFallbackPrice.usdPriceCents,
    ...(defaultVariant?.compareAtPriceCents
      ? { compareAtPriceCents: defaultVariant.compareAtPriceCents }
      : !defaultVariant && defaultFallbackPrice.compareAtPriceCents
        ? { compareAtPriceCents: defaultFallbackPrice.compareAtPriceCents }
        : {}),
    ...(defaultVariant?.usdCompareAtPriceCents
      ? { usdCompareAtPriceCents: defaultVariant.usdCompareAtPriceCents }
      : !defaultVariant && defaultFallbackPrice.usdCompareAtPriceCents
        ? { usdCompareAtPriceCents: defaultFallbackPrice.usdCompareAtPriceCents }
        : {}),
    ...(row.badge ? { badge: row.badge } : {}),
    material: row.material || "PBT sublimation (dye-sub), 1,5 mm",
    ...(row.profile ? { profile: row.profile } : {}),
    layout: defaultVariant?.layout ?? "14 touches · ISO-FR / ANSI",
    compatibility: row.compatibility || "Switches à tige MX (Cherry MX, Gateron, Kailh). Non compatible Topre / Alps.",
    includes: defaultVariant?.includes ?? packIncludes(14, universe),
    ...(defaultMedia[0]?.src ? { photo: optimizeSanityImage(defaultMedia[0].src, 640, 78) ?? defaultMedia[0].src } : {}),
    ...(defaultMedia.length > 0 ? { photos: defaultMedia } : {}),
    ...(variants.length > 0 ? { variants } : {}),
    ...(sharedMedia.length > 0 ? { sharedMedia } : {}),
    art: {
      kind: row.art?.kind ?? "set",
      colors,
      ...(row.art?.mods ? { mods: row.art.mods } : {}),
      ...(accentVal !== undefined ? { accent: accentVal } : {})
    },
    ...(row.featured ? { featured: true } : {})
  };

  return {
    product,
    translation: {
      en: { name: enName, tagline: enTagline, description: enDesc },
      de: { name: deName, tagline: deTagline, description: deDesc }
    }
  };
}

function resolveStaticProduct(p: Product, pricingConfig: PricingConfig): Product {
  const variants = p.variants?.map((v) => ({
    ...v,
    ...resolvePackPricingFromGrid(v.keyCount, v, pricingConfig),
  }));
  const first = variants?.[0];
  const rootResolved = resolvePackPricingFromGrid(first?.keyCount ?? 14, { priceCents: p.priceCents }, pricingConfig);
  return {
    ...p,
    priceCents: first?.priceCents ?? rootResolved.priceCents,
    usdPriceCents: first?.usdPriceCents ?? rootResolved.usdPriceCents,
    ...(first?.compareAtPriceCents
      ? { compareAtPriceCents: first.compareAtPriceCents }
      : rootResolved.compareAtPriceCents
        ? { compareAtPriceCents: rootResolved.compareAtPriceCents }
        : {}),
    ...(first?.usdCompareAtPriceCents
      ? { usdCompareAtPriceCents: first.usdCompareAtPriceCents }
      : rootResolved.usdCompareAtPriceCents
        ? { usdCompareAtPriceCents: rootResolved.usdCompareAtPriceCents }
        : {}),
    ...(variants ? { variants } : {}),
  };
}

export const getCatalog = cache(async (): Promise<CatalogData> => {
  const pricingConfig = await getPricingConfig();
  try {
    const rows = await client
      .withConfig({ useCdn: true })
      .fetch<SanityProductRow[]>(
        CATALOG_QUERY,
        {},
        { next: { tags: ["products"], revalidate: 300 } }
      );
    if (Array.isArray(rows) && rows.length > 0) {
      const products: Product[] = [];
      const translations: Record<string, { en: ProductCopy; de: ProductCopy }> = {};
      const sanitySlugs = new Set<string>();
      for (const row of rows) {
        const slug = row.slug?.trim();
        if (slug) sanitySlugs.add(slug);
        if (row.inStock === false) continue;
        const mapped = mapSanityProduct(row, pricingConfig);
        if (mapped) {
          products.push(mapped.product);
          translations[mapped.product.slug] = mapped.translation;
        }
      }
      for (const p of PRODUCTS) {
        if (sanitySlugs.has(p.slug)) continue;
        products.push(resolveStaticProduct(p, pricingConfig));
        const tr = PRODUCT_TRANSLATIONS[p.slug];
        if (tr) translations[p.slug] = tr;
      }
      if (products.length > 0) {
        return { products, translations, source: "sanity" };
      }
    }
  } catch (err) {
    console.warn("[Sanity] Fallback to static catalog:", err instanceof Error ? err.message : err);
  }
  const fallbackProducts: Product[] = PRODUCTS.map((p) => resolveStaticProduct(p, pricingConfig));
  return { products: fallbackProducts, translations: PRODUCT_TRANSLATIONS, source: "fallback" };
});

export function toClientCatalog(catalog: CatalogData): CatalogData {
  const products: Product[] = catalog.products.map((p) => {
    const slimPhoto = optimizeSanityImage(p.photo, 640, 78);
    const slimVariants = p.variants?.map((v) => {
      const firstImg = v.media?.find((m) => m.kind !== "video");
      const slimSrc = firstImg ? optimizeSanityImage(firstImg.src, 640, 78) ?? firstImg.src : undefined;
      return {
        id: v.id,
        label: v.label,
        ...(v.keyCount ? { keyCount: v.keyCount } : {}),
        priceCents: v.priceCents,
        ...(typeof v.usdPriceCents === "number" ? { usdPriceCents: v.usdPriceCents } : {}),
        ...(typeof v.compareAtPriceCents === "number" ? { compareAtPriceCents: v.compareAtPriceCents } : {}),
        ...(typeof v.usdCompareAtPriceCents === "number" ? { usdCompareAtPriceCents: v.usdCompareAtPriceCents } : {}),
        includes: [],
        ...(firstImg && slimSrc ? { media: [{ ...firstImg, src: slimSrc }] } : {}),
      };
    });
    return {
      ...p,
      description: [],
      includes: [],
      material: "",
      compatibility: "",
      ...(slimPhoto ? { photo: slimPhoto } : {}),
      photos: undefined,
      sharedMedia: undefined,
      ...(slimVariants ? { variants: slimVariants } : {}),
    };
  });

  const translations: Record<string, { en: ProductCopy; de: ProductCopy }> = {};
  for (const [slug, tr] of Object.entries(catalog.translations)) {
    translations[slug] = {
      en: { name: tr.en.name, tagline: tr.en.tagline, description: [] },
      de: { name: tr.de.name, tagline: tr.de.tagline, description: [] },
    };
  }

  return { products, translations, source: catalog.source };
}

export async function getCatalogProducts(): Promise<readonly Product[]> {
  return (await getCatalog()).products;
}

export async function getCatalogProduct(slug: string): Promise<Product | undefined> {
  const { products } = await getCatalog();
  return products.find((p) => p.slug === slug);
}

export async function getCatalogByUniverse(universe: Universe): Promise<readonly Product[]> {
  const { products } = await getCatalog();
  return products.filter((p) => p.universe === universe);
}

type SanityPricingRow = {
  showCompareAtPrices?: boolean;
  usdSmallPriceCents?: number;
  usdSmallCompareAtCents?: number;
  usdLargePriceCents?: number;
  usdLargeCompareAtCents?: number;
  eurSmallPriceCents?: number;
  eurSmallCompareAtCents?: number;
  eurLargePriceCents?: number;
  eurLargeCompareAtCents?: number;
};

type SanityShippingRow = {
  usdFlatCents?: number;
  usdFreeFromCents?: number;
  eurFlatCents?: number;
  eurFreeFromCents?: number;
};

function sanitizeCents(value: unknown, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? Math.round(value) : fallback;
}

export const getPricingConfig = cache(async (): Promise<PricingConfig> => {
  try {
    const row = await client
      .withConfig({ useCdn: true })
      .fetch<SanityPricingRow | null>(
        `*[_type == "storeSettings" && _id == "storeSettings"][0]{ showCompareAtPrices, usdSmallPriceCents, usdSmallCompareAtCents, usdLargePriceCents, usdLargeCompareAtCents, eurSmallPriceCents, eurSmallCompareAtCents, eurLargePriceCents, eurLargeCompareAtCents }`,
        {},
        { next: { tags: ["products", "settings"], revalidate: 60 } }
      );
    if (row) {
      const showCompare = row.showCompareAtPrices === true;
      return {
        USD: {
          smallPack: {
            priceCents: sanitizeCents(row.usdSmallPriceCents, DEFAULT_PRICING_CONFIG.USD.smallPack.priceCents),
            compareAtCents: showCompare
              ? sanitizeCents(row.usdSmallCompareAtCents, DEFAULT_PRICING_CONFIG.USD.smallPack.compareAtCents)
              : 0,
          },
          largePack: {
            priceCents: sanitizeCents(row.usdLargePriceCents, DEFAULT_PRICING_CONFIG.USD.largePack.priceCents),
            compareAtCents: showCompare
              ? sanitizeCents(row.usdLargeCompareAtCents, DEFAULT_PRICING_CONFIG.USD.largePack.compareAtCents)
              : 0,
          },
        },
        EUR: {
          smallPack: {
            priceCents: sanitizeCents(row.eurSmallPriceCents, DEFAULT_PRICING_CONFIG.EUR.smallPack.priceCents),
            compareAtCents: showCompare
              ? sanitizeCents(row.eurSmallCompareAtCents, DEFAULT_PRICING_CONFIG.EUR.smallPack.compareAtCents)
              : 0,
          },
          largePack: {
            priceCents: sanitizeCents(row.eurLargePriceCents, DEFAULT_PRICING_CONFIG.EUR.largePack.priceCents),
            compareAtCents: showCompare
              ? sanitizeCents(row.eurLargeCompareAtCents, DEFAULT_PRICING_CONFIG.EUR.largePack.compareAtCents)
              : 0,
          },
        },
      };
    }
  } catch (err) {
    console.warn("[Sanity] Pricing settings fallback:", err instanceof Error ? err.message : err);
  }
  return DEFAULT_PRICING_CONFIG;
});

export const getShippingConfig = cache(async (): Promise<ShippingConfig> => {
  try {
    const row = await client
      .withConfig({ useCdn: true })
      .fetch<SanityShippingRow | null>(
        `*[_type == "storeSettings" && _id == "storeSettings"][0]{ usdFlatCents, usdFreeFromCents, eurFlatCents, eurFreeFromCents }`,
        {},
        { next: { tags: ["products", "settings"], revalidate: 60 } }
      );
    if (row) {
      return {
        USD: {
          flatCents: sanitizeCents(row.usdFlatCents, DEFAULT_SHIPPING_CONFIG.USD.flatCents),
          freeFromCents: sanitizeCents(row.usdFreeFromCents, DEFAULT_SHIPPING_CONFIG.USD.freeFromCents),
        },
        EUR: {
          flatCents: sanitizeCents(row.eurFlatCents, DEFAULT_SHIPPING_CONFIG.EUR.flatCents),
          freeFromCents: sanitizeCents(row.eurFreeFromCents, DEFAULT_SHIPPING_CONFIG.EUR.freeFromCents),
        },
      };
    }
  } catch (err) {
    console.warn("[Sanity] Shipping settings fallback:", err instanceof Error ? err.message : err);
  }
  return DEFAULT_SHIPPING_CONFIG;
});

type SanityTrackingRow = {
  gtmId?: string;
  googleAdsId?: string;
  googleAdsPurchaseLabel?: string;
  ga4Id?: string;
  metaPixelId?: string;
};

export const getTrackingConfig = cache(async (): Promise<TrackingConfig> => {
  let row: SanityTrackingRow | null = null;
  try {
    row = await client
      .withConfig({ useCdn: true })
      .fetch<SanityTrackingRow | null>(
        `*[_type == "storeSettings" && _id == "storeSettings"][0]{ gtmId, googleAdsId, googleAdsPurchaseLabel, ga4Id, metaPixelId }`,
        {},
        { next: { tags: ["products", "settings"], revalidate: 60 } }
      );
  } catch (err) {
    console.warn("[Sanity] Tracking settings fallback:", err instanceof Error ? err.message : err);
  }

  const gtmId = sanitizeGtmId(row?.gtmId || process.env.NEXT_PUBLIC_GTM_ID || DEFAULT_GTM_ID);
  const googleAdsId = sanitizeGoogleAdsId(
    row?.googleAdsId || process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || DEFAULT_GOOGLE_ADS_ID
  );
  const googleAdsPurchaseLabel = sanitizeConversionLabel(
    row?.googleAdsPurchaseLabel ||
      process.env.NEXT_PUBLIC_GOOGLE_ADS_PURCHASE_LABEL ||
      DEFAULT_GOOGLE_ADS_PURCHASE_LABEL
  );
  const ga4Id = sanitizeGa4Id(row?.ga4Id || process.env.NEXT_PUBLIC_GA4_ID || DEFAULT_GA4_ID);
  const metaPixelId = sanitizeMetaPixelId(
    row?.metaPixelId || process.env.NEXT_PUBLIC_META_PIXEL_ID || DEFAULT_META_PIXEL_ID
  );

  return {
    ...(gtmId ? { gtmId } : {}),
    ...(googleAdsId ? { googleAdsId } : {}),
    ...(googleAdsPurchaseLabel ? { googleAdsPurchaseLabel } : {}),
    ...(ga4Id ? { ga4Id } : {}),
    ...(metaPixelId ? { metaPixelId } : {}),
  };
});
