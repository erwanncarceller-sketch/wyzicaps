import { existsSync } from "node:fs";
import path from "node:path";
import config from "@/content/fan-art.json";

/**
 * Illustrations officielles des champions (© Riot Games), téléchargées par `pnpm fan-art:fetch`
 * dans public/fan-art/ (dossier ignoré par git). À utiliser uniquement dans des composants serveur :
 * la présence des fichiers est vérifiée au build. Sans fichier, la scène garde son dégradé de repli.
 */
export const FAN_ART_ENABLED: boolean = config.enabled === true;

export type FanArt = { splash?: string; loading?: string };

export function getFanArt(champion: string): FanArt {
  if (!FAN_ART_ENABLED || !/^[A-Za-z]+$/.test(champion)) return {};
  const art: FanArt = {};
  for (const kind of ["splash", "loading"] as const) {
    const file = `/fan-art/${champion.toLowerCase()}-${kind}.jpg`;
    if (existsSync(path.join(process.cwd(), "public", file))) art[kind] = file;
  }
  return art;
}

/** Valeur CSS pour une variable de fond : url("…") ou none. */
export function cssImage(file?: string): string {
  return file ? `url("${file}")` : "none";
}
