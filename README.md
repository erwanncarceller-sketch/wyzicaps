# WyziCaps
Boutique de démonstration de keycaps inspirées des champions de League of Legends (français uniquement), générée par FlowStudioPro avec le preset `marketing` puis habillée d'une identité de marque. Aucun paiement, aucune commande réelle, aucun service tiers au chargement des pages.

Projet de fan, ni affilié à Riot Games ni approuvé par Riot Games : voir « Illustrations des champions » ci-dessous avant toute publication.
## Démarrer
```bash
pnpm install
pnpm fan-art:fetch   # facultatif : illustrations officielles des champions pour la démo locale
pnpm check
pnpm dev
```
Puis ouvrir <http://localhost:3000>.

`pnpm check` inclut des tests de rendu (Playwright et axe-core à 360 px et 1440 px). `pnpm install` ne télécharge pas les navigateurs : exécuter une fois `pnpm exec playwright install chromium` (en CI : `pnpm exec playwright install --with-deps chromium`), ou définir `PLAYWRIGHT_CHANNEL=msedge` (ou `chrome`) pour utiliser un navigateur déjà installé.
## Illustrations des champions
`pnpm fan-art:fetch` télécharge depuis Data Dragon (Riot Games) le splash et l'écran de chargement de chaque champion listé dans `content/fan-art.json`, dans `public/fan-art/`. Ce dossier est ignoré par git : les images © Riot Games ne sont jamais versionnées. Sans elles, le site reste complet et chaque scène garde un dégradé aux couleurs du produit. Relancer `pnpm build` après le téléchargement : la présence des fichiers est vérifiée au build.

La politique « Legal Jibber Jabber » de Riot Games interdit tout projet commercial avec ses illustrations, noms et marques sans licence écrite. `pnpm release:check` bloque donc la publication tant que `content/fan-art.json` active les illustrations ou que des produits citent un champion.
## Personnaliser
1. Compléter `PROJECT.md`.
2. Identité de marque : lire `docs/BRAND.md` (palette de 5 couleurs, police Cinzel, ton, règles d'usage), puis adapter `branding.json` et le bloc `theme` de `app/globals.css` en gardant les mêmes valeurs (`tests/brand-contrast.test.mjs` les compare et vérifie les contrastes).
3. Boutique de démonstration : le catalogue fictif (14 produits, 6 régions) vit dans `content/products.ts`. Pour ajouter un produit, ajouter une entrée à `PRODUCTS` (slug unique, région, champion déclaré dans `content/fan-art.json`, prix en centimes, illustration `art`) : la fiche `/boutique/<slug>`, le catalogue et le sitemap se mettent à jour seuls. Les illustrations des touches sont des SVG inline (`app/components/shop/product-art.tsx`).
4. Panier : stocké uniquement dans le navigateur (`localStorage`, clé `wyzicaps:panier:v1`, slugs et quantités, aucune donnée personnelle). Aucun paiement n'est pris : la validation affiche un message de démonstration.
5. Remplacer les textes de `content/site.ts` et des pages (`app/page.tsx`, `app/a-propos/page.tsx`, `app/contact/page.tsx`).
6. Compléter `content/legal.ts` avec les informations vérifiées de l’éditeur et de l’hébergeur.
7. Ajouter seulement les intégrations nécessaires, puis réviser la politique de confidentialité et la décision relative aux cookies.
## Publication
Le site est `noindex` par défaut. Définir `NEXT_PUBLIC_SITE_INDEXABLE=true` uniquement lorsque contenu, domaine, confidentialité et pages légales ont été validés, qu’aucune valeur « À compléter » ne subsiste et que la question des droits Riot Games est réglée.
