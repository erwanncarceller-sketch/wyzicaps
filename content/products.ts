import type {
  Product,
  Universe,
} from "./product-helpers";
export {
  CATEGORIES,
  DEFAULT_PRICING_CONFIG,
  DEFAULT_SHIPPING_CONFIG,
  SHIPPING,
  UNIVERSES,
  computeShippingCents,
  formatPrice,
  getFeedItemId,
  getLinePriceCents,
  getMinPriceCents,
  getProductCardPrice,
  getUniverse,
  getVariant,
  getVariantMedia,
  getVariantPhoto,
  resolveVariantPricing,
} from "./product-helpers";
export type {
  ArtKind,
  ArtMotif,
  CurrencyPricing,
  PackPricing,
  PricingConfig,
  Product,
  ProductCategory,
  ProductMedia,
  ProductPhoto,
  ProductVariant,
  ResolvedPrice,
  ShippingConfig,
  ShippingRule,
  Universe,
  UniverseInfo,
} from "./product-helpers";

const MX = "Switches à tige MX (Cherry MX, Gateron, Kailh). Non compatible Topre / Alps.";

function packIncludes(count: number, universe: Universe): readonly string[] {
  return [
    universe === "lol"
      ? `${count} touches illustrées (sorts, invocateur, barre d’espace et touches signatures)`
      : `${count} touches illustrées (capacités, armes, chibi et barre d’espace)`,
    "Compatible claviers mécaniques ISO-FR (AZERTY) et ANSI (QWERTY)",
    "1 extracteur de touches (keycap puller)",
    "Sachet de protection en tissu",
    "Clavier mécanique non inclus (keycaps seules)"
  ];
}


