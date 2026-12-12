import { existsSync } from "node:fs";
import path from "node:path";
import config from "@/content/fan-art.json";
import type { Product } from "@/content/products";

/**
 * Visuels officiels Riot Games (League of Legends et Valorant), téléchargés par `pnpm fan-art:fetch`
 * dans public/fan-art/ (dossier ignoré par git). À utiliser uniquement dans des composants serveur :
 * la présence des fichiers est vérifiée au build. Sans fichier, chaque scène garde son dégradé de repli.
 */
export const FAN_ART_ENABLED: boolean = config.enabled === true;

/** Même règle que scripts/fetch-fan-art.mjs. */
export function slugify(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function publicFile(...candidates: string[]): string | undefined {
  if (!FAN_ART_ENABLED) return undefined;
  return candidates.find((file) => existsSync(path.join(process.cwd(), "public", file)));
}

export function getChampionArt(champion: string): { splash?: string; loading?: string } {
  if (!/^[A-Za-z]+$/.test(champion)) return {};
  const id = champion.toLowerCase();
  return { splash: publicFile(`/fan-art/${id}-splash.jpg`), loading: publicFile(`/fan-art/${id}-loading.jpg`) };
}

export function getAgentPortrait(agent: string): string | undefined {
  const id = slugify(agent);
  return publicFile(`/fan-art/valorant/agents/${id}.webp`, `/fan-art/valorant/agents/${id}.png`);
}

export function getMapSplash(map: string): string | undefined {
  const id = slugify(map);
  return publicFile(`/fan-art/valorant/maps/${id}.webp`, `/fan-art/valorant/maps/${id}.png`);
}

/** Visuels d'un produit, sérialisables vers les composants client. */
export type ProductVisual = {
  /** Fond de la fiche : splash du champion ou carte Valorant. */
  backdrop?: string;
  /** Agent Valorant détouré, posé sur le fond. */
  figure?: string;
  /** Visuel vertical des cartes : écran de chargement du champion. */
  portrait?: string;
  /** Illustration imprimée sur un tableau. */
  print?: string;
};

export function getProductVisual(product: Product): ProductVisual {
  if (product.universe === "valorant") {
    return { backdrop: product.scene ? getMapSplash(product.scene) : undefined, figure: getAgentPortrait(product.figure) };
  }
  const art = getChampionArt(product.figure);
  if (product.category === "tableaux") return { print: art.splash };
  return { backdrop: art.splash, portrait: art.loading };
}

export function visualsBySlug(products: readonly Product[]): Record<string, ProductVisual> {
  return Object.fromEntries(products.map((product) => [product.slug, getProductVisual(product)]));
}

/** Mention de crédit affichée sous une scène qui utilise un visuel Riot Games. */
export function visualCredit(product: Product, visual: ProductVisual): string | undefined {
  if (product.universe === "valorant") {
    if (!visual.figure && !visual.backdrop) return undefined;
    return `Agent ${product.figure}${product.scene ? `, carte ${product.scene}` : ""} © Riot Games`;
  }
  if (!visual.backdrop && !visual.print) return undefined;
  return `Illustration : ${product.figure} © Riot Games`;
}

/** Valeur CSS pour une variable de fond : url("…") ou none. */
export function cssImage(file?: string): string {
  return file ? `url("${file}")` : "none";
}
