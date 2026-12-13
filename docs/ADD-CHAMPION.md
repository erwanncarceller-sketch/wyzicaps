# Procédure d’ajout d’un champion League of Legends

Ce guide décrit le flux exact à suivre lorsque l’utilisateur fournit une planche de keycaps (12 ou 14 touches) pour ajouter un nouveau champion League of Legends sur WyziCaps.

## 1. Références officielles Riot Games (Data Dragon)

Ne jamais générer un personnage « de mémoire » sans référence visuelle officielle (sinon le générateur ajoute des armures génériques ou déforme les traits du champion).

1. Télécharger les visuels officiels Data Dragon pour l’identifiant `<Champion>` (ex. `Shaco`, `Naafiri`, `Graves`, `MasterYi`) :
   - Splash art : `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/<Champion>_0.jpg`
   - Écran de chargement : `https://ddragon.leagueoflegends.com/cdn/img/champion/loading/<Champion>_0.jpg`
2. Inspecter les deux images avant de rédiger le brief (anatomie, visage/masque, coiffure/chapeau, coupe et couleurs de tenue, armes, ornements).

## 2. Génération du personnage isolé (`3:4`)

- **Références à fournir** : les 2 visuels Data Dragon (`splash` + `loading`) pour la fidélité canonique, et `public/fan-art/kayn-figure.webp` uniquement pour le style de rendu (ligne encrée nette, ombrage semi-réaliste, silhouette entière isolée). Éviter `darius-figure.webp` sauf si le champion porte une lourde armure à pointes.
- **Cadrage** : personnage complet de la tête aux pieds (ou du museau à la queue et aux pattes), avec marges généreuses sur les 4 côtés.
- **Fond obligatoire** : blanc pur uni `#FFFFFF` **sans ombre au sol, sans dégradé, sans damier ni filigrane**.

## 3. Génération du clavier TKL assorti (`4:3`)

- **Références à fournir** :
  - Angle, cadrage et rendu studio : `public/products/main-de-noxus.webp` et `public/products/lame-wuju.webp` (clavier mécanique ANSI TKL 87 touches en vue 3/4 inclinée ~8° anti-horaire).
  - Planche de touches : l’image fournie par l’utilisateur.
- **Couleurs et touches** :
  - Boîtier mat harmonisé avec la palette du champion, touches standard blanc cassé avec légendes nettes.
  - Reproduire fidèlement chaque touche illustrée de la planche (Échap, `~`, `A/Z/E/R` ou `Q/W/E/R`, `Tab`, `Verr. Maj`, `D/F`, `B`, `Win` logo LoL, `Retour arrière` « LEAGUE OF LEGENDS », `Entrée`, barre d’espace) en vérifiant l’orthographe exacte du texte.
- **Fond obligatoire** : blanc pur uni `#FFFFFF` **sans ombre portée sous le clavier, sans dégradé, sans damier ni étoile/filigrane**.

## 4. Détourage alpha propre et contrôle sur fond sombre

1. Extraire la transparence par remplissage (flood-fill) depuis les bords sur le fond `#FFFFFF`, complété par la détection des poches blanches fermées (entre bras, jambes, armes, queue — sans toucher aux zones blanches du sujet comme un masque ou les touches du clavier) et décontamination de la bordure (2 px).
2. Exporter les maîtres PNG transparents (`hasAlpha: true`, coin `(0,0)` à `0,0,0,0`) dans `private/generated/` :
   - Personnage : `768×1024` (`private/generated/<id>-figure.png`, marge ~4 %)
   - Clavier : `1024×768` (`private/generated/<id>-keyboard.png`, marge ~5 %)
3. Composer une planche de contrôle sur fond Abysse `#070B14` et l’inspecter visuellement : aucune poche blanche résiduelle, aucun halo clair sur les contours.

## 5. Export des assets WebP dans `public/`

Soit `<id>` l’identifiant minuscule (`champion.toLowerCase()`) et `<slug>` le slug produit :

