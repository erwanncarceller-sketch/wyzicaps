// Télécharge les visuels des univers Riot Games pour la démo locale :
// - League of Legends : splash et écran de chargement des champions (Data Dragon, Riot Games) ;
// - Valorant : portraits des agents et illustrations des cartes (valorant-api.com, API communautaire).
// Ces images appartiennent à Riot Games : elles restent hors de git (public/fan-art/ est ignoré)
// et scripts/release-check.mjs bloque la publication tant que content/fan-art.json les active.
// Sans ces fichiers, le site reste complet : chaque scène retombe sur un dégradé aux couleurs du produit.
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";

const DDRAGON = "https://ddragon.leagueoflegends.com/cdn/img/champion";
const VALORANT_API = "https://valorant-api.com/v1";
const VALORANT_MEDIA = "media.valorant-api.com";
const MAX_BYTES = 8 * 1024 * 1024;
const force = process.argv.includes("--force");
const config = JSON.parse(await readFile("content/fan-art.json", "utf8"));
const root = path.join("public", "fan-art");

/** sharp est fourni par Next : il sert à convertir les PNG Valorant (plusieurs Mo) en WebP légers. */
function loadSharp() {
  try {
    const fromProject = createRequire(path.join(process.cwd(), "package.json"));
    return createRequire(fromProject.resolve("next/package.json"))("sharp");
  } catch {
    return null;
  }
}
const sharp = loadSharp();

export function slugify(name) {
  return name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

async function present(file) {
  try {
    return (await stat(file)).size > 0;
  } catch {
    return false;
  }
}

async function download(url, expectedType) {
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`${url} : HTTP ${response.status}`);
  const type = response.headers.get("content-type") ?? "";
  if (!type.startsWith(expectedType)) throw new Error(`${url} : type inattendu (${type})`);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length === 0 || bytes.length > MAX_BYTES) throw new Error(`${url} : taille inattendue (${bytes.length} octets)`);
  return bytes;
}

async function listing(endpoint) {
  const response = await fetch(`${VALORANT_API}/${endpoint}`, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`${endpoint} : HTTP ${response.status}`);
  const body = await response.json();
  if (!Array.isArray(body?.data)) throw new Error(`${endpoint} : réponse inattendue`);
  return body.data;
}

function checkMediaUrl(url, label) {
  const parsed = new URL(url);
  if (parsed.protocol !== "https:" || parsed.hostname !== VALORANT_MEDIA) throw new Error(`${label} : origine refusée (${parsed.hostname})`);
  return parsed.href;
}

if (!config.enabled) {
  console.log("content/fan-art.json : enabled vaut false, aucune illustration téléchargée.");
  process.exit(0);
}

let downloaded = 0;
let skipped = 0;

/** Convertit un PNG en WebP redimensionné ; sans sharp, garde le PNG d'origine. */
async function saveVisual(bytes, base, resize, quality) {
  if (sharp) {
    const webp = await sharp(bytes).resize({ ...resize, withoutEnlargement: true }).webp({ quality, alphaQuality: 90 }).toBuffer();
    await writeFile(`${base}.webp`, webp);
  } else {
    await writeFile(`${base}.png`, bytes);
  }
}

let derived = 0;
/**
 * Déclinaison WebP d'un visuel déjà téléchargé (sans nouveau téléchargement) : grand format pour les scènes,
 * petit format pour les cartes et le mobile. Le site garde l'original si la déclinaison manque.
 */
async function derive(source, target, resize, quality) {
  if (!sharp || !(await present(source)) || (!force && (await present(target)))) return;
  await writeFile(target, await sharp(await readFile(source)).resize({ ...resize, withoutEnlargement: true }).webp({ quality, alphaQuality: 90 }).toBuffer());
  derived += 1;
}

await mkdir(root, { recursive: true });
for (const champion of config.lol.champions) {
  if (!/^[A-Za-z]+$/.test(champion)) throw new Error(`Identifiant de champion invalide : ${champion}`);
  const id = champion.toLowerCase();
  for (const kind of ["splash", "loading"]) {
    const file = path.join(root, `${id}-${kind}.jpg`);
    if (!force && (await present(file))) {
      skipped += 1;
      continue;
    }
    await writeFile(file, await download(`${DDRAGON}/${kind}/${champion}_0.jpg`, "image/jpeg"));
    downloaded += 1;
  }
  await derive(path.join(root, `${id}-splash.jpg`), path.join(root, `${id}-splash.webp`), { width: 1280 }, 76);
  await derive(path.join(root, `${id}-splash.jpg`), path.join(root, `${id}-splash-sm.webp`), { width: 640 }, 72);
  await derive(path.join(root, `${id}-loading.jpg`), path.join(root, `${id}-loading.webp`), { width: 308 }, 76);
}

const valorantRoot = path.join(root, "valorant");
await mkdir(path.join(valorantRoot, "agents"), { recursive: true });
await mkdir(path.join(valorantRoot, "maps"), { recursive: true });
const agents = await listing("agents?isPlayableCharacter=true");
for (const name of config.valorant.agents) {
  const base = path.join(valorantRoot, "agents", slugify(name));
  if (!force && ((await present(`${base}.webp`)) || (await present(`${base}.png`)))) {
    skipped += 1;
    continue;
  }
  const agent = agents.find((item) => item.displayName === name);
  if (!agent?.fullPortrait) throw new Error(`Agent introuvable : ${name}`);
  const bytes = await download(checkMediaUrl(agent.fullPortrait, name), "image/png");
  await saveVisual(bytes, base, { height: 1100 }, 82);
  downloaded += 1;
}
for (const name of config.valorant.agents) {
  const base = path.join(valorantRoot, "agents", slugify(name));
  await derive(`${base}.webp`, `${base}-sm.webp`, { height: 560 }, 78);
}
const maps = await listing("maps");
for (const name of config.valorant.maps) {
  const base = path.join(valorantRoot, "maps", slugify(name));
  if (!force && ((await present(`${base}.webp`)) || (await present(`${base}.png`)))) {
    skipped += 1;
    continue;
  }
  const map = maps.find((item) => item.displayName === name && item.splash);
  if (!map) throw new Error(`Carte introuvable : ${name}`);
  const bytes = await download(checkMediaUrl(map.splash, name), "image/png");
  await saveVisual(bytes, base, { width: 1920 }, 74);
  downloaded += 1;
}
for (const name of config.valorant.maps) {
  const base = path.join(valorantRoot, "maps", slugify(name));
  await derive(`${base}.webp`, `${base}-sm.webp`, { width: 720 }, 70);
}

console.log(`Illustrations : ${downloaded} téléchargée(s), ${skipped} déjà présente(s), ${derived} déclinaison(s) créée(s) dans ${root}${sharp ? " (WebP via sharp)" : " (PNG d'origine, sharp indisponible)"}.`);
console.log("Rappel : images © Riot Games, réservées à une démo locale non commerciale.");
