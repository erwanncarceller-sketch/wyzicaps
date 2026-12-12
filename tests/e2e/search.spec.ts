import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { PRODUCTS, getProduct } from "../../content/products";
import { normalize, searchProducts } from "../../content/search";

const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

/** Champ de recherche de l'en-tête ; sur mobile, il faut d'abord déplier la barre. */
async function searchBox(page: Page) {
  const toggle = page.locator(".site-search__toggle");
  if (await toggle.isVisible()) await toggle.click();
  const input = page.getByRole("combobox", { name: "Rechercher un produit" });
  await expect(input).toBeVisible();
  return input;
}

test.describe("moteur de recherche", () => {
  test("insensible à la casse et aux accents", () => {
    expect(normalize("Échap « Poro »")).toBe("echap poro");
    expect(searchProducts("PORO").map((product) => product.slug)).toEqual(["echap-poro"]);
    expect(searchProducts("imperatrice")[0]?.slug).toBe("set-imperatrice");
  });

  test("cherche par personnage, collection, univers et type", () => {
    expect(searchProducts("jinx").map((product) => product.slug).sort()).toEqual(["chaos-neon", "tableau-chaos-zaun"]);
    expect(searchProducts("reyna").map((product) => product.slug)).toEqual(["set-imperatrice"]);
    expect(searchProducts("ionia").every((product) => product.collection === "ionia")).toBe(true);
    expect(searchProducts("valorant")).toHaveLength(PRODUCTS.filter((product) => product.universe === "valorant").length);
    expect(searchProducts("tableau ahri").map((product) => product.slug)).toEqual(["tableau-renarde-neuf-queues"]);
  });

  test("tous les mots doivent correspondre, et le nom passe en premier", () => {
    expect(searchProducts("jett reyna")).toEqual([]);
    expect(searchProducts("zzzz")).toEqual([]);
    expect(searchProducts("   ")).toEqual([]);
    expect(searchProducts("lumiere")[0]?.slug).toBe("lumiere-prismatique");
  });
});

test.describe("barre de recherche", () => {
  test("propose des suggestions et ouvre la fiche au clavier", async ({ page }) => {
    await page.goto("/valorant");
    const input = await searchBox(page);
    await input.fill("jinx");
    const listbox = page.getByRole("listbox", { name: "Suggestions" });
    await expect(listbox).toBeVisible();
    await expect(input).toHaveAttribute("aria-expanded", "true");
    const first = searchProducts("jinx")[0];
    await expect(listbox.getByRole("option").first()).toContainText(first.name);
    await expect(listbox.getByRole("option", { name: /Voir les 2 résultats/ })).toBeVisible();
    await input.press("ArrowDown");
    await expect(input).toHaveAttribute("aria-activedescendant", `site-search-listbox-${first.slug}`);
    await expect(listbox.getByRole("option").first()).toHaveAttribute("aria-selected", "true");
    await input.press("Enter");
    await page.waitForURL(`**/boutique/${first.slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(first.name);
  });

  test("Échap ferme les suggestions, un clic ouvre la fiche", async ({ page }) => {
    await page.goto("/");
    const input = await searchBox(page);
    await input.fill("poro");
    const option = page.getByRole("option", { name: /Poro/ });
    await expect(option).toBeVisible();
    await input.press("Escape");
    await expect(page.getByRole("listbox", { name: "Suggestions" })).toBeHidden();
    await expect(input).toHaveAttribute("aria-expanded", "false");
    await input.fill("poro ");
    await option.click();
    await page.waitForURL("**/boutique/echap-poro");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(getProduct("echap-poro")?.name ?? "");
  });

  test("Entrée sans sélection ouvre la boutique filtrée, puis la recherche s'efface", async ({ page }) => {
    await page.goto("/league-of-legends");
    const input = await searchBox(page);
    await input.fill("Tableau");
    await input.press("Enter");
    await page.waitForURL(/\/boutique\?q=Tableau$/);
    const expected = searchProducts("Tableau");
    await expect(page.locator(".product-grid .product-card")).toHaveCount(expected.length);
    await expect(page.getByText("Résultats pour « Tableau »")).toBeVisible();
    await page.getByRole("link", { name: "Effacer la recherche" }).click();
    await expect(page).toHaveURL(/\/boutique$/);
    await expect(page.locator(".product-grid .product-card")).toHaveCount(PRODUCTS.length);
  });

  test("une recherche sans résultat le dit clairement", async ({ page }) => {
    await page.goto("/boutique?q=zzzz");
    await expect(page.getByText("Aucun produit ne correspond à « zzzz »")).toBeVisible();
    await expect(page.locator(".catalogue__count")).toHaveText("0 produit");
    const input = await searchBox(page);
    await input.fill("zzzz");
    await expect(page.locator(".site-search__empty")).toHaveText("Aucun produit pour « zzzz ».");
    await expect(page.getByRole("listbox", { name: "Suggestions" })).toBeHidden();
  });

  test("les suggestions ouvertes restent accessibles", async ({ page }) => {
    await page.goto("/boutique");
    const input = await searchBox(page);
    await input.fill("set");
    await expect(page.getByRole("listbox", { name: "Suggestions" })).toBeVisible();
    await input.press("ArrowDown");
    const results = await new AxeBuilder({ page }).include(".site-header").withTags(tags).analyze();
    expect(results.violations.map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.target.join(" ")).join(" | ")}`)).toEqual([]);
  });
});
