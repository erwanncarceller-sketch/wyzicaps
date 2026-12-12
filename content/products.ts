export type ProductCategory = "sets" | "touches-uniques" | "accessoires";
export type ArtKind = "set" | "keycap" | "spacebar" | "numpad" | "tool" | "mat" | "cable";
export type ArtMotif = "poro" | "hex" | "blade" | "vial";
export type RegionId = "ionia" | "zaun" | "demacia" | "piltover" | "freljord" | "iles-obscures";

export type Product = {
  readonly slug: string;
  readonly name: string;
  readonly category: ProductCategory;
  /** Région de Runeterra : sert de collection. */
  readonly region: RegionId;
  /** Identifiant Data Dragon du champion qui inspire le produit (voir content/fan-art.json). */
  readonly champion: string;
  readonly tagline: string;
  readonly description: string[];
  readonly priceCents: number;
  readonly badge?: "Nouveau" | "Édition limitée";
  readonly material: string;
  readonly profile?: "Cherry" | "OEM" | "XDA" | "SA" | "MT3";
  readonly layout?: string;
  readonly compatibility: string;
  readonly includes: readonly string[];
  /**
   * colors : [couleur des touches, couleur des légendes, lueur du champion].
   * mods : couleur des modificateurs d'un jeu. accent : Échap et Entrée prennent la lueur ("escape" : Échap seule).
   */
  readonly art: {
    kind: ArtKind;
    colors: readonly [string, string, string];
    mods?: string;
    accent?: boolean | "escape";
    motif?: ArtMotif;
    label?: string;
  };
  readonly featured?: boolean;
};

export type Region = {
  readonly id: RegionId;
  readonly name: string;
  readonly blurb: string;
  /** Produit phare, ouvert depuis la carte de la région. */
  readonly flagship: string;
};

export const CATEGORIES: readonly { id: ProductCategory; label: string; blurb: string }[] = [
  { id: "sets", label: "Jeux de touches", blurb: "Un clavier complet habillé aux couleurs d’un champion, en 129 touches ISO-FR." },
  { id: "touches-uniques", label: "Touches uniques", blurb: "Une seule touche pour une seule signature : Échap, Entrée ou barre d’espace." },
  { id: "accessoires", label: "Accessoires", blurb: "L’équipement qui va avec : extracteur, tapis, câble, lubrification." }
];

export const REGIONS: readonly Region[] = [
  { id: "ionia", name: "Ionia", blurb: "Magie, équilibre et lames d’acier.", flagship: "renarde-celeste" },
  { id: "zaun", name: "Zaun", blurb: "Chimie, néons et chaos organisé.", flagship: "chaos-neon" },
  { id: "demacia", name: "Demacia", blurb: "Lumière, honneur et bleu royal.", flagship: "lumiere-prismatique" },
  { id: "piltover", name: "Piltover", blurb: "Progrès, laiton et cristaux hextech.", flagship: "entree-hextech" },
  { id: "freljord", name: "Freljord", blurb: "Glace éternelle, légendes et poros.", flagship: "echap-poro" },
  { id: "iles-obscures", name: "Îles obscures", blurb: "Brume spectrale et âmes perdues.", flagship: "lanterne-spectrale" }
];

const MX = "Switches à tige MX (Cherry MX, Gateron, Kailh). Non compatible Topre / Alps.";
const SET_INCLUDES = [
  "129 touches ISO-FR (AZERTY)",
  "Échap, 12 touches de fonction et rangée de chiffres",
  "Entrée ISO, Maj, Ctrl, Alt, Alt Gr et barre d’espace",
  "Flèches et pavé numérique",
  "Sachet de rangement en tissu"
];

