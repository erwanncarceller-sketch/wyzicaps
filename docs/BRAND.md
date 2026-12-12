# Charte de marque WyziCaps

WyziCaps est un atelier français imaginaire de keycaps (touches de clavier mécanique) et de tableaux, inspirés de deux jeux de Riot Games : League of Legends et Valorant. Le site est une boutique de démonstration : aucun paiement, aucune commande enregistrée. C'est un projet de fan, ni affilié à Riot Games ni approuvé par Riot Games.

## Positionnement

- **League of Legends** : keycaps (jeux de touches et touches uniques) et tableaux des champions, classés par région de Runeterra.
- **Valorant** : keycaps uniquement, classées par rôle d'agent (duellistes, initiateurs, contrôleurs, sentinelles).
- Baseline de la marque : « Deux univers, un seul clavier. »
- Baselines des univers : « Des touches dignes de la Faille. » (League of Legends) et « Des touches taillées pour le clutch. » (Valorant).

## Architecture visuelle : un socle, deux univers

Le site est construit en trois couches, pour que les deux univers cohabitent sans se marcher dessus :

1. **Le socle WyziCaps** habille l'en-tête (avec la barre de recherche), le pied de page et les pages communes (accueil, boutique, panier, pages légales). Il est neutre : Abysse, Nuit et Parchemin, polices système. Il ne prend jamais la couleur d'un univers.
2. **L'univers League of Legends** (`[data-universe="lol"]`) : Or et Rune, police Cinzel, équerres d'Or aux angles, trame hexagonale.
3. **L'univers Valorant** (`[data-universe="valorant"]`) : Rouge et Os, police Teko en capitales, angles coupés, trait rouge, grille tactique.

Règles de cohabitation :

- Une zone porte un seul univers : une page d'univers, une fiche produit, une moitié de l'écran de choix, une section de la boutique, une carte produit. Les jetons CSS (`--primary`, `--accent`, `--display`, `--line`, `--texture`) sont remplacés dans la zone ; les composants restent les mêmes.
- Sur les pages communes, les deux univers ne se mélangent jamais dans une même grille : la boutique range ses résultats en une section par univers, l'accueil les présente côte à côte.
- L'en-tête et le pied de page relient les deux univers par un seul détail : un filet qui passe de l'Or au Rouge en traversant le Parchemin.

## Palette

### Socle (3 couleurs)

| Nom | Hex | Rôle | Token CSS |
| --- | --- | --- | --- |
| Abysse | `#070B14` | fond de page, texte sur les boutons clairs | `--background`, `--primary-contrast`, `--accent-contrast` |
| Nuit | `#0E1A2B` | surfaces : cartes, panneaux, pied de page | `--surface` |
| Parchemin | `#F0E6D2` | texte, titres, boutons et liens du socle | `--text`, `--primary`, `--accent` |

Dérivés autorisés (mélanges du socle, pas de nouvelle teinte) :

- Parchemin atténué `#B8B3A8` (Parchemin à 75 % sur Nuit) : texte secondaire, `--muted`.
- Filet `#313236` (Parchemin à 18 % sur Abysse) : bordures décoratives, `--border`.
- Transparences d'Abysse pour les voiles posés sur les illustrations.

### League of Legends (2 couleurs)

| Nom | Hex | Rôle |
| --- | --- | --- |
| Or | `#C8AA6E` | titres h2 et h3, boutons, cadres, prix |
| Rune | `#0AC8B9` | seul accent vif : « Ajouter au panier », pastilles, surtitres, focus |

### Valorant (2 couleurs)

| Nom | Hex | Rôle |
| --- | --- | --- |
| Os | `#ECE8E1` | titres, boutons secondaires, cadres |
| Rouge | `#FF4655` | seul accent vif : « Ajouter au panier », traits, surtitres, focus |

Un écran affiche au plus cinq couleurs : le socle et les deux couleurs de l'univers en cours. Chaque produit porte en plus une « lueur » propre à son personnage (violet pour Ahri, cyan pour Jett…). Elle colore uniquement l'illustration, les halos et les bordures au survol, jamais du texte.

### Contrastes (WCAG 2.2)

| Paire | Ratio | Usage |
| --- | --- | --- |
| Parchemin / Abysse | 15,8 | texte principal |
| Parchemin / Nuit | 14,1 | texte des cartes et panneaux |
| Parchemin atténué / Nuit | 8,4 | texte secondaire |
| Or / Abysse | 8,8 | titres et prix League of Legends |
| Rune / Abysse | 9,3 | surtitres, focus League of Legends |
| Abysse / Rune | 9,3 | bouton « Ajouter au panier » League of Legends |
| Os / Abysse | 16,1 | titres Valorant |
| Rouge / Abysse | 5,9 | surtitres, focus Valorant |
| Rouge / Nuit | 5,2 | surtitres dans les panneaux Valorant |
| Abysse / Rouge | 5,9 | bouton « Ajouter au panier » Valorant |
| Filet / Abysse | 2,0 | **décoratif uniquement**, jamais porteur de sens |

