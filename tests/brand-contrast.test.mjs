import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

/** Les cinq couleurs de la charte. */
const HEX = { abysse: "#070B14", nuit: "#0E1A2B", parchemin: "#F0E6D2", or: "#C8AA6E", rune: "#0AC8B9" };
/** Dérivés documentés dans docs/BRAND.md : Parchemin atténué (75 % sur Nuit) et filet d'Or (35 % sur Abysse). */
const DERIVED = { attenue: "#B8B3A8", filet: "#4B4334" };
const ALL = { ...HEX, ...DERIVED };

function luminance(hex) {
  const channels = [1, 3, 5].map((index) => {
    const value = parseInt(hex.slice(index, index + 2), 16) / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

function mix(a, b, amount) {
  const channel = (hex, index) => parseInt(hex.slice(index, index + 2), 16);
  return `#${[1, 3, 5].map((index) => Math.round(channel(a, index) + (channel(b, index) - channel(a, index)) * amount).toString(16).padStart(2, "0")).join("").toUpperCase()}`;
}

async function rootTokens() {
  const css = await readFile("app/globals.css", "utf8");
  const block = css.match(/\/\* theme:start \*\/([\s\S]*?)\/\* theme:end \*\//)?.[1] ?? "";
  return Object.fromEntries([...block.matchAll(/--([a-z-]+):\s*([^;]+);/g)].map((match) => [match[1], match[2].trim()]));
}

test("branding.json et le bloc theme de globals.css portent les mêmes couleurs", async () => {
  const branding = JSON.parse(await readFile("branding.json", "utf8"));
  const tokens = await rootTokens();
  const map = {
    background: "background",
    surface: "surface",
    text: "text",
    muted: "muted",
    primary: "primary",
    primaryContrast: "primary-contrast",
    border: "border",
    accent: "accent",
    accentContrast: "accent-contrast"
  };
  for (const [key, token] of Object.entries(map)) {
    assert.equal(tokens[token]?.toLowerCase(), branding.colors[key].toLowerCase(), `${key} / --${token}`);
  }
  assert.equal(branding.theme, "wyzicaps");
  for (const font of ["sans", "display", "mono"]) {
    assert.equal(tokens[`font-${font}`], branding.typography[font], `police ${font}`);
  }
  const used = new Set(Object.values(branding.colors).map((value) => value.toUpperCase()));
  for (const value of used) assert.ok(Object.values(ALL).includes(value), `${value} n'appartient ni à la palette ni à ses dérivés`);
});

test("les dérivés sont bien calculés depuis la palette", () => {
  assert.equal(mix(HEX.parchemin, HEX.nuit, 0.25), DERIVED.attenue);
  assert.equal(mix(HEX.or, HEX.abysse, 0.65), DERIVED.filet);
});

test("les paires texte/fond utilisées respectent le contraste WCAG", () => {
  const text = [
    ["parchemin", "abysse"],
    ["parchemin", "nuit"],
    ["attenue", "abysse"],
    ["attenue", "nuit"],
    ["or", "abysse"],
    ["or", "nuit"],
    ["rune", "abysse"],
    ["rune", "nuit"],
    ["abysse", "or"],
    ["abysse", "rune"]
  ];
  for (const [fg, bg] of text) {
    assert.ok(ratio(ALL[fg], ALL[bg]) >= 4.5, `${fg}/${bg} = ${ratio(ALL[fg], ALL[bg]).toFixed(2)}`);
  }
  assert.ok(ratio(HEX.or, HEX.nuit) >= 3, "bordures de champs Or sur Nuit");
  assert.ok(ratio(HEX.rune, HEX.nuit) >= 3, "anneau de focus Rune sur Nuit");
  assert.ok(ratio(DERIVED.filet, HEX.abysse) < 3, "le filet d'Or reste décoratif, jamais porteur de sens");
});

test("docs/BRAND.md cite les 5 couleurs, la typographie, le ton et les règles Riot Games", async () => {
  const doc = await readFile("docs/BRAND.md", "utf8");
  for (const hex of Object.values(ALL)) {
    assert.ok(doc.toUpperCase().includes(hex), `${hex} absent de docs/BRAND.md`);
  }
  assert.match(doc, /Typographie/);
  assert.match(doc, /Cinzel/);
  assert.match(doc, /Ton éditorial/);
  assert.match(doc, /Riot Games/);
});
