export type Universe = "lol" | "valorant";
export type ProductCategory = "sets" | "touches-uniques" | "tableaux";
export type ArtKind = "set" | "keycap" | "spacebar" | "numpad" | "tableau";
export type ArtMotif = "poro" | "hex" | "blade" | "spike" | "arrow" | "chevron";
export type CollectionId =
  | "ionia"
  | "zaun"
  | "demacia"
  | "piltover"
  | "freljord"
  | "iles-obscures"
  | "duellistes"
  | "initiateurs"
  | "controleurs"
  | "sentinelles";

export type ProductPhoto = {
  readonly kind?: "image" | "video";
  readonly src: string;
  readonly label: string;
  readonly width: number;
  readonly height: number;
  /** Image d’aperçu affichée avant lecture et dans la miniature pour une vidéo. */
  readonly poster?: string;
};

export type Product = {
  readonly slug: string;
  readonly name: string;
  readonly universe: Universe;
  readonly category: ProductCategory;
  /** Région de Runeterra (League of Legends) ou rôle d'agent (Valorant). */
  readonly collection: CollectionId;
  /** Champion (identifiant Data Dragon) ou agent Valorant qui inspire le produit, déclaré dans content/fan-art.json. */
  readonly figure: string;
  /** Carte Valorant servant de décor à la fiche. */
  readonly scene?: string;
  readonly tagline: string;
  readonly description: string[];
  readonly priceCents: number;
  readonly badge?: "Nouveau" | "Édition limitée";
  readonly material: string;
  readonly profile?: "Cherry" | "OEM" | "XDA" | "SA" | "MT3";
  /** Disposition des touches, ou format d'un tableau. */
  readonly layout?: string;
  /** Compatibilité des touches, ou accrochage d'un tableau. */
  readonly compatibility: string;
  readonly includes: readonly string[];
  /** Photo réelle du produit (ex. /products/…jpg), affichée à la place de l’illustration SVG. */
  readonly photo?: string;
  /** Galerie complète du produit sur la fiche (vue principale + photos de détail). */
  readonly photos?: readonly ProductPhoto[];
  /**
   * colors : [touches ou cadre, légendes, lueur du personnage].
   * mods : couleur des modificateurs d'un jeu. accent : Échap et Entrée prennent la lueur ("escape" : Échap seule).
   * label : format affiché sous un tableau.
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

export type UniverseInfo = {
  readonly id: Universe;
  readonly name: string;
  readonly route: string;
  readonly tagline: string;
  readonly blurb: string;
  /** Nom d'une collection dans cet univers : région ou rôle. */
  readonly collectionLabel: string;
  readonly figureLabel: string;
};

export type Collection = {
  readonly id: CollectionId;
  readonly universe: Universe;
  readonly name: string;
  readonly blurb: string;
  /** Produit phare, ouvert depuis la carte de la collection. */
  readonly flagship: string;
};

export const UNIVERSES: readonly UniverseInfo[] = [
  {
    id: "lol",
    name: "League of Legends",
    route: "/league-of-legends",
    tagline: "Des touches dignes de la Faille.",
    blurb: "Six régions de Runeterra : jeux de touches, touches artisanales et tableaux inspirés des champions.",
    collectionLabel: "Région",
    figureLabel: "Champion"
  },
  {
    id: "valorant",
    name: "Valorant",
    route: "/valorant",
    tagline: "Des touches taillées pour le clutch.",
    blurb: "Duellistes, initiateurs, contrôleurs et sentinelles : des keycaps inspirées des agents.",
    collectionLabel: "Rôle",
    figureLabel: "Agent"
  }
];

export const CATEGORIES: readonly { id: ProductCategory; label: string; blurb: string }[] = [
  { id: "sets", label: "Jeux de touches", blurb: "Un clavier complet habillé aux couleurs d’un personnage, en 129 touches ISO-FR." },
  { id: "touches-uniques", label: "Touches uniques", blurb: "Une seule touche pour une seule signature : Échap, Entrée ou barre d’espace." },
  { id: "tableaux", label: "Tableaux", blurb: "Les champions de League of Legends au mur : toiles tendues et plaques métal." }
];

