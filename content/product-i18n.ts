import { CATEGORIES_COPY, DEFAULT_LOCALE, defaultCurrencyForLocale, formatLocalizedPrice, type Currency, type Locale } from "@/content/i18n";
import { resolveVariantPricing, type Product, type ProductMedia, type ProductVariant } from "@/content/product-helpers";
import type { ProductCopy } from "@/content/product-translations";

export type ProductTranslationsMap = Readonly<Record<string, { readonly en: ProductCopy; readonly de: ProductCopy }>>;

const FIGURE_LABELS: Record<Locale, Record<string, string>> = {
  en: { MasterYi: "Master Yi", LeeSin: "Lee Sin", AurelionSol: "Aurelion Sol", Chogath: "Cho’Gath", DrMundo: "Dr. Mundo", TahmKench: "Tahm Kench", XinZhao: "Xin Zhao", MonkeyKing: "Wukong", Velkoz: "Vel’Koz", TwistedFate: "Twisted Fate", Nunu: "Nunu & Willump", MissFortune: "Miss Fortune", Leblanc: "LeBlanc", KSante: "K’Sante", Khazix: "Kha’Zix", Kaisa: "Kai’Sa", JarvanIV: "Jarvan IV" },
  fr: { MasterYi: "Maître Yi", LeeSin: "Lee Sin", AurelionSol: "Aurelion Sol", Chogath: "Cho’Gath", DrMundo: "Dr. Mundo", TahmKench: "Tahm Kench", XinZhao: "Xin Zhao", MonkeyKing: "Wukong", Velkoz: "Vel’Koz", TwistedFate: "Twisted Fate", Nunu: "Nunu & Willump", MissFortune: "Miss Fortune", Leblanc: "LeBlanc", KSante: "K’Sante", Khazix: "Kha’Zix", Kaisa: "Kai’Sa", JarvanIV: "Jarvan IV" },
  de: { MasterYi: "Master Yi", LeeSin: "Lee Sin", AurelionSol: "Aurelion Sol", Chogath: "Cho’Gath", DrMundo: "Dr. Mundo", TahmKench: "Tahm Kench", XinZhao: "Xin Zhao", MonkeyKing: "Wukong", Velkoz: "Vel’Koz", TwistedFate: "Twisted Fate", Nunu: "Nunu & Willump", MissFortune: "Miss Fortune", Leblanc: "LeBlanc", KSante: "K’Sante", Khazix: "Kha’Zix", Kaisa: "Kai’Sa", JarvanIV: "Jarvan IV" },
};

export function figureDisplayName(figure: string, locale: Locale = DEFAULT_LOCALE): string {
  return FIGURE_LABELS[locale][figure] ?? figure;
}

const BADGE_MAP: Record<Locale, Record<NonNullable<Product["badge"]>, string>> = {
  en: { Nouveau: "New", "Édition limitée": "Limited edition" },
  fr: { Nouveau: "Nouveau", "Édition limitée": "Édition limitée" },
  de: { Nouveau: "Neu", "Édition limitée": "Limitierte Edition" },
};

export function localizeBadge(badge: Product["badge"], locale: Locale = DEFAULT_LOCALE): string | undefined {
  if (!badge) return undefined;
  return BADGE_MAP[locale][badge] ?? badge;
}

export function variantShortChip(variant: ProductVariant, locale: Locale = DEFAULT_LOCALE): string {
  if (!variant.keyCount) return variant.label;
  if (locale === "fr") return `${variant.keyCount}t`;
  if (locale === "de") return `${variant.keyCount}T`;
  return `${variant.keyCount}k`;
}

function localizePackLabel(keyCount: number, locale: Locale): string {
  if (locale === "fr") return `Pack ${keyCount} touches`;
  if (locale === "de") return `${keyCount}-Tasten-Pack`;
  return `${keyCount}-Key Pack`;
}

function localizeLayout(layout: string | undefined, keyCount: number | undefined, isPrint: boolean, locale: Locale): string | undefined {
  if (!layout || locale === "fr") return layout;
  if (isPrint) {
    if (locale === "en") {
      return layout
        .replace("toile coton 380 g/m²", "380 gsm cotton canvas")
        .replace("plaque aluminium brossé", "brushed aluminum plate");
    }
    return layout
      .replace("toile coton 380 g/m²", "380 g/m² Baumwoll-Leinwand")
      .replace("plaque aluminium brossé", "gebürstete Aluminiumplatte");
  }
  if (keyCount) {
    return locale === "de" ? `${keyCount} Tasten · ISO-DE / ANSI` : `${keyCount} keys · ISO / ANSI`;
  }
  return locale === "de" ? layout.replace("touches", "Tasten").replace("ISO-FR", "ISO-DE") : layout.replace("touches", "keys").replace("ISO-FR", "ISO");
}

