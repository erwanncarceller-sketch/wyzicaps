import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

/** Socle WyziCaps (3 couleurs) et leurs dérivés. */
const SOCLE = { abysse: "#070B14", nuit: "#0E1A2B", parchemin: "#F0E6D2" };
const DERIVED = { attenue: "#B8B3A8", filet: "#313236" };
/** Deux couleurs par univers. */
const LOL = { or: "#C8AA6E", rune: "#0AC8B9" };
const VALORANT = { rouge: "#FF4655", os: "#ECE8E1" };
const ALL = { ...SOCLE, ...DERIVED, ...LOL, ...VALORANT };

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

function tokens(block) {
  return Object.fromEntries([...block.matchAll(/--([a-z-]+):\s*([^;]+);/g)].map((match) => [match[1], match[2].trim()]));
}

const css = await readFile("app/globals.css", "utf8");
const branding = JSON.parse(await readFile("branding.json", "utf8"));

test("branding.json et le bloc theme de globals.css portent les mêmes valeurs du socle", () => {
  const root = tokens(css.match(/\/\* theme:start \*\/([\s\S]*?)\/\* theme:end \*\//)?.[1] ?? "");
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
    assert.equal(root[token]?.toLowerCase(), branding.colors[key].toLowerCase(), `${key} / --${token}`);
  }
  assert.equal(branding.theme, "wyzicaps");
  for (const font of ["sans", "display", "mono"]) {
    assert.equal(root[`font-${font}`], branding.typography[font], `police ${font}`);
  }
  for (const value of Object.values(branding.colors)) {
    assert.ok(Object.values({ ...SOCLE, ...DERIVED }).includes(value.toUpperCase()), `${value} n'appartient pas au socle`);
  }
});

test("chaque univers déclare ses deux couleurs et sa police, identiques dans branding.json et globals.css", () => {
  const expected = { lol: LOL, valorant: VALORANT };
  for (const [universe, palette] of Object.entries(expected)) {
    const block = css.match(new RegExp(`\\[data-universe="${universe}"\\]\\s*\\{([^}]*)\\}`))?.[1];
    assert.ok(block, `bloc [data-universe="${universe}"] absent`);
    const values = tokens(block);
    const declared = branding.universes[universe];
    assert.equal(values.primary.toUpperCase(), declared.primary.toUpperCase(), `${universe} primary`);
    assert.equal(values.accent.toUpperCase(), declared.accent.toUpperCase(), `${universe} accent`);
    assert.equal(values.display, declared.display, `${universe} police`);
    assert.deepEqual([declared.primary, declared.accent].map((hex) => hex.toUpperCase()).sort(), Object.values(palette).sort());
  }
});

test("les dérivés sont bien calculés depuis le socle", () => {
  assert.equal(mix(SOCLE.parchemin, SOCLE.nuit, 0.25), DERIVED.attenue);
  assert.equal(mix(SOCLE.abysse, SOCLE.parchemin, 0.18), DERIVED.filet);
});

test("les paires texte/fond utilisées respectent le contraste WCAG", () => {
  const pairs = [
    ["parchemin", "abysse"],
    ["parchemin", "nuit"],
    ["attenue", "abysse"],
    ["attenue", "nuit"],
    ["abysse", "parchemin"],
    ["or", "abysse"],
    ["or", "nuit"],
    ["rune", "abysse"],
    ["rune", "nuit"],
    ["abysse", "or"],
    ["abysse", "rune"],
    ["os", "abysse"],
    ["os", "nuit"],
    ["rouge", "abysse"],
    ["rouge", "nuit"],
    ["abysse", "rouge"],
    ["abysse", "os"]
  ];
  for (const [fg, bg] of pairs) {
    assert.ok(ratio(ALL[fg], ALL[bg]) >= 4.5, `${fg}/${bg} = ${ratio(ALL[fg], ALL[bg]).toFixed(2)}`);
  }
  assert.ok(ratio(DERIVED.filet, SOCLE.abysse) < 3, "le filet reste décoratif, jamais porteur de sens");
});

test("docs/BRAND.md documente le socle, les deux univers, les polices, le ton et Riot Games", async () => {
  const doc = await readFile("docs/BRAND.md", "utf8");
  for (const hex of Object.values(ALL)) {
    assert.ok(doc.toUpperCase().includes(hex), `${hex} absent de docs/BRAND.md`);
  }
  for (const word of ["Typographie", "Cinzel", "Teko", "Ton éditorial", "Riot Games", "Valorant", "League of Legends"]) {
    assert.match(doc, new RegExp(word));
  }
});
