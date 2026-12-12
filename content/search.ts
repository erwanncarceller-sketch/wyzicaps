import { getCollection, getUniverse, PRODUCTS, type Product, type ProductCategory, type Universe } from "./products";

/**
 * Recherche dans le catalogue, entièrement dans le navigateur (aucune requête).
 * Insensible à la casse et aux accents ; tous les mots doivent correspondre.
 * Pertinence : nom et personnage, puis collection, univers et type, puis accroche et matière.
 */

const STOP_WORDS = new Set(["le", "la", "les", "de", "des", "du", "un", "une", "et", "en", "au", "aux", "pour", "avec"]);

const CATEGORY_WORDS: Record<ProductCategory, string> = {
  sets: "jeu jeux de touches set keycaps keycap clavier complet",
  "touches-uniques": "touche unique touches keycap keycaps artisan",
  tableaux: "tableau tableaux toile poster affiche cadre deco decoration mur"
};

const UNIVERSE_WORDS: Record<Universe, string> = {
  lol: "lol league of legends runeterra champion",
  valorant: "valo valorant agent"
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

type Entry = { product: Product; order: number; primary: string; secondary: string; rest: string };

const INDEX: readonly Entry[] = PRODUCTS.map((product, order) => ({
  product,
  order,
  primary: ` ${normalize(`${product.name} ${product.figure}`)}`,
  secondary: normalize(
    `${getCollection(product.collection).name} ${getUniverse(product.universe).name} ${UNIVERSE_WORDS[product.universe]} ${CATEGORY_WORDS[product.category]} ${product.scene ?? ""}`
  ),
  rest: normalize(`${product.tagline} ${product.material} ${product.profile ?? ""} ${product.layout ?? ""}`)
}));

/** Produits correspondant à la recherche, du plus pertinent au moins pertinent. */
export function searchProducts(query: string): Product[] {
  const words = tokenize(query);
  if (words.length === 0) return [];
  const scored: { product: Product; score: number; order: number }[] = [];
  for (const entry of INDEX) {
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
