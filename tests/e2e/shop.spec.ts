import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { CATEGORIES, COLLECTIONS, PRODUCTS, SHIPPING, UNIVERSES, formatPrice, getProduct, productsOf } from "../../content/products";

const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const CART_KEY = "wyzicaps:panier:v1";
const EXPENSIVE = "renarde-celeste";
const CHEAP = "espace-demacia";

/** textContent et non innerText : Valorant affiche ses titres en capitales via CSS. */
async function visibleNames(page: Page): Promise<string[]> {
  return (await page.locator(".product-grid .product-card h3").allTextContents()).map((name) => name.trim());
}

/** Prix affichés, grille par grille (la boutique range les résultats par univers). */
async function pricesByGrid(page: Page): Promise<number[][]> {
  const grids = page.locator(".product-grid");
  const result: number[][] = [];
  for (let index = 0; index < (await grids.count()); index += 1) {
    const names = (await grids.nth(index).locator(".product-card h3").allTextContents()).map((name) => name.trim());
    result.push(names.map((name) => PRODUCTS.find((product) => product.name === name)?.priceCents ?? -1));
  }
  return result;
}

async function seedCart(page: Page, lines: { slug: string; qty: number }[]) {
  await page.goto("/");
  await page.evaluate(([key, value]) => window.localStorage.setItem(key, value), [CART_KEY, JSON.stringify(lines)]);
}

