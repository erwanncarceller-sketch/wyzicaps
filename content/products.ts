export type ProductCategory = "sets" | "touches-uniques" | "accessoires";
export type ArtKind = "set" | "keycap" | "spacebar" | "numpad" | "tool" | "mat" | "cable";

export type Product = {
  readonly slug: string;
  readonly name: string;
  readonly category: ProductCategory;
  readonly collection: string;
  readonly tagline: string;
  readonly description: string[];
  readonly priceCents: number;
  readonly badge?: "Nouveau" | "Édition limitée";
  readonly material: string;
  readonly profile?: "Cherry" | "OEM" | "XDA" | "SA" | "MT3";
  readonly layout?: string;
  readonly compatibility: string;
  readonly includes: readonly string[];
  readonly art: { kind: ArtKind; colors: readonly [string, string, string]; accent?: boolean };
  readonly featured?: boolean;
};

export const CATEGORIES: readonly { id: ProductCategory; label: string; blurb: string }[] = [
  { id: "sets", label: "Jeux de touches", blurb: "Un clavier complet habillé d'un seul coup, en 129 touches ISO-FR." },
  { id: "touches-uniques", label: "Touches uniques", blurb: "Une seule touche pour une seule signature : Échap, Entrée ou barre d'espace." },
  { id: "accessoires", label: "Accessoires", blurb: "L'outillage et le décor qui vont avec : extracteur, tapis, câble, lubrification." }
];

const MX = "Switches à tige MX (Cherry MX, Gateron, Kailh). Non compatible Topre / Alps.";
const SET_INCLUDES = [
  "129 touches ISO-FR (AZERTY)",
  "Échap, 12 touches de fonction et rangée de chiffres",
  "Entrée ISO, Maj, Ctrl, Alt, Alt Gr et barre d'espace",
  "Flèches et pavé numérique",
  "Sachet de rangement en tissu"
];

