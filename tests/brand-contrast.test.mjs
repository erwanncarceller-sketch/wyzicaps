import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const HEX = { papier: "#F7F2E9", encre: "#1F2233", ardoise: "#34456B", sable: "#E6DDCB", mandarine: "#FF6B4A" };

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
    accentContrast: "accent-contrast",
    sand: "sand"
  };
  for (const [key, token] of Object.entries(map)) {
    assert.equal(tokens[token]?.toLowerCase(), branding.colors[key].toLowerCase(), `${key} / --${token}`);
  }
  assert.equal(branding.theme, "wyzikeycaps");
  for (const font of ["sans", "display", "mono"]) {
    assert.equal(tokens[`font-${font}`], branding.typography[font], `police ${font}`);
  }
});

test("les paires texte/fond utilisées respectent le contraste WCAG", () => {
  const text = [
    ["encre", "papier"],
    ["encre", "sable"],
    ["ardoise", "papier"],
    ["ardoise", "sable"],
    ["papier", "ardoise"],
    ["encre", "mandarine"]
  ];
  for (const [fg, bg] of text) {
    assert.ok(ratio(HEX[fg], HEX[bg]) >= 4.5, `${fg}/${bg} = ${ratio(HEX[fg], HEX[bg]).toFixed(2)}`);
  }
  assert.ok(ratio("#ffd4d4", HEX.ardoise) >= 4.5, "message d'erreur sur Ardoise");
  assert.ok(ratio(HEX.mandarine, HEX.ardoise) >= 3, "anneau de focus Mandarine sur Ardoise");
  assert.ok(ratio(HEX.mandarine, HEX.papier) < 3, "Mandarine/Papier reste interdit pour du texte");
});

test("docs/BRAND.md cite les 5 couleurs, la typographie et le ton", async () => {
  const doc = await readFile("docs/BRAND.md", "utf8");
  for (const hex of Object.values(HEX)) {
    assert.ok(doc.toUpperCase().includes(hex), `${hex} absent de docs/BRAND.md`);
  }
  assert.match(doc, /Typographie/);
  assert.match(doc, /Ton éditorial/);
});