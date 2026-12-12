# Assets et licences

| Fichier | Usage | Licence |
| --- | --- | --- |
| `app/icon.svg` | Favicon : touche vue de dessus, « W » Parchemin, trait Or et Rouge | CC0 1.0 (domaine public), créé pour WyziCaps |
| `app/components/brand-mark.tsx` | Logo en SVG inline (même dessin que l'icône) | CC0 1.0, créé pour WyziCaps |
| `app/components/shop/product-art.tsx` | Illustrations des produits en SVG inline (jeux de touches, touches artisanales, pavé, barre d'espace, cadre des tableaux) | CC0 1.0, créé pour WyziCaps |
| `public/textures/dot-grid.svg`, `hextech-grid.svg`, `tactical-grid.svg` | Trames de fond du socle, de League of Legends et de Valorant | CC0 1.0, créées pour WyziCaps |
| `app/opengraph-image.tsx` | Image Open Graph générée au build (police par défaut de `next/og`) | CC0 1.0 (code) |
| `app/fonts/Cinzel-Variable-latin.woff2` | Titres de l'univers League of Legends, auto-hébergée, sous-ensemble latin | SIL Open Font License 1.1, © The Cinzel Project Authors ; source : paquet npm `@fontsource-variable/cinzel` 5.3.1 (projet `google/fonts`) ; licence dans `app/fonts/Cinzel-OFL.txt` |
| `app/fonts/Teko-Variable-latin.woff2` | Titres de l'univers Valorant, auto-hébergée, sous-ensemble latin | SIL Open Font License 1.1, © The Teko Project Authors ; source : paquet npm `@fontsource-variable/teko` 5.3.1 (projet `google/fonts`) ; licence dans `app/fonts/Teko-OFL.txt` |
| `public/fan-art/*.jpg`, `*.webp` | Splash et écran de chargement des champions League of Legends, avec leurs déclinaisons WebP (grand format pour les scènes, `-sm` pour les cartes et le mobile) | **© Riot Games, Inc.** Non versionnés (dossier ignoré par git), téléchargés depuis Data Dragon par `pnpm fan-art:fetch`. |
| `public/fan-art/valorant/agents/*.webp`, `maps/*.webp` | Portraits des agents et illustrations des cartes Valorant, convertis en WebP (grand format et `-sm`) | **© Riot Games, Inc.** Non versionnés, téléchargés par `pnpm fan-art:fetch` depuis valorant-api.com (API communautaire, non officielle, qui redistribue les visuels du jeu). |

Les visuels Riot Games sont limités à une démo locale non commerciale, dans le cadre de la politique « Legal Jibber Jabber » de Riot Games. La publication est bloquée par `scripts/release-check.mjs`. Les tableaux reproduisent des illustrations officielles : leur vente exige une licence de Riot Games.

Mention exigée par Riot Games pour un projet de fan partagé (affichée dans le pied de page tant que `content/fan-art.json` active les visuels) :

> WyziCaps was created under Riot Games' "Legal Jibber Jabber" policy using assets owned by Riot Games. Riot Games does not endorse or sponsor this project.

Les produits, prix et engagements de la boutique sont fictifs (boutique de démonstration).
