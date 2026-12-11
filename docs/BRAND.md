# Charte de marque WyziKeyCaps

WyziKeyCaps est un atelier français imaginaire de keycaps (touches de clavier mécanique). Le site est une boutique de démonstration : aucun paiement, aucune commande enregistrée.

## Positionnement

Une sélection courte et soignée. Promesse : « Votre clavier, votre signature. » Baseline : « Votre clavier a de la personnalité. »

## Ton éditorial

Vouvoiement, phrases courtes, concret (matériau, profil, épaisseur), une pointe d'humour discrète. Pas de superlatifs, pas de jargon sans explication. On écrit « touches » et « jeu de touches » ; « keycaps » reste réservé à la marque et aux spécifications.

Exemples de textes :

1. **Titre d'accueil** : « Votre clavier a de la personnalité. »
2. **Fiche produit** : « Le Set Brume habille tout le clavier de tons sable. Les légendes sont injectées en double couche : elles ne s'effacent pas. »
3. **Panier vide** : « Votre panier est vide. Une touche Échap en Mandarine, peut-être ? »
4. **Erreur de formulaire** : « Erreur : l'adresse e-mail semble incomplète. Il manque probablement le « @ ». »
5. **Mention démo** : « Boutique de démonstration : aucun paiement n'est pris et aucune commande n'est enregistrée. »
6. **Réponse de contact** : « Bonjour, merci pour votre message. Nous vous répondons sous deux jours ouvrés, avec plaisir et sans formule automatique. »

## Palette

Cinq couleurs. Pas de blanc pur : le « blanc » est Papier.

| Nom | Hex | Rôle | Token CSS |
| --- | --- | --- | --- |
| Papier | `#F7F2E9` | fond de page, cartes, texte sur Ardoise et Encre | `--background`, `--surface`, `--primary-contrast` |
| Encre | `#1F2233` | texte principal, pied de page, texte sur Mandarine | `--text`, `--accent-contrast` |
| Ardoise | `#34456B` | couleur principale : liens, boutons secondaires, bandeaux, texte atténué, bordures de champs | `--primary`, `--muted` |
| Sable | `#E6DDCB` | aplats secondaires, fond des visuels produit, bordures décoratives | `--sand`, `--border` |
| Mandarine | `#FF6B4A` | seul accent vif : bouton « Ajouter au panier », pastilles, soulignements, détails des illustrations, anneau de focus sur fond sombre | `--accent` |

### Contrastes (WCAG 2.2)

| Paire | Ratio | Usage |
| --- | --- | --- |
| Encre / Papier | 14,11 | texte principal |
| Encre / Sable | 11,66 | texte sur aplat Sable |
| Ardoise / Papier | 8,52 | liens, texte atténué, bordures de champs |
| Ardoise / Sable | 7,05 | texte atténué sur Sable |
| Papier / Ardoise | 8,52 | texte sur bandeau Ardoise |
| Encre / Mandarine | 5,58 | texte du bouton d'accent |
| Mandarine / Ardoise | 3,37 | anneau de focus et graphismes uniquement |
| Mandarine / Papier | 2,53 | **interdit** pour du texte et pour une bordure porteuse de sens |

### Teintes produit

Hors palette du site : Sauge `#9DB19A`, Rose poudré `#E5B5A6`, Glacier `#A9C1D6`, Moutarde `#D9A94A`. Elles servent uniquement dans les illustrations de touches, jamais dans l'interface, et ne portent jamais une information à elles seules (le nom du produit l'indique toujours).

## Typographie

Polices système uniquement. La politique de sécurité (CSP) impose `font-src 'self'` et aucune police n'est chargée, donc aucune licence à gérer.

- Titres (`--font-display`) : Avenir Next, Segoe UI Variable Display, Segoe UI, system-ui. Graisse 800, interlettrage −0,03 em, pas de serif.
- Texte (`--font-sans`) : system-ui, Segoe UI, Roboto, Helvetica Neue, Arial.
- Spécifications, prix, profils (`--font-mono`) : ui-monospace, Cascadia Code, SF Mono, Consolas.

Échelle : corps 1 rem / 1,6 ; h1 `clamp(2.25rem, 6vw, 4.25rem)` ; h2 `clamp(1.75rem, 3.5vw, 2.75rem)`.

## Formes et mouvement

Coins `--radius-sm` 0,5 rem et `--radius-lg` 1 rem. Ombre quasi nulle (`0 1px 0 var(--sand)`). Style plat, calme. Les transitions durent 200 ms au plus, sur la couleur et le transform seulement, et sont désactivées sous `prefers-reduced-motion: reduce`.

## Règles d'usage

- Mandarine n'est jamais une couleur de texte sur Papier. Un seul accent Mandarine par écran.
- Le focus clavier est toujours visible : Ardoise sur fond clair, Mandarine sur fond sombre.
- La couleur ne porte jamais seule une information.

**À faire** : écrire en phrases courtes, indiquer matière et profil, garder beaucoup de Papier autour des produits.
**À éviter** : blanc pur, rouge d'erreur supplémentaire, majuscules criées, effets d'ombre lourds, polices distantes.