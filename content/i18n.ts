export const LOCALES = ["en", "fr", "de"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "wyzicaps_lang";

export function parseLocale(value?: string | null): Locale {
  if (value === "fr" || value === "de" || value === "en") return value;
  return DEFAULT_LOCALE;
}

export const CURRENCIES = ["USD", "EUR"] as const;
export type Currency = (typeof CURRENCIES)[number];

export const DEFAULT_CURRENCY: Currency = "USD";
export const CURRENCY_COOKIE = "wyzicaps_currency";

export function defaultCurrencyForLocale(locale: Locale): Currency {
  return locale === "en" ? "USD" : "EUR";
}

export function parseCurrency(value?: string | null, fallbackLocale: Locale = DEFAULT_LOCALE): Currency {
  const upper = value?.trim().toUpperCase();
  if (upper === "USD" || upper === "EUR") return upper;
  return defaultCurrencyForLocale(fallbackLocale);
}

const PRICE_FORMATTERS: Record<Currency, Record<Locale, Intl.NumberFormat>> = {
  USD: {
    en: new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }),
    fr: new Intl.NumberFormat("fr-FR", { style: "currency", currency: "USD" }),
    de: new Intl.NumberFormat("de-DE", { style: "currency", currency: "USD" }),
  },
  EUR: {
    en: new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }),
    fr: new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }),
    de: new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }),
  },
};

export function formatLocalizedPrice(
  cents: number,
  locale: Locale = DEFAULT_LOCALE,
  currency: Currency = defaultCurrencyForLocale(locale)
): string {
  return PRICE_FORMATTERS[currency][locale].format(cents / 100);
}

export const LOCALE_OPTIONS: readonly { id: Locale; short: string; name: string; ogLocale: string }[] = [
  { id: "en", short: "EN", name: "English", ogLocale: "en_US" },
  { id: "fr", short: "FR", name: "Français", ogLocale: "fr_FR" },
  { id: "de", short: "DE", name: "Deutsch (Deutschland)", ogLocale: "de_DE" },
];

export const UNIVERSES_COPY: Record<
  Locale,
  Record<"lol" | "valorant", { tagline: string; blurb: string; figureLabel: string; figurePlural: string }>
> = {
  en: {
    lol: {
      tagline: "Keycaps worthy of the Rift.",
      blurb: "Keycap sets inspired by League of Legends champions.",
      figureLabel: "Champion",
      figurePlural: "champions",
    },
    valorant: {
      tagline: "Keycaps built for the clutch.",
      blurb: "Custom keycaps inspired by Valorant agents.",
      figureLabel: "Agent",
      figurePlural: "agents",
    },
  },
  fr: {
    lol: {
      tagline: "Des touches dignes de la Faille.",
      blurb: "Jeux de touches inspirés des champions de League of Legends.",
      figureLabel: "Champion",
      figurePlural: "champions",
    },
    valorant: {
      tagline: "Des touches taillées pour le clutch.",
      blurb: "Des keycaps inspirées des agents de Valorant.",
      figureLabel: "Agent",
      figurePlural: "agents",
    },
  },
  de: {
    lol: {
      tagline: "Keycaps würdig der Kluft.",
      blurb: "Tastenkappen-Sets inspiriert von League-of-Legends-Champions.",
      figureLabel: "Champion",
      figurePlural: "Champions",
    },
    valorant: {
      tagline: "Keycaps gebaut für den Clutch.",
      blurb: "Custom-Keycaps inspiriert von Valorant-Agenten.",
      figureLabel: "Agent",
      figurePlural: "Agenten",
    },
  },
};

export const CATEGORIES_COPY: Record<
  Locale,
  Record<"sets" | "touches-uniques" | "tableaux", { label: string; shortLabel: string; blurb: string }>
> = {
  en: {
    sets: {
      label: "Keycap sets",
      shortLabel: "Keycaps",
      blurb: "12, 14, or 30 illustrated keycap packs styled after a character, compatible with ISO & ANSI.",
    },
    "touches-uniques": {
      label: "Single keycaps",
      shortLabel: "Keycaps",
      blurb: "One keycap for one signature: Esc, Enter, or Spacebar.",
    },
    tableaux: {
      label: "Wall art",
      shortLabel: "Wall art",
      blurb: "League of Legends champions on your wall: stretched canvas and metal prints.",
    },
  },
  fr: {
    sets: {
      label: "Jeux de touches",
      shortLabel: "Keycaps",
      blurb: "Des packs de 12, 14 ou 30 touches illustrées aux couleurs d’un personnage, compatibles ISO-FR et ANSI.",
    },
    "touches-uniques": {
      label: "Touches uniques",
      shortLabel: "Keycaps",
      blurb: "Une seule touche pour une seule signature : Échap, Entrée ou barre d’espace.",
    },
    tableaux: {
      label: "Tableaux",
      shortLabel: "Tableau",
      blurb: "Les champions de League of Legends au mur : toiles tendues et plaques métal.",
    },
  },
  de: {
    sets: {
      label: "Tastenkappen-Sets",
      shortLabel: "Keycaps",
      blurb: "Illustrierte 12-, 14- oder 30-Tasten-Packs im Charakter-Design, kompatibel mit ISO-DE & ANSI.",
    },
    "touches-uniques": {
      label: "Einzeltasten",
      shortLabel: "Keycaps",
      blurb: "Eine Taste, ein Statement: Esc, Enter oder Leertaste.",
    },
    tableaux: {
      label: "Wandbilder",
      shortLabel: "Wandbild",
      blurb: "League-of-Legends-Champions für die Wand: bespannte Leinwände und Alu-Prints.",
    },
  },
};