test.describe("cohérence des données", () => {
  test("slugs uniques et champs valides", () => {
    const slugs = PRODUCTS.map((product) => product.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    const categories = CATEGORIES.map((category) => category.id);
    for (const product of PRODUCTS) {
      expect(product.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(Number.isInteger(product.priceCents) && product.priceCents > 0).toBe(true);
      expect(categories).toContain(product.category);
      expect(product.description.length).toBeGreaterThan(0);
      expect(product.includes.length).toBeGreaterThan(0);
      expect(product.art.colors).toHaveLength(3);
      for (const color of product.art.colors) expect(color).toMatch(/^#[0-9A-Fa-f]{6}$/);
    }
  });

  test("univers, collections et personnages cohérents", () => {
    for (const product of PRODUCTS) {
      const collection = COLLECTIONS.find((item) => item.id === product.collection);
      expect(collection?.universe).toBe(product.universe);
      expect(product.description.join(" ")).toContain(product.figure);
      if (product.universe === "valorant") {
        expect(product.category).not.toBe("tableaux");
        expect(product.scene).toBeTruthy();
      }
      if (product.category === "tableaux") expect(product.art.kind).toBe("tableau");
    }
    for (const collection of COLLECTIONS) {
      expect(getProduct(collection.flagship)?.collection).toBe(collection.id);
    }
    for (const universe of UNIVERSES) {
      expect(productsOf(universe.id).length).toBeGreaterThan(0);
      expect(productsOf(universe.id).filter((product) => product.featured).length).toBeGreaterThanOrEqual(4);
    }
  });

  test("le seuil de livraison offerte est atteignable et utile", () => {
    expect(PRODUCTS.some((product) => product.priceCents >= SHIPPING.freeFromCents)).toBe(true);
    expect(PRODUCTS.some((product) => product.priceCents < SHIPPING.freeFromCents)).toBe(true);
  });
});

test.describe("catalogue", () => {
  test("affiche tous les produits, rangés par univers", async ({ page }) => {
    await page.goto("/boutique");
    await expect(page.locator(".product-grid .product-card")).toHaveCount(PRODUCTS.length);
    await expect(page.locator(".catalogue__count")).toHaveText(`${PRODUCTS.length} produits`);
    for (const universe of UNIVERSES) {
      const section = page.locator(`.catalogue__universe[data-universe="${universe.id}"]`);
      await expect(section.getByRole("heading", { level: 2, name: new RegExp(universe.name) })).toBeVisible();
      await expect(section.locator(`.product-card[data-universe="${universe.id}"]`)).toHaveCount(productsOf(universe.id).length);
      await expect(section.locator(".product-card")).toHaveCount(productsOf(universe.id).length);
    }
  });

  for (const category of CATEGORIES) {
    test(`filtre par type : ${category.label}`, async ({ page }) => {
      await page.goto("/boutique");
      const button = page.getByRole("button", { name: category.label, exact: true });
      await button.click();
      await expect(button).toHaveAttribute("aria-pressed", "true");
      const expected = PRODUCTS.filter((product) => product.category === category.id);
      await expect(page.locator(".product-grid .product-card")).toHaveCount(expected.length);
      expect((await visibleNames(page)).sort()).toEqual(expected.map((product) => product.name).sort());
      await page.getByRole("button", { name: "Tout", exact: true }).click();
      await expect(page.locator(".product-grid .product-card")).toHaveCount(PRODUCTS.length);
    });
  }

  test("filtre par univers puis par collection", async ({ page }) => {
    await page.goto("/boutique");
    await page.locator(".catalogue").getByLabel("Univers").selectOption("valorant");
    await expect(page.locator(".product-grid .product-card")).toHaveCount(productsOf("valorant").length);
    await expect(page.locator('.catalogue__universe[data-universe="lol"]')).toHaveCount(0);
    await page.locator(".catalogue").getByLabel("Collection").selectOption("duellistes");
    const expected = PRODUCTS.filter((product) => product.collection === "duellistes");
    await expect(page.locator(".product-grid .product-card")).toHaveCount(expected.length);
  });

  test("filtre par profil et état vide", async ({ page }) => {
    await page.goto("/boutique");
    const profile = page.getByLabel("Profil");
    await profile.selectOption("XDA");
    const expected = PRODUCTS.filter((product) => product.profile === "XDA");
    await expect(page.locator(".product-grid .product-card")).toHaveCount(expected.length);
    await page.getByRole("button", { name: "Tableaux", exact: true }).click();
    await expect(page.locator(".product-grid")).toHaveCount(0);
    await expect(page.getByText("Aucun produit ne correspond à ces filtres.")).toBeVisible();
    await expect(page.locator(".catalogue__count")).toHaveText("0 produit");
  });

  test("tri par prix dans chaque univers", async ({ page }) => {
    await page.goto("/boutique");
    const sort = page.getByLabel("Trier par");
    await sort.selectOption("prix-asc");
    for (const prices of await pricesByGrid(page)) {
      expect(prices).toEqual([...prices].sort((a, b) => a - b));
      expect(prices).not.toContain(-1);
    }
    await sort.selectOption("prix-desc");
    for (const prices of await pricesByGrid(page)) {
      expect(prices).toEqual([...prices].sort((a, b) => b - a));
    }
  });
});

test.describe("pages d'univers", () => {
  for (const universe of UNIVERSES) {
    test(`${universe.name} ne montre que ses propres produits`, async ({ page }) => {
      await page.goto(universe.route);
      await expect(page.locator("main")).toHaveAttribute("data-universe", universe.id);
      const cards = page.locator(".product-grid .product-card");
      await expect(cards).toHaveCount(productsOf(universe.id).length);
      const universes = await cards.evaluateAll((nodes) => nodes.map((node) => node.getAttribute("data-universe")));
      expect(new Set(universes)).toEqual(new Set([universe.id]));
    });
  }
});

test.describe("fiches produit", () => {
  for (const product of PRODUCTS) {
    test(`fiche ${product.slug}`, async ({ page }) => {
      const response = await page.goto(`/boutique/${product.slug}`);
      expect(response?.status()).toBe(200);
      await expect(page.locator("main")).toHaveAttribute("data-universe", product.universe);
      const h1 = page.getByRole("heading", { level: 1 });
      await expect(h1).toHaveCount(1);
      await expect(h1).toHaveText(product.name);
      await expect(page.locator(".product-page__price")).toHaveText(formatPrice(product.priceCents));
      const canonical = new URL((await page.locator('link[rel="canonical"]').getAttribute("href")) ?? "", "http://invalide");
      expect(canonical.pathname).toBe(`/boutique/${product.slug}`);
      await expect(page.locator('.product-page__visual svg[role="img"]')).toHaveCount(1);
      await expect(page.getByRole("button", { name: /Ajouter au panier/ })).toBeVisible();
      const related = await page.locator(".product-grid .product-card").evaluateAll((nodes) => nodes.map((node) => node.getAttribute("data-universe")));
      for (const universe of related) expect(universe).toBe(product.universe);
      const results = await new AxeBuilder({ page }).withTags(tags).analyze();
      expect(results.violations.map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.target.join(" ")).join(" | ")}`)).toEqual([]);
    });
  }

  test("un produit inconnu renvoie 404", async ({ page }) => {
    const response = await page.goto("/boutique/inexistante");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1, name: "Page introuvable" })).toBeVisible();
  });
});

test.describe("panier", () => {
  test("vide par défaut", async ({ page }) => {
    await page.goto("/panier");
    await expect(page.getByText("Votre panier est vide.")).toBeVisible();
    await expect(page.getByRole("link", { name: "Voir la boutique" })).toHaveAttribute("href", "/boutique");
    await expect(page.getByRole("link", { name: "Panier, 0 article" })).toBeVisible();
  });

  test("ajout, persistance, quantité et suppression", async ({ page }) => {
    const product = getProduct(EXPENSIVE);
    if (!product) throw new Error(`produit ${EXPENSIVE} absent`);
    await page.goto(`/boutique/${product.slug}`);
    await page.getByRole("button", { name: /Ajouter au panier/ }).click();
    await expect(page.locator(".add-to-cart__status")).toHaveText("Ajouté au panier");
    await expect(page.getByRole("link", { name: "Panier, 1 article" })).toBeVisible();

    await page.reload();
    await expect(page.getByRole("link", { name: "Panier, 1 article" })).toBeVisible();

    await page.getByRole("link", { name: /^Panier, / }).click();
    await expect(page).toHaveURL(/\/panier$/);
    await expect(page.getByRole("link", { name: product.name })).toBeVisible();
    const summary = page.locator(".cart__summary");
    await expect(summary).toContainText(formatPrice(product.priceCents));

    await page.getByRole("button", { name: `Augmenter la quantité de ${product.name}` }).click();
    await expect(page.getByRole("link", { name: "Panier, 2 articles" })).toBeVisible();
    await expect(page.locator(".cart-line__total")).toHaveText(formatPrice(product.priceCents * 2));
    await page.getByRole("button", { name: `Diminuer la quantité de ${product.name}` }).click();
    await expect(page.getByRole("link", { name: "Panier, 1 article" })).toBeVisible();
    await expect(page.getByRole("button", { name: `Diminuer la quantité de ${product.name}` })).toBeDisabled();

    await page.reload();
    await expect(page.getByRole("link", { name: product.name })).toBeVisible();

    await page.getByRole("button", { name: `Retirer ${product.name}` }).click();
    await expect(page.getByText("Votre panier est vide.")).toBeVisible();
    await expect(page.getByRole("link", { name: "Panier, 0 article" })).toBeVisible();
  });

  test("un tableau et une keycap Valorant cohabitent dans le panier", async ({ page }) => {
    await seedCart(page, [{ slug: "tableau-chaos-zaun", qty: 1 }, { slug: "set-vent-arriere", qty: 1 }]);
    await page.goto("/panier");
    await expect(page.locator(".cart-line")).toHaveCount(2);
    await expect(page.getByRole("link", { name: "Panier, 2 articles" })).toBeVisible();
  });

  test("la quantité est plafonnée à 10", async ({ page }) => {
    await seedCart(page, [{ slug: CHEAP, qty: 10 }]);
    await page.goto("/panier");
    await expect(page.getByRole("button", { name: /Augmenter la quantité/ })).toBeDisabled();
  });

  test("livraison offerte au-dessus du seuil", async ({ page }) => {
    const set = getProduct(EXPENSIVE);
    expect(set && set.priceCents >= SHIPPING.freeFromCents).toBe(true);
    await seedCart(page, [{ slug: EXPENSIVE, qty: 1 }]);
    await page.goto("/panier");
    const shippingRow = page.locator(".cart__summary dl > div").filter({ hasText: "Livraison" });
    await expect(shippingRow).toContainText("Offerte");
    await expect(page.locator(".cart__total dd")).toHaveText(formatPrice(set?.priceCents ?? 0));
  });

  test("livraison payante sous le seuil", async ({ page }) => {
    const key = getProduct(CHEAP);
    expect(key && key.priceCents < SHIPPING.freeFromCents).toBe(true);
    await seedCart(page, [{ slug: CHEAP, qty: 1 }]);
    await page.goto("/panier");
    const shippingRow = page.locator(".cart__summary dl > div").filter({ hasText: "Livraison" });
    await expect(shippingRow).toContainText(formatPrice(SHIPPING.flatCents));
    await expect(page.locator(".cart__total dd")).toHaveText(formatPrice((key?.priceCents ?? 0) + SHIPPING.flatCents));
  });

  test("la validation reste une démonstration", async ({ page }) => {
    await seedCart(page, [{ slug: EXPENSIVE, qty: 1 }]);
    await page.goto("/panier");
    await page.getByRole("button", { name: "Valider la commande (démo)" }).click();
    await expect(page.locator(".cart__status")).toContainText("aucun paiement n’est pris");
  });

  test("un localStorage corrompu donne un panier vide sans erreur", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    for (const corrupt of ["{pas du json", "{\"a\":1}", JSON.stringify([{ slug: "inconnu", qty: 1 }, { slug: EXPENSIVE, qty: 99 }, null, 3])]) {
      await page.goto("/");
      await page.evaluate(([key, value]) => window.localStorage.setItem(key, value), [CART_KEY, corrupt]);
      await page.goto("/panier");
      await expect(page.getByText("Votre panier est vide.")).toBeVisible();
      await expect(page.getByRole("link", { name: "Panier, 0 article" })).toBeVisible();
    }
    expect(errors).toEqual([]);
  });
});

test.describe("navigation vers une fiche", () => {
  for (const from of ["/boutique", "/", "/valorant"]) {
    test(`depuis ${from}, la fiche s'ouvre en haut de page`, async ({ page }) => {
      await page.goto(from);
      const links = page.locator(".product-grid .product-card__link");
      const link = links.nth((await links.count()) - 1);
      await link.scrollIntoViewIfNeeded();
      await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(300);
      const target = (await link.getAttribute("href")) ?? "";
      await link.click();
      await page.waitForURL(`**${target}`);
      await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
      await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 3000 }).toBeLessThanOrEqual(2);
    });
  }
});

