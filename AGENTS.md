# WyziCaps — règles du projet

## Objectif

Construire un site clair, rapide, accessible et maintenable. `PROJECT.md`, `branding.json` et `content/site.ts` décrivent le projet ; ils ne doivent contenir aucun secret.

## Avant de modifier

1. Lire la demande, `PROJECT.md` et les fichiers concernés.
2. Vérifier l’état Git et préserver les changements non liés.
3. Proposer le changement le plus simple qui couvre le besoin.
4. Ne pas ajouter une dépendance ou un service externe sans nécessité explicite.

## Conventions

- Next.js App Router, TypeScript strict et Server Components par défaut.
- Contenu métier séparé des composants réutilisables.
- Valeurs de marque via `branding.json` et variables CSS.
- HTML sémantique, focus visible, clavier complet et réduction des animations.
- Jamais de secret dans Git ; placeholders uniquement dans `.env.example`.
- L’indexation reste désactivée jusqu’à validation explicite de la publication.
- Le pied de page, les mentions légales et la politique de confidentialité sont obligatoires ; compléter `content/legal.ts` avant publication.
- Deux univers (League of Legends, Valorant) sur un socle neutre : chaque zone porte un seul univers via `data-universe`, jamais de mélange dans une même grille (voir `docs/BRAND.md`).
- Visuels Riot Games : les illustrations des champions et des agents (© Riot Games) restent hors de git (`public/fan-art/`, téléchargées par `pnpm fan-art:fetch`) et la publication reste bloquée par `scripts/release-check.mjs` tant que `content/fan-art.json` les active ou que des produits citent un champion. Voir `docs/BRAND.md`.
- Ajout de champions League of Legends à partir d’une planche de keycaps : suivre `docs/ADD-CHAMPION.md` (références officielles Data Dragon obligatoires pour la fidélité du personnage, détourage alpha propre vérifié sur `#070B14`, et ordre des médias obligatoire à l’ouverture de la fiche produit : **clavier généré en 1ʳᵉ photo**, **planche des touches en 2ᵉ photo** sur `photos` et sur la variante par défaut).
- Ne pas ajouter de bannière cookies par défaut : auditer les traceurs réels et recueillir le consentement uniquement lorsque la réglementation l’exige.

## Vérification

Avant livraison, exécuter `pnpm check`. Pour un changement visuel, vérifier aussi mobile, bureau et navigation clavier. Signaler tout contrôle non exécuté.

Ne jamais déployer, envoyer un message ou modifier une ressource distante sans demande explicite.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