export const UI_COPY = {
  en: {
    skipLink: "Skip to main content",
    siteDescription: "Custom illustrated PBT keycaps inspired by League of Legends & Valorant.",
    siteTagline: "Two universes, one keyboard.",
    nav: {
      homeAria: "home",
      mainAria: "Main navigation",
      shopAria: "Shop",
      universesAria: "Universes",
      legalAria: "Legal information",
      langAria: "Language switcher",
      currencyAria: "Currency switcher",
      cartAria: (count: number) => `Cart, ${count} ${count === 1 ? "item" : "items"}`,
    },
    search: {
      toggle: "Search",
      formAria: "Search for a product",
      placeholder: "Champion, agent, set…",
      suggestionsAria: "Suggestions",
      allResults: (count: number) => (count > 1 ? `View all ${count} results in shop` : "View result in shop"),
      empty: (q: string) => `No products found for “${q}”.`,
      liveCount: (count: number) => (count > 0 ? `${count} ${count > 1 ? "results" : "result"}` : "No results"),
    },
    hero: {
      chooseUniverse: "Choose your universe",
      viewProducts: "Browse products",
      universePrefix: "Universe",
      pause: "Pause animation",
      resume: "Resume animation",
      inspiredBy: (fig: string) => `Inspired by ${fig}`,
      keycapsWord: "keycaps",
      printsWord: "wall art",
    },
    home: {
      featuredEyebrow: "Featured",
      allUniverse: "Full universe",
      viewAllSets: (count: number, name: string) => `See all ${count} ${name} sets`,
      workshopEyebrow: "The workshop",
      commitmentsTitle: "Our commitments",
      commitments: [
        { title: "Faithful to each character", text: "Every design starts from a champion or agent: their palette, materials, and personality—built to stay crisp on a real keyboard." },
        { title: "Honest materials", text: "PBT, ABS, resin, aluminum, canvas, or metal: material, profile, and layout are clearly listed on every product page." },
        { title: "30-day returns", text: "Not happy with a keycap set? Send it right back to us (fictional promise, like the rest of this demo store)." },
      ],
    },
    universePage: {
      lolEyebrow: "League of Legends Universe",
      lolLead: "Custom keycap sets inspired by League of Legends champions.",
      lolCtaPrimary: "Browse keycaps",
      lolSetsHeading: "Keycap sets",
      lolSetsLead: (n: number) => `${n} League of Legends champion designs available in 12, 14, or 30-key packs.`,
      lolPrintsHeading: "Wall art",
      lolPrintsLead: "Stretched cotton canvas or brushed aluminum plates: champion illustrations ready to hang above your desk.",
      valoEyebrow: "Valorant Universe",
      valoLead: "Custom keycaps inspired by Valorant agents, tuned for ranked sessions.",
      valoCtaPrimary: "Browse keycaps",
      valoSetsHeading: "Keycap sets",
      valoSetsLead: (n: number) => `${n} agent-inspired keycap packs, available in 14 or 30 keys.`,
    },
    shop: {
      eyebrow: "Shop",
      title: "Full catalog",
      lead: "League of Legends & Valorant keycaps. Search or filter by product type, universe, and profile.",
      allChip: "All",
      productTypeAria: "Product type",
      universeLabel: "Universe",
      allUniverses: "All universes",
      profileLabel: "Profile",
      allProfiles: "All profiles",
      sortLabel: "Sort by",
      sortRelevance: "Relevance",
      sortFeatured: "Workshop selection",
      sortPriceAsc: "Price: low to high",
      sortPriceDesc: "Price: high to low",
      resultsFor: "Results for",
      clearSearch: "Clear search",
      countLabel: (n: number) => `${n} ${n === 1 ? "product" : "products"}`,
      emptySearch: (q: string) => `No products match “${q}”. Try a champion name, agent name, or product category.`,
      emptyFilters: "No products match these filters. Try another universe, another profile, or reset to “All”.",
    },
    card: {
      fromPrice: (price: string) => `From ${price}`,
      formatGroupAria: "Pack preview",
      formatPreviewAria: (label: string) => `Preview ${label}`,
    },
    product: {
      breadcrumbAria: "Breadcrumb",
      basedOn: (universe: string, fig: string) => `${universe} · inspired by ${fig}`,
      chooseOptionAria: "Choose a pack option",
      packFormatLabel: "Pack size",
      taxNotice: (freeFrom: string, currency?: Currency, alwaysFree?: boolean) => {
        if (alwaysFree) {
          return currency === "EUR"
            ? "Free worldwide tracked shipping (11–22 days)."
            : "Free US & worldwide tracked shipping (11–22 days).";
        }
        if (!freeFrom) {
          return currency === "EUR" ? "Incl. VAT. Tracked EU & worldwide delivery." : "Tracked US & worldwide delivery.";
        }
        return currency === "EUR"
          ? `Incl. VAT. Free shipping from ${freeFrom}.`
          : `Free shipping from ${freeFrom}. Tracked US & worldwide delivery.`;
      },
      addToCart: "Add to cart",
      addedToCart: "Added to cart",
      descriptionTitle: "Description",
      specsTitle: "Specifications",
      inTheBoxTitle: "In the box",
      relatedTitle: "You may also like",
      specLabels: {
        support: "Material",
        format: "Dimensions",
        hanging: "Mounting",
        map: "Map",
        material: "Material",
        profile: "Profile",
        layout: "Layout",
        compatibility: "Compatibility",
      },
      photoAlt: (name: string, label?: string) => (label ? `Product photo: ${name} — ${label}` : `Product photo: ${name}`),
      illustrationAlt: (name: string) => `Illustration: ${name}`,
      zoomAria: (name: string) => `Zoom on ${name}`,
      zoomLabel: "Zoom",
      expandVideoAria: (name: string) => `Expand ${name} video`,
      expandLabel: "Expand",
      dialogAria: (name: string) => `Enlarged preview: ${name}`,
      thumbsAria: (name: string) => `Media gallery for ${name}`,
      chooseMediaAria: (name: string) => `Choose media for ${name}`,
      thumbOf: (label: string, i: number, total: number) => `${label} (${i} of ${total})`,
      close: "Close",
      closeAria: "Close enlarged preview",
      prevMedia: "Previous media",
      nextMedia: "Next media",
      zoomToggle: (isZoomed: boolean) => (isZoomed ? "Zoom ×1" : "Zoom ×2"),
      zoomToggleAria: (isZoomed: boolean) => (isZoomed ? "Reset zoom" : "Zoom ×2 on image"),
      hintVideo: "Swipe or use ← / → keys to switch media",
      hintImage: "Tap or click image to zoom ×2",
    },
    reviews: {
      eyebrow: "Customer Reviews",
      title: "Player reviews",
      summaryText: (avg: number, count: number) =>
        `${avg.toFixed(1)} / 5 · ${count} ${count > 1 ? "reviews" : "review"}`,
      pillAria: (avg: number, count: number) =>
        `Rated ${avg.toFixed(1)} out of 5 across ${count} ${count > 1 ? "reviews" : "review"} — jump to reviews`,
      emptyText: "No reviews yet. Be the first to share your setup with this pack.",
      toggleOpen: "Write a review",
      toggleClose: "Cancel",
      ratingLabel: "Your rating",
      starLabel: (stars: number) => `${stars} ${stars > 1 ? "stars" : "star"} out of 5`,
      authorLabel: "Name or handle",
      authorPlaceholder: "Alex R.",
      titleLabel: "Headline (optional)",
      titlePlaceholder: "Crisp dye-sub art and solid PBT feel",
      bodyLabel: "Your review",
      bodyPlaceholder: "Tell other players about the print quality, fit, and look on your keyboard...",
      emailLabel: "Order email (optional — unlocks Verified Purchase badge, never published)",
      emailPlaceholder: "you@example.com",
      submit: "Submit review",
      submitting: "Submitting…",
      successMessage: (verified: boolean) =>
        verified
          ? "Thank you! Verified purchase confirmed — your review will appear after quick moderation."
          : "Thank you! Your review has been received and will appear after quick moderation.",
      errorRateLimit: "Too many submissions from your connection. Please try again shortly.",
      errorInvalid: "Please select 1–5 stars, enter your name (2+ chars), and write at least 10 characters.",
      errorGeneric: "Could not submit your review right now. Please try again.",
      verifiedBadge: "Verified purchase",
      starsAria: (rating: number) => `${rating} out of 5 stars`,
    },
    productFaq: {
      eyebrow: "FAQ",
      title: "Compatibility & Shipping",
      items: [
        {
          question: "Is this compatible with my keyboard (AZERTY ISO-FR / QWERTY ANSI / Wooting)?",
          answer: "Yes. Every keycap uses a standard cross-shaped MX stem (Cherry MX, Gateron, Kailh, Akko, Wooting, Razer/Corsair/HyperX MX switches) and fits both ISO-FR (AZERTY) and ANSI (QWERTY) layouts. Not compatible with membrane, low-profile proprietary, Topre, or Alps switches.",
        },
        {
          question: "Is the mechanical keyboard included?",
          answer: "No — this pack includes the illustrated PBT dye-sub keycaps only (12, 14, or 30 keys depending on your selected pack), plus a keycap puller and a protective fabric pouch. The keyboard shown is for illustration.",
        },
        {
          question: "How do delivery and order tracking work?",
          answer: "Shipping is €4.90 flat rate and free from €80.00. After checkout via Stripe, you receive a confirmation email with your PDF invoice and a live tracking page that updates with your carrier link once shipped.",
        },
        {
          question: "Can I return a pack if it doesn’t fit?",
          answer: "Yes, unused packs in their original packaging can be returned within 14 days of delivery. Contact us at contact@wyzicaps.com for return instructions.",
        },
      ],
    },
    cart: {
      eyebrow: "Cart",
      title: "Your cart",
      empty: "Your cart is empty. Champions and agents are waiting for you in the workshop.",
      browseShop: "Browse the shop",
      unitPrice: (price: string) => `${price} each`,
      remove: "Remove",
      qtyGroupAria: (item: string) => `Quantity for ${item}`,
      qtyDecAria: (item: string) => `Decrease quantity for ${item}`,
      qtyIncAria: (item: string) => `Increase quantity for ${item}`,
      summaryTitle: "Order summary",
      subtotal: "Subtotal",
      shipping: "Shipping",
      freeShipping: "Free",
      total: "Total",
      freeHint: (freeFrom: string) => `Free shipping from ${freeFrom}.`,
      alwaysFreeHint: "Free tracked shipping included on all orders (11–22 days).",
      checkout: "Checkout with Stripe",
      checkoutLoading: "Redirecting to Stripe…",
      checkoutCanceled: "Payment canceled. Your cart items are still saved.",
      checkoutUnavailable: "Stripe checkout is not active yet (missing configuration).",
      checkoutError: "Could not start checkout. Please try again in a moment.",
    },
    checkoutSuccess: {
      eyebrow: "Order tracking",
      title: "Thank you for your order",
      lead: "Your payment has been confirmed via Stripe. Track your order progress and download your invoice below.",
      fallbackLead: "Your checkout session was received. You will receive your receipt by email if payment succeeded.",
      referenceLabel: "Order",
      invoiceNumberLabel: "Invoice",
      totalLabel: "Total paid",
      subtotalLabel: "Subtotal",
      shippingLabel: "Shipping",
      freeShipping: "Free",
      emailLabel: "Receipt email",
      itemsTitle: "Items ordered",
      shippingAddressTitle: "Shipping address",
      trackingTitle: "Parcel tracking",
      carrierLabel: "Carrier",
      trackingNumberLabel: "Tracking number",
      trackPackage: "Track my parcel",
      downloadInvoice: "Download PDF invoice",
      steps: {
        paid: "Paid",
        processing: "Preparing",
        shipped: "Shipped",
        delivered: "Delivered",
      },
      otherStatus: {
        refunded: "Order refunded",
        canceled: "Order canceled",
      },
      backToShop: "Back to shop",
    },
    footer: {
      demoNotice: "Secure checkout via Stripe · Free worldwide tracked shipping (11–22 days).",
      shopTitle: "Shop",
      allShop: "Full catalog",
      cart: "Cart",
      universesTitle: "Universes",
      legalTitle: "Legal",
      about: "About Us",
      contact: "Contact Us",
      shippingPolicy: "Shipping Policy",
      returnPolicy: "Return & Refund Policy",
      legalNotice: "Legal notice",
      privacy: "Privacy policy",
      terms: "Terms of Sale",
      cookieSettings: "Cookie settings",
      riotDisclaimer: (name: string, fanArt: boolean) =>
        `${name} is a fan project and isn’t endorsed by Riot Games and doesn’t reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. League of Legends, Valorant, and Riot Games are trademarks or registered trademarks of Riot Games, Inc.${
          fanArt
            ? ` ${name} was created under Riot Games’ “Legal Jibber Jabber” policy using assets owned by Riot Games. Riot Games does not endorse or sponsor this project.`
            : ""
        }`,
    },
    cookies: {
      dialogAria: "Cookie preferences",
      title: "Cookie & measurement settings",
      body: "We use strictly necessary storage for your cart, language, and currency. Optional measurement cookies (Google Ads / Meta) help measure ad performance and are disabled until you accept them.",
      noTrackersNote: "No advertising trackers are active yet. Strictly necessary storage stays enabled for your cart and currency.",
      statusLabel: "Current choice:",
      statusGranted: "All accepted",
      statusDenied: "Essential only",
      acceptAll: "Accept all",
      rejectAll: "Essential only",
      privacyLink: "Privacy policy",
      close: "Close",
    },
    notFound: {
      eyebrow: "Error 404",
      title: "Page not found",
      lead: "This page does not exist or has been moved.",
      backHome: "Back to home",
    },
  },
  fr: {
    skipLink: "Aller au contenu principal",
    siteDescription: "Keycaps illustrées en PBT inspirées de League of Legends et de Valorant.",
    siteTagline: "Deux univers, un seul clavier.",
    nav: {
      homeAria: "accueil",
      mainAria: "Navigation principale",
      shopAria: "Boutique",
      universesAria: "Univers",
      legalAria: "Informations légales",
      langAria: "Choix de la langue",
      currencyAria: "Sélecteur de devise",
      cartAria: (count: number) => `Panier, ${count} ${count > 1 ? "articles" : "article"}`,
    },
    search: {
      toggle: "Rechercher",
      formAria: "Rechercher un produit",
      placeholder: "Champion, agent, set…",
      suggestionsAria: "Suggestions",
      allResults: (count: number) => (count > 1 ? `Voir les ${count} résultats dans la boutique` : "Voir le résultat dans la boutique"),
      empty: (q: string) => `Aucun produit pour « ${q} ».`,
      liveCount: (count: number) => (count > 0 ? `${count} ${count > 1 ? "résultats" : "résultat"}` : "Aucun résultat"),
    },
    hero: {
      chooseUniverse: "Choisissez votre univers",
      viewProducts: "Voir les produits",
      universePrefix: "univers",
      pause: "Mettre l’animation en pause",
      resume: "Relancer l’animation",
      inspiredBy: (fig: string) => `D’après ${fig}`,
      keycapsWord: "keycaps",
      printsWord: "tableaux",
    },
    home: {
      featuredEyebrow: "À la une",
      allUniverse: "Tout l’univers",
      viewAllSets: (count: number, name: string) => `Voir les ${count} sets ${name}`,
      workshopEyebrow: "L’atelier",
      commitmentsTitle: "Nos engagements",
      commitments: [
        { title: "Fidèles aux personnages", text: "Chaque création part d’un champion ou d’un agent : sa palette, ses matières, son caractère. Les couleurs restent lisibles sur un vrai clavier." },
        { title: "Matériaux annoncés", text: "PBT, ABS, résine, aluminium, toile ou métal : matière, profil et format figurent sur chaque fiche, sans approximation." },
        { title: "Retours sous 30 jours", text: "Un jeu de touches ne vous convient pas ? Il repart chez nous (promesse fictive, comme tout le reste de cette démo)." },
      ],
    },
    universePage: {
      lolEyebrow: "Univers League of Legends",
      lolLead: "Des keycaps inspirées des champions de League of Legends.",
      lolCtaPrimary: "Voir les keycaps",
      lolSetsHeading: "Jeux de touches",
      lolSetsLead: (n: number) => `${n} créations aux couleurs des champions de League of Legends, en packs de 12, 14 ou 30 touches.`,
      lolPrintsHeading: "Les champions au mur",
      lolPrintsLead: "Toiles tendues sur châssis ou plaques d’aluminium : les illustrations des champions, prêtes à accrocher au-dessus du bureau.",
      valoEyebrow: "Univers Valorant",
      valoLead: "Les keycaps inspirées des agents de Valorant, pensées pour les parties classées.",
      valoCtaPrimary: "Voir les keycaps",
      valoSetsHeading: "Jeux de touches",
      valoSetsLead: (n: number) => `${n} créations inspirées des agents, en packs de 14 ou 30 touches.`,
    },
    shop: {
      eyebrow: "Boutique",
      title: "Toute la boutique",
      lead: "Keycaps League of Legends et Valorant. Recherchez un produit, ou filtrez par type, univers et profil.",
      allChip: "Tout",
      productTypeAria: "Type de produit",
      universeLabel: "Univers",
      allUniverses: "Tous les univers",
      profileLabel: "Profil",
      allProfiles: "Tous les profils",
      sortLabel: "Trier par",
      sortRelevance: "Pertinence",
      sortFeatured: "Sélection de l’atelier",
      sortPriceAsc: "Prix croissant",
      sortPriceDesc: "Prix décroissant",
      resultsFor: "Résultats pour",
      clearSearch: "Effacer la recherche",
      countLabel: (n: number) => `${n} ${n > 1 ? "produits" : "produit"}`,
      emptySearch: (q: string) => `Aucun produit ne correspond à « ${q} ». Essayez le nom d’un champion, d’un agent ou d’un type de produit.`,
      emptyFilters: "Aucun produit ne correspond à ces filtres. Essayez un autre univers, un autre profil, ou revenez à « Tout ».",
    },
    card: {
      fromPrice: (price: string) => `Dès ${price}`,
      formatGroupAria: "Aperçu du format",
      formatPreviewAria: (label: string) => `Aperçu ${label}`,
    },
    product: {
      breadcrumbAria: "Fil d’Ariane",
      basedOn: (universe: string, fig: string) => `${universe} · d’après ${fig}`,
      chooseOptionAria: "Choisir une option",
      packFormatLabel: "Format du pack",
      taxNotice: (freeFrom: string, _currency?: Currency, alwaysFree?: boolean) => {
        if (alwaysFree) return "Livraison suivie gratuite (11 à 22 jours).";
        return freeFrom ? `TTC. Livraison offerte dès ${freeFrom}.` : "TTC. Livraison suivie.";
      },
      addToCart: "Ajouter au panier",
      addedToCart: "Ajouté au panier",
      descriptionTitle: "Description",
      specsTitle: "Fiche technique",
      inTheBoxTitle: "Dans la boîte",
      relatedTitle: "Vous aimerez aussi",
      specLabels: {
        support: "Support",
        format: "Format",
        hanging: "Accrochage",
        map: "Carte",
        material: "Matière",
        profile: "Profil",
        layout: "Disposition",
        compatibility: "Compatibilité",
      },
      photoAlt: (name: string, label?: string) => (label ? `Photo du produit : ${name} — ${label}` : `Photo du produit : ${name}`),
      illustrationAlt: (name: string) => `Illustration : ${name}`,
      zoomAria: (name: string) => `Zoomer sur ${name}`,
      zoomLabel: "Zoomer",
      expandVideoAria: (name: string) => `Afficher la vidéo de ${name} en grand`,
      expandLabel: "Agrandir",
      dialogAria: (name: string) => `Aperçu agrandi : ${name}`,
      thumbsAria: (name: string) => `Médias de ${name}`,
      chooseMediaAria: (name: string) => `Choisir un média de ${name}`,
      thumbOf: (label: string, i: number, total: number) => `${label} (${i} sur ${total})`,
      close: "Fermer",
      closeAria: "Fermer l’aperçu agrandi",
      prevMedia: "Média précédent",
      nextMedia: "Média suivant",
      zoomToggle: (isZoomed: boolean) => (isZoomed ? "Zoom ×1" : "Zoom ×2"),
      zoomToggleAria: (isZoomed: boolean) => (isZoomed ? "Réduire le zoom" : "Zoomer ×2 sur l’image"),
      hintVideo: "Balayez ou utilisez ← / → pour changer de média",
      hintImage: "Touchez ou cliquez l’image pour zoomer ×2",
    },
    reviews: {
      eyebrow: "Avis clients",
      title: "Retours des joueurs",
      summaryText: (avg: number, count: number) =>
        `${avg.toFixed(1)} / 5 · ${count} avis`,
      pillAria: (avg: number, count: number) =>
        `Noté ${avg.toFixed(1)} sur 5 sur ${count} avis — voir les avis`,
      emptyText: "Aucun avis pour le moment. Soyez le premier à partager votre setup.",
      toggleOpen: "Laisser un avis",
      toggleClose: "Annuler",
      ratingLabel: "Votre note",
      starLabel: (stars: number) => `${stars} ${stars > 1 ? "étoiles" : "étoile"} sur 5`,
      authorLabel: "Prénom ou pseudo",
      authorPlaceholder: "Lucas M.",
      titleLabel: "Titre (optionnel)",
      titlePlaceholder: "Rendu net et touches épaisses",
      bodyLabel: "Votre commentaire",
      bodyPlaceholder: "Partagez votre ressenti sur la qualité d’impression, le toucher PBT et le montage...",
      emailLabel: "E-mail de commande (optionnel — active le badge Achat vérifié, jamais publié)",
      emailPlaceholder: "vous@exemple.com",
      submit: "Publier mon avis",
      submitting: "Envoi…",
      successMessage: (verified: boolean) =>
        verified
          ? "Merci ! Achat vérifié confirmé — votre avis sera publié après validation rapide."
          : "Merci ! Votre avis a bien été enregistré et apparaîtra après validation rapide.",
      errorRateLimit: "Trop d’envois récents. Veuillez réessayer dans quelques minutes.",
      errorInvalid: "Merci d’indiquer une note (1 à 5), un prénom (2+ car.) et au moins 10 caractères d’avis.",
      errorGeneric: "Impossible d’enregistrer votre avis pour le moment. Réessayez.",
      verifiedBadge: "Achat vérifié",
      starsAria: (rating: number) => `${rating} sur 5 étoiles`,
    },
    productFaq: {
      eyebrow: "FAQ",
      title: "Compatibilité & Livraison",
      items: [
        {
          question: "Est-ce compatible avec mon clavier (AZERTY ISO-FR / QWERTY ANSI / Wooting) ?",
          answer: "Oui. Chaque touche utilise une tige en croix standard MX (Cherry MX, Gateron, Kailh, Akko, Wooting, Razer/Corsair/HyperX à tige MX) et convient aux claviers mécaniques ISO-FR (AZERTY) et ANSI (QWERTY). Non compatible membrane, low-profile propriétaire, Topre ou Alps.",
        },
        {
          question: "Le clavier mécanique est-il inclus dans le pack ?",
          answer: "Non — vous recevez uniquement les keycaps illustrées en PBT sublimation (12, 14 ou 30 touches selon l’option choisie), un extracteur de touches et un sachet de protection en tissu. Le clavier sur les photos sert à visualiser le rendu monté.",
        },
        {
          question: "Comment fonctionnent la livraison et le suivi de colis ?",
          answer: "La livraison est à 4,90 € et offerte dès 80,00 €. Dès le paiement Stripe validé, vous recevez votre facture PDF et votre lien de suivi personnel, mis à jour en direct avec le lien transporteur dès l’expédition.",
        },
        {
          question: "Puis-je retourner un pack s’il ne convient pas ?",
          answer: "Oui, vous disposez d’un délai de 14 jours après réception pour retourner un pack non utilisé dans son emballage d’origine en écrivant à contact@wyzicaps.com.",
        },
      ],
    },
    cart: {
      eyebrow: "Panier",
      title: "Votre panier",
      empty: "Votre panier est vide. Champions et agents vous attendent à l’atelier.",
      browseShop: "Voir la boutique",
      unitPrice: (price: string) => `${price} l’unité`,
      remove: "Retirer",
      qtyGroupAria: (item: string) => `Quantité de ${item}`,
      qtyDecAria: (item: string) => `Diminuer la quantité de ${item}`,
      qtyIncAria: (item: string) => `Augmenter la quantité de ${item}`,
      summaryTitle: "Récapitulatif",
      subtotal: "Sous-total",
      shipping: "Livraison",
      freeShipping: "Offerte",
      total: "Total",
      freeHint: (freeFrom: string) => `Livraison offerte dès ${freeFrom}.`,
      alwaysFreeHint: "Livraison suivie offerte sur toutes les commandes (11 à 22 jours).",
      checkout: "Payer avec Stripe",
      checkoutLoading: "Redirection vers Stripe…",
      checkoutCanceled: "Paiement annulé. Votre panier est toujours conservé.",
      checkoutUnavailable: "Le paiement Stripe n’est pas encore activé (configuration en attente).",
      checkoutError: "Impossible de lancer le paiement. Veuillez réessayer dans un instant.",
    },
    checkoutSuccess: {
      eyebrow: "Suivi de commande",
      title: "Merci pour votre commande",
      lead: "Votre paiement a bien été validé par Stripe. Retrouvez ci-dessous l’avancement et votre facture.",
      fallbackLead: "Votre session de paiement a bien été enregistrée. Vous recevrez votre reçu par e-mail après validation.",
      referenceLabel: "Commande",
      invoiceNumberLabel: "Facture",
      totalLabel: "Total payé",
      subtotalLabel: "Sous-total",
      shippingLabel: "Livraison",
      freeShipping: "Offerte",
      emailLabel: "E-mail",
      itemsTitle: "Articles commandés",
      shippingAddressTitle: "Adresse de livraison",
      trackingTitle: "Suivi du colis",
      carrierLabel: "Transporteur",
      trackingNumberLabel: "Numéro de suivi",
      trackPackage: "Suivre mon colis",
      downloadInvoice: "Télécharger la facture PDF",
      steps: {
        paid: "Payée",
        processing: "En préparation",
        shipped: "Expédiée",
        delivered: "Livrée",
      },
      otherStatus: {
        refunded: "Commande remboursée",
        canceled: "Commande annulée",
      },
      backToShop: "Retour à la boutique",
    },
    footer: {
      demoNotice: "Paiement sécurisé via Stripe · Livraison suivie gratuite (11 à 22 jours).",
      shopTitle: "Boutique",
      allShop: "Toute la boutique",
      cart: "Panier",
      universesTitle: "Univers",
      legalTitle: "Légal",
      about: "À propos",
      contact: "Contact",
      shippingPolicy: "Politique de livraison",
      returnPolicy: "Retours & remboursements",
      legalNotice: "Mentions légales",
      privacy: "Confidentialité",
      terms: "CGV",
      cookieSettings: "Gestion des cookies",
      riotDisclaimer: (name: string, fanArt: boolean) =>
        `${name} est un projet de fan, ni affilié à Riot Games ni approuvé par Riot Games. League of Legends, Valorant, leurs personnages, leurs lieux et leurs illustrations sont des marques et des œuvres de Riot Games, Inc.${
          fanArt
            ? ` ${name} a été créé dans le cadre de la politique « Legal Jibber Jabber » de Riot Games, à l’aide de ressources appartenant à Riot Games. Riot Games ne cautionne ni ne sponsorise ce projet.`
            : ""
        }`,
    },
    cookies: {
      dialogAria: "Préférences de cookies",
      title: "Gestion des cookies & mesure d’audience",
      body: "Nous utilisons le stockage strictement nécessaire pour votre panier, la langue et la devise. Les traceurs publicitaires optionnels (Google Ads / Meta) mesurent l’efficacité des annonces et restent désactivés sans votre accord.",
      noTrackersNote: "Aucun traceur publicitaire n’est encore activé. Seul le stockage fonctionnel (panier, langue, devise) est utilisé.",
      statusLabel: "Choix actuel :",
      statusGranted: "Tout accepter",
      statusDenied: "Essentiels uniquement",
      acceptAll: "Tout accepter",
      rejectAll: "Refuser les optionnels",
      privacyLink: "Confidentialité",
      close: "Fermer",
    },
    notFound: {
      eyebrow: "Erreur 404",
      title: "Page introuvable",
      lead: "Cette page n’existe pas ou a été déplacée.",
      backHome: "Retour à l’accueil",
    },
  },
  de: {
    skipLink: "Zum Hauptinhalt springen",
    siteDescription: "Illustrierte PBT-Keycaps inspiriert von League of Legends und Valorant.",
    siteTagline: "Zwei Universen, eine Tastatur.",
    nav: {
      homeAria: "Startseite",
      mainAria: "Hauptnavigation",
      shopAria: "Shop",
      universesAria: "Universen",
      legalAria: "Rechtliches",
      langAria: "Sprachauswahl",
      currencyAria: "Währungsauswahl",
      cartAria: (count: number) => `Warenkorb, ${count} ${count === 1 ? "Artikel" : "Artikel"}`,
    },
    search: {
      toggle: "Suche",
      formAria: "Produkt suchen",
      placeholder: "Champion, Agent, Set…",
      suggestionsAria: "Vorschläge",
      allResults: (count: number) => (count > 1 ? `Alle ${count} Ergebnisse im Shop ansehen` : "Ergebnis im Shop ansehen"),
      empty: (q: string) => `Keine Produkte für „${q}“ gefunden.`,
      liveCount: (count: number) => (count > 0 ? `${count} ${count > 1 ? "Ergebnisse" : "Ergebnis"}` : "Keine Ergebnisse"),
    },
    hero: {
      chooseUniverse: "Wähle dein Universum",
      viewProducts: "Produkte ansehen",
      universePrefix: "Universum",
      pause: "Animation pausieren",
      resume: "Animation fortsetzen",
      inspiredBy: (fig: string) => `Inspiriert von ${fig}`,
      keycapsWord: "Keycaps",
      printsWord: "Wandbilder",
    },
    home: {
      featuredEyebrow: "Highlights",
      allUniverse: "Gesamtes Universum",
      viewAllSets: (count: number, name: string) => `Alle ${count} ${name}-Sets ansehen`,
      workshopEyebrow: "Die Werkstatt",
      commitmentsTitle: "Unsere Qualitätsversprechen",
      commitments: [
        { title: "Charaktertreu bis ins Detail", text: "Jedes Design entsteht aus einem Champion oder Agenten: Farbpalette, Material und Persönlichkeit bleiben auf einer echten Tastatur gestochen scharf." },
        { title: "Klare Materialangaben", text: "PBT, ABS, Resin, Aluminium, Leinwand oder Metall: Material, Profil und Layout stehen präzise auf jeder Produktseite." },
        { title: "30 Tage Rückgaberecht", text: "Passt ein Keycap-Set nicht? Schick es einfach zurück (fiktives Versprechen wie der gesamte Demo-Shop)." },
      ],
    },
    universePage: {
      lolEyebrow: "League of Legends Universum",
      lolLead: "Custom-Keycaps inspiriert von League-of-Legends-Champions.",
      lolCtaPrimary: "Keycaps ansehen",
      lolSetsHeading: "Tastenkappen-Sets",
      lolSetsLead: (n: number) => `${n} League-of-Legends-Champion-Designs in 12-, 14- oder 30-Tasten-Packs.`,
      lolPrintsHeading: "Wandbilder",
      lolPrintsLead: "Bespannte Baumwoll-Leinwände oder Alu-Platten: Champion-Illustrationen fertig zum Aufhängen über dem Setup.",
      valoEyebrow: "Valorant Universum",
      valoLead: "Custom-Keycaps inspiriert von Valorant-Agenten – gemacht für Ranked-Sessions.",
      valoCtaPrimary: "Keycaps ansehen",
      valoSetsHeading: "Tastenkappen-Sets",
      valoSetsLead: (n: number) => `${n} von Agenten inspirierte Keycap-Packs mit 14 oder 30 Tasten.`,
    },
    shop: {
      eyebrow: "Shop",
      title: "Gesamter Katalog",
      lead: "Keycaps aus League of Legends und Valorant. Nach Produkttyp, Universum oder Profil filtern.",
      allChip: "Alle",
      productTypeAria: "Produkttyp",
      universeLabel: "Universum",
      allUniverses: "Alle Universen",
      profileLabel: "Profil",
      allProfiles: "Alle Profile",
      sortLabel: "Sortieren nach",
      sortRelevance: "Relevanz",
      sortFeatured: "Werkstatt-Auswahl",
      sortPriceAsc: "Preis aufsteigend",
      sortPriceDesc: "Preis absteigend",
      resultsFor: "Ergebnisse für",
      clearSearch: "Suche zurücksetzen",
      countLabel: (n: number) => `${n} ${n === 1 ? "Produkt" : "Produkte"}`,
      emptySearch: (q: string) => `Kein Produkt entspricht „${q}“. Versuche einen Champion, Agenten oder Produkttyp.`,
      emptyFilters: "Keine Produkte für diese Filter. Wähle ein anderes Universum, ein anderes Profil oder „Alle“.",
    },
    card: {
      fromPrice: (price: string) => `Ab ${price}`,
      formatGroupAria: "Pack-Vorschau",
      formatPreviewAria: (label: string) => `Vorschau ${label}`,
    },
    product: {
      breadcrumbAria: "Brotkrümelnavigation",
      basedOn: (universe: string, fig: string) => `${universe} · inspiriert von ${fig}`,
      chooseOptionAria: "Option wählen",
      packFormatLabel: "Pack-Größe",
      taxNotice: (freeFrom: string, _currency?: Currency, alwaysFree?: boolean) => {
        if (alwaysFree) return "Kostenloser Versand mit Sendungsverfolgung (11–22 Tage).";
        return freeFrom ? `Inkl. MwSt. Kostenloser Versand ab ${freeFrom}.` : "Inkl. MwSt. Versicherter Versand.";
      },
      addToCart: "In den Warenkorb",
      addedToCart: "Im Warenkorb",
      descriptionTitle: "Beschreibung",
      specsTitle: "Technische Daten",
      inTheBoxTitle: "Lieferumfang",
      relatedTitle: "Das könnte dir auch gefallen",
      specLabels: {
        support: "Trägermaterial",
        format: "Format",
        hanging: "Aufhängung",
        map: "Karte",
        material: "Material",
        profile: "Profil",
        layout: "Layout",
        compatibility: "Kompatibilität",
      },
      photoAlt: (name: string, label?: string) => (label ? `Produktfoto: ${name} — ${label}` : `Produktfoto: ${name}`),
      illustrationAlt: (name: string) => `Illustration: ${name}`,
      zoomAria: (name: string) => `${name} vergrößern`,
      zoomLabel: "Zoomen",
      expandVideoAria: (name: string) => `Video von ${name} vergrößern`,
      expandLabel: "Vergrößern",
      dialogAria: (name: string) => `Vergrößerte Ansicht: ${name}`,
      thumbsAria: (name: string) => `Medien von ${name}`,
      chooseMediaAria: (name: string) => `Medium wählen für ${name}`,
      thumbOf: (label: string, i: number, total: number) => `${label} (${i} von ${total})`,
      close: "Schließen",
      closeAria: "Vergrößerte Ansicht schließen",
      prevMedia: "Vorheriges Medium",
      nextMedia: "Nächstes Medium",
      zoomToggle: (isZoomed: boolean) => (isZoomed ? "Zoom ×1" : "Zoom ×2"),
      zoomToggleAria: (isZoomed: boolean) => (isZoomed ? "Zoom zurücksetzen" : "Bild ×2 vergrößern"),
      hintVideo: "Wische oder nutze ← / → zum Wechseln",
      hintImage: "Tippe oder klicke auf das Bild für ×2-Zoom",
    },
    reviews: {
      eyebrow: "Kundenbewertungen",
      title: "Spieler-Bewertungen",
      summaryText: (avg: number, count: number) =>
        `${avg.toFixed(1)} / 5 · ${count} ${count > 1 ? "Bewertungen" : "Bewertung"}`,
      pillAria: (avg: number, count: number) =>
        `${avg.toFixed(1)} von 5 bei ${count} ${count > 1 ? "Bewertungen" : "Bewertung"} — zu den Bewertungen`,
      emptyText: "Noch keine Bewertungen. Teile als Erster dein Setup mit diesem Set.",
      toggleOpen: "Bewertung schreiben",
      toggleClose: "Abbrechen",
      ratingLabel: "Deine Bewertung",
      starLabel: (stars: number) => `${stars} von 5 Sternen`,
      authorLabel: "Name oder Nickname",
      authorPlaceholder: "Jonas K.",
      titleLabel: "Überschrift (optional)",
      titlePlaceholder: "Gestochen scharfer Druck und sattes PBT-Gefühl",
      bodyLabel: "Deine Erfahrung",
      bodyPlaceholder: "Wie gefallen dir Verarbeitung, Passform und Look auf deiner Tastatur?",
      emailLabel: "Bestell-E-Mail (optional — für „Verifizierter Kauf“, wird nicht veröffentlicht)",
      emailPlaceholder: "du@beispiel.de",
      submit: "Bewertung absenden",
      submitting: "Wird gesendet…",
      successMessage: (verified: boolean) =>
        verified
          ? "Danke! Verifizierter Kauf bestätigt — deine Bewertung erscheint nach kurzer Freigabe."
          : "Danke! Deine Bewertung wurde gespeichert und erscheint nach kurzer Freigabe.",
      errorRateLimit: "Zu viele Anfragen. Bitte versuche es in wenigen Minuten erneut.",
      errorInvalid: "Bitte wähle 1–5 Sterne, einen Namen (ab 2 Zeichen) und mindestens 10 Zeichen Text.",
      errorGeneric: "Deine Bewertung konnte gerade nicht gesendet werden. Bitte versuche es erneut.",
      verifiedBadge: "Verifizierter Kauf",
      starsAria: (rating: number) => `${rating} von 5 Sternen`,
    },
    productFaq: {
      eyebrow: "FAQ",
      title: "Kompatibilität & Versand",
      items: [
        {
          question: "Passt das Set auf meine Tastatur (ISO / ANSI / Wooting)?",
          answer: "Ja. Alle Tastenkappen besitzen einen standardmäßigen MX-Kreuzstiel (Cherry MX, Gateron, Kailh, Akko, Wooting, Razer/Corsair/HyperX mit MX-Kreuz) und passen sowohl auf ISO- als auch auf ANSI-Layouts. Nicht kompatibel mit Membran-, proprietären Low-Profile-, Topre- oder Alps-Tastaturen.",
        },
        {
          question: "Ist die mechanische Tastatur im Lieferumfang enthalten?",
          answer: "Nein — du erhältst ausschließlich das Set aus illustrierten PBT-Dye-Sub-Keycaps (je nach Paket 12, 14 oder 30 Tasten), inklusive Keycap-Puller und Stoffbeutel. Die gezeigte Tastatur dient nur der Darstellung.",
        },
        {
          question: "Wie funktionieren Versand und Sendungsverfolgung?",
          answer: "Der Versand kostet pauschal 4,90 € und ist ab 80,00 € kostenlos. Nach der Stripe-Zahlung erhältst du deine PDF-Rechnung sowie deine persönliche Statusseite mit Live-Tracking-Link nach dem Versand.",
        },
        {
          question: "Kann ich ein Paket zurückgeben, falls es nicht passt?",
          answer: "Ja, unbenutzte Sets in Originalverpackung können innerhalb von 14 Tagen nach Lieferung zurückgegeben werden. Schreibe uns einfach an contact@wyzicaps.com.",
        },
      ],
    },
    cart: {
      eyebrow: "Warenkorb",
      title: "Dein Warenkorb",
      empty: "Dein Warenkorb ist leer. Champions und Agenten warten in der Werkstatt auf dich.",
      browseShop: "Shop durchstöbern",
      unitPrice: (price: string) => `${price} / Stück`,
      remove: "Entfernen",
      qtyGroupAria: (item: string) => `Menge für ${item}`,
      qtyDecAria: (item: string) => `Menge verringern für ${item}`,
      qtyIncAria: (item: string) => `Menge erhöhen für ${item}`,
      summaryTitle: "Zusammenfassung",
      subtotal: "Zwischensumme",
      shipping: "Versand",
      freeShipping: "Kostenlos",
      total: "Gesamtsumme",
      freeHint: (freeFrom: string) => `Kostenloser Versand ab ${freeFrom}.`,
      alwaysFreeHint: "Kostenloser Versand mit Sendungsverfolgung bei jeder Bestellung (11–22 Tage).",
      checkout: "Mit Stripe bezahlen",
      checkoutLoading: "Weiterleitung zu Stripe…",
      checkoutCanceled: "Zahlung abgebrochen. Dein Warenkorb bleibt gespeichert.",
      checkoutUnavailable: "Stripe-Checkout ist noch nicht aktiviert (Konfiguration fehlt).",
      checkoutError: "Checkout konnte nicht gestartet werden. Bitte versuche es gleich erneut.",
    },
    checkoutSuccess: {
      eyebrow: "Bestellstatus",
      title: "Vielen Dank für deine Bestellung",
      lead: "Deine Zahlung über Stripe wurde bestätigt. Unten siehst du den aktuellen Status und deine Rechnung.",
      fallbackLead: "Deine Checkout-Sitzung wurde erfasst. Nach erfolgreicher Zahlung erhältst du eine Beleg-E-Mail.",
      referenceLabel: "Bestellung",
      invoiceNumberLabel: "Rechnung",
      totalLabel: "Bezahlter Betrag",
      subtotalLabel: "Zwischensumme",
      shippingLabel: "Versand",
      freeShipping: "Kostenlos",
      emailLabel: "E-Mail",
      itemsTitle: "Bestellte Artikel",
      shippingAddressTitle: "Lieferadresse",
      trackingTitle: "Sendungsverfolgung",
      carrierLabel: "Versanddienstleister",
      trackingNumberLabel: "Sendungsnummer",
      trackPackage: "Paket verfolgen",
      downloadInvoice: "PDF-Rechnung herunterladen",
      steps: {
        paid: "Bezahlt",
        processing: "In Vorbereitung",
        shipped: "Versendet",
        delivered: "Zugestellt",
      },
      otherStatus: {
        refunded: "Bestellung erstattet",
        canceled: "Bestellung storniert",
      },
      backToShop: "Zurück zum Shop",
    },
    footer: {
      demoNotice: "Sichere Zahlung über Stripe · Kostenloser Versand (11–22 Tage).",
      shopTitle: "Shop",
      allShop: "Gesamter Katalog",
      cart: "Warenkorb",
      universesTitle: "Universen",
      legalTitle: "Rechtliches",
      about: "Über uns",
      contact: "Kontakt",
      shippingPolicy: "Versandbedingungen",
      returnPolicy: "Rückgabe & Erstattung",
      legalNotice: "Impressum",
      privacy: "Datenschutz",
      terms: "AGB",
      cookieSettings: "Cookie-Einstellungen",
      riotDisclaimer: (name: string, fanArt: boolean) =>
        `${name} ist ein Fan-Projekt und steht in keiner Verbindung zu Riot Games und wird nicht von Riot Games unterstützt. League of Legends, Valorant sowie deren Charaktere und Illustrationen sind Marken der Riot Games, Inc.${
          fanArt
            ? ` ${name} wurde gemäß der Riot Games „Legal Jibber Jabber“-Richtlinie mit Materialien von Riot Games erstellt. Riot Games unterstützt oder sponsert dieses Projekt nicht.`
            : ""
        }`,
    },
    cookies: {
      dialogAria: "Cookie-Einstellungen",
      title: "Cookie- & Mess-Einstellungen",
      body: "Wir nutzen technisch notwendigen Speicher für Warenkorb, Sprache und Währung. Optionale Werbe-Cookies (Google Ads / Meta) bleiben standardmäßig deaktiviert, bis du zustimmst.",
      noTrackersNote: "Derzeit sind keine Werbe-Tracker aktiv. Nur technisch notwendiger Speicher für Warenkorb und Währung wird verwendet.",
      statusLabel: "Aktuelle Auswahl:",
      statusGranted: "Alle akzeptiert",
      statusDenied: "Nur essenzielle",
      acceptAll: "Alle akzeptieren",
      rejectAll: "Nur essenzielle",
      privacyLink: "Datenschutz",
      close: "Schließen",
    },
    notFound: {
      eyebrow: "Fehler 404",
      title: "Seite nicht gefunden",
      lead: "Diese Seite existiert nicht oder wurde verschoben.",
      backHome: "Zurück zur Startseite",
    },
  },
} as const;

