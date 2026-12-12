# Charte de marque WyziCaps

WyziCaps est un atelier français imaginaire de keycaps (touches de clavier mécanique) inspirées des champions de League of Legends. Le site est une boutique de démonstration : aucun paiement, aucune commande enregistrée. C'est un projet de fan, ni affilié à Riot Games ni approuvé par Riot Games.

## Positionnement

Chaque création part d'un champion et de sa région de Runeterra : sa palette, ses matières, son caractère. On garde l'esprit du champion, pas son déguisement : un clavier doit rester lisible et agréable au quotidien.

- Promesse : « Chaque champion mérite son clavier. »
- Baseline : « Des touches dignes de la Faille. »
- Collections : les six régions (Ionia, Zaun, Demacia, Piltover, Freljord, Îles obscures). Chaque région a une création phare.

## Ton éditorial

Vouvoiement, phrases courtes, concret (matériau, profil, épaisseur), avec des clins d'œil au jeu que comprennent les joueurs sans exclure les autres. Le vocabulaire du jeu sert la description, jamais l'inverse : on écrit « touches » et « jeu de touches » ; « keycaps » reste réservé à la marque et aux accroches.

Exemples de textes :

1. **Titre d'accueil** : « Des touches dignes de la Faille. »
2. **Fiche produit** : « Le Set Renarde céleste s'inspire d'Ahri. Les légendes violettes sont injectées en double couche : elles ne s'effacent jamais. »
3. **Panier vide** : « Votre panier est vide. Les champions vous attendent à l'atelier. »
4. **Erreur de formulaire** : « Erreur : indiquez une adresse e-mail valide, par exemple nom@exemple.fr. »
5. **Mention démo** : « Boutique de démonstration : aucun paiement n'est pris et aucune commande n'est enregistrée. »
6. **Contact** : « Écrivez-nous : nous répondons en quelques jours, entre deux parties. »

## Palette

Cinq couleurs, un seul accent vif. L'interface est sombre, comme un écran de jeu la nuit ; les illustrations des champions apportent la couleur.

| Nom | Hex | Rôle | Token CSS |
| --- | --- | --- | --- |
| Abysse | `#070B14` | fond de page, texte sur Or et sur Rune | `--background`, `--primary-contrast`, `--accent-contrast` |
| Nuit | `#0E1A2B` | surfaces : cartes, panneaux, pied de page | `--surface` |
| Parchemin | `#F0E6D2` | texte principal, titres h1 | `--text` |
| Or | `#C8AA6E` | couleur principale : titres h2 et h3, boutons, liens, cadres, prix | `--primary` |
| Rune | `#0AC8B9` | seul accent vif : « Ajouter au panier », pastilles, surtitres, focus clavier | `--accent` |

Dérivés autorisés (mélanges de la palette, pas de nouvelle teinte) :

- Parchemin atténué `#B8B3A8` (Parchemin à 75 % sur Nuit) : texte secondaire, `--muted`.
- Filet d'Or `#4B4334` (Or à 35 % sur Abysse) : bordures décoratives, `--border`.
- Transparences d'Abysse pour les voiles posés sur les illustrations, d'Or et de Rune pour les lueurs.

Chaque produit porte en plus une « lueur » propre à son champion (violet pour Ahri, rose néon pour Jinx, vert spectral pour Thresh…). Elle colore uniquement l'illustration, les halos et les bordures au survol, jamais du texte.

### Contrastes (WCAG 2.2)

| Paire | Ratio | Usage |
| --- | --- | --- |
| Parchemin / Abysse | 15,8 | texte principal |
| Parchemin / Nuit | 14,1 | texte des cartes et panneaux |
| Parchemin atténué / Nuit | 8,4 | texte secondaire |
| Or / Abysse | 8,8 | titres, liens, prix |
| Or / Nuit | 7,9 | titres et bordures de champs dans les panneaux |
| Rune / Abysse | 9,3 | surtitres, anneau de focus |
| Abysse / Or | 8,8 | texte des boutons principaux |
| Abysse / Rune | 9,3 | texte du bouton « Ajouter au panier » et des pastilles |
| Filet d'Or / Abysse | 2,0 | **décoratif uniquement**, jamais porteur de sens |

Sur une illustration, le texte est toujours posé sur un voile d'Abysse d'au moins 80 % d'opacité.

## Typographie

- Titres, boutons, logo (`--font-display`) : **Cinzel**, capitales romaines gravées, l'esprit des inscriptions de Runeterra. Police auto-hébergée (`app/fonts/Cinzel-Variable.ttf`, SIL Open Font License 1.1, licence dans `app/fonts/OFL.txt`) : aucune requête vers un tiers, compatible avec `font-src 'self'`. Repli : Trajan Pro, Georgia.
- Texte courant (`--font-sans`) : polices système (system-ui, Segoe UI, Roboto, Helvetica Neue, Arial).
- Prix, profils, spécifications (`--font-mono`) : ui-monospace, Cascadia Code, SF Mono, Consolas.

Échelle : corps 1 rem / 1,65 ; h1 `clamp(2.3rem, 5.6vw, 4.4rem)` ; h2 `clamp(1.75rem, 3.4vw, 2.75rem)`. Cinzel ne descend jamais sous 0,875 rem.

## Formes et mouvement

Coins vifs (`--radius-sm` 0,25 rem, `--radius-lg` 0,5 rem), cadres fins en Filet d'Or avec des équerres d'Or aux angles, comme l'interface du jeu. Ombres profondes, halos lumineux à la couleur du champion.

Le mouvement sert la mise en scène :

- Accueil : fondu entre quatre champions (7 s chacun) avec un lent zoom et des particules. Un bouton « Mettre l'animation en pause » est toujours présent (WCAG 2.2.2).
- Fiche produit : l'illustration du champion apparaît par un zoom arrière de 1,6 s, une seule fois.
- Survol : 200 ms au plus, sur la couleur, l'ombre et le transform.
- Sous `prefers-reduced-motion: reduce`, tout est figé : première scène fixe, aucune particule, aucune transition.

## Règles d'usage

- Rune est réservé à l'action et à l'attention : un seul bouton Rune par écran.
- Le focus clavier est toujours visible : anneau Rune de 3 px.
- La couleur ne porte jamais seule une information.
- Les illustrations des champions sont décoratives : elles ne remplacent jamais le nom du produit ni l'illustration des touches.

**À faire** : poser le texte sur un voile sombre, citer matière et profil, garder le champion reconnaissable.

**À éviter** : texte sur une zone claire de l'illustration, plusieurs accents vifs, majuscules criées en dehors de Cinzel, polices distantes.

## Riot Games et propriété intellectuelle

League of Legends, ses champions, ses régions et leurs illustrations appartiennent à Riot Games, Inc. La politique « Legal Jibber Jabber » de Riot Games autorise les projets de fans gratuits et non commerciaux, mais interdit les projets commerciaux et l'usage des noms et marques de Riot sans licence écrite.

Conséquences pour ce projet :

- Les illustrations officielles (Data Dragon) sont téléchargées par `pnpm fan-art:fetch` dans `public/fan-art/`, dossier ignoré par git : elles ne sont jamais versionnées.
- Le pied de page affiche la mention de projet de fan exigée par Riot Games tant que `content/fan-art.json` les active.
- `scripts/release-check.mjs` bloque toute publication tant que les illustrations sont actives ou que des produits citent un champion.
- Pour vendre réellement : obtenir une licence de Riot Games, ou remplacer champions, régions et illustrations par un univers original.
