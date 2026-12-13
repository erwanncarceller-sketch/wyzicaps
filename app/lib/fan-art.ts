import { existsSync } from "node:fs";
import path from "node:path";
import { DEFAULT_LOCALE, type Locale } from "@/content/i18n";
import config from "@/content/fan-art.json";
import type { Product } from "@/content/products";

/**
 * Visuels officiels Riot Games (League of Legends et Valorant), téléchargés par `pnpm fan-art:fetch`
 * dans public/fan-art/ (dossier ignoré par git). À utiliser uniquement dans des composants serveur :
 * la présence des fichiers est vérifiée au build. Sans fichier, chaque scène garde son dégradé de repli.
 * Chaque visuel existe en grand format (scènes plein écran) et en petit format (cartes, mobile) :
 * le petit format retombe sur le grand, puis sur l'original, si une déclinaison manque.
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

/** Un visuel en deux tailles. */
export type Sized = { large: string; small: string };

function sized(large: string | undefined, small: string | undefined): Sized | undefined {
  return large ? { large, small: small ?? large } : undefined;
}

export function getChampionArt(champion: string): { splash?: Sized; loading?: string; figure?: Sized } {
  if (!/^[A-Za-z]+$/.test(champion)) return {};
  const id = `/fan-art/${champion.toLowerCase()}`;
  const splash = publicFile(`${id}-splash.webp`, `${id}-splash.jpg`);
  const figureLarge = publicFile(`${id}-figure.webp`, `${id}-figure.png`);
  return {
    splash: sized(splash, publicFile(`${id}-splash-sm.webp`) ?? splash),
    loading: publicFile(`${id}-loading.webp`, `${id}-loading.jpg`),
    figure: sized(figureLarge, publicFile(`${id}-figure-sm.webp`))
  };
}

export function getAgentPortrait(agent: string): Sized | undefined {
  const id = `/fan-art/valorant/agents/${slugify(agent)}`;
  const large = publicFile(`${id}.webp`, `${id}.png`);
  return sized(large, publicFile(`${id}-sm.webp`));
}

export function getMapSplash(map: string): Sized | undefined {
  const id = `/fan-art/valorant/maps/${slugify(map)}`;
  const large = publicFile(`${id}.webp`, `${id}.png`);
  return sized(large, publicFile(`${id}-sm.webp`));
}

/** Visuels d'une scène plein écran (fiche produit, accueil d'univers, cartes de collection). */
export type SceneVisual = { backdrop?: Sized; figure?: Sized; print?: Sized };

/** Visuels d'une carte produit : uniquement des petits formats, sérialisables vers les composants client. */
export type CardVisual = { backdrop?: string; figure?: string; portrait?: string; print?: string };

export function getSceneVisual(product: Product): SceneVisual {
  if (product.universe === "valorant") {
    return { backdrop: product.scene ? getMapSplash(product.scene) : undefined, figure: getAgentPortrait(product.figure) };
  }
  const art = getChampionArt(product.figure);
  if (product.category === "tableaux") return { print: art.splash };
  return { backdrop: art.splash, figure: art.figure };
}

export function getCardVisual(product: Product): CardVisual {
  if (product.universe === "valorant") {
    return {
      backdrop: product.scene ? getMapSplash(product.scene)?.small : undefined,
      figure: getAgentPortrait(product.figure)?.small
    };
  }
  const art = getChampionArt(product.figure);
  if (product.category === "tableaux") return { print: art.splash?.small };
  return { portrait: art.figure ? art.splash?.small : art.loading, figure: art.figure?.small };
}

export function cardVisualsBySlug(products: readonly Product[]): Record<string, CardVisual> {
  return Object.fromEntries(products.map((product) => [product.slug, getCardVisual(product)]));
}

/** Mention de crédit affichée sous une scène qui utilise un visuel Riot Games. */
export function visualCredit(product: Product, visual: SceneVisual, locale: Locale = DEFAULT_LOCALE): string | undefined {
  if (product.universe === "valorant") {
    if (!visual.figure && !visual.backdrop) return undefined;
    if (locale === "en") return `Agent ${product.figure}${product.scene ? `, ${product.scene} map` : ""} © Riot Games`;
    if (locale === "de") return `Agent ${product.figure}${product.scene ? `, Karte ${product.scene}` : ""} © Riot Games`;
    return `Agent ${product.figure}${product.scene ? `, carte ${product.scene}` : ""} © Riot Games`;
  }
  if (!visual.backdrop && !visual.print) return undefined;
  if (locale === "en") return `Artwork: ${product.figure} © Riot Games`;
  if (locale === "de") return `Illustration: ${product.figure} © Riot Games`;
  return `Illustration : ${product.figure} © Riot Games`;
}

/** Valeur CSS pour une variable de fond : url("…") ou none. */
export function cssImage(file?: string): string {
  return file ? `url("${file}")` : "none";
}

/**
 * Variables CSS d'une image en deux tailles : `--<name>` (grand format) et `--<name>-sm` (petit format, mobile).
 * Les feuilles de style choisissent la variable selon la largeur d'écran.
 */
export function cssSized(name: string, image?: Sized): Record<string, string> {
  return { [`--${name}`]: cssImage(image?.large), [`--${name}-sm`]: cssImage(image?.small) };
}
