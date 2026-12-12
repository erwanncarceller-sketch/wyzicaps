# WyziCaps — fiche projet

## Résultat attendu

Boutique de démonstration WyziCaps (keycaps fictives inspirées de League of Legends et de Valorant, tableaux des champions de League of Legends ; projet de fan non affilié à Riot Games) : le visiteur choisit son univers, parcourt le catalogue, ouvre une fiche produit et remplit un panier local. Aucun paiement réel.

## Public

Joueurs de League of Legends et de Valorant, passionnés de claviers mécaniques qui personnalisent leur clavier ; francophones uniquement ; usage mobile (360 px) et bureau.

## Pages et parcours

- [x] arborescence : `/`, `/league-of-legends`, `/valorant`, `/boutique` (avec recherche `?q=`), `/boutique/<slug>`, `/panier`, pages légales ; les pages À propos et Contact ont été retirées (récupérables dans l’historique git) ;
- [x] appel à l’action principal : « Ajouter au panier » ;
- [ ] contenus réels disponibles (le catalogue est fictif) ;
- [x] états vide, erreur et succès identifiés (panier vide, filtres ou recherche sans résultat, validation de démonstration).
- [ ] identité, statut, adresse et identifiants professionnels de l’éditeur confirmés ;
- [ ] hébergeur et traitements de données confirmés ;
- [ ] décision relative aux cookies documentée.

## Contraintes

- Preset initial : `marketing`.
- Aucun service externe activé par défaut.
- Indexation désactivée jusqu’à validation.

## Suivi d’avancement

- État courant : deux univers sur un socle neutre (League of Legends : Or, Rune, Cinzel ; Valorant : Rouge, Os, Teko), mise en page pleine largeur, 24 produits (15 League of Legends dont 5 tableaux, 9 Valorant), écran de choix en diagonale, scènes animées avec pause, panier local, tests e2e ;
- Prochaine action : contrôle visuel et clavier, puis compléter `content/legal.ts` avant toute publication ;
- Points à confirmer : contenus, identité, légal, solution de contact, et droits Riot Games (licence ou univers original) avant toute vente ;
- Contrôles exécutés : pnpm check (voir le dernier commit pour le résultat) ;
- Livraison : non autorisée.

## Critères de réussite

- [ ] contenu exact et relu ;
- [ ] expérience mobile et bureau validée ;
- [ ] navigation clavier validée ;
- [ ] `pnpm check` réussi ;
- [ ] confidentialité et pages légales confirmées avant publication.
- [ ] aucune valeur « À compléter » ne subsiste dans `content/legal.ts`.

## Brief structuré

- Type de site : boutique de démonstration
- Langue : fr
- Thème : atelier

Pages demandées (à construire) :

- [ ] `/boutique` : Boutique
- [ ] `/a-propos` : À propos (retirée à la demande, à recréer si besoin)
- [ ] `/contact` : Contact (retirée à la demande, à recréer si besoin)