- **`public/fan-art/`** :
  - `<id>-splash.jpg` et `<id>-loading.jpg` (copies Data Dragon)
  - `<id>-splash.webp` (largeur 1280, qualité 76) et `<id>-splash-sm.webp` (largeur 640, qualité 72)
  - `<id>-loading.webp` (largeur 308, qualité 76)
  - `<id>-figure.webp` (`768×1024`, qualité 86, alphaQuality 92)
  - `<id>-figure-sm.webp` (`420×560`, qualité 82, alphaQuality 90)
- **`public/products/`** :
  - `<slug>.webp` (`1024×768`, clavier détouré converti depuis le PNG, qualité 86, alphaQuality 92)
  - `<slug>-details.webp` (planche de touches fournie par l’utilisateur convertie en WebP, qualité 84)

## 6. Déclaration dans le catalogue

1. **`content/fan-art.json`** : ajouter `"<Champion>"` (identifiant Data Dragon exact) dans `lol.champions`.
2. **`content/products.ts`** : ajouter la fiche produit dans `PRODUCTS` (avant la section tableaux) :
   - `figure` doit correspondre exactement à `content/fan-art.json` et apparaître tel quel dans `description`.
   - `photo` pointe vers `"/products/<slug>.webp"`.
   - **Ordre obligatoire des médias** : le clavier généré (`Clavier complet`, `/products/<slug>.webp`) doit **toujours** être en **1ʳᵉ position** et la planche des touches (`Détail des N touches`, `/products/<slug>-details.webp`) en **2ᵉ position**, aussi bien dans `photos` que dans **chaque** entrée `variants[i].media` (y compris la première variante sélectionnée par défaut à l’ouverture de la fiche).
   - Tarifs habituels des sets à planche : pack `12` ou `14` touches à `2900` (29,00 €), pack `30` touches à `4900` (49,00 €). (Aucun `Set complet (129 touches)` n’existe au catalogue.)

## 7. Vérifications

1. Exécuter `pnpm security:check` et `pnpm lint`.
2. Exécuter `pnpm test` (vérifier que la correspondance `content/fan-art.json` ↔ `content/products.ts` passe).
3. Vérifier en direct sur `http://localhost:3000/league-of-legends` et `http://localhost:3000/boutique/<slug>` (bureau, mobile 360 px et clavier `Tab`) que le clavier généré s’affiche bien en premier à l’ouverture de la fiche produit et la planche de touches en deuxième miniature.

---

## Variante Valorant (depuis Google Drive `WyziCaps / Bazar logan / VALORANT`)

1. **Planches sources** : télécharger les visuels studio propres des dossiers `14/` et/ou `30/` de l’agent sur Google Drive (en espaçant les appels `gdrive` pour éviter le quota par minute).
2. **Claviers 60 % assortis (`4:3`)** : générer pour chaque variante (`14 touches` et/ou `30 touches`) un clavier mécanique compact **60 % (61 touches ANSI)** incliné à ~8° anti-horaire dans le style de `public/products/set-vent-arriere.webp` et `public/products/set-imperatrice.webp`, boîtier mat accordé à la couleur d’accent de la planche, alphas contrastées (blanches pour les keycaps sombres/saturés, sombres pour les keycaps clairs), sur fond transparent (ou `#FFFFFF` détouré).
3. **Détourage & WebP** : détourer en PNG transparent `1024×768` dans `private/generated/<agent>-keyboard.png` (et `<agent>-30-keyboard.png` pour la version 30 touches), contrôle sur `#070B14`, puis exporter `<slug>.webp` / `<slug>-30.webp` (`1024×768`) et `<slug>-details.webp` / `<slug>-30-details.webp` (`≤ 794×794`) dans `public/products/`.
4. **Portraits & cartes officiels** : ajouter le nom exact de l’agent (`displayName` valorant-api.com, ex. `KAY/O`) et sa carte dans `content/fan-art.json`, puis exécuter `pnpm fan-art:fetch` (aucune génération d’image requise pour les personnages Valorant).
5. **Fiche produit (`content/products.ts`)** : `universe: "valorant"`, `Pack 14 touches` (`2900`) et/ou `Pack 30 touches` (`4900`), avec **clavier généré dédié en 1ʳᵉ photo** et **planche des touches en 2ᵉ photo** sur `photos` et chaque variante.