export const COLLECTIONS: readonly Collection[] = [
  { id: "ionia", universe: "lol", name: "Ionia", blurb: "Magie, équilibre et lames d’acier.", flagship: "renarde-celeste" },
  { id: "zaun", universe: "lol", name: "Zaun", blurb: "Chimie, néons et chaos organisé.", flagship: "chaos-neon" },
  { id: "demacia", universe: "lol", name: "Demacia", blurb: "Lumière, honneur et bleu royal.", flagship: "lumiere-prismatique" },
  { id: "piltover", universe: "lol", name: "Piltover", blurb: "Progrès, laiton et cristaux hextech.", flagship: "entree-hextech" },
  { id: "freljord", universe: "lol", name: "Freljord", blurb: "Glace éternelle, légendes et poros.", flagship: "echap-poro" },
  { id: "iles-obscures", universe: "lol", name: "Îles obscures", blurb: "Brume spectrale et âmes perdues.", flagship: "lanterne-spectrale" },
  { id: "duellistes", universe: "valorant", name: "Duellistes", blurb: "Ouvrir le site et prendre les duels.", flagship: "set-vent-arriere" },
  { id: "initiateurs", universe: "valorant", name: "Initiateurs", blurb: "Préparer le terrain, révéler l’adversaire.", flagship: "entree-recon" },
  { id: "controleurs", universe: "valorant", name: "Contrôleurs", blurb: "Couper les lignes de vue, dicter le tempo.", flagship: "set-paranoia" },
  { id: "sentinelles", universe: "valorant", name: "Sentinelles", blurb: "Tenir la position, protéger l’équipe.", flagship: "set-jade" }
];

const MX = "Switches à tige MX (Cherry MX, Gateron, Kailh). Non compatible Topre / Alps.";
const SET_INCLUDES = [
  "129 touches ISO-FR (AZERTY)",
  "Échap, 12 touches de fonction et rangée de chiffres",
  "Entrée ISO, Maj, Ctrl, Alt, Alt Gr et barre d’espace",
  "Flèches et pavé numérique",
  "Sachet de rangement en tissu"
];
const CANVAS = "Toile coton 380 g/m² sur châssis en pin, 2 cm";
const METAL = "Plaque d’aluminium 1 mm, impression haute définition";
const CANVAS_HANGING = "Prêt à accrocher : crochets et chevilles fournis.";
const METAL_HANGING = "Fixation magnétique adhésive, sans perçage.";
const CANVAS_INCLUDES = ["1 toile tendue sur châssis", "2 crochets et chevilles", "1 certificat d’édition"];
const METAL_INCLUDES = ["1 plaque métal", "1 support magnétique adhésif", "1 certificat d’édition"];

