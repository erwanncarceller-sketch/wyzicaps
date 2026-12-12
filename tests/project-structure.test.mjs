import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";

test("le projet reste noindex par défaut", async () => {
  const environment = await readFile(".env.example", "utf8");
  assert.match(environment, /NEXT_PUBLIC_SITE_INDEXABLE=false/);
});

test("les métadonnées utilisent la configuration du site", async () => {
  const layout = await readFile("app/layout.tsx", "utf8");
  assert.match(layout, /SITE\.description/);
  assert.match(layout, /indexable/);
});

test("le socle légal est présent sur toutes les pages", async () => {
  const layout = await readFile("app/layout.tsx", "utf8");
  const footer = await readFile("app/components/site-footer.tsx", "utf8");
  const legalNotice = await readFile("app/mentions-legales/page.tsx", "utf8");
  const privacy = await readFile("app/confidentialite/page.tsx", "utf8");
  const legalContent = await readFile("content/legal.ts", "utf8");

  assert.match(layout, /<SiteFooter \/>/);
  assert.match(footer, /\/mentions-legales/);
  assert.match(footer, /\/confidentialite/);
  assert.match(legalNotice, /Direction de la publication/);
  assert.match(legalNotice, /Hébergement/);
  assert.match(privacy, /Cookies et traceurs/);
  assert.match(legalContent, /usesConsentRequiredTrackers: false/);
});

test("un contrôle de publication bloque les valeurs provisoires", async () => {
  const packageJson = JSON.parse(await readFile("package.json", "utf8"));
  const releaseCheck = await readFile("scripts/release-check.mjs", "utf8");
  const rules = await readFile("scripts/secret-rules.mjs", "utf8");

  assert.match(packageJson.scripts["release:check"], /release-check\.mjs/);
  assert.match(releaseCheck, /placeholderPatterns/);
  assert.match(rules, /À compléter/);
  assert.match(rules, /contact@example/);
});

test("les en-têtes de sécurité sont déclarés", async () => {
  const config = await readFile("next.config.ts", "utf8");
  for (const header of ["Content-Security-Policy", "Strict-Transport-Security", "Cross-Origin-Opener-Policy", "Cross-Origin-Resource-Policy"]) {
    assert.match(config, new RegExp(`key: "${header}"`));
  }
  assert.match(config, /frame-ancestors 'none'/);
  assert.match(config, /object-src 'none'/);
  assert.doesNotMatch(config, /script-src[^\n]*\*/);
});
test("socle SEO et accessibilité présent", async () => {
  const layout = await readFile("app/layout.tsx", "utf8");
  const search = await readFile("app/components/site-search.tsx", "utf8");
  const robots = await readFile("app/robots.ts", "utf8");
  assert.match(layout, /skip-link/);
  assert.match(layout, /data-scroll-behavior="smooth"/);
  assert.match(search, /role="combobox"/);
  assert.match(search, /htmlFor=\{INPUT_ID\}/);
  assert.match(search, /aria-activedescendant/);
  assert.match(robots, /NEXT_PUBLIC_SITE_INDEXABLE/);
  for (const file of ["app/sitemap.ts", "app/not-found.tsx", "app/icon.svg", "app/opengraph-image.tsx", "public/ASSETS.md"]) {
    await access(file);
  }
});
test("aucun jeton de génération ne subsiste", async () => {
  try {
    await access(".factory.json");
  } catch {
    return;
  }

  const files = ["package.json", "README.md", "PROJECT.md", "content/site.ts", "app/page.tsx"];
  const unresolvedToken = /__[A-Z0-9_]+__/;
  for (const file of files) {
    const content = await readFile(file, "utf8");
    assert.doesNotMatch(content, unresolvedToken);
  }
});


test("la CSP n'est pas élargie et n'autorise aucune origine externe", async () => {
  const config = await readFile("next.config.ts", "utf8");
  assert.doesNotMatch(config, /https?:\/\//);
  assert.match(config, /img-src 'self' data: blob:/);
  assert.match(config, /font-src 'self'/);
});

test("aucun fichier de l'application ne référence d'URL externe", async () => {
  const roots = ["app", "content"];
  const allowed = /xmlns="http:\/\/www\.w3\.org\/2000\/svg"|NEXT_PUBLIC_SITE_URL \?\? "http:\/\/localhost:3000"/;
  async function walk(directory) {
    const entries = await readdir(directory, { withFileTypes: true });
    const files = [];
    for (const entry of entries) {
      const path = `${directory}/${entry.name}`;
      if (entry.isDirectory()) files.push(...(await walk(path)));
      else if (/\.(tsx?|css|svg)$/.test(entry.name)) files.push(path);
    }
    return files;
  }
  for (const root of roots) {
    for (const file of await walk(root)) {
      const content = await readFile(file, "utf8");
      for (const line of content.split("\n")) {
        if (/https?:\/\//.test(line) && !allowed.test(line)) assert.fail(`${file} : URL externe : ${line.trim()}`);
      }
    }
  }
});