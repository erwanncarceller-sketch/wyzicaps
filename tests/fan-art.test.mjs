import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const config = JSON.parse(await readFile("content/fan-art.json", "utf8"));
const source = await readFile("content/products.ts", "utf8");

/** Découpe PRODUCTS en fiches et relève univers, personnage et carte de chacune. */
const products = source
  .split(/\n\s*\{\s*slug:/)
  .slice(1)
  .map((chunk) => ({
    universe: chunk.match(/universe:\s*"(lol|valorant)"/)?.[1],
    figure: chunk.match(/figure:\s*"([^"]+)"/)?.[1],
    scene: chunk.match(/scene:\s*"([^"]+)"/)?.[1]
  }));

test("la configuration des visuels est valide", () => {
  assert.equal(typeof config.enabled, "boolean");
  assert.equal(config.owner, "Riot Games");
  for (const list of [config.lol.champions, config.valorant.agents, config.valorant.maps]) {
    assert.ok(Array.isArray(list) && list.length > 0);
    assert.equal(new Set(list).size, list.length, "doublon");
    for (const name of list) assert.match(name, /^[A-Z][A-Za-z/ ]+$/);
  }
  for (const champion of config.lol.champions) assert.match(champion, /^[A-Za-z]+$/, "identifiant Data Dragon");
});

test("chaque personnage et chaque carte cités par un produit sont déclarés, et réciproquement", () => {
  assert.ok(products.length > 0);
  for (const product of products) {
    assert.ok(product.universe && product.figure, "fiche sans univers ou sans personnage");
    if (product.universe === "lol") {
      assert.ok(config.lol.champions.includes(product.figure), `${product.figure} absent de lol.champions`);
      assert.equal(product.scene, undefined, "un produit League of Legends n'a pas de carte Valorant");
    } else {
      assert.ok(config.valorant.agents.includes(product.figure), `${product.figure} absent de valorant.agents`);
      assert.ok(config.valorant.maps.includes(product.scene), `${product.scene} absente de valorant.maps`);
    }
  }
  const used = (universe, key) => new Set(products.filter((product) => product.universe === universe).map((product) => product[key]));
  for (const champion of config.lol.champions) assert.ok(used("lol", "figure").has(champion), `${champion} déclaré mais inutilisé`);
  for (const agent of config.valorant.agents) assert.ok(used("valorant", "figure").has(agent), `${agent} déclaré mais inutilisé`);
  for (const map of config.valorant.maps) assert.ok(used("valorant", "scene").has(map), `${map} déclarée mais inutilisée`);
});

test("les visuels Riot Games restent hors de git", async () => {
  const gitignore = await readFile(".gitignore", "utf8");
  assert.match(gitignore, /^public\/fan-art\/$/m);
});

test("la publication est bloquée tant que les univers Riot Games sont actifs", async () => {
  const releaseCheck = await readFile("scripts/release-check.mjs", "utf8");
  assert.match(releaseCheck, /fan-art\.json/);
  assert.match(releaseCheck, /figure:/);
  assert.match(releaseCheck, /Riot Games/);
});

test("le script de téléchargement vise uniquement Data Dragon et valorant-api.com, et vérifie les fichiers", async () => {
  const script = await readFile("scripts/fetch-fan-art.mjs", "utf8");
  const urls = [...script.matchAll(/https?:\/\/[^\s"'`]+/g)].map((match) => match[0]);
  assert.ok(urls.length > 0);
  for (const url of urls) assert.match(url, /^https:\/\/(ddragon\.leagueoflegends\.com|valorant-api\.com)\//);
  assert.match(script, /media\.valorant-api\.com/);
  assert.match(script, /checkMediaUrl/);
  assert.match(script, /image\/jpeg/);
  assert.match(script, /image\/png/);
  assert.match(script, /MAX_BYTES/);
});

test("les polices des univers sont livrées en WOFF2 léger, avec leur licence", async () => {
  const layout = await readFile("app/layout.tsx", "utf8");
  for (const font of ["Cinzel", "Teko"]) {
    const file = `app/fonts/${font}-Variable-latin.woff2`;
    const bytes = await readFile(file);
    assert.equal(bytes.subarray(0, 4).toString("latin1"), "wOF2", `${file} n'est pas un WOFF2`);
    assert.ok(bytes.length < 60 * 1024, `${file} pèse ${Math.round(bytes.length / 1024)} Ko`);
    assert.match(layout, new RegExp(`${font}-Variable-latin\\.woff2`));
    const license = await readFile(`app/fonts/${font}-OFL.txt`, "utf8");
    assert.match(license, /SIL Open Font License/);
  }
});

test("le script crée les petits formats utilisés par les cartes et le mobile", async () => {
  const script = await readFile("scripts/fetch-fan-art.mjs", "utf8");
  assert.match(script, /-sm\.webp/);
  assert.match(script, /async function derive/);
  const helper = await readFile("app/lib/fan-art.ts", "utf8");
  assert.match(helper, /export function getCardVisual/);
  assert.match(helper, /\.small/);
});
