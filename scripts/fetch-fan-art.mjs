// Télécharge les illustrations officielles des champions (Data Dragon, Riot Games) pour la démo locale.
// Ces images appartiennent à Riot Games : elles restent hors de git (public/fan-art/ est ignoré)
// et scripts/release-check.mjs bloque la publication tant que content/fan-art.json les active.
// Sans ces fichiers, le site reste complet : chaque scène retombe sur un dégradé aux couleurs du produit.
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const BASE = "https://ddragon.leagueoflegends.com/cdn/img/champion";
const KINDS = ["splash", "loading"];
const MAX_BYTES = 3 * 1024 * 1024;
const force = process.argv.includes("--force");
const config = JSON.parse(await readFile("content/fan-art.json", "utf8"));
const target = path.join("public", "fan-art");

async function present(file) {
  try {
    return (await stat(file)).size > 0;
  } catch {
    return false;
  }
}

if (!config.enabled) {
  console.log("content/fan-art.json : enabled vaut false, aucune illustration téléchargée.");
  process.exit(0);
}

await mkdir(target, { recursive: true });
let downloaded = 0;
let skipped = 0;
for (const champion of config.champions) {
  if (!/^[A-Za-z]+$/.test(champion)) throw new Error(`Identifiant de champion invalide : ${champion}`);
  for (const kind of KINDS) {
    const file = path.join(target, `${champion.toLowerCase()}-${kind}.jpg`);
    if (!force && (await present(file))) {
      skipped += 1;
      continue;
    }
    const url = `${BASE}/${kind}/${champion}_0.jpg`;
    const response = await fetch(url, { signal: AbortSignal.timeout(20_000) });
    if (!response.ok) throw new Error(`${url} : HTTP ${response.status}`);
    const type = response.headers.get("content-type") ?? "";
    if (!type.startsWith("image/jpeg")) throw new Error(`${url} : type inattendu (${type})`);
    const bytes = Buffer.from(await response.arrayBuffer());
    if (bytes.length === 0 || bytes.length > MAX_BYTES) throw new Error(`${url} : taille inattendue (${bytes.length} octets)`);
    await writeFile(file, bytes);
    downloaded += 1;
  }
}
console.log(`Illustrations : ${downloaded} téléchargée(s), ${skipped} déjà présente(s) dans ${target}.`);
console.log("Rappel : images © Riot Games, réservées à une démo locale non commerciale.");