export const PRODUCTS: readonly Product[] = [
  {
    slug: "renarde-celeste",
    name: "Set Renarde céleste",
    category: "sets",
    region: "ionia",
    champion: "Ahri",
    tagline: "Ivoire, rose poudré et lueurs violettes, comme un sort de charme.",
    description: [
      "Le Set Renarde céleste s’inspire d’Ahri, la renarde à neuf queues d’Ionia. Les alphas sont ivoire, les modificateurs rose poudré, et les légendes violettes sont injectées en double couche : elles ne s’effacent jamais.",
      "Échap et Entrée portent la lueur violette de ses orbes. Ce sont les deux touches que l’œil trouve en premier."
    ],
    priceCents: 9900,
    badge: "Nouveau",
    material: "PBT double-shot, 1,5 mm",
    profile: "Cherry",
    layout: "ISO-FR (AZERTY), 129 touches",
    compatibility: MX,
    includes: SET_INCLUDES,
    art: { kind: "set", colors: ["#F4ECE6", "#6B3FA0", "#B565F0"], mods: "#E9BACB", accent: true },
    featured: true
  },
  {
    slug: "chaos-neon",
    name: "Set Chaos néon",
    category: "sets",
    region: "zaun",
    champion: "Jinx",
    tagline: "Bleu électrique et rose néon : le désordre organisé de Zaun.",
    description: [
      "Le Set Chaos néon rend hommage à Jinx. Les alphas sont bleu nuit, les modificateurs bleu électrique, Échap et Entrée rose néon, et une dizaine de touches portent de petits graffitis sublimés dans la matière.",
      "Le profil SA, haut et sculpté, donne une frappe sonore et franche. Tirage limité à 500 exemplaires, numérotés sous la barre d’espace."
    ],
    priceCents: 11900,
    badge: "Édition limitée",
    material: "ABS double-shot, 1,5 mm",
    profile: "SA",
    layout: "ISO-FR (AZERTY), 129 touches",
    compatibility: MX,
    includes: SET_INCLUDES,
    art: { kind: "set", colors: ["#1D2B6E", "#F4F1FA", "#FF4FB4"], mods: "#2F86F0", accent: true },
    featured: true
  },
  {
    slug: "vent-acier",
    name: "Set Vent d’acier",
    category: "sets",
    region: "ionia",
    champion: "Yasuo",
    tagline: "Bleu acier et blanc lame, avec un seul trait rouge.",
    description: [
      "Le Set Vent d’acier s’inspire de Yasuo, l’épéiste errant d’Ionia. Bleu acier pour les modificateurs, blanc cassé pour les alphas : un jeu sobre et tranchant.",
      "Une seule touche rouge sombre, l’Échap, rappelle le ruban de son fourreau. Le profil OEM convient à la plupart des claviers du commerce."
    ],
    priceCents: 7900,
    material: "PBT sublimation (dye-sub), 1,4 mm",
    profile: "OEM",
    layout: "ISO-FR (AZERTY), 129 touches",
    compatibility: MX,
    includes: SET_INCLUDES,
    art: { kind: "set", colors: ["#DCE3EA", "#24364F", "#C23B47"], mods: "#4E6A8C", accent: "escape" }
  },
  {
    slug: "lumiere-prismatique",
    name: "Set Lumière prismatique",
    category: "sets",
    region: "demacia",
    champion: "Lux",
    tagline: "Blanc, or et bleu ciel : la lumière de Demacia au bout des doigts.",
    description: [
      "Le Set Lumière prismatique s’inspire de Lux, la dame de lumière de Demacia. Les alphas blancs portent des légendes or, les modificateurs sont bleu ciel.",
      "Le profil XDA est plat et uniforme : toutes les rangées ont la même hauteur, idéal pour réorganiser son clavier à volonté."
    ],
    priceCents: 8900,
    material: "PBT sublimation (dye-sub), 1,4 mm",
    profile: "XDA",
    layout: "ISO-FR (AZERTY), 129 touches",
    compatibility: MX,
    includes: SET_INCLUDES,
    art: { kind: "set", colors: ["#F6F4EE", "#9A7A2E", "#5FB8F2"], mods: "#A3D5F7" }
  },
  {
    slug: "lanterne-spectrale",
    name: "Set Lanterne spectrale",
    category: "sets",
    region: "iles-obscures",
    champion: "Thresh",
    tagline: "Noir d’encre et vert spectral, pour jouer après minuit.",
    description: [
      "Le Set Lanterne spectrale s’inspire de Thresh, le geôlier des Îles obscures. Touches noires, légendes vert spectral, Échap et Entrée couleur de lanterne : dans une pièce sombre, le clavier semble éclairé de l’intérieur.",
      "Le profil MT3, très creusé, donne un toucher marqué : les doigts retrouvent leur place sans regarder."
    ],
    priceCents: 10900,
    material: "ABS double-shot, 1,5 mm",
    profile: "MT3",
    layout: "ISO-FR (AZERTY), 129 touches",
    compatibility: MX,
    includes: SET_INCLUDES,
    art: { kind: "set", colors: ["#171D21", "#5CF2B4", "#2EE6A6"], mods: "#273138", accent: true },
    featured: true
  },
  {
    slug: "pave-faille-temporelle",
    name: "Pavé numérique Faille temporelle",
    category: "sets",
    region: "zaun",
    champion: "Ekko",
    tagline: "Dix-sept touches turquoise pour remonter le temps… ou juste vos calculs.",
    description: [
      "Le pavé Faille temporelle s’inspire d’Ekko, le garçon qui brisa le temps. Turquoise et bleu nuit, il complète un clavier compact ou un pavé séparé.",
      "Il comprend les chiffres, les opérateurs, une Entrée double hauteur et un zéro double largeur. Même matière et même profil que nos jeux Cherry."
    ],
    priceCents: 3400,
    material: "PBT double-shot, 1,5 mm",
    profile: "Cherry",
    layout: "Pavé numérique, 17 touches",
    compatibility: MX,
    includes: ["17 touches de pavé numérique", "Entrée double hauteur et zéro double largeur"],
    art: { kind: "numpad", colors: ["#173246", "#E8F6F3", "#2FE0C8"], accent: true }
  },
  {
    slug: "echap-poro",
    name: "Échap « Poro »",
    category: "touches-uniques",
    region: "freljord",
    champion: "Braum",
    tagline: "Un petit poro niché dans la résine, coulé à la main.",
    description: [
      "Chaque Échap « Poro » est coulée à la main : un petit poro blanc pris dans une résine bleu glacier. Les légères variations de teinte et les rares bulles sont normales, aucune touche n’est identique.",
      "Un clin d’œil à Braum et aux poros du Freljord. Tirage limité, numéroté sous la touche."
    ],
    priceCents: 3900,
    badge: "Édition limitée",
    material: "Résine coulée à la main",
    profile: "Cherry",
    layout: "Touche 1U (Échap)",
    compatibility: MX,
    includes: ["1 touche Échap 1U", "Pochette de protection"],
    art: { kind: "keycap", colors: ["#A8D8EE", "#F7FBFF", "#7FD3F7"], motif: "poro" },
    featured: true
  },
  {
    slug: "entree-hextech",
    name: "Entrée ISO « Hextech »",
    category: "touches-uniques",
    region: "piltover",
    champion: "Jayce",
    tagline: "Une Entrée en L à cœur de cristal bleu, cerclée de laiton.",
    description: [
      "L’Entrée ISO « Hextech » reprend la forme en L des claviers français. Un cristal bleu, moulé dans la résine, est entouré d’un cadre couleur laiton : un hommage au marteau de Jayce et aux ateliers de Piltover.",
      "Elle se pose à la place de l’Entrée d’origine, sans modification du clavier."
    ],
    priceCents: 3600,
    badge: "Nouveau",
    material: "Résine coulée, insert couleur laiton",
    profile: "OEM",
    layout: "Entrée ISO-FR (AZERTY)",
    compatibility: MX,
    includes: ["1 touche Entrée ISO", "Pochette de protection"],
    art: { kind: "keycap", colors: ["#26384F", "#C8AA6E", "#4FC3F7"], motif: "hex" }
  },
  {
    slug: "espace-demacia",
    name: "Barre d’espace « Demacia »",
    category: "touches-uniques",
    region: "demacia",
    champion: "Garen",
    tagline: "Bleu royal et liseré or, large comme un bouclier.",
    description: [
      "La barre d’espace « Demacia » mesure 6,25U, le format le plus courant. Bleu royal, ornée d’un liseré or : une touche qui se tient droite, comme Garen.",
      "Elle est en PBT double-shot : pas de brillance qui s’installe avec le temps."
    ],
    priceCents: 2900,
    material: "PBT double-shot, 1,5 mm",
    profile: "Cherry",
    layout: "Barre d’espace 6,25U",
    compatibility: MX,
    includes: ["1 barre d’espace 6,25U"],
    art: { kind: "spacebar", colors: ["#23408E", "#E6C66E", "#E6C66E"] }
  },
  {
    slug: "echap-ombre",
    name: "Échap aluminium « Ombre »",
    category: "touches-uniques",
    region: "ionia",
    champion: "Zed",
    tagline: "Usinée dans la masse, anodisée noir, un shuriken rouge en son centre.",
    description: [
      "L’Échap « Ombre » est usinée dans un bloc d’aluminium, puis anodisée noir mat. Un shuriken gravé et rempli de rouge rappelle Zed, le maître des ombres.",
      "Nettement plus lourde qu’une touche en plastique, elle change aussi le son de la frappe. Le dessous reste brut, la tranche est chanfreinée."
    ],
    priceCents: 4500,
    material: "Aluminium usiné, anodisé noir",
    profile: "Cherry",
    layout: "Touche 1U (Échap)",
    compatibility: MX,
    includes: ["1 touche Échap 1U en aluminium", "Pochette de protection"],
    art: { kind: "keycap", colors: ["#1C1E25", "#E0303A", "#E0303A"], motif: "blade" }
  },
  {
    slug: "extracteur-hextech",
    name: "Extracteur « Clé hextech »",
    category: "accessoires",
    region: "piltover",
    champion: "Ezreal",
    tagline: "Retirez une touche sans la rayer, comme on ouvre un coffre.",
    description: [
      "L’extracteur « Clé hextech » se glisse sous la touche et la dégage à la verticale, sans marquer les bords. Sa poignée bleue et laiton rappelle les clés des coffres hextech, et l’esprit aventurier d’Ezreal.",
      "Il tient dans la main, se range dans un tiroir et dure des années."
    ],
    priceCents: 1200,
    material: "Fil d’acier, poignée en aluminium",
    compatibility: "Touches à tige MX, tous profils.",
    includes: ["1 extracteur à fil d’acier"],
    art: { kind: "tool", colors: ["#2F5B8C", "#C8AA6E", "#4FC3F7"], accent: true }
  },
  {
    slug: "tapis-givre-eternel",
    name: "Tapis de bureau « Givre éternel »",
    category: "accessoires",
    region: "freljord",
    champion: "Ashe",
    tagline: "90 × 40 cm de glace et de neige, pour viser juste.",
    description: [
      "Le tapis « Givre éternel » s’inspire d’Ashe et des plaines gelées du Freljord. Ses 90 × 40 cm accueillent clavier et souris, sur une surface micro-tissée qui glisse sans à-coups.",
      "La base en caoutchouc de 4 mm ne bouge pas, et les bords cousus ne s’effilochent pas."
    ],
    priceCents: 3900,
    material: "Tissu micro-tissé, base caoutchouc 4 mm",
    compatibility: "Tous claviers et souris, format 90 × 40 cm.",
    includes: ["1 tapis 90 × 40 cm"],
    art: { kind: "mat", colors: ["#CFE6F2", "#1C3553", "#7FD3F7"], label: "90 × 40 cm" }
  },
  {
    slug: "cable-zaun",
    name: "Câble USB-C spiralé « Zaun »",
    category: "accessoires",
    region: "zaun",
    champion: "Viktor",
    tagline: "1,5 m de câble spiralé vert chimique, connecteur aviateur cuivré.",
    description: [
      "Le câble « Zaun » relie le clavier à l’ordinateur en USB-C. Sa gaine vert chimique et son connecteur cuivré évoquent les laboratoires de Viktor.",
      "Le connecteur aviateur à 5 broches se visse et se détache d’un quart de tour. Longueur : 1,5 m une fois tendu."
    ],
    priceCents: 3200,
    material: "Gaine textile, connecteur aviateur couleur cuivre",
    compatibility: "Claviers dotés d’une prise aviateur 5 broches, ordinateurs USB-C.",
    includes: ["1 câble USB-C spiralé 1,5 m"],
    art: { kind: "cable", colors: ["#72CF4F", "#B87333", "#9BFF5C"], accent: true }
  },
  {
    slug: "kit-alchimiste",
    name: "Kit de lubrification « Alchimiste »",
    category: "accessoires",
    region: "zaun",
    champion: "Singed",
    tagline: "Des switches plus doux, sans traîner de nuage toxique derrière vous.",
    description: [
      "Le kit « Alchimiste » contient de quoi lubrifier les ressorts et les tiges de vos switches. Comptez une heure pour un clavier complet, aucune fiole verte n’est nécessaire.",
      "Un clin d’œil à Singed, le chimiste de Zaun. Une notice illustrée en français détaille chaque étape."
    ],
    priceCents: 1900,
    material: "Pinceau, lubrifiant, pince à ressorts",
    compatibility: "Switches à tige MX (Cherry MX, Gateron, Kailh).",
    includes: ["1 pinceau fin", "1 pot de lubrifiant", "1 pince à ressorts", "1 notice en français"],
    art: { kind: "tool", colors: ["#3B4A2A", "#C8AA6E", "#9BFF5C"], motif: "vial" }
  }
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getRegion(id: RegionId): Region {
  const region = REGIONS.find((item) => item.id === id);
  if (!region) throw new Error(`Région inconnue : ${id}`);
  return region;
}

const priceFormatter = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });

export function formatPrice(cents: number): string {
  return priceFormatter.format(cents / 100);
}

export const SHIPPING = { freeFromCents: 8000, flatCents: 490 } as const;