function localizeMaterial(material: string, locale: Locale): string {
  if (locale === "fr") return material;
  if (locale === "en") {
    return material
      .replace("PBT sublimation (dye-sub), 1,5 mm", "Dye-sub PBT, 1.5 mm")
      .replace("PBT double-shot, 1,5 mm", "Double-shot PBT, 1.5 mm")
      .replace("ABS double-shot, 1,5 mm", "Double-shot ABS, 1.5 mm")
      .replace("Toile coton 380 g/m² sur châssis en pin, 2 cm", "380 gsm cotton canvas on 2 cm pine stretcher")
      .replace("Plaque d’aluminium 1 mm, impression haute définition", "1 mm aluminum plate, HD print");
  }
  return material
    .replace("PBT sublimation (dye-sub), 1,5 mm", "Dye-Sub PBT, 1,5 mm")
    .replace("PBT double-shot, 1,5 mm", "Double-Shot PBT, 1,5 mm")
    .replace("ABS double-shot, 1,5 mm", "Double-Shot ABS, 1,5 mm")
    .replace("Toile coton 380 g/m² sur châssis en pin, 2 cm", "380 g/m² Baumwoll-Leinwand auf 2-cm-Keilrahmen")
    .replace("Plaque d’aluminium 1 mm, impression haute définition", "1-mm-Aluminiumplatte, HD-Druck");
}

function localizeCompatibility(compat: string, locale: Locale): string {
  if (locale === "fr") return compat;
  if (locale === "en") {
    return compat
      .replace("Switches à tige MX (Cherry MX, Gateron, Kailh). Non compatible Topre / Alps.", "MX-stem switches (Cherry MX, Gateron, Kailh). Not compatible with Topre / Alps.")
      .replace("Prêt à accrocher : crochets et chevilles fournis.", "Ready to hang: wall hooks and anchors included.")
      .replace("Fixation magnétique adhésive, sans perçage.", "Adhesive magnetic mount, no drilling required.");
  }
  return compat
    .replace("Switches à tige MX (Cherry MX, Gateron, Kailh). Non compatible Topre / Alps.", "MX-Kreuz-Switches (Cherry MX, Gateron, Kailh). Nicht kompatibel mit Topre / Alps.")
    .replace("Prêt à accrocher : crochets et chevilles fournis.", "Aufhängfertig: Wandhaken und Dübel inklusive.")
    .replace("Fixation magnétique adhésive, sans perçage.", "Selbstklebende Magnethalterung, ganz ohne Bohren.");
}

function localizeIncludes(includes: readonly string[], keyCount: number | undefined, product: Product, locale: Locale): readonly string[] {
  if (locale === "fr") return includes;
  if (product.category === "tableaux") {
    if (locale === "en") {
      return includes.map((item) =>
        item
          .replace("1 toile tendue sur châssis", "1 stretched canvas on wooden frame")
          .replace("2 crochets et chevilles", "2 wall hooks and anchors")
          .replace("1 plaque métal", "1 brushed aluminum metal print")
          .replace("1 support magnétique adhésif", "1 adhesive magnetic wall mount")
          .replace("1 certificat d’édition", "1 edition certificate")
      );
    }
    return includes.map((item) =>
      item
        .replace("1 toile tendue sur châssis", "1 bespannte Leinwand auf Keilrahmen")
        .replace("2 crochets et chevilles", "2 Wandhaken und Dübel")
        .replace("1 plaque métal", "1 Aluminium-Wandbild")
        .replace("1 support magnétique adhésif", "1 selbstklebende Magnethalterung")
        .replace("1 certificat d’édition", "1 Editionszertifikat")
    );
  }
  const n = keyCount ?? 14;
  if (locale === "en") {
    return [
      product.universe === "lol"
        ? `${n} illustrated keycaps (abilities, Summoner Spells, spacebar & signature keys)`
        : `${n} illustrated keycaps (abilities, weapons, chibi & panoramic spacebar)`,
      "Compatible with ISO and ANSI mechanical keyboards",
      "1 keycap puller included",
      "Protective cloth storage pouch",
      "Mechanical keyboard not included (keycaps only)",
    ];
  }
  return [
    product.universe === "lol"
      ? `${n} illustrierte Keycaps (Fähigkeiten, Beschwörerzauber, Leertaste & Akzenttasten)`
      : `${n} illustrierte Keycaps (Fähigkeiten, Waffen, Chibi & Panorama-Leertaste)`,
    "Kompatibel mit mechanischen ISO-DE- (QWERTZ) & ANSI-Tastaturen (QWERTY)",
    "1 Tastenabzieher (Keycap Puller)",
    "Schutzbeutel aus Stoff",
    "Mechanische Tastatur nicht enthalten (nur Keycaps)",
  ];
}

