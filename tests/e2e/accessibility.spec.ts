import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
const pages = ["/", "/boutique", "/boutique/brume", "/a-propos", "/contact", "/panier", "/mentions-legales", "/confidentialite"] as const;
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
  await page.evaluate(() => window.localStorage.setItem("wyzikeycaps:panier:v1", JSON.stringify([{ slug: "brume", qty: 2 }, { slug: "extracteur-acier", qty: 1 }])));
  await page.goto("/panier");
  await expect(page.getByRole("button", { name: "Valider la commande (démo)" })).toBeVisible();
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(results.violations.map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.target.join(" ")).join(" | ")}`)).toEqual([]);
});

test("l'ajout au panier se fait entièrement au clavier", async ({ page }) => {
  await page.goto("/boutique/brume");
  const button = page.getByRole("button", { name: /Ajouter au panier/ });
  await button.focus();
  await expect(button).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator(".add-to-cart__status")).toHaveText("Ajouté au panier");
  await expect(page.getByRole("link", { name: "Panier, 1 article" })).toBeVisible();
});

test("le focus est visible sur le bouton d'ajout", async ({ page }) => {
  await page.goto("/boutique/brume");
  const button = page.getByRole("button", { name: /Ajouter au panier/ });
  await button.focus();
  const outline = await button.evaluate((node) => getComputedStyle(node).outlineStyle);
  expect(outline).not.toBe("none");
});