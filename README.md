# WyziCaps
Boutique de démonstration (français uniquement) de keycaps inspirées de League of Legends et de Valorant, et de tableaux des champions de League of Legends. Générée par FlowStudioPro avec le preset `marketing`, puis habillée d'une identité de marque. Aucun paiement, aucune commande réelle, aucun service tiers au chargement des pages.

Projet de fan, ni affilié à Riot Games ni approuvé par Riot Games : voir « Visuels Riot Games » ci-dessous avant toute publication.
## Démarrer
```bash
pnpm install
pnpm fan-art:fetch   # facultatif : visuels officiels des champions et des agents pour la démo locale
pnpm check
pnpm dev
```
Puis ouvrir <http://localhost:3000>.

`pnpm check` inclut des tests de rendu (Playwright et axe-core à 360 px et 1440 px). `pnpm install` ne télécharge pas les navigateurs : exécuter une fois `pnpm exec playwright install chromium` (en CI : `pnpm exec playwright install --with-deps chromium`), ou définir `PLAYWRIGHT_CHANNEL=msedge` (ou `chrome`) pour utiliser un navigateur déjà installé.
## Organisation
- `/` : écran de choix entre les deux univers, puis une vitrine par univers.
- `/league-of-legends` : keycaps et tableaux, classés par région de Runeterra.
- `/valorant` : keycaps, classées par rôle d'agent.
- `/boutique` : tout le catalogue, filtrable, rangé en une section par univers ; `/boutique?q=…` affiche les résultats d'une recherche.
- Barre de recherche dans l'en-tête (`app/components/site-search.tsx`) : suggestions au fil de la frappe, au clavier comme à la souris. Le moteur (`content/search.ts`) tourne dans le navigateur, sans service externe.
- `/boutique/<slug>` : fiche produit, décorée par le personnage de son univers.

Le socle WyziCaps (en-tête, pied de page, pages communes) est neutre ; chaque univers remplace les jetons CSS dans sa zone (`[data-universe="lol"]`, `[data-universe="valorant"]`). Voir `docs/BRAND.md`.
## Visuels Riot Games
`pnpm fan-art:fetch` télécharge dans `public/fan-art/` les visuels listés dans `content/fan-art.json` : splash et écran de chargement des champions depuis Data Dragon (Riot Games), portraits des agents et cartes Valorant depuis valorant-api.com (API communautaire), convertis en WebP. Ce dossier est ignoré par git : les images © Riot Games ne sont jamais versionnées. Sans elles, le site reste complet et chaque scène garde un dégradé aux couleurs du produit. Relancer `pnpm build` après le téléchargement : la présence des fichiers est vérifiée au build.

La politique « Legal Jibber Jabber » de Riot Games interdit tout projet commercial avec ses illustrations, noms et marques sans licence écrite. `pnpm release:check` bloque donc la publication tant que `content/fan-art.json` active les visuels ou que des produits citent un champion ou un agent.
## Personnaliser
1. Compléter `PROJECT.md`.
2. Identité de marque : lire `docs/BRAND.md` (socle et deux univers, polices Cinzel et Teko, ton, règles d'usage), puis adapter `branding.json` et `app/globals.css` en gardant les mêmes valeurs (`tests/brand-contrast.test.mjs` les compare et vérifie les contrastes).
3. Catalogue fictif : `content/products.ts` (univers, collections, produits). Pour ajouter un produit : slug unique, univers, catégorie, collection, personnage déclaré dans `content/fan-art.json` (et carte pour Valorant), prix en centimes, illustration `art`. La fiche, le catalogue, les pages d'univers et le sitemap se mettent à jour seuls.
4. Panier : stocké uniquement dans le navigateur (`localStorage`, clé `wyzicaps:panier:v1`, slugs et quantités, aucune donnée personnelle). Aucun paiement n'est pris : la validation affiche un message de démonstration.
5. Compléter `content/legal.ts` avec les informations vérifiées de l’éditeur et de l’hébergeur.
6. Ajouter seulement les intégrations nécessaires, puis réviser la politique de confidentialité et la décision relative aux cookies.
## Publication
Le site est `noindex` par défaut. Définir `NEXT_PUBLIC_SITE_INDEXABLE=true` uniquement lorsque contenu, domaine, confidentialité et pages légales ont été validés, qu’aucune valeur « À compléter » ne subsiste et que la question des droits Riot Games est réglée.