export const PRODUCTS: readonly Product[] = [
  {
    slug: "brume",
    name: "Set Brume",
    category: "sets",
    collection: "Brume",
    tagline: "Sable et ardoise, avec deux touches Mandarine pour la signature.",
    description: [
      "Le Set Brume habille tout le clavier de tons sable, avec des modificateurs ardoise. Les légendes sont injectées en double couche : elles ne s'effacent pas, même après des années de frappe.",
      "Échap et Entrée sont en Mandarine. C'est le seul point vif du jeu, placé là où l'œil se pose en premier."
    ],
    priceCents: 8900,
    badge: "Nouveau",
    material: "PBT double-shot, 1,5 mm",
    profile: "Cherry",
    layout: "ISO-FR (AZERTY), 129 touches",
    compatibility: MX,
    includes: SET_INCLUDES,
    art: { kind: "set", colors: ["#E6DDCB", "#E6DDCB", "#1F2233"], accent: true },
    featured: true
  },
  {
    slug: "ardoise-nuit",
    name: "Set Ardoise Nuit",
    category: "sets",
    collection: "Ardoise",
    tagline: "Un bleu profond, sobre, qui ne fatigue pas l'œil.",
    description: [
      "Le Set Ardoise Nuit mise sur un bleu-gris soutenu et des légendes claires. Les couleurs sont sublimées dans la matière, donc au toucher la surface reste lisse et uniforme.",
      "Le profil OEM, un peu plus haut en haut du clavier, convient à la plupart des claviers du commerce."
    ],
    priceCents: 6900,
    material: "PBT sublimation (dye-sub), 1,4 mm",
    profile: "OEM",
    layout: "ISO-FR (AZERTY), 129 touches",
    compatibility: MX,
    includes: SET_INCLUDES,
    art: { kind: "set", colors: ["#34456B", "#34456B", "#F7F2E9"] },
    featured: true
  },
  {
    slug: "sauge",
    name: "Set Sauge",
    category: "sets",
    collection: "Sauge",
    tagline: "Un vert doux, presque gris, pour un bureau apaisé.",
    description: [
      "Le Set Sauge associe un vert grisé à des légendes foncées. La teinte est discrète et se marie avec le bois comme avec le blanc.",
      "Le profil XDA est plat et uniforme : toutes les rangées ont la même hauteur, ce qui simplifie les changements de disposition."
    ],
    priceCents: 7500,
    material: "PBT sublimation (dye-sub), 1,4 mm",
    profile: "XDA",
    layout: "ISO-FR (AZERTY), 129 touches",
    compatibility: MX,
    includes: SET_INCLUDES,
    art: { kind: "set", colors: ["#F7F2E9", "#9DB19A", "#1F2233"] }
  },
  {
    slug: "papier",
    name: "Set Papier",
    category: "sets",
    collection: "Papier",
    tagline: "Blanc cassé, profil haut, frappe franche.",
    description: [
      "Le Set Papier reprend la couleur de notre fond de page : un blanc chaud, jamais blanc pur. Il est produit en ABS, plus dense, pour un son plus sourd et une finition légèrement brillante.",
      "Le profil SA est haut et sculpté. Il demande un temps d'adaptation, puis on ne veut plus s'en passer. Tirage limité."
    ],
    priceCents: 11900,
    badge: "Édition limitée",
    material: "ABS double-shot, 1,5 mm",
    profile: "SA",
    layout: "ISO-FR (AZERTY), 129 touches",
    compatibility: MX,
    includes: SET_INCLUDES,
    art: { kind: "set", colors: ["#E6DDCB", "#F7F2E9", "#34456B"] }
  },
  {
    slug: "glacier",
    name: "Set Glacier",
    category: "sets",
    collection: "Glacier",
    tagline: "Un bleu clair et froid, des légendes en ardoise.",
    description: [
      "Le Set Glacier joue sur un bleu pâle, rafraîchissant, avec des légendes ardoise bien lisibles. Les touches de modification sont un ton plus soutenu pour structurer la disposition.",
      "Le profil MT3 est sculpté, avec un dessus creusé bien marqué : les doigts retrouvent leur place sans regarder."
    ],
    priceCents: 9900,
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "MT3",
    layout: "ISO-FR (AZERTY), 129 touches",
    compatibility: MX,
    includes: SET_INCLUDES,
    art: { kind: "set", colors: ["#F7F2E9", "#A9C1D6", "#34456B"] },
    featured: true
  },
  {
    slug: "pave-brume",
    name: "Pavé numérique Brume",
    category: "sets",
    collection: "Brume",
    tagline: "Dix-sept touches pour compléter un clavier compact.",
    description: [
      "Le pavé numérique Brume reprend les couleurs du Set Brume pour un second clavier ou un pavé séparé. Même matière, même profil, même légende.",
      "Il comprend les chiffres, les opérateurs, une Entrée double hauteur et un zéro double largeur."
    ],
    priceCents: 2900,
    material: "PBT double-shot, 1,5 mm",
    profile: "Cherry",
    layout: "Pavé numérique, 17 touches",
    compatibility: MX,
    includes: ["17 touches de pavé numérique", "Entrée double hauteur et zéro double largeur"],
    art: { kind: "numpad", colors: ["#E6DDCB", "#E6DDCB", "#1F2233"], accent: true }
  },
  {
    slug: "echap-mandarine",
    name: "Échap « Mandarine »",
    category: "touches-uniques",
    collection: "Mandarine",
    tagline: "Une goutte de résine orange, coulée à la main.",
    description: [
      "Chaque Échap « Mandarine » est coulée à la main dans un moule en silicone. Les petites variations de teinte et les rares bulles sont normales : aucune touche n'est tout à fait identique à une autre.",
      "Elle apporte un point de couleur unique à un clavier sobre. Tirage limité, numéroté sous la touche."
    ],
    priceCents: 3400,
    badge: "Édition limitée",
    material: "Résine coulée à la main",
    profile: "Cherry",
    layout: "Touche 1U (Échap)",
    compatibility: MX,
    includes: ["1 touche Échap 1U", "Pochette de protection"],
    art: { kind: "keycap", colors: ["#E6DDCB", "#FF6B4A", "#1F2233"], accent: true },
    featured: true
  },
  {
    slug: "entree-sillon",
    name: "Entrée ISO « Sillon »",
    category: "touches-uniques",
    collection: "Sillon",
    tagline: "Une Entrée ISO en résine, striée comme un disque.",
    description: [
      "L'Entrée ISO « Sillon » reprend la forme en L des claviers français. Sa surface porte de fines stries concentriques, moulées dans la résine.",
      "Elle se pose à la place de l'Entrée d'origine, sans modification du clavier."
    ],
    priceCents: 3200,
    material: "Résine coulée à la main",
    profile: "OEM",
    layout: "Entrée ISO-FR (AZERTY)",
    compatibility: MX,
    includes: ["1 touche Entrée ISO", "Pochette de protection"],
    art: { kind: "keycap", colors: ["#E6DDCB", "#34456B", "#F7F2E9"] }
  },
  {
    slug: "espace-dune",
    name: "Barre d'espace « Dune »",
    category: "touches-uniques",
    collection: "Dune",
    tagline: "Une barre d'espace moutarde, large et silencieuse.",
    description: [
      "La barre d'espace « Dune » mesure 6,25U, le format le plus courant. Sa teinte moutarde réchauffe un clavier clair ou foncé.",
      "Elle est en PBT double-shot : pas de brillance qui s'installe avec le temps."
    ],
    priceCents: 2400,
    material: "PBT double-shot, 1,5 mm",
    profile: "Cherry",
    layout: "Barre d'espace 6,25U",
    compatibility: MX,
    includes: ["1 barre d'espace 6,25U"],
    art: { kind: "spacebar", colors: ["#E6DDCB", "#D9A94A", "#1F2233"] }
  },
  {
    slug: "echap-alu-atelier",
    name: "Échap aluminium « Atelier »",
    category: "touches-uniques",
    collection: "Atelier",
    tagline: "Une touche usinée dans la masse, anodisée ardoise.",
    description: [
      "L'Échap « Atelier » est usinée dans un bloc d'aluminium, puis anodisée couleur ardoise. Elle est nettement plus lourde qu'une touche en plastique, ce qui change aussi le son de la frappe.",
      "Le dessous reste brut, la tranche est légèrement chanfreinée."
    ],
    priceCents: 4200,
    badge: "Nouveau",
    material: "Aluminium usiné, anodisé ardoise",
    profile: "Cherry",
    layout: "Touche 1U (Échap)",
    compatibility: MX,
    includes: ["1 touche Échap 1U en aluminium", "Pochette de protection"],
    art: { kind: "keycap", colors: ["#E6DDCB", "#34456B", "#F7F2E9"] }
  },
  {
    slug: "extracteur-acier",
    name: "Extracteur à fil d'acier",
    category: "accessoires",
    collection: "Atelier",
    tagline: "Retirez une touche sans la rayer ni la plier.",
    description: [
      "L'extracteur à fil d'acier se glisse sous la touche et la dégage à la verticale. Il évite de marquer les bords, contrairement à un tournevis.",
      "Il tient dans la main, se range dans un tiroir et dure des années."
    ],
    priceCents: 900,
    material: "Fil d'acier, poignée en plastique",
    compatibility: "Touches à tige MX, tous profils.",
    includes: ["1 extracteur à fil d'acier"],
    art: { kind: "tool", colors: ["#E6DDCB", "#34456B", "#1F2233"], accent: true },
    featured: true
  },
  {
    slug: "tapis-sable",
    name: "Tapis de bureau en feutre Sable",
    category: "accessoires",
    collection: "Sable",
    tagline: "80 × 30 cm de feutre, pour un clavier qui ne glisse pas.",
    description: [
      "Le tapis de bureau Sable mesure 80 × 30 cm. Le feutre de 3 mm amortit la frappe et le bruit des doigts sur le bureau.",
      "Il accueille un clavier et une souris. Un coup de brosse suffit à l'entretenir."
    ],
    priceCents: 3400,
    material: "Feutre de laine, 3 mm",
    compatibility: "Tous claviers et souris, format 80 × 30 cm.",
    includes: ["1 tapis 80 × 30 cm"],
    art: { kind: "mat", colors: ["#F7F2E9", "#E6DDCB", "#34456B"] }
  },
  {
    slug: "cable-spirale-ardoise",
    name: "Câble USB-C spiralé Ardoise",
    category: "accessoires",
    collection: "Ardoise",
    tagline: "1,5 m de câble spiralé, avec connecteur aviateur.",
    description: [
      "Le câble spiralé Ardoise relie le clavier à l'ordinateur en USB-C. Le connecteur aviateur à 5 broches se visse et se détache d'un quart de tour, utile pour transporter le clavier.",
      "Sa longueur est de 1,5 m une fois tendu."
    ],
    priceCents: 2900,
    material: "Gaine textile ardoise, connecteur en métal",
    compatibility: "Claviers dotés d'une prise aviateur 5 broches, ordinateurs USB-C.",
    includes: ["1 câble USB-C spiralé 1,5 m"],
    art: { kind: "cable", colors: ["#E6DDCB", "#34456B", "#1F2233"], accent: true }
  },
  {
    slug: "kit-lubrification",
    name: "Kit de lubrification des switches",
    category: "accessoires",
    collection: "Atelier",
    tagline: "Pour des switches plus doux et moins bruyants.",
    description: [
      "Le kit de lubrification contient de quoi traiter les ressorts et les tiges de vos switches. Comptez une heure pour un clavier complet.",
      "Une notice illustrée en français détaille chaque étape."
    ],
    priceCents: 1800,
    material: "Pinceau, lubrifiant, pince à ressorts",
    compatibility: "Switches à tige MX (Cherry MX, Gateron, Kailh).",
    includes: ["1 pinceau fin", "1 pot de lubrifiant", "1 pince à ressorts", "1 notice en français"],
    art: { kind: "tool", colors: ["#E6DDCB", "#34456B", "#1F2233"] }
  }
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

const priceFormatter = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });

export function formatPrice(cents: number): string {
  return priceFormatter.format(cents / 100);
}

export const SHIPPING = { freeFromCents: 8000, flatCents: 490 } as const;