function localizeMediaLabel(label: string, keyCount: number | undefined, locale: Locale): string {
  if (locale === "fr") return label;
  const nMatch = label.match(/\d+/);
  const n = keyCount ?? (nMatch ? Number(nMatch[0]) : undefined);
  if (label.startsWith("Clavier complet")) {
    if (locale === "en") return n ? `Full keyboard (${n} keys)` : "Full keyboard";
    return n ? `Komplette Tastatur (${n} Tasten)` : "Komplette Tastatur";
  }
  if (label.startsWith("Détail des")) {
    if (locale === "en") return n ? `${n}-key closeup` : "Keycap closeup";
    return n ? `Detailansicht (${n} Tasten)` : "Detailansicht";
  }
  if (label.startsWith("Vidéo du clavier")) {
    return locale === "en" ? "Keyboard video (10 s)" : "Tastatur-Video (10 s)";
  }
  return label;
}

function localizeMediaList(media: readonly ProductMedia[] | undefined, keyCount: number | undefined, locale: Locale): readonly ProductMedia[] | undefined {
  if (!media || locale === "fr") return media;
  return media.map((m) => ({ ...m, label: localizeMediaLabel(m.label, keyCount, locale) }));
}

export function localizeProduct(
  product: Product,
  locale: Locale = DEFAULT_LOCALE,
  translationsMap: ProductTranslationsMap = {}
): Product {
  if (locale === "fr") return product;
  const tr = translationsMap[product.slug]?.[locale];
  const isPrint = product.category === "tableaux";
  const baseCount = product.variants?.[0]?.keyCount;

  return {
    ...product,
    name: tr?.name ?? product.name,
    tagline: tr?.tagline ?? product.tagline,
    description: tr?.description && tr.description.length > 0 ? [...tr.description] : product.description,
    material: localizeMaterial(product.material, locale),
    layout: localizeLayout(product.layout, baseCount, isPrint, locale),
    compatibility: localizeCompatibility(product.compatibility, locale),
    includes: localizeIncludes(product.includes, baseCount, product, locale),
    photos: localizeMediaList(product.photos, baseCount, locale),
    sharedMedia: localizeMediaList(product.sharedMedia, baseCount, locale),
    variants: product.variants?.map((v) => ({
      ...v,
      label: v.keyCount ? localizePackLabel(v.keyCount, locale) : v.label,
      layout: localizeLayout(v.layout, v.keyCount, isPrint, locale),
      includes: localizeIncludes(v.includes, v.keyCount, product, locale),
      media: localizeMediaList(v.media, v.keyCount, locale),
    })),
  };
}

export function getLocalizedCardPrice(product: Product, locale: Locale = DEFAULT_LOCALE, currency?: Currency): string {
  const activeCurrency = currency ?? defaultCurrencyForLocale(locale);
  const resolvedPrices =
    product.variants && product.variants.length > 0
      ? product.variants.map((v) => resolveVariantPricing(product, v, activeCurrency).priceCents)
      : [resolveVariantPricing(product, undefined, activeCurrency).priceCents];
  const min = Math.min(...resolvedPrices);
  const distinctPrices = new Set(resolvedPrices);
  const formatted = formatLocalizedPrice(min, locale, activeCurrency);
  if (distinctPrices.size <= 1) return formatted;
  if (locale === "fr") return `Dès ${formatted}`;
  if (locale === "de") return `Ab ${formatted}`;
  return `From ${formatted}`;
}

export function categoryShortLabel(category: Product["category"], locale: Locale = DEFAULT_LOCALE): string {
  return CATEGORIES_COPY[locale][category].shortLabel;
}