export const PRODUCTS: readonly Product[] = [
  // League of Legends : jeux de touches
  {
    slug: "faux-des-ombres",
    name: "Set Kayn · Faucheur de l’ombre",
    universe: "lol",
    category: "sets",
    collection: "ionia",
    figure: "Kayn",
    tagline: "Blanc glacier, bleu nuit et touches illustrées aux couleurs de Kayn et Rhaast.",
    description: [
      "Le Set Kayn · Faucheur de l’ombre habille tout le clavier autour du disciple de l’Ordre de l’Ombre. Alphas blanc cassé, accents bleu ardoise marqués « KAYN » et « League of Legends », et touches illustrées pour ses sorts, ses sorts d’invocateur et la barre d’espace.",
      "Les légendes et visuels sont sublimés en PBT épais : les couleurs rouge darkin et bleu d’ombre restent nettes, même après des centaines de parties en jungle."
    ],
    priceCents: 7900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "ISO-FR / ANSI, 129 touches",
    compatibility: MX,
    includes: SET_INCLUDES,
    photo: "/products/faux-des-ombres.webp",
    photos: [
      { src: "/products/faux-des-ombres.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/faux-des-ombres-details.webp", label: "Détail des 14 touches", width: 794, height: 794 },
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
    collection: "iles-obscures",
    figure: "Veigar",
    tagline: "Indigo profond, violet arcane et touches illustrées aux couleurs de Veigar.",
    description: [
      "Le Set Veigar · Seigneur du mal plonge le clavier dans la magie noire du plus redoutable des Yordles. Touches indigo et violet profond, modificateurs anthracite, Retour arrière doré « League of Legends » et touches illustrées pour ses sorts, ses sorts d’invocateur et la barre d’espace.",
      "Les légendes et visuels sont sublimés en PBT épais : les éclats violets et bleus arcanes restent nets, partie après partie, jusqu’au millième effet cumulé."
    ],
    priceCents: 7900,
    badge: "Nouveau",
    material: "PBT sublimation (dye-sub), 1,5 mm",
    profile: "OEM",
    layout: "ISO-FR / ANSI, 129 touches",
    compatibility: MX,
    includes: SET_INCLUDES,
    photo: "/products/seigneur-du-mal.webp",
    photos: [
      { src: "/products/seigneur-du-mal.webp", label: "Clavier complet", width: 1024, height: 768 },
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
    art: { kind: "set", colors: ["#2B2A4A", "#9AC8FF", "#9B5CF6"], mods: "#6B3FA0", accent: true },
    featured: true
  },
  {
    slug: "renarde-celeste",
    name: "Set Ahri · Renarde céleste",
    universe: "lol",
    category: "sets",
    collection: "ionia",
    figure: "Ahri",
    tagline: "Ivoire crème, accents dorés et 14 touches illustrées aux couleurs d’Ahri.",
    description: [
      "Le Set Ahri · Renarde céleste habille tout le clavier autour de la renarde à neuf queues d’Ionia. Châssis et alphas ivoire crème, touches « AHRI » et « League of Legends » en rouge corail, et 14 touches illustrées pour ses sorts, ses sorts d’invocateur et la barre d’espace.",
      "Les légendes et visuels sont sublimés en PBT épais : les éclats bleus de ses orbes et le rose de son charme restent nets partie après partie."
    ],
    priceCents: 9900,
    badge: "Nouveau",
    material: "PBT double-shot, 1,5 mm",
    profile: "Cherry",
    layout: "ISO-FR (AZERTY), 129 touches",
    compatibility: MX,
    includes: SET_INCLUDES,
    photo: "/products/renarde-celeste.webp",
    photos: [
      { src: "/products/renarde-celeste.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/renarde-celeste-details.webp", label: "Détail des 14 touches", width: 794, height: 782 }
    ],
    art: { kind: "set", colors: ["#F4ECE6", "#6B3FA0", "#B565F0"], mods: "#E9BACB", accent: true },
    featured: true
  },
  {
    slug: "chaos-neon",
    name: "Set Jinx · Chaos néon",
    universe: "lol",
    category: "sets",
    collection: "zaun",
    figure: "Jinx",
    tagline: "Bleu nuit, rose néon et 12 touches illustrées aux couleurs de Jinx.",
    description: [
      "Le Set Jinx · Chaos néon rend hommage à la gâchette folle de Zaun. Alphas bleu nuit, flèches et accents rose néon, Retour arrière bleu « League of Legends » et 12 touches illustrées pour ses sorts, ses portraits et sa barre d’espace dédiée.",
      "Les légendes et visuels sont sublimés en PBT épais : les contrastes bleu électrique et rose néon restent éclatants, même après des centaines de parties."
    ],
    priceCents: 11900,
    badge: "Édition limitée",
    material: "ABS double-shot, 1,5 mm",
    profile: "SA",
    layout: "ISO-FR (AZERTY), 129 touches",
    compatibility: MX,
    includes: SET_INCLUDES,
    photo: "/products/chaos-neon.webp",
    photos: [
      { src: "/products/chaos-neon.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/chaos-neon-details.webp", label: "Détail des 12 touches", width: 794, height: 794 }
    ],
    art: { kind: "set", colors: ["#1D2B6E", "#F4F1FA", "#FF4FB4"], mods: "#2F86F0", accent: true },
    featured: true
  },
  {
    slug: "vent-acier",
    name: "Set Vent d’acier",
    universe: "lol",
    category: "sets",
    collection: "ionia",
    figure: "Yasuo",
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
    universe: "lol",
    category: "sets",
    collection: "demacia",
    figure: "Lux",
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
    universe: "lol",
    category: "sets",
    collection: "iles-obscures",
    figure: "Thresh",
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
    art: { kind: "set", colors: ["#171D21", "#5CF2B4", "#2EE6A6"], mods: "#273138", accent: true }
  },
  {
    slug: "pave-faille-temporelle",
    name: "Pavé numérique Faille temporelle",
    universe: "lol",
    category: "sets",
    collection: "zaun",
    figure: "Ekko",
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
  // League of Legends : touches uniques
  {
    slug: "echap-poro",
    name: "Échap « Poro »",
    universe: "lol",
    category: "touches-uniques",
    collection: "freljord",
    figure: "Braum",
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
    universe: "lol",
    category: "touches-uniques",
    collection: "piltover",
    figure: "Jayce",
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
    universe: "lol",
    category: "touches-uniques",
    collection: "demacia",
    figure: "Garen",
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
    universe: "lol",
    category: "touches-uniques",
    collection: "ionia",
    figure: "Zed",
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
  // League of Legends : tableaux
  {
    slug: "tableau-renarde-neuf-queues",
    name: "Tableau « La renarde à neuf queues »",
    universe: "lol",
    category: "tableaux",
    collection: "ionia",
    figure: "Ahri",
    tagline: "Ahri et ses orbes bleus, sur une toile tendue de 90 × 53 cm.",
    description: [
      "Le tableau « La renarde à neuf queues » reproduit l’illustration d’Ahri, la renarde d’Ionia, sur une toile de coton tendue sur châssis. Les bleus de ses orbes et le rouge de sa tenue gardent toute leur profondeur.",
      "Il arrive prêt à accrocher, avec ses crochets et ses chevilles."
    ],
    priceCents: 8900,
    badge: "Nouveau",
    material: CANVAS,
    layout: "90 × 53 cm, paysage",
    compatibility: CANVAS_HANGING,
    includes: CANVAS_INCLUDES,
    art: { kind: "tableau", colors: ["#1B1E24", "#C8AA6E", "#B565F0"], label: "Toile 90 × 53 cm" },
    featured: true
  },
  {
    slug: "tableau-chaos-zaun",
    name: "Tableau « Chaos à Zaun »",
    universe: "lol",
    category: "tableaux",
    collection: "zaun",
    figure: "Jinx",
    tagline: "Jinx sur plaque métal 60 × 35 cm : couleurs éclatantes, aucun clou nécessaire.",
    description: [
      "Le tableau « Chaos à Zaun » imprime l’illustration de Jinx sur une plaque d’aluminium. Le métal fait ressortir le bleu de ses tresses et le rose de ses explosions.",
      "La fixation magnétique se colle au mur sans perçage, et la plaque se change en un geste."
    ],
    priceCents: 6900,
    material: METAL,
    layout: "60 × 35 cm, paysage",
    compatibility: METAL_HANGING,
    includes: METAL_INCLUDES,
    art: { kind: "tableau", colors: ["#A9B0B8", "#C8AA6E", "#FF4FB4"], label: "Plaque métal 60 × 35 cm" }
  },
  {
    slug: "tableau-geolier",
    name: "Tableau « Le geôlier »",
    universe: "lol",
    category: "tableaux",
    collection: "iles-obscures",
    figure: "Thresh",
    tagline: "Thresh et sa lanterne, sur une grande toile de 90 × 53 cm.",
    description: [
      "Le tableau « Le geôlier » reproduit l’illustration de Thresh, le gardien des Îles obscures, sur une toile de coton tendue sur châssis. Les verts spectraux restent lumineux, même dans une pièce sombre.",
      "Il arrive prêt à accrocher, avec ses crochets et ses chevilles."
    ],
    priceCents: 8900,
    material: CANVAS,
    layout: "90 × 53 cm, paysage",
    compatibility: CANVAS_HANGING,
    includes: CANVAS_INCLUDES,
    art: { kind: "tableau", colors: ["#1B1E24", "#C8AA6E", "#2EE6A6"], label: "Toile 90 × 53 cm" }
  },
  {
    slug: "tableau-dame-lumiere",
    name: "Tableau « La dame de lumière »",
    universe: "lol",
    category: "tableaux",
    collection: "demacia",
    figure: "Lux",
    tagline: "Lux sur une toile de 60 × 35 cm, pour un coin bureau lumineux.",
    description: [
      "Le tableau « La dame de lumière » reproduit l’illustration de Lux, la mage de Demacia, sur une toile de coton tendue sur châssis.",
      "Son format de 60 × 35 cm trouve sa place au-dessus d’un bureau, juste derrière l’écran."
    ],
    priceCents: 5900,
    material: CANVAS,
    layout: "60 × 35 cm, paysage",
    compatibility: CANVAS_HANGING,
    includes: CANVAS_INCLUDES,
    art: { kind: "tableau", colors: ["#1B1E24", "#C8AA6E", "#5FB8F2"], label: "Toile 60 × 35 cm" }
  },
  {
    slug: "tableau-epeiste-errant",
    name: "Tableau « L’épéiste errant »",
    universe: "lol",
    category: "tableaux",
    collection: "ionia",
    figure: "Yasuo",
    tagline: "Yasuo sur plaque métal 60 × 35 cm, le vent en plus.",
    description: [
      "Le tableau « L’épéiste errant » imprime l’illustration de Yasuo sur une plaque d’aluminium. Le métal donne de l’éclat à l’acier de sa lame.",
      "La fixation magnétique se colle au mur sans perçage."
    ],
    priceCents: 6900,
    material: METAL,
    layout: "60 × 35 cm, paysage",
    compatibility: METAL_HANGING,
    includes: METAL_INCLUDES,
    art: { kind: "tableau", colors: ["#A9B0B8", "#C8AA6E", "#C23B47"], label: "Plaque métal 60 × 35 cm" }
  },
  // Valorant : jeux de touches
  {
    slug: "set-vent-arriere",
    name: "Set Jett · Vent arrière",
    universe: "valorant",
    category: "sets",
    collection: "duellistes",
    figure: "Jett",
    scene: "Breeze",
    tagline: "Blanc nuage, turquoise éclatant et 14 touches illustrées aux couleurs de Jett.",
    description: [
      "Le Set Jett · Vent arrière habille le clavier autour de la duelliste la plus rapide de Valorant. Alphas blanc nuage, accents turquoise marqués « VALORANT » et « WATCH THIS », et 14 touches illustrées avec ses capacités, ses armes, son chibi et sa barre d’espace dédiée.",
      "Les légendes et visuels sont sublimés en PBT épais : le blanc et le cyan glacier restent nets, manche après manche, jusqu’au clutch."
    ],
    priceCents: 9900,
    badge: "Nouveau",
    material: "PBT double-shot, 1,5 mm",
    profile: "Cherry",
    layout: "ISO-FR (AZERTY), 129 touches",
    compatibility: MX,
    includes: SET_INCLUDES,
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
    art: { kind: "set", colors: ["#F2F6F8", "#1D3B57", "#6FE3F5"], mods: "#9CC6DC", accent: true },
    featured: true
  },
  {
    slug: "set-imperatrice",
    name: "Set Reyna · Impératrice",
    universe: "valorant",
    category: "sets",
    collection: "duellistes",
    figure: "Reyna",
    scene: "Split",
    tagline: "Blanc pur, magenta profond et 14 touches illustrées aux couleurs de Reyna.",
    description: [
      "Le Set Reyna · Impératrice habille le clavier autour de la duelliste mexicaine de Valorant. Alphas blanc pur, accents magenta marqués « VALORANT », « REYNA » et « THE HUNT BEGINS », et 14 touches illustrées avec ses capacités, ses armes, son chibi et sa barre d’espace dédiée.",
      "Les légendes et visuels sont sublimés en PBT épais : les teintes prune et rose orchidée restent nettes, duel après duel."
    ],
    priceCents: 11900,
    badge: "Édition limitée",
    material: "ABS double-shot, 1,5 mm",
    profile: "SA",
    layout: "ISO-FR (AZERTY), 129 touches",
    compatibility: MX,
    includes: SET_INCLUDES,
    photo: "/products/set-imperatrice.webp",
    photos: [
      { src: "/products/set-imperatrice.webp", label: "Clavier complet", width: 1024, height: 768 },
      { src: "/products/set-imperatrice-details.webp", label: "Détail des 14 touches", width: 794, height: 445 }
    ],
    art: { kind: "set", colors: ["#2A1638", "#F3B8F0", "#E04FD6"], mods: "#4A2160", accent: true },
    featured: true
  },
  {
    slug: "set-mains-brulantes",
    name: "Set Mains brûlantes",
    universe: "valorant",
    category: "sets",
    collection: "duellistes",
    figure: "Phoenix",
    scene: "Bind",
    tagline: "Orange braise et noir de suie : de quoi faire chauffer le clavier.",
    description: [
      "Le Set Mains brûlantes s’inspire de Phoenix, le duelliste londonien qui manie le feu. Alphas noir de suie, modificateurs anthracite, légendes orange braise.",
      "Échap et Entrée flamboient en orange. Le profil OEM convient à la plupart des claviers du commerce."
    ],
    priceCents: 8900,
    material: "PBT double-shot, 1,5 mm",
    profile: "OEM",
    layout: "ISO-FR (AZERTY), 129 touches",
    compatibility: MX,
    includes: SET_INCLUDES,
    art: { kind: "set", colors: ["#1E1C1B", "#FF8A3D", "#FF7A2F"], mods: "#3A3532", accent: true }
  },
  {
    slug: "set-jade",
    name: "Set Jade",
    universe: "valorant",
    category: "sets",
    collection: "sentinelles",
    figure: "Sage",
    scene: "Haven",
    tagline: "Jade et blanc porcelaine, pour une frappe apaisée.",
    description: [
      "Le Set Jade s’inspire de Sage, la sentinelle chinoise qui soigne et protège. Alphas blanc porcelaine, modificateurs jade, légendes vert profond.",
      "Échap et Entrée brillent d’un jade lumineux. Le profil XDA, plat et uniforme, permet de réorganiser son clavier sans perdre ses repères."
    ],
    priceCents: 9500,
    material: "PBT sublimation (dye-sub), 1,4 mm",
    profile: "XDA",
    layout: "ISO-FR (AZERTY), 129 touches",
    compatibility: MX,
    includes: SET_INCLUDES,
    art: { kind: "set", colors: ["#F1F4EF", "#1F5148", "#3FD9B0"], mods: "#A7D8C6", accent: true }
  },
  {
    slug: "set-paranoia",
    name: "Set Paranoïa",
    universe: "valorant",
    category: "sets",
    collection: "controleurs",
    figure: "Omen",
    scene: "Abyss",
    tagline: "Indigo et violet d’ombre : le clavier qui sème le doute.",
    description: [
      "Le Set Paranoïa s’inspire d’Omen, le contrôleur qui se déplace dans l’ombre. Alphas indigo, modificateurs noir bleuté, légendes lavande.",
      "Le profil MT3, très creusé, donne un toucher marqué pour jouer à l’aveugle."
    ],
    priceCents: 10900,
    material: "ABS double-shot, 1,5 mm",
    profile: "MT3",
    layout: "ISO-FR (AZERTY), 129 touches",
    compatibility: MX,
    includes: SET_INCLUDES,
    art: { kind: "set", colors: ["#1B1838", "#B9A8FF", "#7B5CFF"], mods: "#111024", accent: true },
    featured: true
  },
  {
    slug: "set-venin",
    name: "Set Venin",
    universe: "valorant",
    category: "sets",
    collection: "controleurs",
    figure: "Viper",
    scene: "Lotus",
    tagline: "Noir mat et vert toxique, à manier avec précaution.",
    description: [
      "Le Set Venin s’inspire de Viper, la chimiste américaine qui empoisonne le terrain. Alphas noir mat, modificateurs vert sombre, légendes vert toxique.",
      "Échap et Entrée virent au vert acide. Le profil Cherry, bas et régulier, reste discret au quotidien."
    ],
    priceCents: 8900,
    material: "PBT double-shot, 1,5 mm",
    profile: "Cherry",
    layout: "ISO-FR (AZERTY), 129 touches",
    compatibility: MX,
    includes: SET_INCLUDES,
    art: { kind: "set", colors: ["#151A16", "#6BFF8E", "#3EE86F"], mods: "#1F3A2A", accent: true }
  },
  // Valorant : touches uniques
  {
    slug: "echap-spike",
    name: "Échap « Spike »",
    universe: "valorant",
    category: "touches-uniques",
    collection: "duellistes",
    figure: "Raze",
    scene: "Fracture",
    tagline: "Le Spike en résine, cœur rouge allumé, coulé à la main.",
    description: [
      "L’Échap « Spike » reproduit la bombe de Valorant dans une résine coulée à la main, avec un cœur rouge qui semble prêt à exploser. Un clin d’œil à Raze, la duelliste brésilienne qui adore les explosions.",
      "Chaque pièce est unique : les petites variations de teinte sont normales. Tirage limité, numéroté sous la touche."
    ],
    priceCents: 3900,
    badge: "Édition limitée",
    material: "Résine coulée à la main",
    profile: "Cherry",
    layout: "Touche 1U (Échap)",
    compatibility: MX,
    includes: ["1 touche Échap 1U", "Pochette de protection"],
    art: { kind: "keycap", colors: ["#2A2F36", "#ECE8E1", "#FF4655"], motif: "spike" },
    featured: true
  },
  {
    slug: "entree-recon",
    name: "Entrée ISO « Recon »",
    universe: "valorant",
    category: "touches-uniques",
    collection: "initiateurs",
    figure: "Sova",
    scene: "Icebox",
    tagline: "Une flèche de reconnaissance gravée dans une Entrée bleu arctique.",
    description: [
      "L’Entrée ISO « Recon » reprend la forme en L des claviers français. Une flèche de reconnaissance et son onde sonar, inspirées de Sova, l’initiateur russe, sont gravées puis remplies de bleu.",
      "Elle se pose à la place de l’Entrée d’origine, sans modification du clavier."
    ],
    priceCents: 3600,
    badge: "Nouveau",
    material: "Résine coulée, gravure remplie à la main",
    profile: "OEM",
    layout: "Entrée ISO-FR (AZERTY)",
    compatibility: MX,
    includes: ["1 touche Entrée ISO", "Pochette de protection"],
    art: { kind: "keycap", colors: ["#22344F", "#ECE8E1", "#5CC8FF"], motif: "arrow" }
  },
  {
    slug: "espace-protocole",
    name: "Barre d’espace « Protocole »",
    universe: "valorant",
    category: "touches-uniques",
    collection: "controleurs",
    figure: "Brimstone",
    scene: "Ascent",
    tagline: "Rouge protocole et chevrons blancs, pour mener l’équipe.",
    description: [
      "La barre d’espace « Protocole » mesure 6,25U. Rouge vif, marquée de chevrons blancs, elle rappelle les insignes de Brimstone, le chef du protocole Valorant.",
      "Elle est en PBT double-shot : pas de brillance qui s’installe avec le temps."
    ],
    priceCents: 2900,
    material: "PBT double-shot, 1,5 mm",
    profile: "Cherry",
    layout: "Barre d’espace 6,25U",
    compatibility: MX,
    includes: ["1 barre d’espace 6,25U"],
    art: { kind: "spacebar", colors: ["#D83A48", "#ECE8E1", "#FF4655"], motif: "chevron" }
  }
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getUniverse(id: Universe): UniverseInfo {
  const universe = UNIVERSES.find((item) => item.id === id);
  if (!universe) throw new Error(`Univers inconnu : ${id}`);
  return universe;
}

export function getCollection(id: CollectionId): Collection {
  const collection = COLLECTIONS.find((item) => item.id === id);
  if (!collection) throw new Error(`Collection inconnue : ${id}`);
  return collection;
}

export function productsOf(universe: Universe): readonly Product[] {
  return PRODUCTS.filter((product) => product.universe === universe);
}

const priceFormatter = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });

export function formatPrice(cents: number): string {
  return priceFormatter.format(cents / 100);
}

export const SHIPPING = { freeFromCents: 8000, flatCents: 490 } as const;
