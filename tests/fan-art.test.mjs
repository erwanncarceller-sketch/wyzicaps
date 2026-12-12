import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const config = JSON.parse(await readFile("content/fan-art.json", "utf8"));
const products = await readFile("content/products.ts", "utf8");

test("la configuration des illustrations est valide", () => {
  assert.equal(typeof config.enabled, "boolean");
  assert.equal(config.owner, "Riot Games");
  assert.ok(Array.isArray(config.champions) && config.champions.length > 0);
  for (const champion of config.champions) assert.match(champion, /^[A-Z][A-Za-z]+$/);
  assert.equal(new Set(config.champions).size, config.champions.length, "champion en double");
});

test("chaque champion cité par un produit est déclaré, et réciproquement", () => {
  const used = new Set([...products.matchAll(/champion:\s*"([A-Za-z]+)"/g)].map((match) => match[1]));
  assert.ok(used.size > 0);
  for (const champion of used) assert.ok(config.champions.includes(champion), `${champion} absent de content/fan-art.json`);
  for (const champion of config.champions) assert.ok(used.has(champion), `${champion} déclaré mais inutilisé`);
});

test("les illustrations Riot Games restent hors de git", async () => {
  const gitignore = await readFile(".gitignore", "utf8");
  assert.match(gitignore, /^public\/fan-art\/$/m);
});

test("la publication est bloquée tant que le thème League of Legends est actif", async () => {
  const releaseCheck = await readFile("scripts/release-check.mjs", "utf8");
  assert.match(releaseCheck, /fan-art\.json/);
  assert.match(releaseCheck, /champion:/);
  assert.match(releaseCheck, /Riot Games/);
});

test("le script de téléchargement vise uniquement Data Dragon et vérifie les fichiers", async () => {
  const script = await readFile("scripts/fetch-fan-art.mjs", "utf8");
  const urls = [...script.matchAll(/https?:\/\/[^\s"'`]+/g)].map((match) => match[0]);
  assert.ok(urls.length > 0);
  for (const url of urls) assert.match(url, /^https:\/\/ddragon\.leagueoflegends\.com\//);
  assert.match(script, /image\/jpeg/);
  assert.match(script, /MAX_BYTES/);
});

test("la police Cinzel est livrée avec sa licence", async () => {
  await access("app/fonts/Cinzel-Variable.ttf");
  const license = await readFile("app/fonts/OFL.txt", "utf8");
  assert.match(license, /SIL Open Font License/);
});
