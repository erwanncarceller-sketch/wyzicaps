# Checklist pré-lancement WyZiCaps (`wyzicaps.com`)

Ce document regroupe tout ce qu’il faut compléter avant l’ouverture officielle de la boutique au grand public et le passage en paiement réel (**Stripe Live**). Aucun secret ne figure ici.

---

## 1. Mentions légales, e-mail officiel & CGV (avec ton collègue)

- [ ] **Remplacer l’e-mail de démo** dans `content/site.ts` (`bonjour@wyzicaps.test`) par votre vraie adresse professionnelle (ex. `contact@wyzicaps.com`).
- [ ] **Compléter `content/legal.ts`** (mentions légales & confidentialité) :
  - Raison sociale / statut juridique (ex. micro-entreprise, SASU…),
  - Adresse postale du siège / domiciliation,
  - Numéro SIREN / SIRET / RCS ou RM,
  - Numéro de TVA intracommunautaire (ou mention « TVA non applicable, art. 293 B du CGI »),
  - Téléphone et directeur de publication,
  - Hébergeur (`Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA`).
- [ ] **Ajouter une page CGV / Livraison & Retours** (obligatoire pour vendre en France/UE et vérifiée par Stripe lors de l’activation Live) :
  - Délais de fabrication / expédition, zones livrées, frais de port (`4,90 €`, offert dès `80,00 €`), droit de rétractation 14 jours, modalités de retour & garantie.
- [ ] **Configurer les factures Stripe PDF** :
  - Dans **Stripe → Paramètres → Facturation → Factures** : renseigner nom légal, adresse, SIRET et mention TVA (ex. « TVA non applicable, art. 293 B du CGI ») afin que chaque facture PDF générée automatiquement soit conforme.

---

## 2. Passage en paiement réel (**Stripe Live**)

- [ ] Activer le compte Stripe en mode **Production / Live** (vérification d’identité / KBIS / IBAN).
- [ ] Créer le **Webhook Live** dans Stripe (Mode **Production** → Développeurs → Webhooks → Ajouter une destination) :
  - URL : `https://wyzicaps.com/api/stripe/webhook`
  - Événements (format *Instantanée*) : `checkout.session.completed` et `checkout.session.async_payment_succeeded`.
- [ ] Remplacer sur Vercel (**Production**) :
  - `STRIPE_SECRET_KEY` → clé secrète Live (`sk_live_...`)
  - `STRIPE_WEBHOOK_SECRET` → secret du webhook Live (`whsec_...`)
- [ ] **Redéployer** puis effectuer 1 vraie commande test à petit montant (ex. pack ou promo 1 €) et la rembourser pour valider le tunnel Live + facture PDF + e-mails Resend + enregistrement Sanity.

---

## 3. Mise à jour instantanée Sanity → Boutique (`/api/revalidate`)

Aujourd’hui, le cache catalogue se rafraîchit toutes les **60 secondes**. Pour obtenir une mise à jour **en 1 seconde** après clic sur **Publish** dans `/studio` :

- [ ] Générer un secret aléatoire fort (ex. en PowerShell : `[Convert]::ToHexString((1..24 | ForEach-Object { Get-Random -Maximum 256 }))`).
- [ ] Ajouter `SANITY_REVALIDATE_SECRET` (Type **Secret**) sur Vercel → **Production**.
- [ ] Dans **sanity.io/manage → projet `5z5obt8c` → API → Webhooks → Create webhook** :
  - URL : `https://wyzicaps.com/api/revalidate`
  - Trigger on : `Create`, `Update`, `Delete`
  - Filter : `_type == "product"`
  - HTTP Headers : `x-revalidate-secret: <votre secret>`
- [ ] Redéployer Vercel.

---

## 4. Conformité commerciale, hébergement & droits visuels

- [ ] **Plan Vercel Pro** : le plan Vercel *Hobby* (gratuit) est strictement non commercial ; passer le projet sur **Vercel Pro** dès l’ouverture aux vrais paiements.
- [ ] **Visuels Riot Games (`public/fan-art/`, `content/fan-art.json`)** : comme documenté dans `docs/BRAND.md`, les illustrations de champions League of Legends et portraits Valorant relèvent de la politique *Legal Jibber Jabber* (non commerciale). Valider / remplacer ou adapter l’aspect juridique avant vente commerciale. `scripts/release-check.mjs` garde volontairement le blocage actif tant que `content/fan-art.json` a `"enabled": true`.

---

## 5. Ouverture à Google (SEO)

Uniquement **après** validation des étapes 1 à 4 :

- [ ] Passer `NEXT_PUBLIC_SITE_INDEXABLE` à `true` sur Vercel (**Production**) et redéployer (débloque `robots.txt` et retire `noindex`).
- [ ] Exécuter `pnpm release:check` en local pour valider sécurité, tests, lint, build et contrôle de publication.

---

## 6. Inventaire des variables d’environnement Vercel (`wyzicaps`)

| Variable | Type | Rôle |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Plain / Config | URL canonique (`https://wyzicaps.com`) |
| `NEXT_PUBLIC_SITE_INDEXABLE` | Plain / Config | `false` pendant les tests, `true` au lancement |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Plain / Config | `5z5obt8c` |
| `NEXT_PUBLIC_SANITY_DATASET` | Plain / Config | `production` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Plain / Config | `2025-02-19` |
| `SANITY_API_TOKEN` | Secret | Lecture/écriture commandes dans Sanity (`order`) |
| `SANITY_REVALIDATE_SECRET` | Secret | Optionnel — purge instantanée du cache `/api/revalidate` |
| `STRIPE_SECRET_KEY` | Secret | Clé secrète Stripe (`sk_test_...` puis `sk_live_...`) |
| `STRIPE_WEBHOOK_SECRET` | Secret | Secret du webhook Stripe (`whsec_...`) |
| `RESEND_API_KEY` | Secret | Clé API Resend (`re_...`) pour les e-mails automatiques |
| `ORDER_EMAIL_FROM` | Config | Expéditeur (ex. `WyZiCaps <orders@wyzicaps.com>`) |
| `ORDER_NOTIFICATION_EMAIL` | Config | E-mail marchand recevant les alertes de nouvelles commandes |

---

## 7. Suivi des quotas gratuits & coûts variables

- **Sanity (Gratuit)** : 100 Go/mois de bande passante CDN et 100 000 requêtes API/mois — très large.
- **Resend (Gratuit)** : 3 000 e-mails/mois (100/jour) — couvre ~1 000 commandes/mois.
- **Cloudflare (Gratuit)** : DNS illimité (hors coût annuel du nom de domaine).
- **Images produits** : servies directement en WebP redimensionné depuis `cdn.sanity.io` (`?w=1080&auto=format&q=82`) pour **zéro consommation** du quota Image Optimization de Vercel.
- **Stripe Invoicing** : `invoice_creation` génère les factures PDF légales automatiquement contre **0,4 %** par facture (plafonné à 2 €), en plus de la commission carte standard. Peut être remplacé plus tard par une facture PDF générée côté Next.js si souhaité.