Sur une illustration, le texte est toujours posé sur un voile d'Abysse d'au moins 80 % d'opacité.

## Typographie

- **Socle** (`--font-display`) : polices système (Segoe UI Variable Display, Avenir Next, Helvetica Neue), graisse 800. Texte courant (`--font-sans`) : system-ui, Segoe UI, Roboto. Prix et spécifications (`--font-mono`) : ui-monospace, Cascadia Code.
- **League of Legends** : **Cinzel**, capitales romaines gravées, l'esprit des inscriptions de Runeterra. Fichier `app/fonts/Cinzel-Variable-latin.woff2` (25 Ko), licence `app/fonts/Cinzel-OFL.txt`.
- **Valorant** : **Teko**, capitales étroites et anguleuses, en majuscules. Fichier `app/fonts/Teko-Variable-latin.woff2` (15 Ko), licence `app/fonts/Teko-OFL.txt`.

Les deux polices sont sous SIL Open Font License 1.1, réduites aux caractères latins (français compris) et auto-hébergées : aucune requête vers un tiers, compatibles avec `font-src 'self'`.

## Ton éditorial

Vouvoiement, phrases courtes, concret (matériau, profil, épaisseur, format). Les clins d'œil aux jeux sont compris des joueurs sans exclure les autres. On écrit « touches » et « jeu de touches » ; « keycaps » reste réservé aux accroches.

Exemples de textes :

1. **Choix d'univers** : « Choisissez votre univers. »
2. **Fiche League of Legends** : « Le Set Renarde céleste s'inspire d'Ahri. Les légendes violettes sont injectées en double couche : elles ne s'effacent jamais. »
3. **Fiche Valorant** : « Le Set Vent arrière s'inspire de Jett, la duelliste coréenne qui se joue du vent. »
4. **Tableau** : « Il arrive prêt à accrocher, avec ses crochets et ses chevilles. »
5. **Panier vide** : « Votre panier est vide. Champions et agents vous attendent à l'atelier. »
6. **Mention démo** : « Boutique de démonstration : aucun paiement n'est pris et aucune commande n'est enregistrée. »

## Formes et mouvement

- Socle : coins de 0,25 et 0,5 rem, filets fins.
- League of Legends : équerres d'Or aux angles des panneaux, halos dorés et turquoise.
- Valorant : angles vifs, coins coupés sur les boutons et les cartes, trait rouge en haut des panneaux, diagonales rouges dans les voiles.
- Écran de choix : les deux univers se partagent l'écran en diagonale ; la moitié survolée s'élargit.
- Accueils d'univers : fondu entre quatre personnages (7 s chacun), lent zoom et particules. Un bouton « Mettre l'animation en pause » est toujours présent (WCAG 2.2.2).
- Fiche produit : le décor apparaît par un zoom arrière de 1,6 s, l'agent Valorant glisse en place, une seule fois.
- Sous `prefers-reduced-motion: reduce`, tout est figé : première scène fixe, aucune particule, aucune transition.

## Règles d'usage

- Un seul bouton d'accent (Rune ou Rouge) par écran.
- Le focus clavier est toujours visible : anneau de 3 px à la couleur d'accent ; sur un bouton Valorant à angles coupés, l'anneau passe à l'intérieur du bouton.
- La couleur ne porte jamais seule une information.
- Les illustrations des personnages sont décoratives : elles ne remplacent jamais le nom du produit ni l'illustration des touches.

**À faire** : poser le texte sur un voile sombre, citer matière, profil et format, garder le personnage reconnaissable.

**À éviter** : mélanger les deux univers dans une même grille, mettre de l'Or dans Valorant ou du Rouge dans League of Legends, texte sur une zone claire de l'illustration, polices distantes.

## Riot Games et propriété intellectuelle

League of Legends, Valorant, leurs personnages, leurs lieux et leurs illustrations appartiennent à Riot Games, Inc. La politique « Legal Jibber Jabber » de Riot Games autorise les projets de fans gratuits et non commerciaux, mais interdit les projets commerciaux et l'usage des noms et marques de Riot sans licence écrite.

Conséquences pour ce projet :

- Les visuels officiels sont téléchargés par `pnpm fan-art:fetch` dans `public/fan-art/`, dossier ignoré par git : ils ne sont jamais versionnés. Sources : Data Dragon (Riot Games) pour League of Legends, valorant-api.com (API communautaire, non officielle) pour Valorant.
- Le pied de page affiche la mention de projet de fan exigée par Riot Games tant que `content/fan-art.json` active les visuels.
- `scripts/release-check.mjs` bloque toute publication tant que les visuels sont actifs ou que des produits citent un champion ou un agent.
- Les tableaux reproduisent des illustrations officielles : les vendre exige une licence de Riot Games. Pour vendre réellement : obtenir une licence, ou remplacer personnages, lieux et illustrations par un univers original.
