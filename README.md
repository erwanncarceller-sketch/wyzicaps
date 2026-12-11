# WyziKeyCaps

Boutique de démonstration de keycaps (français uniquement), générée par FlowStudioPro avec le preset `marketing` puis habillée d'une identité de marque. Aucun paiement, aucune commande réelle, aucun service tiers.

## Démarrer

```bash
pnpm install
pnpm check
pnpm dev
```

Puis ouvrir <http://localhost:3000>.

`pnpm check` inclut des tests de rendu (Playwright et axe-core à 360 px et 1440 px). `pnpm install` ne télécharge pas les navigateurs : exécuter une fois `pnpm exec playwright install chromium` (en CI : `pnpm exec playwright install --with-deps chromium`), ou définir `PLAYWRIGHT_CHANNEL=msedge` (ou `chrome`) pour utiliser un navigateur déjà installé.

## Personnaliser

1. Compléter `PROJECT.md`.
2. Identité de marque : lire `docs/BRAND.md` (palette de 5 couleurs, typographie, ton, règles d'usage), puis adapter `branding.json` et le bloc `theme` de `app/globals.css` en gardant les mêmes valeurs (`tests/brand-contrast.test.mjs` les compare et vérifie les contrastes).
3. Boutique de démonstration : le catalogue fictif (14 produits) vit dans `content/products.ts`. Pour ajouter un produit, ajouter une entrée à `PRODUCTS` (slug unique, prix en centimes, illustration `art`) : la fiche `/boutique/<slug>`, le catalogue et le sitemap se mettent à jour seuls. Les illustrations sont des SVG inline (`app/components/shop/product-art.tsx`).
4. Panier : stocké uniquement dans le navigateur (`localStorage`, clé `wyzikeycaps:panier:v1`, slugs et quantités, aucune donnée personnelle). Aucun paiement n'est pris : la validation affiche un message de démonstration.
5. Remplacer les textes de `content/site.ts` et des pages (`app/page.tsx`, `app/a-propos/page.tsx`, `app/contact/page.tsx`).
6. Compléter `content/legal.ts` avec les informations vérifiées de l’éditeur et de l’hébergeur.
7. Ajouter seulement les intégrations nécessaires, puis réviser la politique de confidentialité et la décision relative aux cookies.
## Publication

Le site est `noindex` par défaut. Définir `NEXT_PUBLIC_SITE_INDEXABLE=true` uniquement lorsque contenu, domaine, confidentialité et pages légales ont été validés et qu’aucune valeur « À compléter » ne subsiste.
