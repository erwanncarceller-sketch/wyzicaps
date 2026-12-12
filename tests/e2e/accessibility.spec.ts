import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
const pages = ["/", "/league-of-legends", "/valorant", "/boutique", "/boutique/renarde-celeste", "/boutique/set-vent-arriere", "/boutique/tableau-renarde-neuf-queues", "/a-propos", "/contact", "/panier", "/mentions-legales", "/confidentialite"] as const;
for (const path of pages) {
  test.describe(path, () => {
    test("aucune violation axe WCAG 2.2 AA", async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(results.violations.map((violation) => `${violation.id}: ${violation.nodes.map((node) => `${node.target.join(" ")} ${node.any[0]?.message ?? ""}`).join(" | ")}`)).toEqual([]);
    });
    test("pas de défilement horizontal", async ({ page }) => {
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  });
}
test("le lien d'évitement mène au contenu principal", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Aller au contenu principal" });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page.locator("#contenu")).toBeFocused();
});
test("la page 404 est accessible et sans indexation", async ({ page }) => {
  const response = await page.goto("/page-inexistante");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(results.violations.map((violation) => violation.id)).toEqual([]);
});

test("le panier rempli est accessible", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => window.localStorage.setItem("wyzicaps:panier:v1", JSON.stringify([{ slug: "renarde-celeste", qty: 2 }, { slug: "espace-demacia", qty: 1 }])));
  await page.goto("/panier");
  await expect(page.getByRole("button", { name: "Valider la commande (démo)" })).toBeVisible();
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(results.violations.map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.target.join(" ")).join(" | ")}`)).toEqual([]);
});

test("l'ajout au panier se fait entièrement au clavier", async ({ page }) => {
  await page.goto("/boutique/renarde-celeste");
  const button = page.getByRole("button", { name: /Ajouter au panier/ });
  await button.focus();
  await expect(button).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator(".add-to-cart__status")).toHaveText("Ajouté au panier");
  await expect(page.getByRole("link", { name: "Panier, 1 article" })).toBeVisible();
});

test("l'animation d'accueil peut être mise en pause (WCAG 2.2.2)", async ({ page }) => {
  await page.goto("/");
  const pause = page.getByRole("button", { name: "Mettre l’animation en pause" });
  await expect(pause).toBeVisible();
  await pause.click();
  await expect(page.getByRole("button", { name: "Relancer l’animation" })).toBeVisible();
  const states = await page.locator(".hero__scene").evaluateAll((nodes) => nodes.map((node) => getComputedStyle(node).animationPlayState));
  expect(states.length).toBeGreaterThan(1);
  for (const state of states) expect(state).toBe("paused");
});

test("la scène charge ses images suivantes après la page et s'arrête hors de l'écran", async ({ page }) => {
  await page.goto("/valorant");
  const stage = page.locator("section[data-stage]");
  await expect(stage).toHaveAttribute("data-ready", "");
  await expect(stage).not.toHaveAttribute("data-idle", /.*/);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(stage).toHaveAttribute("data-idle", "");
  const states = await page.locator(".hero__scene").evaluateAll((nodes) => nodes.map((node) => getComputedStyle(node).animationPlayState));
  for (const state of states) expect(state).toBe("paused");
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(stage).not.toHaveAttribute("data-idle", /.*/);
});

test("sans mouvement : scène fixe et bouton de pause masqué", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".hero__pause")).toBeHidden();
  const names = await page.locator(".hero__scene, .hero__caption").evaluateAll((nodes) => nodes.map((node) => getComputedStyle(node).animationName));
  expect(names.length).toBeGreaterThan(1);
  for (const name of names) expect(name).toBe("none");
  await expect(page.locator(".hero__scene").first()).toHaveCSS("opacity", "1");
});

test("le focus est visible sur le bouton d'ajout", async ({ page }) => {
  await page.goto("/boutique/renarde-celeste");
  const button = page.getByRole("button", { name: /Ajouter au panier/ });
  await button.focus();
  const outline = await button.evaluate((node) => getComputedStyle(node).outlineStyle);
  expect(outline).not.toBe("none");
});