import { getUniverse, type Product, type ProductCategory, type Universe } from "./product-helpers";
import type { ProductCopy } from "./product-translations";

/**
 * Recherche dans le catalogue, entièrement dans le navigateur (aucune requête).
 * Insensible à la casse et aux accents ; tous les mots doivent correspondre (EN, FR, DE).
 * L'index est construit paresseusement à la première saisie et mis en cache par référence de catalogue.
 */

const STOP_WORDS = new Set([
  "le", "la", "les", "de", "des", "du", "un", "une", "et", "en", "au", "aux", "pour", "avec",
  "the", "of", "and", "or", "for", "with", "in", "on", "to", "a", "an",
  "der", "die", "das", "und", "oder", "fur", "für", "mit", "von", "im", "in", "ein", "eine",
]);

const CATEGORY_WORDS: Record<ProductCategory, string> = {
  sets: "jeu jeux de touches set keycaps keycap clavier complet pack keyboard tastenkappen tastatur",
  "touches-uniques": "touche unique touches keycap keycaps artisan single einzeltaste",
  tableaux: "tableau tableaux toile poster affiche cadre deco decoration mur wall art print canvas metal wandbild leinwand",
};

const UNIVERSE_WORDS: Record<Universe, string> = {
  lol: "lol league of legends champion",
  valorant: "valo valorant agent",
};

export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function tokenize(query: string): string[] {
  return normalize(query)
    .split(" ")
    .filter((word) => word.length > 1 && !STOP_WORDS.has(word));
}

type TranslationsMap = Readonly<Record<string, { readonly en: ProductCopy; readonly de: ProductCopy }>>;
type Entry = { product: Product; order: number; primary: string; secondary: string; rest: string };

const indexCache = new WeakMap<readonly Product[], { translations?: TranslationsMap; entries: readonly Entry[] }>();

function buildEntries(products: readonly Product[], translations: TranslationsMap): readonly Entry[] {
  const cached = indexCache.get(products);
  if (cached && cached.translations === translations) return cached.entries;

  const entries = products.map((product, order) => {
    const tr = translations[product.slug];
    const names = [product.name, tr?.en.name ?? "", tr?.de.name ?? "", product.figure].join(" ");
    const taglines = [product.tagline, tr?.en.tagline ?? "", tr?.de.tagline ?? ""].join(" ");
    return {
      product,
      order,
      primary: ` ${normalize(names)}`,
      secondary: normalize(
        `${getUniverse(product.universe).name} ${UNIVERSE_WORDS[product.universe]} ${CATEGORY_WORDS[product.category]} ${product.scene ?? ""}`
      ),
      rest: normalize(`${taglines} ${product.material} ${product.profile ?? ""} ${product.layout ?? ""}`),
    };
  });

  indexCache.set(products, { translations, entries });
  return entries;
}

/** Produits correspondant à la recherche, du plus pertinent au moins pertinent. */
export function searchProducts(
  query: string,
  productsOverride: readonly Product[] = [],
  translationsOverride: TranslationsMap = {}
): Product[] {
  const words = tokenize(query);
  if (words.length === 0 || productsOverride.length === 0) return [];
  const entries = buildEntries(productsOverride, translationsOverride);
  const scored: { product: Product; score: number; order: number }[] = [];
  for (const entry of entries) {
    let score = 0;
    let matches = true;
    for (const word of words) {
      if (entry.primary.includes(` ${word}`)) score += 5;
      else if (entry.primary.includes(word)) score += 4;
      else if (entry.secondary.includes(word)) score += 2;
      else if (entry.rest.includes(word)) score += 1;
      else {
        matches = false;
        break;
      }
    }
    if (matches) scored.push({ product: entry.product, score, order: entry.order });
  }
  return scored.sort((a, b) => b.score - a.score || a.order - b.order).map((item) => item.product);
}