test("aucune requête hors origine", async ({ page, baseURL }) => {
  const origin = new URL(baseURL ?? "http://localhost:3100").origin;
  const foreign: string[] = [];
  page.on("request", (request) => {
    const url = request.url();
    if (url.startsWith("data:") || url.startsWith("blob:")) return;
    if (new URL(url).origin !== origin) foreign.push(url);
  });
  for (const route of ["/", "/league-of-legends", "/valorant", "/boutique", "/boutique/set-vent-arriere", "/boutique/tableau-renarde-neuf-queues"]) {
    await page.goto(route);
  }
  await page.goto(`/boutique/${EXPENSIVE}`);
  await page.getByRole("button", { name: /Ajouter au panier/ }).click();
  await page.goto("/panier");
  await expect(page.getByRole("link", { name: "Renarde céleste" })).toBeVisible();
  expect(foreign).toEqual([]);
});

test("prefers-reduced-motion neutralise les transitions", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/boutique");
  const durations = await page.locator(".button, .chip").evaluateAll((nodes) => nodes.map((node) => getComputedStyle(node).transitionDuration));
  expect(durations.length).toBeGreaterThan(0);
  expect(durations.filter((duration) => !duration.split(",").every((part) => parseFloat(part) === 0))).toEqual([]);
});