export const PRODUCTS: readonly Product[] = [
  // League of Legends : jeux de touches
  {
    slug: "faux-des-ombres",
    name: "Set Kayn · Faucheur de l’ombre",
    universe: "lol",
    category: "sets",
    figure: "Kayn",
    tagline: "Blanc glacier, bleu nuit et touches illustrées aux couleurs de Kayn et Rhaast (packs 12, 14 ou 30 touches).",
    description: [
      "Le Set Kayn · Faucheur de l’ombre habille tout le clavier autour du disciple de l’Ordre de l’Ombre. Alphas blanc cassé, accents bleu ardoise marqués « KAYN » et « League of Legends », et touches illustrées pour ses sorts, ses sorts d’invocateur et la barre d’espace.",
      "Les légendes et visuels sont sublimés en PBT épais : les couleurs rouge darkin et bleu d’ombre restent nettes, même après des centaines de parties en jungle."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/faux-des-ombres-12.webp",
    photos: [
      { src: "/products/faux-des-ombres-12.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/faux-des-ombres-12-details.webp", label: "Détail des 12 touches", width: 794, height: 794 },
      {
        kind: "video",
        src: "/products/faux-des-ombres.mp4",
        poster: "/products/faux-des-ombres.webp",
        label: "Vidéo du clavier (10 s)",
        width: 1280,
        height: 720
      }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/faux-des-ombres-12.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/faux-des-ombres-12-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "lol"),
        media: [
          { src: "/products/faux-des-ombres.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
          { src: "/products/faux-des-ombres-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "lol"),
        media: [
          { src: "/products/faux-des-ombres-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/faux-des-ombres-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    sharedMedia: [
      {
        kind: "video",
        src: "/products/faux-des-ombres.mp4",
        poster: "/products/faux-des-ombres.webp",
        label: "Vidéo du clavier (10 s)",
        width: 1280,
        height: 720
      }
    ],
    art: { kind: "set", colors: ["#ECEFF4", "#1B2840", "#C8283B"], mods: "#263B59", accent: true },
    featured: true
  },
  {
    slug: "seigneur-du-mal",
    name: "Set Veigar · Seigneur du mal",
    universe: "lol",
    category: "sets",
    figure: "Veigar",
    tagline: "Indigo profond, violet arcane et touches illustrées aux couleurs de Veigar.",
    description: [
      "Le Set Veigar · Seigneur du mal plonge le clavier dans la magie noire du plus redoutable des Yordles. Touches indigo et violet profond, modificateurs anthracite, Retour arrière doré « League of Legends » et touches illustrées pour ses sorts, ses sorts d’invocateur et la barre d’espace.",
      "Les légendes et visuels sont sublimés en PBT épais : les éclats violets et bleus arcanes restent nets, partie après partie, jusqu’au millième effet cumulé."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/seigneur-du-mal.webp",
    photos: [
      { src: "/products/seigneur-du-mal.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/seigneur-du-mal-details.webp", label: "Détail des 12 touches", width: 794, height: 794 },
      {
        kind: "video",
        src: "/products/seigneur-du-mal.mp4",
        poster: "/products/seigneur-du-mal.webp",
        label: "Vidéo du clavier (10 s)",
        width: 1280,
        height: 720
      }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/seigneur-du-mal.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/seigneur-du-mal-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    sharedMedia: [
      {
        kind: "video",
        src: "/products/seigneur-du-mal.mp4",
        poster: "/products/seigneur-du-mal.webp",
        label: "Vidéo du clavier (10 s)",
        width: 1280,
        height: 720
      }
    ],
    art: { kind: "set", colors: ["#2B2A4A", "#9AC8FF", "#9B5CF6"], mods: "#6B3FA0", accent: true }
  },
  {
    slug: "renarde-celeste",
    name: "Set Ahri · Renarde céleste",
    universe: "lol",
    category: "sets",
    figure: "Ahri",
    tagline: "Ivoire crème, accents dorés et packs 12, 14 ou 30 touches illustrées aux couleurs d’Ahri.",
    description: [
      "Le Set Ahri · Renarde céleste habille tout le clavier autour de la renarde à neuf queues d’Ionia. Châssis et alphas ivoire crème, touches « AHRI » et « League of Legends » en rouge corail, et 14 touches illustrées pour ses sorts, ses sorts d’invocateur et la barre d’espace.",
      "Les légendes et visuels sont sublimés en PBT épais : les éclats bleus de ses orbes et le rose de son charme restent nets partie après partie."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT double-shot, 1,5 mm",
    profile: "Cherry",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/renarde-celeste-12.webp",
    photos: [
      { src: "/products/renarde-celeste-12.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/renarde-celeste-12-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/renarde-celeste-12.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/renarde-celeste-12-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "lol"),
        media: [
          { src: "/products/renarde-celeste.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
          { src: "/products/renarde-celeste-details.webp", label: "Détail des 14 touches", width: 794, height: 782 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "lol"),
        media: [
          { src: "/products/renarde-celeste-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/renarde-celeste-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#F4ECE6", "#6B3FA0", "#B565F0"], mods: "#E9BACB", accent: true },
    featured: true
  },
  {
    slug: "chaos-neon",
    name: "Set Jinx · Chaos néon",
    universe: "lol",
    category: "sets",
    figure: "Jinx",
    tagline: "Bleu nuit, rose néon et packs 12, 14 ou 30 touches illustrées aux couleurs de Jinx.",
    description: [
      "Le Set Jinx · Chaos néon rend hommage à la gâchette folle de Zaun. Alphas bleu nuit, flèches et accents rose néon, Retour arrière bleu « League of Legends » et 12 touches illustrées pour ses sorts, ses portraits et sa barre d’espace dédiée.",
      "Les légendes et visuels sont sublimés en PBT épais : les contrastes bleu électrique et rose néon restent éclatants, même après des centaines de parties."
    ],
    priceCents: 2900,
    badge: "Édition limitée",
    material: "ABS double-shot, 1,5 mm",
    profile: "SA",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/chaos-neon.webp",
    photos: [
      { src: "/products/chaos-neon.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/chaos-neon-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/chaos-neon.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/chaos-neon-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "lol"),
        media: [
          { src: "/products/chaos-neon-14.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
          { src: "/products/chaos-neon-14-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "lol"),
        media: [
          { src: "/products/chaos-neon-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/chaos-neon-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1D2B6E", "#F4F1FA", "#FF4FB4"], mods: "#2F86F0", accent: true },
    featured: true
  },
  {
    slug: "l-incorruptible",
    name: "Set Zaahen · L’Incorruptible",
    universe: "lol",
    category: "sets",
    figure: "Zaahen",
    tagline: "Rouge bordeaux, châssis anthracite, plaque dorée « ZAAHEN » et touches illustrées.",
    description: [
      "Le Set Zaahen · L’Incorruptible habille le clavier aux couleurs du guerrier darkin d’Ionia. Touches rouge bordeaux profond, modificateurs anthracite, badge doré « ZAAHEN », touche Entrée dorée « League of Legends » et sorts illustrés jusqu’à la barre d’espace.",
      "Les légendes et visuels sont sublimés en PBT épais de 1,5 mm pour garder tout leur contraste partie après partie."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/l-incorruptible.webp",
    photos: [
      { src: "/products/l-incorruptible.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/l-incorruptible-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/l-incorruptible.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/l-incorruptible-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#2B2E36", "#E5C67E", "#D93644"], mods: "#9C7B3E", accent: true }
  },
  {
    slug: "lame-wuju",
    name: "Set Maître Yi · Lame Wuju",
    universe: "lol",
    category: "sets",
    figure: "MasterYi",
    tagline: "Blanc glacier, châssis noir mat et touches émeraude du style Wuju (packs 12, 14 ou 30 touches).",
    description: [
      "Le Set Maître Yi · Lame Wuju associe des alphas blanc pur à un châssis noir mat, avec Retour arrière « League of Legends », logo LoL et touches illustrées pour ses compétences, Châtiment, Saut éclair, Rappel et la barre d’espace.",
      "Le profil OEM en PBT sublimé offre une frappe rapide et nette, taillée pour la jungle."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/lame-wuju-12.webp",
    photos: [
      { src: "/products/lame-wuju-12.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/lame-wuju-12-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/lame-wuju-12.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/lame-wuju-12-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "lol"),
        media: [
          { src: "/products/lame-wuju.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
          { src: "/products/lame-wuju-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "lol"),
        media: [
          { src: "/products/lame-wuju-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/lame-wuju-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1D2A22", "#E6D28C", "#3FE68B"], mods: "#5A522B", accent: true }
  },
  {
    slug: "roi-dechu",
    name: "Set Viego · Roi déchu",
    universe: "lol",
    category: "sets",
    figure: "Viego",
    tagline: "Blanc pur, châssis noir mat, touche « VIEGO » et sorts de la Ruine (packs 12, 14 ou 30 touches).",
    description: [
      "Le Set Viego · Roi déchu associe des alphas blanc pur à un châssis noir mat, avec touche Entrée « VIEGO » vert spectral, Retour arrière « League of Legends », logo LoL et touches illustrées pour ses sorts de la Ruine, Châtiment, Saut éclair, Rappel et sa barre d’espace dédiée.",
      "Sublimé en PBT de 1,5 mm sur profil OEM, il garde ses contrastes turquoise nets partie après partie."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/roi-dechu-12.webp",
    photos: [
      { src: "/products/roi-dechu-12.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/roi-dechu-12-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/roi-dechu-12.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/roi-dechu-12-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "lol"),
        media: [
          { src: "/products/roi-dechu.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
          { src: "/products/roi-dechu-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "lol"),
        media: [
          { src: "/products/roi-dechu-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/roi-dechu-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#141B1E", "#7CF5DC", "#2FE6C4"], mods: "#24353A", accent: true }
  },
  {
    slug: "main-de-noxus",
    name: "Set Darius · Main de Noxus",
    universe: "lol",
    category: "sets",
    figure: "Darius",
    tagline: "Blanc glacier, châssis noir mat, touche « DARIUS » et hache noxienne (packs 12 ou 14 touches).",
    description: [
      "Le Set Darius · Main de Noxus associe des alphas blanc pur à un châssis noir mat, avec touche Entrée « DARIUS », Retour arrière « League of Legends », logo LoL et touches illustrées pour ses sorts, Fantôme, Saut éclair, Rappel et sa barre d’espace dédiée.",
      "Sublimé en PBT de 1,5 mm sur profil OEM, il offre une frappe sèche et solide partie après partie."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/main-de-noxus-12.webp",
    photos: [
      { src: "/products/main-de-noxus-12.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/main-de-noxus-12-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/main-de-noxus-12.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/main-de-noxus-12-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "lol"),
        media: [
          { src: "/products/main-de-noxus.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
          { src: "/products/main-de-noxus-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#23252A", "#E3C794", "#C92A35"], mods: "#3A282B", accent: true }
  },
  {
    slug: "ombre-rebelle",
    name: "Set Akali · Assassin rebelle",
    universe: "lol",
    category: "sets",
    figure: "Akali",
    tagline: "Lavande pastel, blanc pur, touche « AKALI » et sorts vert émeraude (packs 12, 14 ou 30 touches).",
    description: [
      "Le Set Akali · Assassin rebelle marie un châssis lavande pastel et des alphas blancs aux touches illustrées de l’assassin d’Ionia : ses sorts vert émeraude, Embrasement, Saut éclair, Rappel, « AKALI », « League of Legends » et sa barre d’espace.",
      "Sublimé en PBT de 1,5 mm sur profil OEM, il garde une excellente tenue sous les doigts."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/ombre-rebelle-12.webp",
    photos: [
      { src: "/products/ombre-rebelle-12.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/ombre-rebelle-12-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/ombre-rebelle-12.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/ombre-rebelle-12-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "lol"),
        media: [
          { src: "/products/ombre-rebelle.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
          { src: "/products/ombre-rebelle-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "lol"),
        media: [
          { src: "/products/ombre-rebelle-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/ombre-rebelle-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#182422", "#D8EDE4", "#2EC99E"], mods: "#263B36", accent: true }
  },
  {
    slug: "bouffon-demoniaque",
    name: "Set Shaco · Bouffon démoniaque",
    universe: "lol",
    category: "sets",
    figure: "Shaco",
    tagline: "Blanc pur, châssis obsidienne et packs 12 ou 14 touches illustrées aux couleurs de Shaco.",
    description: [
      "Le Set Shaco · Bouffon démoniaque habille tout le clavier autour du démon farceur. Alphas blanc pur, châssis noir obsidienne, touche Retour arrière « League of Legends », logo LoL et 14 touches illustrées pour ses sorts, Embrasement, Châtiment, Rappel et sa barre d’espace dédiée.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il garde ses contrastes cramoisis et violets nets, partie après partie."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/bouffon-demoniaque-12.webp",
    photos: [
      { src: "/products/bouffon-demoniaque-12.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/bouffon-demoniaque-12-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/bouffon-demoniaque-12.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/bouffon-demoniaque-12-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "lol"),
        media: [
          { src: "/products/bouffon-demoniaque.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
          { src: "/products/bouffon-demoniaque-details.webp", label: "Détail des 14 touches", width: 794, height: 786 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B1721", "#F0E6EA", "#C92A48"], mods: "#342038", accent: true }
  },
  {
    slug: "meute-aux-cent-crocs",
    name: "Set Naafiri · Meute aux cent crocs",
    universe: "lol",
    category: "sets",
    figure: "Naafiri",
    tagline: "Blanc cassé, châssis sombre et 12 touches illustrées aux couleurs de Naafiri.",
    description: [
      "Le Set Naafiri · Meute aux cent crocs habille le clavier autour de la darkin de Shurima. Alphas blanc cassé, châssis brun-noir profond, touche Retour arrière dorée « League of Legends » et 12 touches illustrées pour ses sorts darkin cramoisis, Châtiment, Saut éclair, ses touches de meute et sa barre d’espace.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il conserve des couleurs vives et nettes sous les doigts, partie après partie."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/meute-aux-cent-crocs.webp",
    photos: [
      { src: "/products/meute-aux-cent-crocs.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/meute-aux-cent-crocs-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/meute-aux-cent-crocs.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/meute-aux-cent-crocs-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1C1417", "#F2E9E4", "#D92B3E"], mods: "#3A1C22", accent: true }
  },
  {
    slug: "hors-la-loi",
    name: "Set Graves · Hors-la-loi",
    universe: "lol",
    category: "sets",
    figure: "Graves",
    tagline: "Ivoire, châssis bronze anthracite, touche « GRAVES » et packs 12 ou 14 touches illustrées.",
    description: [
      "Le Set Graves · Hors-la-loi associe des alphas ivoire à un châssis bronze anthracite autour du mercenaire de Bilgewater. Touche Entrée « GRAVES », Retour arrière « League of Legends », logo LoL et 14 touches illustrées pour ses sorts, Châtiment, Saut éclair, Rappel et sa barre d’espace dédiée.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il résiste aux longues sessions et garde des légendes nettes."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/hors-la-loi-12.webp",
    photos: [
      { src: "/products/hors-la-loi-12.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/hors-la-loi-12-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/hors-la-loi-12.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/hors-la-loi-12-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "lol"),
        media: [
          { src: "/products/hors-la-loi.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
          { src: "/products/hors-la-loi-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#282422", "#EFE6D8", "#D97A2B"], mods: "#4A3628", accent: true }
  },
  {
    slug: "foi-inebranlable",
    name: "Set Yunara · Foi inébranlable",
    universe: "lol",
    category: "sets",
    figure: "Yunara",
    tagline: "Bleu nuit, blanc nacré et touches inspirées des orbes Aion Er’na de Yunara.",
    description: [
      "Le Set Yunara · Foi inébranlable met à l’honneur la gardienne du Kinkou avec son illustration dédiée. Des alphas blanc nacré sur une base bleu nuit et or bronze.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/foi-inebranlable.webp",
    photos: [
      { src: "/products/foi-inebranlable.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/foi-inebranlable-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/foi-inebranlable.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/foi-inebranlable-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1D234A", "#F2F0FB", "#4EC9FF"], mods: "#6E52C4", accent: true }
  },
  {
    slug: "sorciere-des-mondes",
    name: "Set Aurora · Sorcière des mondes",
    universe: "lol",
    category: "sets",
    figure: "Aurora",
    tagline: "Bleu polaire, lilas spirituel et 12 touches dédiées à Aurora.",
    description: [
      "Le Set Aurora · Sorcière des mondes associe le bleu nuit de Freljord aux reflets cyan et lavande de l’entre-mondes autour d’Aurora.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/sorciere-des-mondes.webp",
    photos: [
      { src: "/products/sorciere-des-mondes.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/sorciere-des-mondes-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/sorciere-des-mondes.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/sorciere-des-mondes-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1C2538", "#F2ECE6", "#5EE2FF"], mods: "#D46B38", accent: true }
  },
  {
    slug: "faim-insatiable",
    name: "Set Briar · Faim insatiable",
    universe: "lol",
    category: "sets",
    figure: "Briar",
    tagline: "Obsidienne, rose argenté et cramoisi sanglant aux couleurs de Briar (packs 12, 14 ou 30 touches).",
    description: [
      "Le Set Briar · Faim insatiable décline les teintes noxiennes charbon et rouge sang de Briar sur un jeu contrasté.",
      "Disponible en packs 12, 14 ou 30 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/faim-insatiable.webp",
    photos: [
      { src: "/products/faim-insatiable.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/faim-insatiable-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/faim-insatiable.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/faim-insatiable-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "lol"),
        media: [
          { src: "/products/faim-insatiable-14.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
          { src: "/products/faim-insatiable-14-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "lol"),
        media: [
          { src: "/products/faim-insatiable-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/faim-insatiable-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241820", "#F4EAEF", "#E62E5C"], mods: "#4A222E", accent: true }
  },
  {
    slug: "dame-de-lumiere",
    name: "Set Lux · Dame de lumière",
    universe: "lol",
    category: "sets",
    figure: "Lux",
    tagline: "Blanc prismatique, or demacien et bleu céleste aux couleurs de Lux (packs 12, 14 ou 30 touches).",
    description: [
      "Le Set Lux · Dame de lumière habille le clavier dans l’acier argenté, le bleu royal et l’or solaire de Demacia autour de Lux.",
      "Disponible en packs 12, 14 ou 30 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/dame-de-lumiere.webp",
    photos: [
      { src: "/products/dame-de-lumiere.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/dame-de-lumiere-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/dame-de-lumiere.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/dame-de-lumiere-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "lol"),
        media: [
          { src: "/products/dame-de-lumiere-14.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
          { src: "/products/dame-de-lumiere-14-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "lol"),
        media: [
          { src: "/products/dame-de-lumiere-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/dame-de-lumiere-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#F4F2EC", "#1F3B6D", "#F2C85B"], mods: "#3C62A6", accent: true },
    featured: true
  },
  {
    slug: "garde-aux-chaines",
    name: "Set Thresh · Garde aux chaînes",
    universe: "lol",
    category: "sets",
    figure: "Thresh",
    tagline: "Noir d’abîme et vert spectral des Îles obscures autour de Thresh (packs 12, 14 ou 30 touches).",
    description: [
      "Le Set Thresh · Garde aux chaînes reprend la lueur émeraude de sa lanterne et le fer sombre de ses chaînes autour de Thresh.",
      "Disponible en packs 12, 14 ou 30 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/garde-aux-chaines.webp",
    photos: [
      { src: "/products/garde-aux-chaines.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/garde-aux-chaines-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/garde-aux-chaines.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/garde-aux-chaines-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "lol"),
        media: [
          { src: "/products/garde-aux-chaines-14.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
          { src: "/products/garde-aux-chaines-14-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "lol"),
        media: [
          { src: "/products/garde-aux-chaines-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/garde-aux-chaines-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#141D20", "#DDF7EE", "#28E6A5"], mods: "#23353A", accent: true },
    featured: true
  },
  {
    slug: "disgracie",
    name: "Set Yasuo · Disgracié",
    universe: "lol",
    category: "sets",
    figure: "Yasuo",
    tagline: "Indigo ionien, acier brossé et vent pâle aux couleurs de Yasuo (packs 12 ou 14 touches).",
    description: [
      "Le Set Yasuo · Disgracié associe l’indigo profond, l’acier de son spalière et un accent rouge ruban autour du sabreur errant Yasuo.",
      "Disponible en packs 12 ou 14 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/disgracie.webp",
    photos: [
      { src: "/products/disgracie.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/disgracie-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/disgracie.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/disgracie-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "lol"),
        media: [
          { src: "/products/disgracie-14.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
          { src: "/products/disgracie-14-details.webp", label: "Détail des 14 touches", width: 794, height: 786 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1D2B42", "#ECEFF4", "#70C5FF"], mods: "#4B698C", accent: true }
  },
  {
    slug: "maitre-des-ombres",
    name: "Set Zed · Maître des ombres",
    universe: "lol",
    category: "sets",
    figure: "Zed",
    tagline: "Acier sombre, rouge shinobi et ombre d’encre aux couleurs de Zed (packs 12, 14 ou 30 touches).",
    description: [
      "Le Set Zed · Maître des ombres mêle gris métal et écarlate sombre à l’image de l’Ordre de l’Ombre autour de Zed.",
      "Disponible en packs 12, 14 ou 30 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/maitre-des-ombres.webp",
    photos: [
      { src: "/products/maitre-des-ombres.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/maitre-des-ombres-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/maitre-des-ombres.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/maitre-des-ombres-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "lol"),
        media: [
          { src: "/products/maitre-des-ombres-14.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
          { src: "/products/maitre-des-ombres-14-details.webp", label: "Détail des 14 touches", width: 794, height: 783 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "lol"),
        media: [
          { src: "/products/maitre-des-ombres-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/maitre-des-ombres-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1A1D24", "#E6E8EE", "#E63946"], mods: "#3A2229", accent: true }
  },
  {
    slug: "moine-aveugle",
    name: "Set Lee Sin · Moine aveugle",
    universe: "lol",
    category: "sets",
    figure: "LeeSin",
    tagline: "Charbon martial, bandeau rouge et souffle doré du dragon autour de Lee Sin (packs 12 ou 14 touches).",
    description: [
      "Le Set Lee Sin · Moine aveugle associe un châssis sombre, les bandages cramoisis et l’aura dorée de Lee Sin.",
      "Disponible en packs 12 ou 14 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/moine-aveugle.webp",
    photos: [
      { src: "/products/moine-aveugle.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/moine-aveugle-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/moine-aveugle.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/moine-aveugle-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "lol"),
        media: [
          { src: "/products/moine-aveugle-14.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
          { src: "/products/moine-aveugle-14-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1C2026", "#F5EDE0", "#F2A93B"], mods: "#8C222D", accent: true }
  },
  {
    slug: "lame-sinistre",
    name: "Set Katarina · Lame sinistre",
    universe: "lol",
    category: "sets",
    figure: "Katarina",
    tagline: "Cuir noir, acier tranchant et cramoisi noxien aux couleurs de Katarina (packs 12, 14 ou 30 touches).",
    description: [
      "Le Set Katarina · Lame sinistre oppose un noir cuir profond au rouge cramoisi des dagues de Katarina.",
      "Disponible en packs 12, 14 ou 30 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/lame-sinistre.webp",
    photos: [
      { src: "/products/lame-sinistre.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/lame-sinistre-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/lame-sinistre.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/lame-sinistre-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "lol"),
        media: [
          { src: "/products/lame-sinistre-14.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
          { src: "/products/lame-sinistre-14-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "lol"),
        media: [
          { src: "/products/lame-sinistre-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/lame-sinistre-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B191E", "#F4ECEE", "#D92638"], mods: "#402026", accent: true }
  },
  {
    slug: "explorateur-prodige",
    name: "Set Ezreal · Explorateur prodige",
    universe: "lol",
    category: "sets",
    figure: "Ezreal",
    tagline: "Bleu arcanique, cuir pilote et gantelet doré autour d’Ezreal.",
    description: [
      "Le Set Ezreal · Explorateur prodige associe le bleu nuit piltoverien aux éclairs cyan et or shurimien d’Ezreal.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/explorateur-prodige.webp",
    photos: [
      { src: "/products/explorateur-prodige.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/explorateur-prodige-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/explorateur-prodige.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/explorateur-prodige-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B263B", "#F2ECE0", "#45C4FF"], mods: "#9C7B38", accent: true }
  },
  {
    slug: "epee-des-darkin",
    name: "Set Aatrox · Épée des Darkin",
    universe: "lol",
    category: "sets",
    figure: "Aatrox",
    tagline: "Acier obsidienne, cramoisi Darkin et accents ardents autour d’Aatrox (packs 12, 14 ou 30 touches).",
    description: [
      "Le Set Aatrox · Épée des Darkin habille le clavier dans les teintes charbon et rouge sang de l’ancien Transfiguré Aatrox.",
      "Disponible en packs 12, 14 ou 30 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/epee-des-darkin.webp",
    photos: [
      { src: "/products/epee-des-darkin.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/epee-des-darkin-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/epee-des-darkin.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/epee-des-darkin-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "lol"),
        media: [
          { src: "/products/epee-des-darkin-14.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
          { src: "/products/epee-des-darkin-14-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "lol"),
        media: [
          { src: "/products/epee-des-darkin-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/epee-des-darkin-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1A171C", "#F2E9E9", "#D92638"], mods: "#4A1C24", accent: true },
    featured: true
  },
  {
    slug: "sentinelle-rebelle",
    name: "Set Akshan · Sentinelle rebelle",
    universe: "lol",
    category: "sets",
    figure: "Akshan",
    tagline: "Blanc de Shurima, or relique et turquoise de l’Absolveur d’Akshan.",
    description: [
      "Le Set Akshan · Sentinelle rebelle marie blanc ivoire, dorure shurimienne et turquoise autour de la sentinelle rebelle Akshan.",
      "Pack de 14 touches compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "lol"),
    photo: "/products/sentinelle-rebelle.webp",
    photos: [
      { src: "/products/sentinelle-rebelle.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
      { src: "/products/sentinelle-rebelle-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "lol"),
        media: [
          { src: "/products/sentinelle-rebelle.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
          { src: "/products/sentinelle-rebelle-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#F4EFE6", "#1E2E3B", "#2EE0D6"], mods: "#C89B3C", accent: true }
  },
  {
    slug: "minotaure",
    name: "Set Alistar · Minotaure",
    universe: "lol",
    category: "sets",
    figure: "Alistar",
    tagline: "Prune royale, fer forgé et anneau d’or aux couleurs d’Alistar.",
    description: [
      "Le Set Alistar · Minotaure reprend le violet profond, le fer des chaînes brisées et la dorure d’Alistar.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/minotaure.webp",
    photos: [
      { src: "/products/minotaure.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/minotaure-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/minotaure.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/minotaure-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#2B223D", "#F2ECE6", "#D9A441"], mods: "#4C376E", accent: true }
  },
  {
    slug: "matriarche-de-guerre",
    name: "Set Ambessa · Matriarche de guerre",
    universe: "lol",
    category: "sets",
    figure: "Ambessa",
    tagline: "Acier sombre, fourrure émeraude et cramoisi noxien d’Ambessa.",
    description: [
      "Le Set Ambessa · Matriarche de guerre associe l’acier noxien, le vert forêt et le rouge de guerre autour d’Ambessa.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/matriarche-de-guerre.webp",
    photos: [
      { src: "/products/matriarche-de-guerre.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/matriarche-de-guerre-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/matriarche-de-guerre.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/matriarche-de-guerre-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#212428", "#F0F2F5", "#C92A38"], mods: "#1D4A42", accent: true }
  },
  {
    slug: "momie-melancolique",
    name: "Set Amumu · Momie mélancolique",
    universe: "lol",
    category: "sets",
    figure: "Amumu",
    tagline: "Bandages sauge, sable de Shurima et larmes cyan autour d’Amumu.",
    description: [
      "Le Set Amumu · Momie mélancolique associe vert sauge, toile patinée et lueur maudite turquoise autour d’Amumu.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/momie-melancolique.webp",
    photos: [
      { src: "/products/momie-melancolique.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/momie-melancolique-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/momie-melancolique.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/momie-melancolique-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#283D37", "#EDF5EF", "#4CE3FF"], mods: "#4C6E63", accent: true }
  },
  {
    slug: "cryophenix",
    name: "Set Anivia · Cryophénix",
    universe: "lol",
    category: "sets",
    figure: "Anivia",
    tagline: "Glace cristalline de Freljord, blanc givre et bleu azur d’Anivia.",
    description: [
      "Le Set Anivia · Cryophénix habille le clavier dans le cristal pur et les reflets glacés des ailes d’Anivia.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/cryophenix.webp",
    photos: [
      { src: "/products/cryophenix.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/cryophenix-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/cryophenix.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/cryophenix-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#E6F4FC", "#1B3B5A", "#5CE1FF"], mods: "#5DA9E9", accent: true }
  },
  {
    slug: "enfant-des-tenebres",
    name: "Set Annie · Enfant des ténèbres",
    universe: "lol",
    category: "sets",
    figure: "Annie",
    tagline: "Rose magenta, bordeaux sombre et flammes de Tibbers autour d’Annie.",
    description: [
      "Le Set Annie · Enfant des ténèbres mêle marine sombre, bordeaux et braises dorées autour d’Annie et de Tibbers.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/enfant-des-tenebres.webp",
    photos: [
      { src: "/products/enfant-des-tenebres.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/enfant-des-tenebres-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/enfant-des-tenebres.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/enfant-des-tenebres-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#2B1B2E", "#F7EAEF", "#FF8C24"], mods: "#9C2D56", accent: true }
  },
  {
    slug: "arme-des-lunaris",
    name: "Set Aphelios · Arme des Lunaris",
    universe: "lol",
    category: "sets",
    figure: "Aphelios",
    tagline: "Indigo nocturne, turquoise lunaire et éclat céleste d’Aphelios (packs 12, 14 ou 30 touches).",
    description: [
      "Le Set Aphelios · Arme des Lunaris reprend la palette nocturne indigo, violette et lune nacrée d’Aphelios.",
      "Disponible en packs 12, 14 ou 30 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/arme-des-lunaris.webp",
    photos: [
      { src: "/products/arme-des-lunaris.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/arme-des-lunaris-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/arme-des-lunaris.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/arme-des-lunaris-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "lol"),
        media: [
          { src: "/products/arme-des-lunaris-14.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
          { src: "/products/arme-des-lunaris-14-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "lol"),
        media: [
          { src: "/products/arme-des-lunaris-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/arme-des-lunaris-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B1F36", "#EDEAF8", "#74EBD5"], mods: "#4E387E", accent: true }
  },
  {
    slug: "archere-de-givre",
    name: "Set Ashe · Archère de givre",
    universe: "lol",
    category: "sets",
    figure: "Ashe",
    tagline: "Bleu royal avarosien, or glacé et Arc de glace pure autour d’Ashe (packs 12, 14 ou 30 touches).",
    description: [
      "Le Set Ashe · Archère de givre associe un bleu nuit royal, l’or de Freljord et l’éclat glacé de l’arc d’Ashe.",
      "Disponible en packs 12, 14 ou 30 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/archere-de-givre.webp",
    photos: [
      { src: "/products/archere-de-givre.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/archere-de-givre-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/archere-de-givre.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/archere-de-givre-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "lol"),
        media: [
          { src: "/products/archere-de-givre-14.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
          { src: "/products/archere-de-givre-14-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "lol"),
        media: [
          { src: "/products/archere-de-givre-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/archere-de-givre-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1A2742", "#F2F6FA", "#6CE5FF"], mods: "#35538C", accent: true }
  },
  {
    slug: "forgeur-d-etoiles",
    name: "Set Aurelion Sol · Forgeur d’étoiles",
    universe: "lol",
    category: "sets",
    figure: "AurelionSol",
    tagline: "Nuit stellaire, or céleste et cœur d’étoile naissante d’Aurelion Sol.",
    description: [
      "Le Set Aurelion Sol · Forgeur d’étoiles plonge le clavier dans les nébuleuses bleu nuit, l’or de la couronne et les étoiles d’Aurelion Sol.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/forgeur-d-etoiles.webp",
    photos: [
      { src: "/products/forgeur-d-etoiles.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/forgeur-d-etoiles-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/forgeur-d-etoiles.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/forgeur-d-etoiles-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#101836", "#F4EEFA", "#FFB74D"], mods: "#2A4694", accent: true }
  },
  {
    slug: "empereur-des-sables",
    name: "Set Azir · Empereur des sables",
    universe: "lol",
    category: "sets",
    figure: "Azir",
    tagline: "Or impérial de Shurima, pourpre royal et soldats de sable d’Azir.",
    description: [
      "Le Set Azir · Empereur des sables pare votre clavier d’or shurimien, de touches pourpres profondes et des sorts emblématiques d’Azir.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/empereur-des-sables.webp",
    photos: [
      { src: "/products/empereur-des-sables.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/empereur-des-sables-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/empereur-des-sables.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/empereur-des-sables-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#2B1F2E", "#F5F0E6", "#D4A349"], mods: "#4E2A5C", accent: true }
  },
  {
    slug: "gardien-errant",
    name: "Set Bard · Gardien errant",
    universe: "lol",
    category: "sets",
    figure: "Bard",
    tagline: "Or cosmique, forêt émeraude et carillons mystiques de Bard.",
    description: [
      "Le Set Bard · Gardien errant associe chaleur dorée, vert forêt et touches illustrées autour du cor cosmique et des Meeps de Bard.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/gardien-errant.webp",
    photos: [
      { src: "/products/gardien-errant.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/gardien-errant-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/gardien-errant.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/gardien-errant-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1F241F", "#F4EFE6", "#E5A83B"], mods: "#7A3E2B", accent: true }
  },
  {
    slug: "golem-de-vapeur",
    name: "Set Blitzcrank · Golem de vapeur",
    universe: "lol",
    category: "sets",
    figure: "Blitzcrank",
    tagline: "Acier brossé, arcs électriques bleus et poing mécanique de Blitzcrank.",
    description: [
      "Le Set Blitzcrank · Golem de vapeur électrise votre clavier en gris acier, laiton doré et éclairs bleus inspirés de Blitzcrank.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/golem-de-vapeur.webp",
    photos: [
      { src: "/products/golem-de-vapeur.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/golem-de-vapeur-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/golem-de-vapeur.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/golem-de-vapeur-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B2530", "#EEF2F6", "#3BB3E6"], mods: "#C89B3C", accent: true }
  },
  {
    slug: "vengeance-flamboyante",
    name: "Set Brand · Vengeance flamboyante",
    universe: "lol",
    category: "sets",
    figure: "Brand",
    tagline: "Flammes violettes, magma incandescent et sorts ardents de Brand (packs 12 ou 14 touches).",
    description: [
      "Le Set Brand · Vengeance flamboyante embrase votre bureau avec des alphas ivoire contrastés, du noir obsidienne et les flammes violet-magma de Brand.",
      "Disponible en packs de 12 ou 14 touches, compatibles ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/vengeance-flamboyante.webp",
    photos: [
      { src: "/products/vengeance-flamboyante.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/vengeance-flamboyante-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/vengeance-flamboyante.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/vengeance-flamboyante-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "lol"),
        media: [
          { src: "/products/vengeance-flamboyante-14.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
          { src: "/products/vengeance-flamboyante-14-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B1424", "#F4EFEA", "#FF6D2A"], mods: "#9C42F4", accent: true }
  },
  {
    slug: "sherif-de-piltover",
    name: "Set Caitlyn · Shérif de Piltover",
    universe: "lol",
    category: "sets",
    figure: "Caitlyn",
    tagline: "Indigo de Piltover, laiton Hextech et fusil de précision de Caitlyn.",
    description: [
      "Le Set Caitlyn · Shérif de Piltover habille votre clavier d’un indigo élégant, de touches ivoire et des illustrations signatures de Caitlyn.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/sherif-de-piltover.webp",
    photos: [
      { src: "/products/sherif-de-piltover.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/sherif-de-piltover-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/sherif-de-piltover.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/sherif-de-piltover-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241F3B", "#F3F0F7", "#C89B3C"], mods: "#4E3A78", accent: true }
  },
  {
    slug: "ombre-d-acier",
    name: "Set Camille · Ombre d’acier",
    universe: "lol",
    category: "sets",
    figure: "Camille",
    tagline: "Ardoise Hextech, lames d’acier et reflets pourpre de Camille.",
    description: [
      "Le Set Camille · Ombre d’acier habille votre clavier de gris ardoise, de touches ivoire et des illustrations acérées de Camille.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/ombre-d-acier.webp",
    photos: [
      { src: "/products/ombre-d-acier.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/ombre-d-acier-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/ombre-d-acier.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/ombre-d-acier-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1D222B", "#F1F3F6", "#D94452"], mods: "#3E5D8A", accent: true }
  },
  {
    slug: "terreur-du-neant",
    name: "Set Cho’Gath · Terreur du Néant",
    universe: "lol",
    category: "sets",
    figure: "Chogath",
    tagline: "Carapace carmin, pourpre du Néant et griffes monumentales de Cho’Gath.",
    description: [
      "Le Set Cho’Gath · Terreur du Néant impose la puissance brute du Néant avec des accents bordeaux, des sorts violets et une barre d’espace incandescente de Cho’Gath.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/terreur-du-neant.webp",
    photos: [
      { src: "/products/terreur-du-neant.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/terreur-du-neant-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/terreur-du-neant.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/terreur-du-neant-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1F141A", "#F2ECEF", "#C82D4A"], mods: "#562C5E", accent: true }
  },
  {
    slug: "artilleur-temeraire",
    name: "Set Corki · Artilleur téméraire",
    universe: "lol",
    category: "sets",
    figure: "Corki",
    tagline: "Bronze d’aviation, missiles ambre et esprit explosif de Corki.",
    description: [
      "Le Set Corki · Artilleur téméraire apporte une touche rétro-aviation chaleureuse avec du bronze mat, des touches ivoire et les gadgets explosifs de Corki.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/artilleur-temeraire.webp",
    photos: [
      { src: "/products/artilleur-temeraire.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/artilleur-temeraire-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/artilleur-temeraire.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/artilleur-temeraire-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#2B2620", "#F5F1E9", "#F59E0B"], mods: "#7A5B32", accent: true }
  },
  {
    slug: "mepris-de-la-lune",
    name: "Set Diana · Mépris de la lune",
    universe: "lol",
    category: "sets",
    figure: "Diana",
    tagline: "Argent lunaire, aurore cyan et croissants d’indigo de Diana.",
    description: [
      "Le Set Diana · Mépris de la lune plonge votre bureau dans la lueur argentée des Lunaris, avec des bleus polaires, du gris nuit et la lame courbe de Diana.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/mepris-de-la-lune.webp",
    photos: [
      { src: "/products/mepris-de-la-lune.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/mepris-de-la-lune-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/mepris-de-la-lune.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/mepris-de-la-lune-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#181E2B", "#F0F4F8", "#38BDF8"], mods: "#4C3E72", accent: true }
  },
  {
    slug: "fou-de-zaun",
    name: "Set Dr. Mundo · Fou de Zaun",
    universe: "lol",
    category: "sets",
    figure: "DrMundo",
    tagline: "Violet Zaun, néon toxique vert et hachoir médical de Dr. Mundo.",
    description: [
      "Le Set Dr. Mundo · Fou de Zaun secoue votre setup avec du charbon violet, des touches chimiques vert acide et l’humour déjanté de Dr. Mundo.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/fou-de-zaun.webp",
    photos: [
      { src: "/products/fou-de-zaun.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/fou-de-zaun-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/fou-de-zaun.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/fou-de-zaun-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1D1824", "#F2F0F5", "#A855F7"], mods: "#22C55E", accent: true }
  },
  {
    slug: "roi-des-rivieres",
    name: "Set Tahm Kench · Roi des rivières",
    universe: "lol",
    category: "sets",
    figure: "TahmKench",
    tagline: "Ardoise des marais, turquoise sombre et or démoniaque de Tahm Kench.",
    description: [
      "Le Set Tahm Kench · Roi des rivières habille votre clavier d’un gris marais sobre, de touches ivoire et des illustrations sombres et dorées de Tahm Kench.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/roi-des-rivieres.webp",
    photos: [
      { src: "/products/roi-des-rivieres.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/roi-des-rivieres-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/roi-des-rivieres.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/roi-des-rivieres-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B2220", "#EFF2EE", "#D98A36"], mods: "#1F5E5B", accent: true }
  },
  {
    slug: "fractureur-du-temps",
    name: "Set Ekko · Fractureur du temps",
    universe: "lol",
    category: "sets",
    figure: "Ekko",
    tagline: "Fractureur du temps — set de 12 touches illustrées inspiré de Ekko.",
    description: [
      "Le Set Ekko · Fractureur du temps habille votre clavier de touches PBT illustrées aux couleurs de Ekko.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/fractureur-du-temps.webp",
    photos: [
      { src: "/products/fractureur-du-temps.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/fractureur-du-temps-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/fractureur-du-temps.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/fractureur-du-temps-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B1726","#F2EFF5","#D946EF"], mods: "#4C1D95", accent: true }
  },
  {
    slug: "reine-araignee",
    name: "Set Elise · Reine araignée",
    universe: "lol",
    category: "sets",
    figure: "Elise",
    tagline: "Reine araignée — set de 12 touches illustrées inspiré de Elise.",
    description: [
      "Le Set Elise · Reine araignée habille votre clavier de touches PBT illustrées aux couleurs de Elise.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/reine-araignee.webp",
    photos: [
      { src: "/products/reine-araignee.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/reine-araignee-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/reine-araignee.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/reine-araignee-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B1726","#F2EFF5","#D946EF"], mods: "#4C1D95", accent: true }
  },
  {
    slug: "demon-sadique",
    name: "Set Evelynn · Démon sadique",
    universe: "lol",
    category: "sets",
    figure: "Evelynn",
    tagline: "Démon sadique — set de 12 touches illustrées inspiré de Evelynn.",
    description: [
      "Le Set Evelynn · Démon sadique habille votre clavier de touches PBT illustrées aux couleurs de Evelynn.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/demon-sadique.webp",
    photos: [
      { src: "/products/demon-sadique.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/demon-sadique-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/demon-sadique.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/demon-sadique-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B1726","#F2EFF5","#D946EF"], mods: "#4C1D95", accent: true }
  },
  {
    slug: "effroi-nocturne",
    name: "Set Fiddlesticks · Effroi nocturne",
    universe: "lol",
    category: "sets",
    figure: "Fiddlesticks",
    tagline: "Effroi nocturne — set de 12 touches illustrées inspiré de Fiddlesticks.",
    description: [
      "Le Set Fiddlesticks · Effroi nocturne habille votre clavier de touches PBT illustrées aux couleurs de Fiddlesticks.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/effroi-nocturne.webp",
    photos: [
      { src: "/products/effroi-nocturne.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/effroi-nocturne-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/effroi-nocturne.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/effroi-nocturne-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#161C2E","#EEF2F9","#38BDF8"], mods: "#4338CA", accent: true }
  },
  {
    slug: "filou-des-mers",
    name: "Set Fizz · Filou des mers",
    universe: "lol",
    category: "sets",
    figure: "Fizz",
    tagline: "Filou des mers — set de 12 touches illustrées inspiré de Fizz.",
    description: [
      "Le Set Fizz · Filou des mers habille votre clavier de touches PBT illustrées aux couleurs de Fizz.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/filou-des-mers.webp",
    photos: [
      { src: "/products/filou-des-mers.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/filou-des-mers-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/filou-des-mers.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/filou-des-mers-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B1726","#F2EFF5","#D946EF"], mods: "#4C1D95", accent: true }
  },
  {
    slug: "sublime-bretteuse",
    name: "Set Fiora · Sublime bretteuse",
    universe: "lol",
    category: "sets",
    figure: "Fiora",
    tagline: "Sublime bretteuse — set de 12 touches illustrées inspiré de Fiora.",
    description: [
      "Le Set Fiora · Sublime bretteuse habille votre clavier de touches PBT illustrées aux couleurs de Fiora.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/sublime-bretteuse.webp",
    photos: [
      { src: "/products/sublime-bretteuse.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/sublime-bretteuse-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/sublime-bretteuse.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/sublime-bretteuse-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "vertueuse",
    name: "Set Kayle · Vertueuse",
    universe: "lol",
    category: "sets",
    figure: "Kayle",
    tagline: "Vertueuse — set de 10 touches illustrées inspiré de Kayle.",
    description: [
      "Le Set Kayle · Vertueuse habille votre clavier de touches PBT illustrées aux couleurs de Kayle.",
      "Pack de 10 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "10 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(10, "lol"),
    photo: "/products/vertueuse.webp",
    photos: [
      { src: "/products/vertueuse.webp", label: "Clavier complet (10 touches)", width: 1024, height: 768 },
      { src: "/products/vertueuse-details.webp", label: "Détail des 10 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "10-touches",
        label: "Pack 10 touches",
        keyCount: 10,
        priceCents: 2900,
        layout: "10 touches · ISO-FR / ANSI",
        includes: packIncludes(10, "lol"),
        media: [
          { src: "/products/vertueuse.webp", label: "Clavier complet (10 touches)", width: 1024, height: 768 },
          { src: "/products/vertueuse-details.webp", label: "Détail des 10 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#211E28","#F4F0E8","#F59E0B"], mods: "#92400E", accent: true }
  },
  {
    slug: "glorieux-executeur",
    name: "Set Draven · Glorieux exécuteur",
    universe: "lol",
    category: "sets",
    figure: "Draven",
    tagline: "Glorieux exécuteur — set de 12 touches illustrées inspiré de Draven.",
    description: [
      "Le Set Draven · Glorieux exécuteur habille votre clavier de touches PBT illustrées aux couleurs de Draven.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/glorieux-executeur.webp",
    photos: [
      { src: "/products/glorieux-executeur.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/glorieux-executeur-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/glorieux-executeur.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/glorieux-executeur-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#211E28","#F4F0E8","#F59E0B"], mods: "#92400E", accent: true }
  },
  {
    slug: "couturiere-sacree",
    name: "Set Gwen · Couturière sacrée",
    universe: "lol",
    category: "sets",
    figure: "Gwen",
    tagline: "Couturière sacrée — set de 12 touches illustrées inspiré de Gwen.",
    description: [
      "Le Set Gwen · Couturière sacrée habille votre clavier de touches PBT illustrées aux couleurs de Gwen.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/couturiere-sacree.webp",
    photos: [
      { src: "/products/couturiere-sacree.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/couturiere-sacree-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/couturiere-sacree.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/couturiere-sacree-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "visionnaire",
    name: "Set Hwei · Visionnaire",
    universe: "lol",
    category: "sets",
    figure: "Hwei",
    tagline: "Visionnaire — set de 12 touches illustrées inspiré de Hwei.",
    description: [
      "Le Set Hwei · Visionnaire habille votre clavier de touches PBT illustrées aux couleurs de Hwei.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/visionnaire.webp",
    photos: [
      { src: "/products/visionnaire.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/visionnaire-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/visionnaire.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/visionnaire-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#161C2E","#EEF2F9","#38BDF8"], mods: "#4338CA", accent: true }
  },
  {
    slug: "colosse",
    name: "Set Galio · Colosse",
    universe: "lol",
    category: "sets",
    figure: "Galio",
    tagline: "Colosse — set de 12 touches illustrées inspiré de Galio.",
    description: [
      "Le Set Galio · Colosse habille votre clavier de touches PBT illustrées aux couleurs de Galio.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/colosse.webp",
    photos: [
      { src: "/products/colosse.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/colosse-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/colosse.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/colosse-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B2026","#EEF1F4","#60A5FA"], mods: "#334155", accent: true }
  },
  {
    slug: "fleau-des-mers",
    name: "Set Gangplank · Fléau des mers",
    universe: "lol",
    category: "sets",
    figure: "Gangplank",
    tagline: "Fléau des mers — set de 12 touches illustrées inspiré de Gangplank.",
    description: [
      "Le Set Gangplank · Fléau des mers habille votre clavier de touches PBT illustrées aux couleurs de Gangplank.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/fleau-des-mers.webp",
    photos: [
      { src: "/products/fleau-des-mers.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/fleau-des-mers-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/fleau-des-mers.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/fleau-des-mers-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "force-de-demacia",
    name: "Set Garen · Force de Demacia",
    universe: "lol",
    category: "sets",
    figure: "Garen",
    tagline: "Force de Demacia — set de 12 touches illustrées inspiré de Garen.",
    description: [
      "Le Set Garen · Force de Demacia habille votre clavier de touches PBT illustrées aux couleurs de Garen.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/force-de-demacia.webp",
    photos: [
      { src: "/products/force-de-demacia.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/force-de-demacia-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/force-de-demacia.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/force-de-demacia-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "pretresse-du-kraken",
    name: "Set Illaoi · Prêtresse du kraken",
    universe: "lol",
    category: "sets",
    figure: "Illaoi",
    tagline: "Prêtresse du kraken — set de 12 touches illustrées inspiré de Illaoi.",
    description: [
      "Le Set Illaoi · Prêtresse du kraken habille votre clavier de touches PBT illustrées aux couleurs de Illaoi.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/pretresse-du-kraken.webp",
    photos: [
      { src: "/products/pretresse-du-kraken.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/pretresse-du-kraken-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/pretresse-du-kraken.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/pretresse-du-kraken-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "danseuse-des-lames",
    name: "Set Irelia · Danseuse des lames",
    universe: "lol",
    category: "sets",
    figure: "Irelia",
    tagline: "Danseuse des lames — set de 12 touches illustrées inspiré de Irelia.",
    description: [
      "Le Set Irelia · Danseuse des lames habille votre clavier de touches PBT illustrées aux couleurs de Irelia.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/danseuse-des-lames.webp",
    photos: [
      { src: "/products/danseuse-des-lames.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/danseuse-des-lames-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/danseuse-des-lames.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/danseuse-des-lames-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "aine-de-la-foret",
    name: "Set Ivern · Aîné de la forêt",
    universe: "lol",
    category: "sets",
    figure: "Ivern",
    tagline: "Aîné de la forêt — set de 12 touches illustrées inspiré de Ivern.",
    description: [
      "Le Set Ivern · Aîné de la forêt habille votre clavier de touches PBT illustrées aux couleurs de Ivern.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/aine-de-la-foret.webp",
    photos: [
      { src: "/products/aine-de-la-foret.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/aine-de-la-foret-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/aine-de-la-foret.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/aine-de-la-foret-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#162426","#EFF5F4","#2DD4BF"], mods: "#0F766E", accent: true }
  },
  {
    slug: "avatar-de-l-air",
    name: "Set Janna · Avatar de l'air",
    universe: "lol",
    category: "sets",
    figure: "Janna",
    tagline: "Avatar de l'air — set de 12 touches illustrées inspiré de Janna.",
    description: [
      "Le Set Janna · Avatar de l'air habille votre clavier de touches PBT illustrées aux couleurs de Janna.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/avatar-de-l-air.webp",
    photos: [
      { src: "/products/avatar-de-l-air.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/avatar-de-l-air-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/avatar-de-l-air.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/avatar-de-l-air-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#162426","#EFF5F4","#2DD4BF"], mods: "#0F766E", accent: true }
  },
  {
    slug: "exemple-demacien",
    name: "Set Jarvan IV · Exemple demacien",
    universe: "lol",
    category: "sets",
    figure: "JarvanIV",
    tagline: "Exemple demacien — set de 12 touches illustrées inspiré de Jarvan IV.",
    description: [
      "Le Set Jarvan IV · Exemple demacien habille votre clavier de touches PBT illustrées aux couleurs de Jarvan IV.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/exemple-demacien.webp",
    photos: [
      { src: "/products/exemple-demacien.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/exemple-demacien-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/exemple-demacien.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/exemple-demacien-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "maitre-d-armes",
    name: "Set Jax · Maître d'armes",
    universe: "lol",
    category: "sets",
    figure: "Jax",
    tagline: "Maître d'armes — set de 12 touches illustrées inspiré de Jax.",
    description: [
      "Le Set Jax · Maître d'armes habille votre clavier de touches PBT illustrées aux couleurs de Jax.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/maitre-d-armes.webp",
    photos: [
      { src: "/products/maitre-d-armes.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/maitre-d-armes-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/maitre-d-armes.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/maitre-d-armes-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "protecteur-du-futur",
    name: "Set Jayce · Protecteur du futur",
    universe: "lol",
    category: "sets",
    figure: "Jayce",
    tagline: "Protecteur du futur — set de 12 touches illustrées inspiré de Jayce.",
    description: [
      "Le Set Jayce · Protecteur du futur habille votre clavier de touches PBT illustrées aux couleurs de Jayce.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/protecteur-du-futur.webp",
    photos: [
      { src: "/products/protecteur-du-futur.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/protecteur-du-futur-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/protecteur-du-futur.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/protecteur-du-futur-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "virtuose",
    name: "Set Jhin · Virtuose",
    universe: "lol",
    category: "sets",
    figure: "Jhin",
    tagline: "Virtuose — set de 12 touches illustrées inspiré de Jhin.",
    description: [
      "Le Set Jhin · Virtuose habille votre clavier de touches PBT illustrées aux couleurs de Jhin.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/virtuose.webp",
    photos: [
      { src: "/products/virtuose.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/virtuose-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/virtuose.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/virtuose-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#211E28","#F4F0E8","#F59E0B"], mods: "#92400E", accent: true }
  },
  {
    slug: "fille-du-neant",
    name: "Set Kai'Sa · Fille du Néant",
    universe: "lol",
    category: "sets",
    figure: "Kaisa",
    tagline: "Fille du Néant — set de 12 touches illustrées inspiré de Kai'Sa.",
    description: [
      "Le Set Kai'Sa · Fille du Néant habille votre clavier de touches PBT illustrées aux couleurs de Kai'Sa.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/fille-du-neant.webp",
    photos: [
      { src: "/products/fille-du-neant.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/fille-du-neant-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/fille-du-neant.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/fille-du-neant-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#211E28","#F4F0E8","#F59E0B"], mods: "#92400E", accent: true }
  },
  {
    slug: "lance-de-la-vengeance",
    name: "Set Kalista · Lance de la vengeance",
    universe: "lol",
    category: "sets",
    figure: "Kalista",
    tagline: "Lance de la vengeance — set de 12 touches illustrées inspiré de Kalista.",
    description: [
      "Le Set Kalista · Lance de la vengeance habille votre clavier de touches PBT illustrées aux couleurs de Kalista.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/lance-de-la-vengeance.webp",
    photos: [
      { src: "/products/lance-de-la-vengeance.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/lance-de-la-vengeance-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/lance-de-la-vengeance.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/lance-de-la-vengeance-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#211E28","#F4F0E8","#F59E0B"], mods: "#92400E", accent: true }
  },
  {
    slug: "sagesse-incarnee",
    name: "Set Karma · Sagesse incarnée",
    universe: "lol",
    category: "sets",
    figure: "Karma",
    tagline: "Sagesse incarnée — set de 12 touches illustrées inspiré de Karma.",
    description: [
      "Le Set Karma · Sagesse incarnée habille votre clavier de touches PBT illustrées aux couleurs de Karma.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/sagesse-incarnee.webp",
    photos: [
      { src: "/products/sagesse-incarnee.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/sagesse-incarnee-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/sagesse-incarnee.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/sagesse-incarnee-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#161C2E","#EEF2F9","#38BDF8"], mods: "#4338CA", accent: true }
  },
  {
    slug: "liche",
    name: "Set Karthus · Liche",
    universe: "lol",
    category: "sets",
    figure: "Karthus",
    tagline: "Liche — set de 14 touches illustrées inspiré de Karthus.",
    description: [
      "Le Set Karthus · Liche habille votre clavier de touches PBT illustrées aux couleurs de Karthus.",
      "Pack de 14 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "lol"),
    photo: "/products/liche.webp",
    photos: [
      { src: "/products/liche.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
      { src: "/products/liche-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "lol"),
        media: [
          { src: "/products/liche.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
          { src: "/products/liche-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#161C2E","#EEF2F9","#38BDF8"], mods: "#4338CA", accent: true }
  },
  {
    slug: "chasseur-du-neant",
    name: "Set Kassadin · Chasseur du Néant",
    universe: "lol",
    category: "sets",
    figure: "Kassadin",
    tagline: "Chasseur du Néant — set de 12 touches illustrées inspiré de Kassadin.",
    description: [
      "Le Set Kassadin · Chasseur du Néant habille votre clavier de touches PBT illustrées aux couleurs de Kassadin.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/chasseur-du-neant.webp",
    photos: [
      { src: "/products/chasseur-du-neant.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/chasseur-du-neant-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/chasseur-du-neant.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/chasseur-du-neant-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B1726","#F2EFF5","#D946EF"], mods: "#4C1D95", accent: true }
  },
  {
    slug: "faucheur-du-neant",
    name: "Set Kha'Zix · Faucheur du Néant",
    universe: "lol",
    category: "sets",
    figure: "Khazix",
    tagline: "Faucheur du Néant — set de 12 touches illustrées inspiré de Kha'Zix.",
    description: [
      "Le Set Kha'Zix · Faucheur du Néant habille votre clavier de touches PBT illustrées aux couleurs de Kha'Zix.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/faucheur-du-neant.webp",
    photos: [
      { src: "/products/faucheur-du-neant.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/faucheur-du-neant-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/faucheur-du-neant.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/faucheur-du-neant-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B1726","#F2EFF5","#D946EF"], mods: "#4C1D95", accent: true }
  },
  {
    slug: "fierte-de-nazumah",
    name: "Set K'Santé · Fierté de Nazumah",
    universe: "lol",
    category: "sets",
    figure: "KSante",
    tagline: "Fierté de Nazumah — set de 12 touches illustrées inspiré de K'Santé.",
    description: [
      "Le Set K'Santé · Fierté de Nazumah habille votre clavier de touches PBT illustrées aux couleurs de K'Santé.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/fierte-de-nazumah.webp",
    photos: [
      { src: "/products/fierte-de-nazumah.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/fierte-de-nazumah-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/fierte-de-nazumah.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/fierte-de-nazumah-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B2026","#EEF1F4","#60A5FA"], mods: "#334155", accent: true }
  },
  {
    slug: "manipulatrice",
    name: "Set LeBlanc · Manipulatrice",
    universe: "lol",
    category: "sets",
    figure: "Leblanc",
    tagline: "Manipulatrice — set de 12 touches illustrées inspiré de LeBlanc.",
    description: [
      "Le Set LeBlanc · Manipulatrice habille votre clavier de touches PBT illustrées aux couleurs de LeBlanc.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/manipulatrice.webp",
    photos: [
      { src: "/products/manipulatrice.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/manipulatrice-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/manipulatrice.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/manipulatrice-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B1726","#F2EFF5","#D946EF"], mods: "#4C1D95", accent: true }
  },
  {
    slug: "aube-radieuse",
    name: "Set Leona · Aube radieuse",
    universe: "lol",
    category: "sets",
    figure: "Leona",
    tagline: "Aube radieuse — set de 12 touches illustrées inspiré de Leona.",
    description: [
      "Le Set Leona · Aube radieuse habille votre clavier de touches PBT illustrées aux couleurs de Leona.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/aube-radieuse.webp",
    photos: [
      { src: "/products/aube-radieuse.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/aube-radieuse-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/aube-radieuse.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/aube-radieuse-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B2026","#EEF1F4","#60A5FA"], mods: "#334155", accent: true }
  },
  {
    slug: "fleur-timide",
    name: "Set Lillia · Fleur timide",
    universe: "lol",
    category: "sets",
    figure: "Lillia",
    tagline: "Fleur timide — set de 12 touches illustrées inspiré de Lillia.",
    description: [
      "Le Set Lillia · Fleur timide habille votre clavier de touches PBT illustrées aux couleurs de Lillia.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/fleur-timide.webp",
    photos: [
      { src: "/products/fleur-timide.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/fleur-timide-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/fleur-timide.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/fleur-timide-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "sorciere-de-glace",
    name: "Set Lissandra · Sorcière de glace",
    universe: "lol",
    category: "sets",
    figure: "Lissandra",
    tagline: "Sorcière de glace — set de 12 touches illustrées inspiré de Lissandra.",
    description: [
      "Le Set Lissandra · Sorcière de glace habille votre clavier de touches PBT illustrées aux couleurs de Lissandra.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/sorciere-de-glace.webp",
    photos: [
      { src: "/products/sorciere-de-glace.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/sorciere-de-glace-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/sorciere-de-glace.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/sorciere-de-glace-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#161C2E","#EEF2F9","#38BDF8"], mods: "#4338CA", accent: true }
  },
  {
    slug: "purificateur",
    name: "Set Lucian · Purificateur",
    universe: "lol",
    category: "sets",
    figure: "Lucian",
    tagline: "Purificateur — set de 12 touches illustrées inspiré de Lucian.",
    description: [
      "Le Set Lucian · Purificateur habille votre clavier de touches PBT illustrées aux couleurs de Lucian.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/purificateur.webp",
    photos: [
      { src: "/products/purificateur.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/purificateur-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/purificateur.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/purificateur-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#211E28","#F4F0E8","#F59E0B"], mods: "#92400E", accent: true }
  },
  {
    slug: "sorciere-feerique",
    name: "Set Lulu · Sorcière féérique",
    universe: "lol",
    category: "sets",
    figure: "Lulu",
    tagline: "Sorcière féérique — set de 12 touches illustrées inspiré de Lulu.",
    description: [
      "Le Set Lulu · Sorcière féérique habille votre clavier de touches PBT illustrées aux couleurs de Lulu.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/sorciere-feerique.webp",
    photos: [
      { src: "/products/sorciere-feerique.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/sorciere-feerique-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/sorciere-feerique.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/sorciere-feerique-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#162426","#EFF5F4","#2DD4BF"], mods: "#0F766E", accent: true }
  },
  {
    slug: "eclat-du-monolithe",
    name: "Set Malphite · Éclat du monolithe",
    universe: "lol",
    category: "sets",
    figure: "Malphite",
    tagline: "Éclat du monolithe — set de 12 touches illustrées inspiré de Malphite.",
    description: [
      "Le Set Malphite · Éclat du monolithe habille votre clavier de touches PBT illustrées aux couleurs de Malphite.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/eclat-du-monolithe.webp",
    photos: [
      { src: "/products/eclat-du-monolithe.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/eclat-du-monolithe-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/eclat-du-monolithe.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/eclat-du-monolithe-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B2026","#EEF1F4","#60A5FA"], mods: "#334155", accent: true }
  },
  {
    slug: "prophete-du-neant",
    name: "Set Malzahar · Prophète du Néant",
    universe: "lol",
    category: "sets",
    figure: "Malzahar",
    tagline: "Prophète du Néant — set de 12 touches illustrées inspiré de Malzahar.",
    description: [
      "Le Set Malzahar · Prophète du Néant habille votre clavier de touches PBT illustrées aux couleurs de Malzahar.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/prophete-du-neant.webp",
    photos: [
      { src: "/products/prophete-du-neant.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/prophete-du-neant-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/prophete-du-neant.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/prophete-du-neant-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#161C2E","#EEF2F9","#38BDF8"], mods: "#4338CA", accent: true }
  },
  {
    slug: "reflet-de-l-ame",
    name: "Set Mel · Reflet de l'âme",
    universe: "lol",
    category: "sets",
    figure: "Mel",
    tagline: "Reflet de l'âme — set de 12 touches illustrées inspiré de Mel.",
    description: [
      "Le Set Mel · Reflet de l'âme habille votre clavier de touches PBT illustrées aux couleurs de Mel.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/reflet-de-l-ame.webp",
    photos: [
      { src: "/products/reflet-de-l-ame.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/reflet-de-l-ame-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/reflet-de-l-ame.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/reflet-de-l-ame-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#161C2E","#EEF2F9","#38BDF8"], mods: "#4338CA", accent: true }
  },
  {
    slug: "douce-flamme",
    name: "Set Milio · Douce flamme",
    universe: "lol",
    category: "sets",
    figure: "Milio",
    tagline: "Douce flamme — set de 12 touches illustrées inspiré de Milio.",
    description: [
      "Le Set Milio · Douce flamme habille votre clavier de touches PBT illustrées aux couleurs de Milio.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/douce-flamme.webp",
    photos: [
      { src: "/products/douce-flamme.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/douce-flamme-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/douce-flamme.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/douce-flamme-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#162426","#EFF5F4","#2DD4BF"], mods: "#0F766E", accent: true }
  },
  {
    slug: "chasseuse-de-primes",
    name: "Set Miss Fortune · Chasseuse de primes",
    universe: "lol",
    category: "sets",
    figure: "MissFortune",
    tagline: "Chasseuse de primes — set de 12 touches illustrées inspiré de Miss Fortune.",
    description: [
      "Le Set Miss Fortune · Chasseuse de primes habille votre clavier de touches PBT illustrées aux couleurs de Miss Fortune.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/chasseuse-de-primes.webp",
    photos: [
      { src: "/products/chasseuse-de-primes.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/chasseuse-de-primes-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/chasseuse-de-primes.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/chasseuse-de-primes-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#211E28","#F4F0E8","#F59E0B"], mods: "#92400E", accent: true }
  },
  {
    slug: "revenant-de-fer",
    name: "Set Mordekaiser · Revenant de fer",
    universe: "lol",
    category: "sets",
    figure: "Mordekaiser",
    tagline: "Revenant de fer — set de 12 touches illustrées inspiré de Mordekaiser.",
    description: [
      "Le Set Mordekaiser · Revenant de fer habille votre clavier de touches PBT illustrées aux couleurs de Mordekaiser.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/revenant-de-fer.webp",
    photos: [
      { src: "/products/revenant-de-fer.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/revenant-de-fer-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/revenant-de-fer.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/revenant-de-fer-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "dechue",
    name: "Set Morgana · Déchue",
    universe: "lol",
    category: "sets",
    figure: "Morgana",
    tagline: "Déchue — set de 12 touches illustrées inspiré de Morgana.",
    description: [
      "Le Set Morgana · Déchue habille votre clavier de touches PBT illustrées aux couleurs de Morgana.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/dechue.webp",
    photos: [
      { src: "/products/dechue.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/dechue-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/dechue.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/dechue-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#162426","#EFF5F4","#2DD4BF"], mods: "#0F766E", accent: true }
  },
  {
    slug: "aquamancienne",
    name: "Set Nami · Aquamancienne",
    universe: "lol",
    category: "sets",
    figure: "Nami",
    tagline: "Aquamancienne — set de 12 touches illustrées inspiré de Nami.",
    description: [
      "Le Set Nami · Aquamancienne habille votre clavier de touches PBT illustrées aux couleurs de Nami.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/aquamancienne.webp",
    photos: [
      { src: "/products/aquamancienne.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/aquamancienne-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/aquamancienne.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/aquamancienne-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#162426","#EFF5F4","#2DD4BF"], mods: "#0F766E", accent: true }
  },
  {
    slug: "gardien-des-sables",
    name: "Set Nasus · Gardien des sables",
    universe: "lol",
    category: "sets",
    figure: "Nasus",
    tagline: "Gardien des sables — set de 12 touches illustrées inspiré de Nasus.",
    description: [
      "Le Set Nasus · Gardien des sables habille votre clavier de touches PBT illustrées aux couleurs de Nasus.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/gardien-des-sables.webp",
    photos: [
      { src: "/products/gardien-des-sables.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/gardien-des-sables-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/gardien-des-sables.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/gardien-des-sables-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "titan-des-profondeurs",
    name: "Set Nautilus · Titan des profondeurs",
    universe: "lol",
    category: "sets",
    figure: "Nautilus",
    tagline: "Titan des profondeurs — set de 12 touches illustrées inspiré de Nautilus.",
    description: [
      "Le Set Nautilus · Titan des profondeurs habille votre clavier de touches PBT illustrées aux couleurs de Nautilus.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/titan-des-profondeurs.webp",
    photos: [
      { src: "/products/titan-des-profondeurs.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/titan-des-profondeurs-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/titan-des-profondeurs.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/titan-des-profondeurs-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B2026","#EEF1F4","#60A5FA"], mods: "#334155", accent: true }
  },
  {
    slug: "chasseresse-bestiale",
    name: "Set Nidalee · Chasseresse bestiale",
    universe: "lol",
    category: "sets",
    figure: "Nidalee",
    tagline: "Chasseresse bestiale — set de 12 touches illustrées inspiré de Nidalee.",
    description: [
      "Le Set Nidalee · Chasseresse bestiale habille votre clavier de touches PBT illustrées aux couleurs de Nidalee.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/chasseresse-bestiale.webp",
    photos: [
      { src: "/products/chasseresse-bestiale.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/chasseresse-bestiale-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/chasseresse-bestiale.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/chasseresse-bestiale-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B1726","#F2EFF5","#D946EF"], mods: "#4C1D95", accent: true }
  },
  {
    slug: "joie-incarnee",
    name: "Set Nilah · Joie incarnée",
    universe: "lol",
    category: "sets",
    figure: "Nilah",
    tagline: "Joie incarnée — set de 12 touches illustrées inspiré de Nilah.",
    description: [
      "Le Set Nilah · Joie incarnée habille votre clavier de touches PBT illustrées aux couleurs de Nilah.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/joie-incarnee.webp",
    photos: [
      { src: "/products/joie-incarnee.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/joie-incarnee-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/joie-incarnee.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/joie-incarnee-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "eternel-cauchemar",
    name: "Set Nocturne · Éternel cauchemar",
    universe: "lol",
    category: "sets",
    figure: "Nocturne",
    tagline: "Éternel cauchemar — set de 12 touches illustrées inspiré de Nocturne.",
    description: [
      "Le Set Nocturne · Éternel cauchemar habille votre clavier de touches PBT illustrées aux couleurs de Nocturne.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/eternel-cauchemar.webp",
    photos: [
      { src: "/products/eternel-cauchemar.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/eternel-cauchemar-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/eternel-cauchemar.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/eternel-cauchemar-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "le-garcon-et-son-yeti",
    name: "Set Nunu et Willump · Le Garçon et son yéti",
    universe: "lol",
    category: "sets",
    figure: "Nunu",
    tagline: "Le Garçon et son yéti — set de 12 touches illustrées inspiré de Nunu et Willump.",
    description: [
      "Le Set Nunu et Willump · Le Garçon et son yéti habille votre clavier de touches PBT illustrées aux couleurs de Nunu et Willump.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/le-garcon-et-son-yeti.webp",
    photos: [
      { src: "/products/le-garcon-et-son-yeti.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/le-garcon-et-son-yeti-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/le-garcon-et-son-yeti.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/le-garcon-et-son-yeti-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B2026","#EEF1F4","#60A5FA"], mods: "#334155", accent: true }
  },
  {
    slug: "berzerker",
    name: "Set Olaf · Berzerker",
    universe: "lol",
    category: "sets",
    figure: "Olaf",
    tagline: "Berzerker — set de 12 touches illustrées inspiré de Olaf.",
    description: [
      "Le Set Olaf · Berzerker habille votre clavier de touches PBT illustrées aux couleurs de Olaf.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/berzerker.webp",
    photos: [
      { src: "/products/berzerker.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/berzerker-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/berzerker.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/berzerker-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "demoiselle-mecanique",
    name: "Set Orianna · Demoiselle mécanique",
    universe: "lol",
    category: "sets",
    figure: "Orianna",
    tagline: "Demoiselle mécanique — set de 12 touches illustrées inspiré de Orianna.",
    description: [
      "Le Set Orianna · Demoiselle mécanique habille votre clavier de touches PBT illustrées aux couleurs de Orianna.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/demoiselle-mecanique.webp",
    photos: [
      { src: "/products/demoiselle-mecanique.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/demoiselle-mecanique-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/demoiselle-mecanique.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/demoiselle-mecanique-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#161C2E","#EEF2F9","#38BDF8"], mods: "#4338CA", accent: true }
  },
  {
    slug: "lance-eternelle",
    name: "Set Pantheon · Lance éternelle",
    universe: "lol",
    category: "sets",
    figure: "Pantheon",
    tagline: "Lance éternelle — set de 12 touches illustrées inspiré de Pantheon.",
    description: [
      "Le Set Pantheon · Lance éternelle habille votre clavier de touches PBT illustrées aux couleurs de Pantheon.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/lance-eternelle.webp",
    photos: [
      { src: "/products/lance-eternelle.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/lance-eternelle-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/lance-eternelle.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/lance-eternelle-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "eventreur-des-abysses",
    name: "Set Pyke · Éventreur des abysses",
    universe: "lol",
    category: "sets",
    figure: "Pyke",
    tagline: "Éventreur des abysses — set de 12 touches illustrées inspiré de Pyke.",
    description: [
      "Le Set Pyke · Éventreur des abysses habille votre clavier de touches PBT illustrées aux couleurs de Pyke.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/eventreur-des-abysses.webp",
    photos: [
      { src: "/products/eventreur-des-abysses.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/eventreur-des-abysses-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/eventreur-des-abysses.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/eventreur-des-abysses-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#162426","#EFF5F4","#2DD4BF"], mods: "#0F766E", accent: true }
  },
  {
    slug: "cameleon-curieux",
    name: "Set Neeko · Caméléon curieux",
    universe: "lol",
    category: "sets",
    figure: "Neeko",
    tagline: "Caméléon curieux — set de 12 touches illustrées inspiré de Neeko.",
    description: [
      "Le Set Neeko · Caméléon curieux habille votre clavier de touches PBT illustrées aux couleurs de Neeko.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/cameleon-curieux.webp",
    photos: [
      { src: "/products/cameleon-curieux.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/cameleon-curieux-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/cameleon-curieux.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/cameleon-curieux-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#161C2E","#EEF2F9","#38BDF8"], mods: "#4338CA", accent: true }
  },
  {
    slug: "imperatrice-des-elements",
    name: "Set Qiyana · Impératrice des éléments",
    universe: "lol",
    category: "sets",
    figure: "Qiyana",
    tagline: "Impératrice des éléments — set de 12 touches illustrées inspiré de Qiyana.",
    description: [
      "Le Set Qiyana · Impératrice des éléments habille votre clavier de touches PBT illustrées aux couleurs de Qiyana.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/imperatrice-des-elements.webp",
    photos: [
      { src: "/products/imperatrice-des-elements.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/imperatrice-des-elements-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/imperatrice-des-elements.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/imperatrice-des-elements-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B1726","#F2EFF5","#D946EF"], mods: "#4C1D95", accent: true }
  },
  {
    slug: "charmeur",
    name: "Set Rakan · Charmeur",
    universe: "lol",
    category: "sets",
    figure: "Rakan",
    tagline: "Charmeur — set de 12 touches illustrées inspiré de Rakan.",
    description: [
      "Le Set Rakan · Charmeur habille votre clavier de touches PBT illustrées aux couleurs de Rakan.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/charmeur.webp",
    photos: [
      { src: "/products/charmeur.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/charmeur-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/charmeur.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/charmeur-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#162426","#EFF5F4","#2DD4BF"], mods: "#0F766E", accent: true }
  },
  {
    slug: "tatou-blinde",
    name: "Set Rammus · Tatou blindé",
    universe: "lol",
    category: "sets",
    figure: "Rammus",
    tagline: "Tatou blindé — set de 12 touches illustrées inspiré de Rammus.",
    description: [
      "Le Set Rammus · Tatou blindé habille votre clavier de touches PBT illustrées aux couleurs de Rammus.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/tatou-blinde.webp",
    photos: [
      { src: "/products/tatou-blinde.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/tatou-blinde-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/tatou-blinde.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/tatou-blinde-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B2026","#EEF1F4","#60A5FA"], mods: "#334155", accent: true }
  },
  {
    slug: "cavaliere-de-fer",
    name: "Set Rell · Cavalière de fer",
    universe: "lol",
    category: "sets",
    figure: "Rell",
    tagline: "Cavalière de fer — set de 12 touches illustrées inspiré de Rell.",
    description: [
      "Le Set Rell · Cavalière de fer habille votre clavier de touches PBT illustrées aux couleurs de Rell.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/cavaliere-de-fer.webp",
    photos: [
      { src: "/products/cavaliere-de-fer.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/cavaliere-de-fer-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/cavaliere-de-fer.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/cavaliere-de-fer-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B2026","#EEF1F4","#60A5FA"], mods: "#334155", accent: true }
  },
  {
    slug: "devoreur-des-sables",
    name: "Set Renekton · Dévoreur des sables",
    universe: "lol",
    category: "sets",
    figure: "Renekton",
    tagline: "Dévoreur des sables — set de 12 touches illustrées inspiré de Renekton.",
    description: [
      "Le Set Renekton · Dévoreur des sables habille votre clavier de touches PBT illustrées aux couleurs de Renekton.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/devoreur-des-sables.webp",
    photos: [
      { src: "/products/devoreur-des-sables.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/devoreur-des-sables-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/devoreur-des-sables.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/devoreur-des-sables-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "fier-traqueur",
    name: "Set Rengar · Fier traqueur",
    universe: "lol",
    category: "sets",
    figure: "Rengar",
    tagline: "Fier traqueur — set de 12 touches illustrées inspiré de Rengar.",
    description: [
      "Le Set Rengar · Fier traqueur habille votre clavier de touches PBT illustrées aux couleurs de Rengar.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/fier-traqueur.webp",
    photos: [
      { src: "/products/fier-traqueur.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/fier-traqueur-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/fier-traqueur.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/fier-traqueur-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B1726","#F2EFF5","#D946EF"], mods: "#4C1D95", accent: true }
  },
  {
    slug: "exilee-brisee",
    name: "Set Riven · Exilée brisée",
    universe: "lol",
    category: "sets",
    figure: "Riven",
    tagline: "Exilée brisée — set de 12 touches illustrées inspiré de Riven.",
    description: [
      "Le Set Riven · Exilée brisée habille votre clavier de touches PBT illustrées aux couleurs de Riven.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/exilee-brisee.webp",
    photos: [
      { src: "/products/exilee-brisee.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/exilee-brisee-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/exilee-brisee.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/exilee-brisee-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "menace-mecanisee",
    name: "Set Rumble · Menace mécanisée",
    universe: "lol",
    category: "sets",
    figure: "Rumble",
    tagline: "Menace mécanisée — set de 12 touches illustrées inspiré de Rumble.",
    description: [
      "Le Set Rumble · Menace mécanisée habille votre clavier de touches PBT illustrées aux couleurs de Rumble.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/menace-mecanisee.webp",
    photos: [
      { src: "/products/menace-mecanisee.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/menace-mecanisee-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/menace-mecanisee.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/menace-mecanisee-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "mage-runique",
    name: "Set Ryze · Mage runique",
    universe: "lol",
    category: "sets",
    figure: "Ryze",
    tagline: "Mage runique — set de 12 touches illustrées inspiré de Ryze.",
    description: [
      "Le Set Ryze · Mage runique habille votre clavier de touches PBT illustrées aux couleurs de Ryze.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/mage-runique.webp",
    photos: [
      { src: "/products/mage-runique.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/mage-runique-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/mage-runique.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/mage-runique-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#161C2E","#EEF2F9","#38BDF8"], mods: "#4338CA", accent: true }
  },
  {
    slug: "rose-du-desert",
    name: "Set Samira · Rose du désert",
    universe: "lol",
    category: "sets",
    figure: "Samira",
    tagline: "Rose du désert — set de 12 touches illustrées inspiré de Samira.",
    description: [
      "Le Set Samira · Rose du désert habille votre clavier de touches PBT illustrées aux couleurs de Samira.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/rose-du-desert.webp",
    photos: [
      { src: "/products/rose-du-desert.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/rose-du-desert-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/rose-du-desert.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/rose-du-desert-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#211E28","#F4F0E8","#F59E0B"], mods: "#92400E", accent: true }
  },
  {
    slug: "fureur-du-nord",
    name: "Set Sejuani · Fureur du nord",
    universe: "lol",
    category: "sets",
    figure: "Sejuani",
    tagline: "Fureur du nord — set de 12 touches illustrées inspiré de Sejuani.",
    description: [
      "Le Set Sejuani · Fureur du nord habille votre clavier de touches PBT illustrées aux couleurs de Sejuani.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/fureur-du-nord.webp",
    photos: [
      { src: "/products/fureur-du-nord.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/fureur-du-nord-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/fureur-du-nord.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/fureur-du-nord-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B2026","#EEF1F4","#60A5FA"], mods: "#334155", accent: true }
  },
  {
    slug: "redemptrice",
    name: "Set Senna · Rédemptrice",
    universe: "lol",
    category: "sets",
    figure: "Senna",
    tagline: "Rédemptrice — set de 12 touches illustrées inspiré de Senna.",
    description: [
      "Le Set Senna · Rédemptrice habille votre clavier de touches PBT illustrées aux couleurs de Senna.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/redemptrice.webp",
    photos: [
      { src: "/products/redemptrice.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/redemptrice-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/redemptrice.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/redemptrice-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#162426","#EFF5F4","#2DD4BF"], mods: "#0F766E", accent: true }
  },
  {
    slug: "chanteuse-reveuse",
    name: "Set Séraphine · Chanteuse rêveuse",
    universe: "lol",
    category: "sets",
    figure: "Seraphine",
    tagline: "Chanteuse rêveuse — set de 12 touches illustrées inspiré de Séraphine.",
    description: [
      "Le Set Séraphine · Chanteuse rêveuse habille votre clavier de touches PBT illustrées aux couleurs de Séraphine.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/chanteuse-reveuse.webp",
    photos: [
      { src: "/products/chanteuse-reveuse.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/chanteuse-reveuse-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/chanteuse-reveuse.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/chanteuse-reveuse-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#162426","#EFF5F4","#2DD4BF"], mods: "#0F766E", accent: true }
  },
  {
    slug: "patron",
    name: "Set Sett · Patron",
    universe: "lol",
    category: "sets",
    figure: "Sett",
    tagline: "Patron — set de 12 touches illustrées inspiré de Sett.",
    description: [
      "Le Set Sett · Patron habille votre clavier de touches PBT illustrées aux couleurs de Sett.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/patron.webp",
    photos: [
      { src: "/products/patron.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/patron-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/patron.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/patron-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "oeil-du-crepuscule",
    name: "Set Shen · Œil du crépuscule",
    universe: "lol",
    category: "sets",
    figure: "Shen",
    tagline: "Œil du crépuscule — set de 12 touches illustrées inspiré de Shen.",
    description: [
      "Le Set Shen · Œil du crépuscule habille votre clavier de touches PBT illustrées aux couleurs de Shen.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/oeil-du-crepuscule.webp",
    photos: [
      { src: "/products/oeil-du-crepuscule.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/oeil-du-crepuscule-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/oeil-du-crepuscule.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/oeil-du-crepuscule-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B2026","#EEF1F4","#60A5FA"], mods: "#334155", accent: true }
  },
  {
    slug: "chimiste-fou",
    name: "Set Singed · Chimiste fou",
    universe: "lol",
    category: "sets",
    figure: "Singed",
    tagline: "Chimiste fou — set de 12 touches illustrées inspiré de Singed.",
    description: [
      "Le Set Singed · Chimiste fou habille votre clavier de touches PBT illustrées aux couleurs de Singed.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/chimiste-fou.webp",
    photos: [
      { src: "/products/chimiste-fou.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/chimiste-fou-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/chimiste-fou.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/chimiste-fou-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B2026","#EEF1F4","#60A5FA"], mods: "#334155", accent: true }
  },
  {
    slug: "colosse-mort-vivant",
    name: "Set Sion · Colosse mort-vivant",
    universe: "lol",
    category: "sets",
    figure: "Sion",
    tagline: "Colosse mort-vivant — set de 12 touches illustrées inspiré de Sion.",
    description: [
      "Le Set Sion · Colosse mort-vivant habille votre clavier de touches PBT illustrées aux couleurs de Sion.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/colosse-mort-vivant.webp",
    photos: [
      { src: "/products/colosse-mort-vivant.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/colosse-mort-vivant-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/colosse-mort-vivant.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/colosse-mort-vivant-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B2026","#EEF1F4","#60A5FA"], mods: "#334155", accent: true }
  },
  {
    slug: "mercenaire-du-desert",
    name: "Set Sivir · Mercenaire du désert",
    universe: "lol",
    category: "sets",
    figure: "Sivir",
    tagline: "Mercenaire du désert — set de 12 touches illustrées inspiré de Sivir.",
    description: [
      "Le Set Sivir · Mercenaire du désert habille votre clavier de touches PBT illustrées aux couleurs de Sivir.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/mercenaire-du-desert.webp",
    photos: [
      { src: "/products/mercenaire-du-desert.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/mercenaire-du-desert-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/mercenaire-du-desert.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/mercenaire-du-desert-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#211E28","#F4F0E8","#F59E0B"], mods: "#92400E", accent: true }
  },
  {
    slug: "dragonnet-flamboyant",
    name: "Set Smolder · Dragonnet flamboyant",
    universe: "lol",
    category: "sets",
    figure: "Smolder",
    tagline: "Dragonnet flamboyant — set de 14 touches illustrées inspiré de Smolder.",
    description: [
      "Le Set Smolder · Dragonnet flamboyant habille votre clavier de touches PBT illustrées aux couleurs de Smolder.",
      "Pack de 14 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "lol"),
    photo: "/products/dragonnet-flamboyant.webp",
    photos: [
      { src: "/products/dragonnet-flamboyant.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
      { src: "/products/dragonnet-flamboyant-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "lol"),
        media: [
          { src: "/products/dragonnet-flamboyant.webp", label: "Clavier complet (14 touches)", width: 1024, height: 768 },
          { src: "/products/dragonnet-flamboyant-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#211E28","#F4F0E8","#F59E0B"], mods: "#92400E", accent: true }
  },
  {
    slug: "virtuose-de-la-harpe",
    name: "Set Sona · Virtuose de la harpe",
    universe: "lol",
    category: "sets",
    figure: "Sona",
    tagline: "Virtuose de la harpe — set de 12 touches illustrées inspiré de Sona.",
    description: [
      "Le Set Sona · Virtuose de la harpe habille votre clavier de touches PBT illustrées aux couleurs de Sona.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/virtuose-de-la-harpe.webp",
    photos: [
      { src: "/products/virtuose-de-la-harpe.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/virtuose-de-la-harpe-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/virtuose-de-la-harpe.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/virtuose-de-la-harpe-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#162426","#EFF5F4","#2DD4BF"], mods: "#0F766E", accent: true }
  },
  {
    slug: "enfant-des-etoiles",
    name: "Set Soraka · Enfant des étoiles",
    universe: "lol",
    category: "sets",
    figure: "Soraka",
    tagline: "Enfant des étoiles — set de 12 touches illustrées inspiré de Soraka.",
    description: [
      "Le Set Soraka · Enfant des étoiles habille votre clavier de touches PBT illustrées aux couleurs de Soraka.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/enfant-des-etoiles.webp",
    photos: [
      { src: "/products/enfant-des-etoiles.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/enfant-des-etoiles-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/enfant-des-etoiles.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/enfant-des-etoiles-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#162426","#EFF5F4","#2DD4BF"], mods: "#0F766E", accent: true }
  },
  {
    slug: "grand-general-noxien",
    name: "Set Swain · Grand général noxien",
    universe: "lol",
    category: "sets",
    figure: "Swain",
    tagline: "Grand général noxien — set de 12 touches illustrées inspiré de Swain.",
    description: [
      "Le Set Swain · Grand général noxien habille votre clavier de touches PBT illustrées aux couleurs de Swain.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/grand-general-noxien.webp",
    photos: [
      { src: "/products/grand-general-noxien.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/grand-general-noxien-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/grand-general-noxien.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/grand-general-noxien-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#161C2E","#EEF2F9","#38BDF8"], mods: "#4338CA", accent: true }
  },
  {
    slug: "revolutionnaire-dechaine",
    name: "Set Sylas · Révolutionnaire déchaîné",
    universe: "lol",
    category: "sets",
    figure: "Sylas",
    tagline: "Révolutionnaire déchaîné — set de 12 touches illustrées inspiré de Sylas.",
    description: [
      "Le Set Sylas · Révolutionnaire déchaîné habille votre clavier de touches PBT illustrées aux couleurs de Sylas.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/revolutionnaire-dechaine.webp",
    photos: [
      { src: "/products/revolutionnaire-dechaine.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/revolutionnaire-dechaine-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/revolutionnaire-dechaine.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/revolutionnaire-dechaine-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#161C2E","#EEF2F9","#38BDF8"], mods: "#4338CA", accent: true }
  },
  {
    slug: "souveraine-obscure",
    name: "Set Syndra · Souveraine obscure",
    universe: "lol",
    category: "sets",
    figure: "Syndra",
    tagline: "Souveraine obscure — set de 12 touches illustrées inspiré de Syndra.",
    description: [
      "Le Set Syndra · Souveraine obscure habille votre clavier de touches PBT illustrées aux couleurs de Syndra.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/souveraine-obscure.webp",
    photos: [
      { src: "/products/souveraine-obscure.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/souveraine-obscure-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/souveraine-obscure.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/souveraine-obscure-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#161C2E","#EEF2F9","#38BDF8"], mods: "#4338CA", accent: true }
  },
  {
    slug: "lame-des-tenebres",
    name: "Set Talon · Lame des ténèbres",
    universe: "lol",
    category: "sets",
    figure: "Talon",
    tagline: "Lame des ténèbres — set de 12 touches illustrées inspiré de Talon.",
    description: [
      "Le Set Talon · Lame des ténèbres habille votre clavier de touches PBT illustrées aux couleurs de Talon.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/lame-des-tenebres.webp",
    photos: [
      { src: "/products/lame-des-tenebres.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/lame-des-tenebres-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/lame-des-tenebres.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/lame-des-tenebres-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B1726","#F2EFF5","#D946EF"], mods: "#4C1D95", accent: true }
  },
  {
    slug: "bouclier-de-valoran",
    name: "Set Taric · Bouclier de Valoran",
    universe: "lol",
    category: "sets",
    figure: "Taric",
    tagline: "Bouclier de Valoran — set de 12 touches illustrées inspiré de Taric.",
    description: [
      "Le Set Taric · Bouclier de Valoran habille votre clavier de touches PBT illustrées aux couleurs de Taric.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/bouclier-de-valoran.webp",
    photos: [
      { src: "/products/bouclier-de-valoran.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/bouclier-de-valoran-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/bouclier-de-valoran.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/bouclier-de-valoran-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#162426","#EFF5F4","#2DD4BF"], mods: "#0F766E", accent: true }
  },
  {
    slug: "eclaireur-de-bandle",
    name: "Set Teemo · Éclaireur de Bandle",
    universe: "lol",
    category: "sets",
    figure: "Teemo",
    tagline: "Éclaireur de Bandle — set de 12 touches illustrées inspiré de Teemo.",
    description: [
      "Le Set Teemo · Éclaireur de Bandle habille votre clavier de touches PBT illustrées aux couleurs de Teemo.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/eclaireur-de-bandle.webp",
    photos: [
      { src: "/products/eclaireur-de-bandle.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/eclaireur-de-bandle-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/eclaireur-de-bandle.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/eclaireur-de-bandle-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#211E28","#F4F0E8","#F59E0B"], mods: "#92400E", accent: true }
  },
  {
    slug: "roi-des-trolls",
    name: "Set Trundle · Roi des trolls",
    universe: "lol",
    category: "sets",
    figure: "Trundle",
    tagline: "Roi des trolls — set de 12 touches illustrées inspiré de Trundle.",
    description: [
      "Le Set Trundle · Roi des trolls habille votre clavier de touches PBT illustrées aux couleurs de Trundle.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/roi-des-trolls.webp",
    photos: [
      { src: "/products/roi-des-trolls.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/roi-des-trolls-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/roi-des-trolls.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/roi-des-trolls-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "canonniere-yordle",
    name: "Set Tristana · Canonnière yordle",
    universe: "lol",
    category: "sets",
    figure: "Tristana",
    tagline: "Canonnière yordle — set de 12 touches illustrées inspiré de Tristana.",
    description: [
      "Le Set Tristana · Canonnière yordle habille votre clavier de touches PBT illustrées aux couleurs de Tristana.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/canonniere-yordle.webp",
    photos: [
      { src: "/products/canonniere-yordle.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/canonniere-yordle-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/canonniere-yordle.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/canonniere-yordle-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#211E28","#F4F0E8","#F59E0B"], mods: "#92400E", accent: true }
  },
  {
    slug: "roi-barbare",
    name: "Set Tryndamere · Roi barbare",
    universe: "lol",
    category: "sets",
    figure: "Tryndamere",
    tagline: "Roi barbare — set de 12 touches illustrées inspiré de Tryndamere.",
    description: [
      "Le Set Tryndamere · Roi barbare habille votre clavier de touches PBT illustrées aux couleurs de Tryndamere.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/roi-barbare.webp",
    photos: [
      { src: "/products/roi-barbare.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/roi-barbare-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/roi-barbare.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/roi-barbare-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "maitre-des-cartes",
    name: "Set Twisted Fate · Maître des cartes",
    universe: "lol",
    category: "sets",
    figure: "TwistedFate",
    tagline: "Maître des cartes — set de 12 touches illustrées inspiré de Twisted Fate.",
    description: [
      "Le Set Twisted Fate · Maître des cartes habille votre clavier de touches PBT illustrées aux couleurs de Twisted Fate.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/maitre-des-cartes.webp",
    photos: [
      { src: "/products/maitre-des-cartes.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/maitre-des-cartes-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/maitre-des-cartes.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/maitre-des-cartes-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#161C2E","#EEF2F9","#38BDF8"], mods: "#4338CA", accent: true }
  },
  {
    slug: "semeur-de-peste",
    name: "Set Twitch · Semeur de peste",
    universe: "lol",
    category: "sets",
    figure: "Twitch",
    tagline: "Semeur de peste — set de 12 touches illustrées inspiré de Twitch.",
    description: [
      "Le Set Twitch · Semeur de peste habille votre clavier de touches PBT illustrées aux couleurs de Twitch.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/semeur-de-peste.webp",
    photos: [
      { src: "/products/semeur-de-peste.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/semeur-de-peste-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/semeur-de-peste.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/semeur-de-peste-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#211E28","#F4F0E8","#F59E0B"], mods: "#92400E", accent: true }
  },
  {
    slug: "broyeur",
    name: "Set Urgot · Broyeur",
    universe: "lol",
    category: "sets",
    figure: "Urgot",
    tagline: "Broyeur — set de 12 touches illustrées inspiré de Urgot.",
    description: [
      "Le Set Urgot · Broyeur habille votre clavier de touches PBT illustrées aux couleurs de Urgot.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/broyeur.webp",
    photos: [
      { src: "/products/broyeur.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/broyeur-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/broyeur.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/broyeur-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "fleche-de-la-vengeance",
    name: "Set Varus · Flèche de la vengeance",
    universe: "lol",
    category: "sets",
    figure: "Varus",
    tagline: "Flèche de la vengeance — set de 12 touches illustrées inspiré de Varus.",
    description: [
      "Le Set Varus · Flèche de la vengeance habille votre clavier de touches PBT illustrées aux couleurs de Varus.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/fleche-de-la-vengeance.webp",
    photos: [
      { src: "/products/fleche-de-la-vengeance.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/fleche-de-la-vengeance-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/fleche-de-la-vengeance.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/fleche-de-la-vengeance-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#211E28","#F4F0E8","#F59E0B"], mods: "#92400E", accent: true }
  },
  {
    slug: "chasseresse-nocturne",
    name: "Set Vayne · Chasseresse nocturne",
    universe: "lol",
    category: "sets",
    figure: "Vayne",
    tagline: "Chasseresse nocturne — set de 12 touches illustrées inspiré de Vayne.",
    description: [
      "Le Set Vayne · Chasseresse nocturne habille votre clavier de touches PBT illustrées aux couleurs de Vayne.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/chasseresse-nocturne.webp",
    photos: [
      { src: "/products/chasseresse-nocturne.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/chasseresse-nocturne-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/chasseresse-nocturne.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/chasseresse-nocturne-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#211E28","#F4F0E8","#F59E0B"], mods: "#92400E", accent: true }
  },
  {
    slug: "il-du-neant",
    name: "Set Vel'Koz · Œil du Néant",
    universe: "lol",
    category: "sets",
    figure: "Velkoz",
    tagline: "Œil du Néant — set de 12 touches illustrées inspiré de Vel'Koz.",
    description: [
      "Le Set Vel'Koz · Œil du Néant habille votre clavier de touches PBT illustrées aux couleurs de Vel'Koz.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/il-du-neant.webp",
    photos: [
      { src: "/products/il-du-neant.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/il-du-neant-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/il-du-neant.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/il-du-neant-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#161C2E","#EEF2F9","#38BDF8"], mods: "#4338CA", accent: true }
  },
  {
    slug: "ombre-du-desespoir",
    name: "Set Vex · Ombre du désespoir",
    universe: "lol",
    category: "sets",
    figure: "Vex",
    tagline: "Ombre du désespoir — set de 12 touches illustrées inspiré de Vex.",
    description: [
      "Le Set Vex · Ombre du désespoir habille votre clavier de touches PBT illustrées aux couleurs de Vex.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/ombre-du-desespoir.webp",
    photos: [
      { src: "/products/ombre-du-desespoir.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/ombre-du-desespoir-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/ombre-du-desespoir.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/ombre-du-desespoir-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#161C2E","#EEF2F9","#38BDF8"], mods: "#4338CA", accent: true }
  },
  {
    slug: "heraut-de-l-arcane",
    name: "Set Viktor · Héraut de l'arcane",
    universe: "lol",
    category: "sets",
    figure: "Viktor",
    tagline: "Héraut de l'arcane — set de 12 touches illustrées inspiré de Viktor.",
    description: [
      "Le Set Viktor · Héraut de l'arcane habille votre clavier de touches PBT illustrées aux couleurs de Viktor.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/heraut-de-l-arcane.webp",
    photos: [
      { src: "/products/heraut-de-l-arcane.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/heraut-de-l-arcane-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/heraut-de-l-arcane.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/heraut-de-l-arcane-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#161C2E","#EEF2F9","#38BDF8"], mods: "#4338CA", accent: true }
  },
  {
    slug: "saigneur-pourpre",
    name: "Set Vladimir · Saigneur pourpre",
    universe: "lol",
    category: "sets",
    figure: "Vladimir",
    tagline: "Saigneur pourpre — set de 12 touches illustrées inspiré de Vladimir.",
    description: [
      "Le Set Vladimir · Saigneur pourpre habille votre clavier de touches PBT illustrées aux couleurs de Vladimir.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/saigneur-pourpre.webp",
    photos: [
      { src: "/products/saigneur-pourpre.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/saigneur-pourpre-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/saigneur-pourpre.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/saigneur-pourpre-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#161C2E","#EEF2F9","#38BDF8"], mods: "#4338CA", accent: true }
  },
  {
    slug: "tempete-impitoyable",
    name: "Set Volibear · Tempête impitoyable",
    universe: "lol",
    category: "sets",
    figure: "Volibear",
    tagline: "Tempête impitoyable — set de 12 touches illustrées inspiré de Volibear.",
    description: [
      "Le Set Volibear · Tempête impitoyable habille votre clavier de touches PBT illustrées aux couleurs de Volibear.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/tempete-impitoyable.webp",
    photos: [
      { src: "/products/tempete-impitoyable.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/tempete-impitoyable-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/tempete-impitoyable.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/tempete-impitoyable-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "fureur-dechainee-de-zaun",
    name: "Set Warwick · Fureur déchaînée de Zaun",
    universe: "lol",
    category: "sets",
    figure: "Warwick",
    tagline: "Fureur déchaînée de Zaun — set de 12 touches illustrées inspiré de Warwick.",
    description: [
      "Le Set Warwick · Fureur déchaînée de Zaun habille votre clavier de touches PBT illustrées aux couleurs de Warwick.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/fureur-dechainee-de-zaun.webp",
    photos: [
      { src: "/products/fureur-dechainee-de-zaun.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/fureur-dechainee-de-zaun-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/fureur-dechainee-de-zaun.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/fureur-dechainee-de-zaun-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "roi-des-singes",
    name: "Set Wukong · Roi des singes",
    universe: "lol",
    category: "sets",
    figure: "MonkeyKing",
    tagline: "Roi des singes — set de 12 touches illustrées inspiré de Wukong.",
    description: [
      "Le Set Wukong · Roi des singes habille votre clavier de touches PBT illustrées aux couleurs de Wukong.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/roi-des-singes.webp",
    photos: [
      { src: "/products/roi-des-singes.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/roi-des-singes-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/roi-des-singes.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/roi-des-singes-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "rebelle",
    name: "Set Xayah · Rebelle",
    universe: "lol",
    category: "sets",
    figure: "Xayah",
    tagline: "Rebelle — set de 12 touches illustrées inspiré de Xayah.",
    description: [
      "Le Set Xayah · Rebelle habille votre clavier de touches PBT illustrées aux couleurs de Xayah.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/rebelle.webp",
    photos: [
      { src: "/products/rebelle.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/rebelle-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/rebelle.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/rebelle-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#211E28","#F4F0E8","#F59E0B"], mods: "#92400E", accent: true }
  },
  {
    slug: "mage-supreme",
    name: "Set Xerath · Mage suprême",
    universe: "lol",
    category: "sets",
    figure: "Xerath",
    tagline: "Mage suprême — set de 12 touches illustrées inspiré de Xerath.",
    description: [
      "Le Set Xerath · Mage suprême habille votre clavier de touches PBT illustrées aux couleurs de Xerath.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/mage-supreme.webp",
    photos: [
      { src: "/products/mage-supreme.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/mage-supreme-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/mage-supreme.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/mage-supreme-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#161C2E","#EEF2F9","#38BDF8"], mods: "#4338CA", accent: true }
  },
  {
    slug: "senechal-de-demacia",
    name: "Set Xin Zhao · Sénéchal de Demacia",
    universe: "lol",
    category: "sets",
    figure: "XinZhao",
    tagline: "Sénéchal de Demacia — set de 12 touches illustrées inspiré de Xin Zhao.",
    description: [
      "Le Set Xin Zhao · Sénéchal de Demacia habille votre clavier de touches PBT illustrées aux couleurs de Xin Zhao.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/senechal-de-demacia.webp",
    photos: [
      { src: "/products/senechal-de-demacia.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/senechal-de-demacia-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/senechal-de-demacia.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/senechal-de-demacia-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "inoublie",
    name: "Set Yone · Inoublié",
    universe: "lol",
    category: "sets",
    figure: "Yone",
    tagline: "Inoublié — set de 12 touches illustrées inspiré de Yone.",
    description: [
      "Le Set Yone · Inoublié habille votre clavier de touches PBT illustrées aux couleurs de Yone.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/inoublie.webp",
    photos: [
      { src: "/products/inoublie.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/inoublie-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/inoublie.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/inoublie-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "berger-des-ames",
    name: "Set Yorick · Berger des âmes",
    universe: "lol",
    category: "sets",
    figure: "Yorick",
    tagline: "Berger des âmes — set de 12 touches illustrées inspiré de Yorick.",
    description: [
      "Le Set Yorick · Berger des âmes habille votre clavier de touches PBT illustrées aux couleurs de Yorick.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/berger-des-ames.webp",
    photos: [
      { src: "/products/berger-des-ames.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/berger-des-ames-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/berger-des-ames.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/berger-des-ames-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#241A1A","#F4EFEA","#E56B3F"], mods: "#7C2D12", accent: true }
  },
  {
    slug: "gardienne-du-grimoire",
    name: "Set Yuumi · Gardienne du Grimoire",
    universe: "lol",
    category: "sets",
    figure: "Yuumi",
    tagline: "Gardienne du Grimoire — set de 12 touches illustrées inspiré de Yuumi.",
    description: [
      "Le Set Yuumi · Gardienne du Grimoire habille votre clavier de touches PBT illustrées aux couleurs de Yuumi.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/gardienne-du-grimoire.webp",
    photos: [
      { src: "/products/gardienne-du-grimoire.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/gardienne-du-grimoire-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/gardienne-du-grimoire.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/gardienne-du-grimoire-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#162426","#EFF5F4","#2DD4BF"], mods: "#0F766E", accent: true }
  },
  {
    slug: "arme-secrete",
    name: "Set Zac · Arme secrète",
    universe: "lol",
    category: "sets",
    figure: "Zac",
    tagline: "Arme secrète — set de 12 touches illustrées inspiré de Zac.",
    description: [
      "Le Set Zac · Arme secrète habille votre clavier de touches PBT illustrées aux couleurs de Zac.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/arme-secrete.webp",
    photos: [
      { src: "/products/arme-secrete.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/arme-secrete-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/arme-secrete.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/arme-secrete-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B2026","#EEF1F4","#60A5FA"], mods: "#334155", accent: true }
  },
  {
    slug: "expert-des-hexplosifs",
    name: "Set Ziggs · Expert des Hexplosifs",
    universe: "lol",
    category: "sets",
    figure: "Ziggs",
    tagline: "Expert des Hexplosifs — set de 12 touches illustrées inspiré de Ziggs.",
    description: [
      "Le Set Ziggs · Expert des Hexplosifs habille votre clavier de touches PBT illustrées aux couleurs de Ziggs.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/expert-des-hexplosifs.webp",
    photos: [
      { src: "/products/expert-des-hexplosifs.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/expert-des-hexplosifs-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/expert-des-hexplosifs.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/expert-des-hexplosifs-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#161C2E","#EEF2F9","#38BDF8"], mods: "#4338CA", accent: true }
  },
  {
    slug: "gardien-du-temps",
    name: "Set Zilean · Gardien du Temps",
    universe: "lol",
    category: "sets",
    figure: "Zilean",
    tagline: "Gardien du Temps — set de 12 touches illustrées inspiré de Zilean.",
    description: [
      "Le Set Zilean · Gardien du Temps habille votre clavier de touches PBT illustrées aux couleurs de Zilean.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/gardien-du-temps.webp",
    photos: [
      { src: "/products/gardien-du-temps.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/gardien-du-temps-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/gardien-du-temps.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/gardien-du-temps-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#162426","#EFF5F4","#2DD4BF"], mods: "#0F766E", accent: true }
  },
  {
    slug: "manifestation-du-crepuscule",
    name: "Set Zoé · Manifestation du Crépuscule",
    universe: "lol",
    category: "sets",
    figure: "Zoe",
    tagline: "Manifestation du Crépuscule — set de 12 touches illustrées inspiré de Zoé.",
    description: [
      "Le Set Zoé · Manifestation du Crépuscule habille votre clavier de touches PBT illustrées aux couleurs de Zoé.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/manifestation-du-crepuscule.webp",
    photos: [
      { src: "/products/manifestation-du-crepuscule.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/manifestation-du-crepuscule-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/manifestation-du-crepuscule.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/manifestation-du-crepuscule-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#161C2E","#EEF2F9","#38BDF8"], mods: "#4338CA", accent: true }
  },
  {
    slug: "dame-aux-ronces",
    name: "Set Zyra · Dame aux ronces",
    universe: "lol",
    category: "sets",
    figure: "Zyra",
    tagline: "Dame aux ronces — set de 12 touches illustrées inspiré de Zyra.",
    description: [
      "Le Set Zyra · Dame aux ronces habille votre clavier de touches PBT illustrées aux couleurs de Zyra.",
      "Pack de 12 touches, compatible ISO-FR (AZERTY) et ANSI (QWERTY) en PBT sublimé de 1,5 mm sur profil OEM."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "12 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(12, "lol"),
    photo: "/products/dame-aux-ronces.webp",
    photos: [
      { src: "/products/dame-aux-ronces.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
      { src: "/products/dame-aux-ronces-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "12-touches",
        label: "Pack 12 touches",
        keyCount: 12,
        priceCents: 2900,
        layout: "12 touches · ISO-FR / ANSI",
        includes: packIncludes(12, "lol"),
        media: [
          { src: "/products/dame-aux-ronces.webp", label: "Clavier complet (12 touches)", width: 1024, height: 768 },
          { src: "/products/dame-aux-ronces-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#161C2E","#EEF2F9","#38BDF8"], mods: "#4338CA", accent: true }
  },
  // Valorant : jeux de touches
  {
    slug: "set-vent-arriere",
    name: "Set Jett · Vent arrière",
    universe: "valorant",
    category: "sets",
    figure: "Jett",
    scene: "Breeze",
    tagline: "Blanc nuage, turquoise éclatant et packs 14 ou 30 touches illustrées aux couleurs de Jett.",
    description: [
      "Le Set Jett · Vent arrière habille le clavier autour de la duelliste la plus rapide de Valorant. Alphas blanc nuage, accents turquoise marqués « VALORANT » et « WATCH THIS », et déclinaisons 14 ou 30 touches illustrées avec ses capacités, ses armes, son chibi, la fresque colonne gauche et sa barre d’espace dédiée.",
      "Les légendes et visuels sont sublimés en PBT épais : le blanc et le cyan glacier restent nets, manche après manche, jusqu’au clutch."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT double-shot, 1,5 mm",
    profile: "Cherry",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-vent-arriere.webp",
    photos: [
      { src: "/products/set-vent-arriere.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-vent-arriere-details.webp", label: "Détail des 14 touches", width: 794, height: 792 },
      {
        kind: "video",
        src: "/products/set-vent-arriere.mp4",
        poster: "/products/set-vent-arriere.webp",
        label: "Vidéo du clavier (10 s)",
        width: 1280,
        height: 720
      }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-vent-arriere.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-vent-arriere-details.webp", label: "Détail des 14 touches", width: 794, height: 792 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "valorant"),
        media: [
          { src: "/products/set-vent-arriere-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/set-vent-arriere-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    sharedMedia: [
      {
        kind: "video",
        src: "/products/set-vent-arriere.mp4",
        poster: "/products/set-vent-arriere.webp",
        label: "Vidéo du clavier (10 s)",
        width: 1280,
        height: 720
      }
    ],
    art: { kind: "set", colors: ["#F2F6F8", "#1D3B57", "#6FE3F5"], mods: "#9CC6DC", accent: true },
    featured: true
  },
  {
    slug: "set-imperatrice",
    name: "Set Reyna · Impératrice",
    universe: "valorant",
    category: "sets",
    figure: "Reyna",
    scene: "Split",
    tagline: "Blanc pur, magenta profond et packs 14 ou 30 touches illustrées aux couleurs de Reyna.",
    description: [
      "Le Set Reyna · Impératrice habille le clavier autour de la duelliste mexicaine de Valorant. Alphas blanc pur, accents magenta marqués « VALORANT », « REYNA » et « THE HUNT BEGINS », et 14 touches illustrées avec ses capacités, ses armes, son chibi et sa barre d’espace dédiée.",
      "Les légendes et visuels sont sublimés en PBT épais : les teintes prune et rose orchidée restent nettes, duel après duel."
    ],
    priceCents: 2900,
    badge: "Édition limitée",
    material: "ABS double-shot, 1,5 mm",
    profile: "SA",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-imperatrice.webp",
    photos: [
      { src: "/products/set-imperatrice.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-imperatrice-details.webp", label: "Détail des 14 touches", width: 794, height: 445 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-imperatrice.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-imperatrice-details.webp", label: "Détail des 14 touches", width: 794, height: 445 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "valorant"),
        media: [
          { src: "/products/set-imperatrice-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/set-imperatrice-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#2A1638", "#F3B8F0", "#E04FD6"], mods: "#4A2160", accent: true },
    featured: true
  },
  {
    slug: "set-division-cosmique",
    name: "Set Astra · Division cosmique",
    universe: "valorant",
    category: "sets",
    figure: "Astra",
    scene: "Lotus",
    tagline: "Violet cosmique, alphas blanc pur et packs 14 ou 30 touches illustrées aux couleurs d’Astra.",
    description: [
      "Le Set Astra · Division cosmique habille le clavier autour de la contrôleuse ghanéenne de Valorant. Alphas blanc pur, châssis et accents violet cosmique marqués « VALORANT », « KILL AM! » et « ASTRA », et déclinaisons 14 ou 30 touches illustrées avec ses capacités astrales, son bloc ZQSD lavande, la fresque colonne gauche et sa barre d’espace dédiée.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il garde ses contrastes violets et dorés nets, manche après manche."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-division-cosmique.webp",
    photos: [
      { src: "/products/set-division-cosmique.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-division-cosmique-details.webp", label: "Détail des 14 touches", width: 794, height: 792 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-division-cosmique.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-division-cosmique-details.webp", label: "Détail des 14 touches", width: 794, height: 792 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "valorant"),
        media: [
          { src: "/products/set-division-cosmique-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/set-division-cosmique-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#694DB8", "#F4F0FA", "#F2A93B"], mods: "#4C358E", accent: true }
  },
  {
    slug: "set-ligne-de-faille",
    name: "Set Breach · Ligne de faille",
    universe: "valorant",
    category: "sets",
    figure: "Breach",
    scene: "Fracture",
    tagline: "Anthracite expresso, orange sismique et 14 touches illustrées aux couleurs de Breach.",
    description: [
      "Le Set Breach · Ligne de faille habille le clavier autour de l’initiateur bionique suédois de Valorant. Alphas blanc pur, châssis et accents brun anthracite marqués « VALORANT », « POPPED! » et « BREACH », et 14 touches illustrées avec ses capacités sismiques, ses armes, son portrait et sa barre d’espace.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il garde ses marquages orange brûlé bien lisibles même sous les flashes."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-ligne-de-faille.webp",
    photos: [
      { src: "/products/set-ligne-de-faille.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-ligne-de-faille-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-ligne-de-faille.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-ligne-de-faille-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#3A322E", "#F5ECE4", "#E87A24"], mods: "#26201D", accent: true }
  },
  {
    slug: "set-frappe-orbitale",
    name: "Set Brimstone · Frappe orbitale",
    universe: "valorant",
    category: "sets",
    figure: "Brimstone",
    scene: "Bind",
    tagline: "Noir tactique, ambre orbital et packs 14 ou 30 touches illustrées aux couleurs de Brimstone.",
    description: [
      "Le Set Brimstone · Frappe orbitale met le commandant de Valorant aux commandes du clavier. Alphas blanc pur, châssis et accents noir mat marqués « VALORANT », « DEEP FRIED! » et « BS1 », et 14 touches illustrées avec ses fumigènes, ses armes, son portrait et sa barre d’espace.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il résiste à toutes les exécutions de site."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-frappe-orbitale.webp",
    photos: [
      { src: "/products/set-frappe-orbitale.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-frappe-orbitale-details.webp", label: "Détail des 14 touches", width: 794, height: 791 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-frappe-orbitale.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-frappe-orbitale-details.webp", label: "Détail des 14 touches", width: 794, height: 791 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "valorant"),
        media: [
          { src: "/products/set-frappe-orbitale-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/set-frappe-orbitale-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#161515", "#F3EDE6", "#F08C2E"], mods: "#242220", accent: true }
  },
  {
    slug: "set-tour-de-force",
    name: "Set Chamber · Tour de force",
    universe: "valorant",
    category: "sets",
    figure: "Chamber",
    scene: "Ascent",
    tagline: "Bronze taupe, or champagne et packs 14 ou 30 touches illustrées aux couleurs de Chamber.",
    description: [
      "Le Set Chamber · Tour de force habille le clavier à l’image de la sentinelle française de Valorant. Alphas blanc pur, châssis et accents bronze taupe marqués « VALORANT », « I LOVE THIS GUN » et « CHAMBER », et 14 touches illustrées avec ses armes dorées, son chibi et sa barre d’espace.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il associe précision d’orfèvre et contraste doré durable."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-tour-de-force.webp",
    photos: [
      { src: "/products/set-tour-de-force.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-tour-de-force-details.webp", label: "Détail des 14 touches", width: 791, height: 794 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-tour-de-force.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-tour-de-force-details.webp", label: "Détail des 14 touches", width: 791, height: 794 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "valorant"),
        media: [
          { src: "/products/set-tour-de-force-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/set-tour-de-force-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#4D4232", "#F4EFE6", "#D9B468"], mods: "#362E22", accent: true }
  },
  {
    slug: "set-papillon-immortel",
    name: "Set Clove · Papillon immortel",
    universe: "valorant",
    category: "sets",
    figure: "Clove",
    scene: "Haven",
    tagline: "Prune royal, lilas et packs 14 ou 30 touches illustrées aux couleurs de Clove.",
    description: [
      "Le Set Clove · Papillon immortel habille le clavier autour de l’immortelle écossaise de Valorant. Alphas blanc pur, châssis prune royal, touches violet orchidée marquées « VALORANT », « CLOVE » et « LIKE I NEVER LEFT », et 14 touches illustrées avec ses capacités papillon et son portrait.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il conserve ses reflets lavande et magenta partie après partie."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-papillon-immortel.webp",
    photos: [
      { src: "/products/set-papillon-immortel.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-papillon-immortel-details.webp", label: "Détail des 14 touches", width: 791, height: 794 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-papillon-immortel.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-papillon-immortel-details.webp", label: "Détail des 14 touches", width: 791, height: 794 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "valorant"),
        media: [
          { src: "/products/set-papillon-immortel-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/set-papillon-immortel-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#3B256B", "#F4EFFB", "#E066C8"], mods: "#734BBF", accent: true },
    featured: true
  },
  {
    slug: "set-fil-de-detente",
    name: "Set Cypher · Fil de détente",
    universe: "valorant",
    category: "sets",
    figure: "Cypher",
    scene: "Bind",
    tagline: "Gris clair, touches noir mat et packs 14 ou 30 touches illustrées aux couleurs de Cypher.",
    description: [
      "Le Set Cypher · Fil de détente habille le clavier autour du maître-espion marocain de Valorant. Alphas blanc pur, châssis gris clair et accents noir mat marqués « VALORANT », « HEAD SHOT » et « CYPHER », avec 14 touches illustrées pour ses gadgets, ses armes, son chibi et sa barre d’espace.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il garde ses contrastes noir et blanc nets, manche après manche."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-fil-de-detente.webp",
    photos: [
      { src: "/products/set-fil-de-detente.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-fil-de-detente-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-fil-de-detente.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-fil-de-detente-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "valorant"),
        media: [
          { src: "/products/set-fil-de-detente-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/set-fil-de-detente-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#E2E4E8", "#181A1F", "#4BB4E6"], mods: "#1E2026", accent: true }
  },
  {
    slug: "set-anneau-de-stase",
    name: "Set Deadlock · Anneau de stase",
    universe: "valorant",
    category: "sets",
    figure: "Deadlock",
    scene: "Icebox",
    tagline: "Gris glacier, bleu acier et packs 14 ou 30 touches illustrées aux couleurs de Deadlock.",
    description: [
      "Le Set Deadlock · Anneau de stase habille le clavier autour de la sentinelle norvégienne de Valorant. Alphas blanc pur, châssis gris glacier et accents blanc givré marqués « VALORANT », « GOTCHU! » et « DEADLOCK » en bleu acier, avec 14 touches illustrées et sa barre d’espace dédiée.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il résiste aux parties les plus intenses sur Icebox."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-anneau-de-stase.webp",
    photos: [
      { src: "/products/set-anneau-de-stase.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-anneau-de-stase-details.webp", label: "Détail des 14 touches", width: 793, height: 794 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-anneau-de-stase.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-anneau-de-stase-details.webp", label: "Détail des 14 touches", width: 793, height: 794 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "valorant"),
        media: [
          { src: "/products/set-anneau-de-stase-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/set-anneau-de-stase-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#DDE2E8", "#2B405E", "#6CA4E8"], mods: "#C8D2DE", accent: true }
  },
  {
    slug: "set-tombee-de-la-nuit",
    name: "Set Fade · Tombée de la nuit",
    universe: "valorant",
    category: "sets",
    figure: "Fade",
    scene: "Abyss",
    tagline: "Noir obsidienne, rouge corail et packs 14 ou 30 touches illustrées aux couleurs de Fade.",
    description: [
      "Le Set Fade · Tombée de la nuit plonge le clavier dans les cauchemars de l’initiatrice turque de Valorant. Alphas blanc pur, châssis et accents noir obsidienne marqués « VALORANT », « FACE YOUR FEAR! » et « FADE », avec 14 touches illustrées rouge corail et sa barre d’espace.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il garde ses marquages cramoisis nets partie après partie."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-tombee-de-la-nuit.webp",
    photos: [
      { src: "/products/set-tombee-de-la-nuit.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-tombee-de-la-nuit-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-tombee-de-la-nuit.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-tombee-de-la-nuit-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "valorant"),
        media: [
          { src: "/products/set-tombee-de-la-nuit-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/set-tombee-de-la-nuit-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#141317", "#F4ECEE", "#E84A5F"], mods: "#241820", accent: true }
  },
  {
    slug: "set-bande-a-gekko",
    name: "Set Gekko · Bande à Gekko",
    universe: "valorant",
    category: "sets",
    figure: "Gekko",
    scene: "Sunset",
    tagline: "Vert citron électrique, violet et packs 14 ou 30 touches illustrées aux couleurs de Gekko.",
    description: [
      "Le Set Gekko · Bande à Gekko habille le clavier aux couleurs de l’initiateur de Los Angeles dans Valorant. Alphas blanc pur, châssis et accents vert citron marqués « VALORANT », « GOTCHA » et « GEKKO » en violet, avec 14 touches illustrées de ses créatures et sa barre d’espace.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il conserve ses couleurs fluo et violettes éclatantes, manche après manche."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-bande-a-gekko.webp",
    photos: [
      { src: "/products/set-bande-a-gekko.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-bande-a-gekko-details.webp", label: "Détail des 14 touches", width: 794, height: 792 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-bande-a-gekko.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-bande-a-gekko-details.webp", label: "Détail des 14 touches", width: 794, height: 792 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "valorant"),
        media: [
          { src: "/products/set-bande-a-gekko-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/set-bande-a-gekko-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#B7D658", "#2B1E4A", "#9E6BFF"], mods: "#98B83E", accent: true }
  },
  {
    slug: "set-maree-haute",
    name: "Set Harbor · Marée haute",
    universe: "valorant",
    category: "sets",
    figure: "Harbor",
    scene: "Pearl",
    tagline: "Gris brume, ardoise océan et 14 touches illustrées aux couleurs de Harbor.",
    description: [
      "Le Set Harbor · Marée haute habille le clavier autour du contrôleur indien de Valorant. Alphas blanc pur, châssis et accents gris brume marqués « VALORANT », « चल हट » et « Harbor », avec 14 touches illustrées de ses vagues, ses armes, son portrait et sa barre d’espace.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il offre une finition mate douce et durable sous les doigts."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-maree-haute.webp",
    photos: [
      { src: "/products/set-maree-haute.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-maree-haute-details.webp", label: "Détail des 14 touches", width: 794, height: 793 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-maree-haute.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-maree-haute-details.webp", label: "Détail des 14 touches", width: 794, height: 793 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#D2D7D0", "#22343D", "#38C2A8"], mods: "#BCC4BC", accent: true }
  },
  {
    slug: "set-contrat-mortel",
    name: "Set Iso · Contrat mortel",
    universe: "valorant",
    category: "sets",
    figure: "Iso",
    scene: "Split",
    tagline: "Indigo royal, blanc pur et packs 14 ou 30 touches illustrées aux couleurs d’Iso.",
    description: [
      "Le Set Iso · Contrat mortel habille le clavier autour du duelliste chinois de Valorant. Alphas blanc pur, châssis et accents indigo royal marqués « VALORANT », « 壹決 » et « ISO », avec 14 touches illustrées pour ses boucliers, ses armes, son portrait et sa barre d’espace dédiée.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il garde ses contrastes violets et blancs nets, duel après duel."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-contrat-mortel.webp",
    photos: [
      { src: "/products/set-contrat-mortel.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-contrat-mortel-details.webp", label: "Détail des 14 touches", width: 792, height: 794 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-contrat-mortel.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-contrat-mortel-details.webp", label: "Détail des 14 touches", width: 792, height: 794 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "valorant"),
        media: [
          { src: "/products/set-contrat-mortel-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/set-contrat-mortel-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#624CB8", "#F4F1FA", "#9D7BFF"], mods: "#4A3796", accent: true }
  },
  {
    slug: "set-haute-tension",
    name: "Set Neon · Haute tension",
    universe: "valorant",
    category: "sets",
    figure: "Neon",
    scene: "Fracture",
    tagline: "Bleu cobalt électrique, blanc pur et packs 14 ou 30 touches illustrées aux couleurs de Neon.",
    description: [
      "Le Set Neon · Haute tension électrise le clavier autour de la duelliste philippine de Valorant. Alphas blanc pur, châssis et accents bleu cobalt marqués « VALORANT », « ZAPPED » et « NEON », avec 14 touches illustrées d’éclairs, son chibi et sa barre d’espace dédiée.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il résiste aux sprints et aux glissades partie après partie."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-haute-tension.webp",
    photos: [
      { src: "/products/set-haute-tension.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-haute-tension-details.webp", label: "Détail des 14 touches", width: 794, height: 792 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-haute-tension.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-haute-tension-details.webp", label: "Détail des 14 touches", width: 794, height: 792 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "valorant"),
        media: [
          { src: "/products/set-haute-tension-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/set-haute-tension-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#5667E6", "#F2F6FC", "#5CE1FF"], mods: "#3A48B8", accent: true }
  },
  {
    slug: "set-commandement-null",
    name: "Set KAY/O · Commandement NULL",
    universe: "valorant",
    category: "sets",
    figure: "KAY/O",
    scene: "Ascent",
    tagline: "Blanc pur contrasté, châssis noir obsidienne, cyan électrique et packs 14 ou 30 touches KAY/O.",
    description: [
      "Le Set KAY/O · Commandement NULL équipe le clavier autour de l’initiateur cybernétique de Valorant. Alphas blanc pur haute lisibilité, châssis et accents noir obsidienne marqués « VALORANT », « KILL! » et « KAY/O » en cyan électrique, en packs 14 ou 30 touches avec bloc ZQSD cyan glacé, fresque colonne gauche et barre d’espace « NO ONE WALKS AWAY ».",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il offre un contraste net noir et blanc conçu pour neutraliser l’équipe adverse."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-commandement-null.webp",
    photos: [
      { src: "/products/set-commandement-null.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-commandement-null-details.webp", label: "Détail des 14 touches", width: 791, height: 794 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-commandement-null.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-commandement-null-details.webp", label: "Détail des 14 touches", width: 791, height: 794 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "valorant"),
        media: [
          { src: "/products/set-commandement-null-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/set-commandement-null-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#14161A", "#F8F9FA", "#32D4FF"], mods: "#1F232B", accent: true }
  },
  {
    slug: "set-confinement",
    name: "Set Killjoy · Confinement",
    universe: "valorant",
    category: "sets",
    figure: "Killjoy",
    scene: "Icebox",
    tagline: "Vert émeraude, jaune vif, blanc pur et 14 touches illustrées aux couleurs de Killjoy.",
    description: [
      "Le Set Killjoy · Confinement habille le clavier autour de l’ingénieure allemande de Valorant. Alphas blanc pur, châssis et accents vert émeraude marqués « VALORANT », « INITIATED! » et « KILLJOY », avec 14 touches illustrées de ses tourelles, son portrait et sa barre d’espace holographique.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il garde ses contrastes émeraude et jaune lumineux, manche après manche."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-confinement.webp",
    photos: [
      { src: "/products/set-confinement.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-confinement-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-confinement.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-confinement-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1C8C75", "#F8F9FA", "#FFD23F"], mods: "#156957", accent: true }
  },
  {
    slug: "set-depuis-les-ombres",
    name: "Set Omen · Depuis les ombres",
    universe: "valorant",
    category: "sets",
    figure: "Omen",
    scene: "Haven",
    tagline: "Violet spectral, blanc pur et packs 14 ou 30 touches illustrées aux couleurs d’Omen.",
    description: [
      "Le Set Omen · Depuis les ombres enveloppe le clavier dans l’aura spectrale du contrôleur fantôme de Valorant. Alphas blanc pur, châssis et accents violet sombre marqués « VALORANT », « BEHIND YOU » et capuche d’Omen sur Entrée, avec 14 touches illustrées et sa barre d’espace spectrale.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il préserve ses reflets violet et cyan d’outre-tombe."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-depuis-les-ombres.webp",
    photos: [
      { src: "/products/set-depuis-les-ombres.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-depuis-les-ombres-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-depuis-les-ombres.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-depuis-les-ombres-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "valorant"),
        media: [
          { src: "/products/set-depuis-les-ombres-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/set-depuis-les-ombres-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#3B2D70", "#F8F9FA", "#5CE1FF"], mods: "#281D4E", accent: true },
    featured: true
  },
  {
    slug: "set-revanche-ardente",
    name: "Set Phoenix · Revanche ardente",
    universe: "valorant",
    category: "sets",
    figure: "Phoenix",
    scene: "Haven",
    tagline: "Or solaire, flammes orange et packs 14 ou 30 touches illustrées aux couleurs de Phoenix.",
    description: [
      "Le Set Phoenix · Revanche ardente embrase le clavier autour du duelliste britannique de Valorant. Alphas blanc pur, châssis et accents or solaire marqués « VALORANT », « SKRRA » et « PHOENIX », avec 14 touches illustrées de ses flammes et sa barre d’espace incandescente.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il garde ses teintes dorées et flamboyantes nettes jusqu’à l’ultime manche."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-revanche-ardente.webp",
    photos: [
      { src: "/products/set-revanche-ardente.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-revanche-ardente-details.webp", label: "Détail des 14 touches", width: 794, height: 792 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-revanche-ardente.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-revanche-ardente-details.webp", label: "Détail des 14 touches", width: 794, height: 792 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "valorant"),
        media: [
          { src: "/products/set-revanche-ardente-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/set-revanche-ardente-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#E5A542", "#F8F9FA", "#FF5E1A"], mods: "#C48422", accent: true },
    featured: true
  },
  {
    slug: "set-boum-boum",
    name: "Set Raze · Boum-boum",
    universe: "valorant",
    category: "sets",
    figure: "Raze",
    scene: "Bind",
    tagline: "Orange explosif, graffiti turquoise et packs 14 ou 30 touches illustrées aux couleurs de Raze.",
    description: [
      "Le Set Raze · Boum-boum propulse l’énergie explosive de la duelliste brésilienne de Valorant sur le clavier. Alphas blanc pur, châssis et accents orange vif marqués « VALORANT », « FIRE IN THE HOLE » et tag « RAZE », avec 14 touches illustrées et sa barre d’espace.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il résiste aux doubles satchels et garde ses graffitis éclatants."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-boum-boum.webp",
    photos: [
      { src: "/products/set-boum-boum.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-boum-boum-details.webp", label: "Détail des 14 touches", width: 794, height: 792 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-boum-boum.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-boum-boum-details.webp", label: "Détail des 14 touches", width: 794, height: 792 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "valorant"),
        media: [
          { src: "/products/set-boum-boum-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/set-boum-boum-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#E87A24", "#F8F9FA", "#39D2C0"], mods: "#C45D12", accent: true }
  },
  {
    slug: "set-orbe-de-jade",
    name: "Set Sage · Orbe de jade",
    universe: "valorant",
    category: "sets",
    figure: "Sage",
    scene: "Split",
    tagline: "Jade céladon, blanc pur et packs 14 ou 30 touches illustrées aux couleurs de Sage.",
    description: [
      "Le Set Sage · Orbe de jade apporte la sérénité de la sentinelle chinoise de Valorant sur le bureau. Alphas blanc pur, châssis et accents vert jade marqués « VALORANT », « SHIELD SWORD » et calligraphie « SAGE », avec 14 touches illustrées de ses orbes curatifs et sa barre d’espace.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il préserve l’éclat minéral de son jade, manche après manche."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-orbe-de-jade.webp",
    photos: [
      { src: "/products/set-orbe-de-jade.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-orbe-de-jade-details.webp", label: "Détail des 14 touches", width: 791, height: 794 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-orbe-de-jade.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-orbe-de-jade-details.webp", label: "Détail des 14 touches", width: 791, height: 794 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "valorant"),
        media: [
          { src: "/products/set-orbe-de-jade-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/set-orbe-de-jade-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#2F9E8C", "#F8F9FA", "#6FFFE9"], mods: "#1F786A", accent: true }
  },
  {
    slug: "set-esprit-guide",
    name: "Set Skye · Esprit guide",
    universe: "valorant",
    category: "sets",
    figure: "Skye",
    scene: "Breeze",
    tagline: "Vert forêt, crème végétal et packs 14 ou 30 touches illustrées aux couleurs de Skye.",
    description: [
      "Le Set Skye · Esprit guide habille le clavier aux teintes boisées de l’initiatrice australienne de Valorant. Alphas blanc pur, châssis et accents vert forêt marqués « VALORANT », « BURIED » et « SKYE », avec 14 touches illustrées de ses éclaireurs et sa barre d’espace sylvestre.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il conjugue confort tactile et contraste vert et crème durable."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-esprit-guide.webp",
    photos: [
      { src: "/products/set-esprit-guide.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-esprit-guide-details.webp", label: "Détail des 14 touches", width: 789, height: 794 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-esprit-guide.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-esprit-guide-details.webp", label: "Détail des 14 touches", width: 789, height: 794 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "valorant"),
        media: [
          { src: "/products/set-esprit-guide-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/set-esprit-guide-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1B8F63", "#F8F9FA", "#9EF0B8"], mods: "#126947", accent: true }
  },
  {
    slug: "set-fureur-du-chasseur",
    name: "Set Sova · Fureur du chasseur",
    universe: "valorant",
    category: "sets",
    figure: "Sova",
    scene: "Ascent",
    tagline: "Bleu cobalt glacial, blanc pur et packs 14 ou 30 touches illustrées aux couleurs de Sova.",
    description: [
      "Le Set Sova · Fureur du chasseur équipe le clavier autour du tireur d’élite de la toundra dans Valorant. Alphas blanc pur, châssis et accents bleu cobalt marqués « VALORANT », « HUNTER » et « SOVA », avec 14 touches illustrées de son drone-rapace, ses flèches et sa barre d’espace.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il offre des line-ups précis et des légendes nettes sous toutes les lumières."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-fureur-du-chasseur.webp",
    photos: [
      { src: "/products/set-fureur-du-chasseur.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-fureur-du-chasseur-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-fureur-du-chasseur.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-fureur-du-chasseur-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "valorant"),
        media: [
          { src: "/products/set-fureur-du-chasseur-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/set-fureur-du-chasseur-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#2769B8", "#F8F9FA", "#85D7FF"], mods: "#1A4D8C", accent: true }
  },
  {
    slug: "set-salve-guidee",
    name: "Set Tejo · Salve guidée",
    universe: "valorant",
    category: "sets",
    figure: "Tejo",
    scene: "Lotus",
    tagline: "Bronze charbon contrasté, touches crème doré et 14 touches illustrées de Tejo.",
    description: [
      "Le Set Tejo · Salve guidée associe un châssis et des alphas espresso-charbon contrastés aux 14 touches crème doré de l’initiateur colombien de Valorant. Touche Entrée « TEJO », Retour arrière « VALORANT », portrait sur Verr. Maj et barre d’espace explosive sous les tirs de Tejo.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, ce jeu à haut contraste met chaque icône bronze en relief."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-salve-guidee.webp",
    photos: [
      { src: "/products/set-salve-guidee.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-salve-guidee-details.webp", label: "Détail des 14 touches", width: 794, height: 789 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-salve-guidee.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-salve-guidee-details.webp", label: "Détail des 14 touches", width: 794, height: 789 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#2A2523", "#F5EEDB", "#F2A93B"], mods: "#1F1A18", accent: true }
  },
  {
    slug: "set-nid-de-viper",
    name: "Set Viper · Nid de Viper",
    universe: "valorant",
    category: "sets",
    figure: "Viper",
    scene: "Breeze",
    tagline: "Vert toxique profond, blanc pur et packs 14 ou 30 touches illustrées aux couleurs de Viper.",
    description: [
      "Le Set Viper · Nid de Viper diffuse les vapeurs acides de la chimiste américaine de Valorant sur le clavier. Alphas blanc pur, châssis et accents vert forêt marqués « VALORANT », « TOXINS GOING UP! » et emblème serpent sur Entrée, avec 14 touches illustrées et sa barre d’espace venimeuse.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il garde ses contrastes vert acide et blanc nets, manche après manche."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-nid-de-viper.webp",
    photos: [
      { src: "/products/set-nid-de-viper.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-nid-de-viper-details.webp", label: "Détail des 14 touches", width: 792, height: 794 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-nid-de-viper.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-nid-de-viper-details.webp", label: "Détail des 14 touches", width: 792, height: 794 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "valorant"),
        media: [
          { src: "/products/set-nid-de-viper-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/set-nid-de-viper-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#1A422B", "#F8F9FA", "#4BF06A"], mods: "#112E1D", accent: true },
    featured: true
  },
  {
    slug: "set-jardin-d-acier",
    name: "Set Vyse · Jardin d’acier",
    universe: "valorant",
    category: "sets",
    figure: "Vyse",
    scene: "Abyss",
    tagline: "Ardoise violette contrastée, argent lavande et packs 14 ou 30 touches métalliques de Vyse.",
    description: [
      "Le Set Vyse · Jardin d’acier oppose un châssis violet obsidienne et des alphas ardoise sombre aux 14 touches argent lavande de la sentinelle métallurgiste de Valorant. Touche Entrée « VYSE » ornée de ronces, Retour arrière « VALORANT » et barre d’espace « ALL PATHS END WITH VYSE ».",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il fait ressortir chaque épine violette avec un contraste acéré."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-jardin-d-acier.webp",
    photos: [
      { src: "/products/set-jardin-d-acier.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-jardin-d-acier-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-jardin-d-acier.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-jardin-d-acier-details.webp", label: "Détail des 14 touches", width: 794, height: 794 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "valorant"),
        media: [
          { src: "/products/set-jardin-d-acier-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/set-jardin-d-acier-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#24222D", "#DDE0EC", "#9C5BFF"], mods: "#1A1526", accent: true }
  },
  {
    slug: "set-prisme-convergent",
    name: "Set Waylay · Prisme convergent",
    universe: "valorant",
    category: "sets",
    figure: "Waylay",
    scene: "Sunset",
    tagline: "Indigo profond contrasté et pack étendu de 30 touches prismatiques aux couleurs de Waylay.",
    description: [
      "Le Set Waylay · Prisme convergent habille le clavier autour de la duelliste prismatique thaïlandaise de Valorant. Alphas centraux indigo sombre haute lisibilité contre 30 touches illustrées blanc irisé et lavande : fresque complète sur la colonne gauche, bloc ZQSD/WASD, tag « WAYLAY », touche Maj chibi et barre d’espace lumineuse.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, ce pack étendu couvre toutes les zones d’action du clavier."
    ],
    priceCents: 4900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "30 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(30, "valorant"),
    photo: "/products/set-prisme-convergent.webp",
    photos: [
      { src: "/products/set-prisme-convergent.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-prisme-convergent-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
    ],
    variants: [
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "valorant"),
        media: [
          { src: "/products/set-prisme-convergent.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-prisme-convergent-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#252136", "#F2ECFF", "#8F6BFF"], mods: "#3A287A", accent: true }
  },
  {
    slug: "set-faille-dimensionnelle",
    name: "Set Yoru · Faille dimensionnelle",
    universe: "valorant",
    category: "sets",
    figure: "Yoru",
    scene: "Bind",
    tagline: "Bleu saphir électrique, blanc pur et packs 14 ou 30 touches illustrées aux couleurs de Yoru.",
    description: [
      "Le Set Yoru · Faille dimensionnelle ouvre une brèche dimensionnelle sur le clavier autour du duelliste japonais de Valorant. Alphas blanc pur, châssis et accents bleu saphir marqués « VALORANT », « HEADSHOT » et « YORU », avec 14 touches illustrées de son masque, ses portails et sa barre d’espace.",
      "Sublimé en PBT épais de 1,5 mm sur profil OEM, il garde ses éclairs bleu électrique nets à chaque téléportation."
    ],
    priceCents: 2900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "14 touches · ISO-FR / ANSI",
    compatibility: MX,
    includes: packIncludes(14, "valorant"),
    photo: "/products/set-faille-dimensionnelle.webp",
    photos: [
      { src: "/products/set-faille-dimensionnelle.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-faille-dimensionnelle-details.webp", label: "Détail des 14 touches", width: 794, height: 791 }
    ],
    variants: [
      {
        id: "14-touches",
        label: "Pack 14 touches",
        keyCount: 14,
        priceCents: 2900,
        layout: "14 touches · ISO-FR / ANSI",
        includes: packIncludes(14, "valorant"),
        media: [
          { src: "/products/set-faille-dimensionnelle.webp", label: "Clavier complet", width: 1024, height: 768 },
          { src: "/products/set-faille-dimensionnelle-details.webp", label: "Détail des 14 touches", width: 794, height: 791 }
        ]
      },
      {
        id: "30-touches",
        label: "Pack 30 touches",
        keyCount: 30,
        priceCents: 4900,
        layout: "30 touches · ISO-FR / ANSI",
        includes: packIncludes(30, "valorant"),
        media: [
          { src: "/products/set-faille-dimensionnelle-30.webp", label: "Clavier complet (30 touches)", width: 1024, height: 768 },
          { src: "/products/set-faille-dimensionnelle-30-details.webp", label: "Détail des 30 touches", width: 794, height: 794 }
        ]
      }
    ],
    art: { kind: "set", colors: ["#2F7ED8", "#F8F9FA", "#4CC9FF"], mods: "#1D56A3", accent: true }
  }
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function productsOf(universe: Universe): readonly Product[] {
  return PRODUCTS.filter((product) => product.universe === universe);
}
