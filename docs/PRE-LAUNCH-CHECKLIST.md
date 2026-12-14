# Checklist pré-lancement WyZiCaps (`wyzicaps.com`)

Ce document regroupe tout ce qu’il faut compléter avant l’ouverture officielle de la boutique au grand public et le passage en paiement réel (**Stripe Live**). Aucun secret ne figure ici.

---

## 1. Mentions légales, e-mail officiel & CGV (avec ton collègue)

- [x] **Remplacer l’e-mail de démo** dans `content/site.ts` par l’adresse officielle (`contact@wyzicaps.com`).
- [x] **Compléter `content/legal.ts`** avec l’identité légale de **WyZiCorp — Dorthe Logan** (`Entrepreneur individuel (EI)`, `28 rue de la Visitation, 26200 Montélimar, France`, `SIRET 108 111 436 00011`, `TVA non applicable, art. 293 B du CGI`, `+33 6 79 37 44 53`, `wyzicorp@gmail.com`) et hébergeur `Vercel Inc.`.
- [x] **Ajouter la page CGV / Livraison & Retours** (`/cgv`, reliée au pied de page et au sitemap, avec tarifs live US/EU depuis Sanity).
- [ ] **Préciser les délais moyens d’expédition** (en jours ouvrés selon le fournisseur) dès confirmation de ton collègue.
- [ ] **Configurer les factures Stripe PDF** :
  - Dans **Stripe → Paramètres → Facturation → Factures** : renseigner **Dorthe Logan / WyZiCorp**, `28 rue de la Visitation, 26200 Montélimar, France`, `SIRET 108 111 436 00011` et la mention `TVA non applicable, art. 293 B du CGI` afin que chaque facture PDF générée automatiquement soit conforme.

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

---

## 8. SEO, Google Search Console, Google Ads / Shopping & Avis clients

### A. Google Search Console (indexation gratuite)
- [ ] Uniquement **après** avoir passé `NEXT_PUBLIC_SITE_INDEXABLE=true` sur Vercel :
  - Ajouter la propriété domaine **`wyzicaps.com`** dans Google Search Console (vérification DNS TXT dans Cloudflare).
  - Soumettre le plan du site : **`https://wyzicaps.com/sitemap.xml`** (généré dynamiquement depuis Sanity).
  - Les fiches produits intègrent déjà les balises **JSON-LD `Product` / `Offer` / `BreadcrumbList`** + les images **OpenGraph / Twitter** pour l’affichage enrichi Google et le partage social.

### B. Google Merchant Center & Google Shopping (flux XML US + Europe)
- [ ] Créer un compte **Google Merchant Center** associé à `wyzicaps.com`.
- [ ] Ajouter les flux produits automatiques générés depuis Sanity :
  - Flux principal **US / International (`$ USD`, pays `US`, `CA`, `GB`, `AU`)** : **`https://wyzicaps.com/api/merchant-feed.xml`**
  - Flux **FR / Belgique / Suisse (`€ EUR`)** : **`https://wyzicaps.com/api/merchant-feed.xml?lang=fr`**
  - Flux **DE / Autriche (`€ EUR`)** : **`https://wyzicaps.com/api/merchant-feed.xml?lang=de`**
- [ ] Régler les frais de port US (`$ USD`) et Europe (`€ EUR`) directement dans **`/studio` → Livraison & Frais de port** (rafraîchi automatiquement sur la boutique et les flux XML).
- [ ] Remplir la politique de retours / livraison dans Merchant Center (en phase avec vos futures CGV).

### C. Google Ads / Meta Ads (suivi des conversions & RGPD — PRÊT)
- [x] **Code Google Ads (`gtag`) + Meta Pixel + e-commerce branché** : événements `view_item` (`ViewContent`), `add_to_cart` (`AddToCart`), `begin_checkout` (`InitiateCheckout`) et `purchase` (`Purchase` dédupliqué + conversion `AW-.../...`) sur `/panier/merci`.
- [x] **Bannière cookies RGPD + Google Consent Mode v2 en place** : `ad_storage`, `ad_user_data`, `ad_personalization`, `analytics_storage` sont bloqués (`denied`) par défaut tant que le visiteur n’a pas accepté, et modifiables à tout moment via « Gestion des cookies » en pied de page.
- [ ] **Coller vos IDs quand le compte Ads est prêt** : dans **`/studio` → Tarifs & Livraison → Pubs & Tracking (Google / Meta)**, saisir `Google Ads ID` (`AW-...`), `Label de conversion Achat`, `GA4 ID` (`G-...`, optionnel) et/ou `Meta Pixel ID`.
- [ ] **Vigilance annonces** : éviter d’utiliser des marques déposées tierces (« League of Legends », « Valorant ») dans les titres d’annonces sponsorisées pour éviter les blocages automatiques Google Ads.

### D. Avis clients (étoiles sur Google & confiance)
- [ ] Pour un e-commerce sans boutique physique, privilégier **Trustpilot** (offre gratuite de départ, compatible avec les étoiles Google Shopping / Google Ads) plutôt que Google Business Profile.
- [ ] Optionnel plus tard : envoyer automatiquement un e-mail via Resend 7 jours après passage en statut `Livré` invitant le client à laisser un avis.

---

## 9. Réception d’e-mails, SAV & dernières finitions e-commerce

- [ ] **Cloudflare Email Routing (`wyzicaps.com`)** :
  - Une fois que le collègue a cliqué sur le lien de vérification reçu par e-mail, aller dans **Cloudflare → `wyzicaps.com` → Email Routing → Routing rules → Create routing rule** et créer :
    - `orders@wyzicaps.com` → *Send to an email* (vers l’e-mail vérifié, pour recevoir les réponses clients aux confirmations de commande).
    - `contact@wyzicaps.com` → *Send to an email* (SAV / contact général).
- [ ] **Inviter le collègue dans Sanity Studio** :
  - Dans **sanity.io/manage → projet `5z5obt8c` → Members → Invite member**, ajouter l’e-mail du collègue avec le rôle **Editor** pour qu’il puisse se connecter sur `https://wyzicaps.com/studio`, voir les commandes et saisir les liens de suivi.
- [ ] **Délai de livraison clair avant paiement** :
  - Afficher le délai réel estimé (selon le fournisseur du collègue, ex. « Livraison estimée : 7–12 jours ouvrés ») sur les fiches produits et dans `/panier` pour éviter les litiges bancaires Stripe (*chargebacks*).
- [x] **Mini-FAQ compatibilité & conversion** :
  - Ajoutée sur toutes les fiches produits (`app/components/shop/product-faq.tsx` + `FAQPage` JSON-LD en EN/FR/DE) : switches MX (Cherry, Gateron, Kailh, Wooting, etc.), ISO-FR AZERTY / ANSI QWERTY, « touches seules », livraison et retours.
- [ ] **Synchroniser les remboursements Stripe (`charge.refunded`)** :
  - Ajouter la gestion de l’événement Stripe `charge.refunded` dans `/api/stripe/webhook` (et l’activer dans les événements Webhook Stripe) pour passer automatiquement une commande remboursée au statut `Remboursée` dans `/studio`.