export function buildProductFaqItems(
  locale: Locale,
  currency: Currency,
  rule: { readonly flatCents: number; readonly freeFromCents: number }
): readonly { question: string; answer: string }[] {
  const flatStr = formatLocalizedPrice(rule.flatCents, locale, currency);
  const freeStr = formatLocalizedPrice(rule.freeFromCents, locale, currency);

  let shippingAnswer: string;
  if (locale === "fr") {
    if (rule.flatCents <= 0) {
      shippingAnswer =
        "La livraison suivie est offerte sur toutes les commandes. Délai estimé : 11 à 22 jours (préparation et transport inclus). Dès le paiement Stripe validé, vous recevez votre facture PDF et votre lien de suivi personnel, mis à jour en direct avec le lien transporteur dès l’expédition.";
    } else if (rule.freeFromCents > 0) {
      shippingAnswer = `La livraison est à ${flatStr} et offerte dès ${freeStr}. Délai estimé : 11 à 22 jours (préparation et transport inclus). Dès le paiement Stripe validé, vous recevez votre facture PDF et votre lien de suivi personnel, mis à jour en direct avec le lien transporteur dès l’expédition.`;
    } else {
      shippingAnswer = `La livraison suivie est au tarif unique de ${flatStr}. Délai estimé : 11 à 22 jours (préparation et transport inclus). Dès le paiement Stripe validé, vous recevez votre facture PDF et votre lien de suivi personnel, mis à jour en direct avec le lien transporteur dès l’expédition.`;
    }
  } else if (locale === "de") {
    if (rule.flatCents <= 0) {
      shippingAnswer =
        "Der versicherte Versand ist bei allen Bestellungen kostenlos. Geschätzte Lieferzeit: 11–22 Tage (inkl. Bearbeitung und Versand). Nach der Stripe-Zahlung erhältst du deine PDF-Rechnung sowie deine persönliche Statusseite mit Live-Tracking-Link nach dem Versand.";
    } else if (rule.freeFromCents > 0) {
      shippingAnswer = `Der Versand kostet pauschal ${flatStr} und ist ab ${freeStr} kostenlos. Geschätzte Lieferzeit: 11–22 Tage (inkl. Bearbeitung und Versand). Nach der Stripe-Zahlung erhältst du deine PDF-Rechnung sowie deine persönliche Statusseite mit Live-Tracking-Link nach dem Versand.`;
    } else {
      shippingAnswer = `Der versicherte Versand kostet pauschal ${flatStr}. Geschätzte Lieferzeit: 11–22 Tage (inkl. Bearbeitung und Versand). Nach der Stripe-Zahlung erhältst du deine PDF-Rechnung sowie deine persönliche Statusseite mit Live-Tracking-Link nach dem Versand.`;
    }
  } else if (rule.flatCents <= 0) {
    shippingAnswer =
      "Tracked shipping is free on all orders. Estimated delivery: 11–22 days (including processing and transit). After checkout via Stripe, you receive a confirmation email with your PDF invoice and a live tracking page that updates with your carrier link once shipped.";
  } else if (rule.freeFromCents > 0) {
    shippingAnswer = `Shipping is ${flatStr} flat rate and free from ${freeStr}. Estimated delivery: 11–22 days (including processing and transit). After checkout via Stripe, you receive a confirmation email with your PDF invoice and a live tracking page that updates with your carrier link once shipped.`;
  } else {
    shippingAnswer = `Tracked shipping is ${flatStr} flat rate. Estimated delivery: 11–22 days (including processing and transit). After checkout via Stripe, you receive a confirmation email with your PDF invoice and a live tracking page that updates with your carrier link once shipped.`;
  }

  return UI_COPY[locale].productFaq.items.map((item, idx) =>
    idx === 2 ? { ...item, answer: shippingAnswer } : item
  );
}
