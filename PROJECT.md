# WyziCaps — fiche projet

## Résultat attendu

Boutique de démonstration WyziCaps (keycaps et accessoires de clavier fictifs, inspirés des champions de League of Legends ; projet de fan non affilié à Riot Games) : le visiteur parcourt le catalogue, ouvre une fiche produit et remplit un panier local. Aucun paiement réel.

## Public

Joueurs de League of Legends et passionnés de claviers mécaniques qui personnalisent leur clavier ; francophones uniquement ; usage mobile (360 px) et bureau.

## Pages et parcours

- [x] arborescence : `/`, `/boutique`, `/boutique/<slug>`, `/panier`, `/a-propos`, `/contact`, pages légales ;
- [x] appel à l’action principal : « Ajouter au panier » ;
- [ ] contenus réels disponibles (le catalogue est fictif) ;
- [x] états vide, erreur et succès identifiés (panier vide, filtres sans résultat, erreurs du formulaire de contact, validation de démonstration).
- [ ] identité, statut, adresse et identifiants professionnels de l’éditeur confirmés ;
- [ ] hébergeur et traitements de données confirmés ;
- [ ] décision relative aux cookies documentée.

## Contraintes

- Preset initial : `marketing`.
- Aucun service externe activé par défaut.
- Indexation désactivée jusqu’à validation.

## Suivi d’avancement

- État courant : refonte WyziCaps (charte sombre Abysse/Nuit/Parchemin/Or/Rune, police Cinzel, 14 produits liés à un champion et à une région, scènes des champions en fond des fiches, accueil animé avec pause, panier local, tests e2e) ;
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
- [ ] `/a-propos` : À propos
- [ ] `/contact` : Contact
