export type ProductCopy = {
  readonly name: string;
  readonly tagline: string;
  readonly description: readonly string[];
};

export const PRODUCT_TRANSLATIONS: Readonly<Record<string, { readonly en: ProductCopy; readonly de: ProductCopy }>> = {
  "faux-des-ombres": {
    en: {
      name: "Kayn Set · The Shadow Reaper",
      tagline: "Glacier white, midnight blue, and custom illustrated keycaps for Kayn & Rhaast (12, 14, or 30-key packs).",
      description: [
        "The Kayn Set · The Shadow Reaper dresses your keyboard around the disciple of the Order of Shadows. Off-white alphas, slate-blue accents stamped “KAYN” and “League of Legends,” and illustrated keycaps for his abilities, Summoner Spells, and panoramic spacebar.",
        "Legends and artwork are dye-sublimated onto thick 1.5 mm PBT so Darkin crimson and shadow blue stay razor-sharp through hundreds of jungle games.",
      ],
    },
    de: {
      name: "Kayn Set · Schatten-Sensenmann",
      tagline: "Gletscherweiß, Mitternachtsblau und illustrierte Keycaps im Design von Kayn & Rhaast (12-, 14- oder 30-Tasten-Packs).",
      description: [
        "Das Kayn Set · Schatten-Sensenmann kleidet deine Tastatur rund um den Schüler des Schattenordens ein. Gebrochen weiße Alphas, schieferblaue Akzente mit „KAYN“ und „League of Legends“ sowie illustrierte Tasten für Fähigkeiten, Beschwörerzauber und Leertaste.",
        "Legenden und Motive sind in dickes PBT sublimiert, damit Darkin-Karminrot und Schattenblau selbst nach hunderten Jungle-Matches gestochen scharf bleiben.",
      ],
    },
  },
  "seigneur-du-mal": {
    en: {
      name: "Veigar Set · Tiny Master of Evil",
      tagline: "Deep indigo, arcane violet, and custom illustrated keycaps for Veigar.",
      description: [
        "The Veigar Set · Tiny Master of Evil plunges your board into the dark sorcery of Runeterra’s deadliest Yordle. Deep indigo and violet keys, charcoal modifiers, a gold “League of Legends” Backspace, and illustrated spells through the spacebar.",
        "Dye-sublimated into thick PBT so arcane violet and electric blue bursts stay crisp game after game until your thousandth stack.",
      ],
    },
    de: {
      name: "Veigar Set · Meister des Bösen",
      tagline: "Tiefes Indigo, Arkan-Violett und illustrierte Keycaps im Design von Veigar.",
      description: [
        "Das Veigar Set · Meister des Bösen taucht deine Tastatur in die dunkle Magie des mächtigsten Yordles ein. Tiefes Indigo und Violett, anthrazitfarbene Modifikatoren, eine goldene „League of Legends“-Rücktaste und illustrierte Zauber bis zur Leertaste.",
        "In dickem PBT sublimiert, damit violette und arkane Akzente bis zum tausendsten Stack brillant bleiben.",
      ],
    },
  },
  "renarde-celeste": {
    en: {
      name: "Ahri Set · Nine-Tailed Fox",
      tagline: "Cream ivory, gold accents, and illustrated Ahri keycaps (12, 14, or 30-key packs).",
      description: [
        "The Ahri Set · Nine-Tailed Fox celebrates Ionia’s Vastayan mage. Cream-ivory alphas, signature “AHRI” and “League of Legends” keycaps, plus illustrated ability icons, Summoner Spells, and panoramic spacebar.",
        "Sublimated into thick PBT so the cool blue of her Orb of Deception and bright rose of her Charm stay vivid match after match.",
      ],
    },
    de: {
      name: "Ahri Set · Neunschwänzige Füchsin",
      tagline: "Creme-Elfenbein, goldene Akzente und illustrierte Ahri-Keycaps (12-, 14- oder 30-Tasten-Packs).",
      description: [
        "Das Ahri Set · Neunschwänzige Füchsin bringt die ionische Magierin auf dein Board. Cremeweiße Alphas, „AHRI“- und „League of Legends“-Tasten sowie illustrierte Fähigkeiten, Beschwörerzauber und Leertaste.",
        "Hochwertig auf dickem PBT sublimiert, damit das Leuchten ihrer Kugel und das Rosa ihres Charm dauerhaft klar bleiben.",
      ],
    },
  },
  "chaos-neon": {
    en: {
      name: "Jinx Set · Neon Chaos",
      tagline: "Midnight navy, neon pink, and illustrated Jinx keycaps (12, 14, or 30-key packs).",
      description: [
        "The Jinx Set · Neon Chaos pays tribute to Zaun’s loose cannon. Midnight navy accents, hot-pink chaos highlights, “League of Legends” Backspace, and custom illustrated keycaps for her rockets, portraits, and panoramic spacebar.",
        "Built in thick dye-sub keycaps so electric blue and neon pink contrasts keep popping game after game.",
      ],
    },
    de: {
      name: "Jinx Set · Neon-Chaos",
      tagline: "Nachtblau, Neonpink und illustrierte Jinx-Keycaps (12-, 14- oder 30-Tasten-Packs).",
      description: [
        "Das Jinx Set · Neon-Chaos feiert Zhauns unberechenbare Schützin. Nachtblaue Akzente, knalliges Neonpink, eine „League of Legends“-Rücktaste sowie illustrierte Tasten für ihre Fähigkeiten und die Leertaste.",
        "Dickwandig sublimiert für maximale Farbintensität bei elektrischem Blau und Neonpink – Runde für Runde.",
      ],
    },
  },
  "l-incorruptible": {
    en: {
      name: "Zaahen Set · The Unbroken",
      tagline: "Burgundy red, charcoal frame, gold “ZAAHEN” badge, and illustrated keycaps.",
      description: [
        "The Zaahen Set · The Unbroken outfits your keyboard in the colors of Ionia’s Darkin warrior. Deep burgundy keys, charcoal modifiers, a gold “ZAAHEN” accent, gold “League of Legends” Enter key, and custom ability art down to the spacebar.",
        "Sublimated into thick 1.5 mm PBT so every gold detail and dark crimson highlight stays crisp.",
      ],
    },
    de: {
      name: "Zaahen Set · Der Unbeugsame",
      tagline: "Burgunderrot, Anthrazit-Rahmen, goldene „ZAAHEN“-Plakette und illustrierte Keycaps.",
      description: [
        "Das Zaahen Set · Der Unbeugsame gestaltet deine Tastatur in den Farben des Darkin-Kriegers aus Ionia. Tiefes Burgunderrot, anthrazitfarbene Modifikatoren, goldene „ZAAHEN“-Taste, „League of Legends“-Rücktaste und illustrierte Fähigkeiten bis zur Leertaste.",
        "In 1,5 mm starkem PBT sublimiert für dauerhaft scharfe Kontraste.",
      ],
    },
  },
  "lame-wuju": {
    en: {
      name: "Master Yi Set · Wuju Blade",
      tagline: "Glacier white, matte black chassis, and emerald Wuju keycaps (12, 14, or 30-key packs).",
      description: [
        "The Master Yi Set · Wuju Blade pairs crisp white alphas with a matte black chassis, gold-trimmed “League of Legends” Backspace, LoL emblem, and custom emerald keycaps for his Wuju abilities, Smite, Flash, Recall, and spacebar.",
        "OEM-profile 1.5 mm dye-sub PBT built for fast, snappy keystrokes in the jungle.",
      ],
    },
    de: {
      name: "Master Yi Set · Wuju-Klinge",
      tagline: "Gletscherweiß, mattschwarzes Gehäuse und smaragdgrüne Wuju-Keycaps (12-, 14- oder 30-Tasten-Packs).",
      description: [
        "Das Master Yi Set · Wuju-Klinge kombiniert reinweiße Alphas mit einem mattschwarzen Chassis, der „League of Legends“-Rücktaste, dem LoL-Logo sowie illustrierten Tasten für seine Fähigkeiten, Smite, Flash, Recall und Leertaste.",
        "Sublimiertes 1,5-mm-PBT im OEM-Profil für schnellen, präzisen Anschlag im Jungle.",
      ],
    },
  },
  "roi-dechu": {
    en: {
      name: "Viego Set · The Ruined King",
      tagline: "Crisp white, matte black chassis, “VIEGO” Enter key, and Ruination spells (12, 14, or 30-key packs).",
      description: [
        "The Viego Set · The Ruined King blends clean white alphas with a matte black chassis, spectral-teal “VIEGO” Enter key, “League of Legends” Backspace, and custom illustrated keycaps for his Ruination abilities, Smite, Flash, Recall, and spacebar.",
        "Sublimated into 1.5 mm OEM-profile PBT to preserve sharp Black Mist teal contrasts match after match.",
      ],
    },
    de: {
      name: "Viego Set · Der Gestürzte König",
      tagline: "Reinweiß, mattschwarzes Gehäuse, „VIEGO“-Enter-Taste und Ruin-Zauber (12-, 14- oder 30-Tasten-Packs).",
      description: [
        "Das Viego Set · Der Gestürzte König vereint reinweiße Alphas mit mattschwarzem Gehäuse, spektralgrüner „VIEGO“-Enter-Taste, „League of Legends“-Rücktaste und illustrierten Tasten für seine Fähigkeiten, Smite, Flash, Recall und Leertaste.",
        "In 1,5 mm starkem PBT (OEM-Profil) sublimiert für dauerhaft klare Türkis-Kontraste.",
      ],
    },
  },
  "main-de-noxus": {
    en: {
      name: "Darius Set · Hand of Noxus",
      tagline: "Glacier white, matte black chassis, “DARIUS” Enter key, and Noxian axe art (12 or 14-key packs).",
      description: [
        "The Darius Set · Hand of Noxus pairs clean white alphas with a matte black chassis, a “DARIUS” Enter key, “League of Legends” Backspace, LoL logo, and illustrated keycaps for his abilities, Ghost, Flash, Recall, and spacebar.",
        "Sublimated into 1.5 mm OEM-profile PBT for a solid, commanding feel lane after lane.",
      ],
    },
    de: {
      name: "Darius Set · Hand von Noxus",
      tagline: "Gletscherweiß, mattschwarzes Gehäuse, „DARIUS“-Enter-Taste und noxianische Axt (12- oder 14-Tasten-Packs).",
      description: [
        "Das Darius Set · Hand von Noxus verbindet weiße Alphas mit einem mattschwarzen Chassis, der „DARIUS“-Enter-Taste, „League of Legends“-Rücktaste und illustrierten Tasten für seine Fähigkeiten, Geist, Flash, Recall und Leertaste.",
        "Aus 1,5 mm dickem PBT im OEM-Profil für ein direktes, robustes Tippgefühl.",
      ],
    },
  },
  "ombre-rebelle": {
    en: {
      name: "Akali Set · Rogue Assassin",
      tagline: "Pastel lavender, crisp white, “AKALI” Enter key, and emerald spells (12, 14, or 30-key packs).",
      description: [
        "The Akali Set · Rogue Assassin pairs pastel lavender and crisp alphas with Ionia’s assassin artwork: emerald-green abilities, Ignite, Flash, Recall, “AKALI,” “League of Legends,” and a custom panoramic spacebar.",
        "Sublimated into 1.5 mm OEM-profile PBT for crisp legends and lasting grip under the fingers.",
      ],
    },
    de: {
      name: "Akali Set · Die Abtrünnige",
      tagline: "Pastell-Lavendel, Reinweiß, „AKALI“-Enter-Taste und smaragdgrüne Zauber (12-, 14- oder 30-Tasten-Packs).",
      description: [
        "Das Akali Set · Die Abtrünnige kombiniert Pastell-Lavendel und weiße Alphas mit den Motiven der ionischen Assassinin: smaragdgrüne Fähigkeiten, Entzünden, Flash, Recall, „AKALI“, „League of Legends“ und Leertaste.",
        "Auf 1,5 mm starkem OEM-PBT sublimiert für hohe Abriebfestigkeit.",
      ],
    },
  },
  "bouffon-demoniaque": {
    en: {
      name: "Shaco Set · The Demon Jester",
      tagline: "Crisp white, obsidian chassis, and custom illustrated Shaco keycaps (12 or 14-key packs).",
      description: [
        "The Shaco Set · The Demon Jester outfits your keyboard around League’s chaotic jester. Crisp white alphas, obsidian chassis, gold-trim “League of Legends” Backspace, LoL logo, and illustrated spells, Ignite, Smite, Recall, and spacebar.",
        "Thick 1.5 mm OEM dye-sub PBT keeps crimson and violet contrasts sharp game after game.",
      ],
    },
    de: {
      name: "Shaco Set · Dämonennarr",
      tagline: "Reinweiß, Obsidian-Gehäuse und illustrierte Shaco-Keycaps (12- oder 14-Tasten-Packs).",
      description: [
        "Das Shaco Set · Dämonennarr gestaltet dein Keyboard rund um den dämonischen Narren. Reinweiße Alphas, mattschwarzes Chassis, „League of Legends“-Rücktaste sowie illustrierte Fähigkeiten, Entzünden, Smite, Recall und Leertaste.",
        "Dickes 1,5-mm-PBT im OEM-Profil hält Karminrot und Violett dauerhaft lebendig.",
      ],
    },
  },
  "meute-aux-cent-crocs": {
    en: {
      name: "Naafiri Set · Hound of a Hundred Bites",
      tagline: "Off-white, dark crimson-brown chassis, and 12 illustrated Naafiri keycaps.",
      description: [
        "The Naafiri Set · Hound of a Hundred Bites brings the Shuriman Darkin pack to your desk. Off-white alphas, deep espresso-black chassis, gold “League of Legends” Backspace, and 12 illustrated keycaps with her Darkin spells, Smite, Flash, pack art, and spacebar.",
        "Thick 1.5 mm OEM dye-sub PBT keeps crimson highlights sharp through every hunt.",
      ],
    },
    de: {
      name: "Naafiri Set · Meute der hundert Fänge",
      tagline: "Gebrochenes Weiß, dunkles Gehäuse und 12 illustrierte Naafiri-Keycaps.",
      description: [
        "Das Naafiri Set · Meute der hundert Fänge bringt die Darkin aus Shurima auf dein Setup. Cremeweiße Alphas, tiefdunkles Chassis, goldene „League of Legends“-Rücktaste und 12 illustrierte Tasten für Fähigkeiten, Smite, Flash, Rudel-Motive und Leertaste.",
        "Sublimiertes 1,5-mm-PBT im OEM-Profil sorgt für langlebige, kräftige Farben.",
      ],
    },
  },
  "hors-la-loi": {
    en: {
      name: "Graves Set · The Outlaw",
      tagline: "Ivory, bronze-charcoal chassis, “GRAVES” Enter key, and illustrated keycaps (12 or 14-key packs).",
      description: [
        "The Graves Set · The Outlaw pairs warm ivory alphas with a bronze-charcoal frame built around Bilgewater’s outlaw. “GRAVES” Enter key, “League of Legends” Backspace, LoL logo, and custom abilities, Smite, Flash, Recall, and shotgun spacebar.",
        "Thick 1.5 mm OEM dye-sub PBT stands up to marathon sessions while keeping every legend sharp.",
      ],
    },
    de: {
      name: "Graves Set · Der Gesetzlose",
      tagline: "Elfenbein, Bronze-Anthrazit, „GRAVES“-Enter-Taste und illustrierte Keycaps (12- oder 14-Tasten-Packs).",
      description: [
        "Das Graves Set · Der Gesetzlose verbindet elfenbeinfarbene Alphas mit einem Bronze-Anthrazit-Gehäuse rund um den Söldner aus Bilgewasser. Mit „GRAVES“-Enter-Taste, „League of Legends“-Rücktaste, Fähigkeiten, Smite, Flash, Recall und Leertaste.",
        "Robustes 1,5-mm-PBT im OEM-Profil für lange Gaming-Sessions.",
      ],
    },
  },
  "foi-inebranlable": {
    en: {
      name: "Yunara Set · Unbroken Faith",
      tagline: "Midnight blue, pearl white, and keycaps inspired by Yunara’s Aion Er’na orbs.",
      description: [
        "The Yunara Set · Unbroken Faith honors the Kinkou guardian with her bespoke character artwork and pearl-white alphas framed by midnight indigo and bronze gold.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile.",
      ],
    },
    de: {
      name: "Yunara Set · Ungebrochener Glaube",
      tagline: "Mitternachtsblau, Perlweiß und Keycaps inspiriert von Yunaras Aion-Er’na-Sphären.",
      description: [
        "Das Yunara Set · Ungebrochener Glaube würdigt die Kinkou-Hüterin mit eigenem Artwork sowie perlweißen Alphas auf mitternachtsblauem und bronzegoldenem Untergrund.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil.",
      ],
    },
  },
  "sorciere-des-mondes": {
    en: {
      name: "Aurora Set · Witch Between Worlds",
      tagline: "Polar blue, spirit lilac, and 12 custom Aurora keycaps.",
      description: [
        "The Aurora Set · Witch Between Worlds blends Freljord’s midnight navy with cyan and lavender spirit-realm accents inspired by Aurora.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile.",
      ],
    },
    de: {
      name: "Aurora Set · Hexe zwischen den Welten",
      tagline: "Polarblau, Geisterflieder und 12 Custom-Keycaps für Aurora.",
      description: [
        "Das Aurora Set · Hexe zwischen den Welten verbindet Freljord-Nachtblau mit Cyan- und Lavendel-Akzenten aus dem Geisterreich rund um Aurora.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil.",
      ],
    },
  },
  "faim-insatiable": {
    en: {
      name: "Briar Set · Restrained Hunger",
      tagline: "Obsidian, silver rose, and blood crimson keycaps styled after Briar (12, 14, or 30-key packs).",
      description: [
        "The Briar Set · Restrained Hunger translates Noxian charcoal and blood-crimson tones into a high-contrast keycap set built around Briar.",
        "Available in 12, 14, or 30-key packs, compatible with ISO and ANSI layouts in 1.5 mm OEM dye-sub PBT.",
      ],
    },
    de: {
      name: "Briar Set · Unstillbarer Hunger",
      tagline: "Obsidian, Silberrosa und Blutkarmesin im Design von Briar (12-, 14- oder 30-Tasten-Packs).",
      description: [
        "Das Briar Set · Unstillbarer Hunger setzt die noxianischen Kohle- und Blutrottöne von Briar in einem kontrastreichen Keycap-Set um.",
        "Erhältlich als 12-, 14- oder 30-Tasten-Pack, kompatibel mit ISO-DE & ANSI aus 1,5 mm OEM-PBT.",
      ],
    },
  },
  "dame-de-lumiere": {
    en: {
      name: "Lux Set · Lady of Luminosity",
      tagline: "Prismatic white, Demacian gold, and celestial accents styled after Lux (12, 14, or 30-key packs).",
      description: [
        "The Lux Set · Lady of Luminosity dresses your keyboard in Demacian pastels, prismatic spells, and solar gold highlights inspired by Lux.",
        "Available in 12, 14, or 30-key packs, compatible with ISO and ANSI layouts in 1.5 mm OEM dye-sub PBT.",
      ],
    },
    de: {
      name: "Lux Set · Dame des Lichts",
      tagline: "Prismatisches Weiß, demacianisches Gold und leuchtende Akzente rund um Lux (12-, 14- oder 30-Tasten-Packs).",
      description: [
        "Das Lux Set · Dame des Lichts bringt demacianische Pastell-Töne, Lichtmagie-Symbole und sonniges Gold inspiriert von Lux auf dein Setup.",
        "Erhältlich als 12-, 14- oder 30-Tasten-Pack, kompatibel mit ISO-DE & ANSI aus 1,5 mm OEM-PBT.",
      ],
    },
  },
  "garde-aux-chaines": {
    en: {
      name: "Thresh Set · The Chain Warden",
      tagline: "Abyssal black and spectral Shadow Isles emerald styled after Thresh (12, 14, or 30-key packs).",
      description: [
        "The Thresh Set · The Chain Warden channels the spectral emerald glow of Thresh’s lantern against cold iron blacks.",
        "Available in 12, 14, or 30-key packs, compatible with ISO and ANSI layouts in 1.5 mm OEM dye-sub PBT.",
      ],
    },
    de: {
      name: "Thresh Set · Kettenwächter",
      tagline: "Abgrundtiefes Schwarz und Geister-Smaragd der Schatteninseln rund um Thresh (12-, 14- oder 30-Tasten-Packs).",
      description: [
        "Das Thresh Set · Kettenwächter fängt das gespenstische Smaragdleuchten seiner Laterne und dunkles Ketten-Eisen ein.",
        "Erhältlich als 12-, 14- oder 30-Tasten-Pack, kompatibel mit ISO-DE & ANSI aus 1,5 mm OEM-PBT.",
      ],
    },
  },
  disgracie: {
    en: {
      name: "Yasuo Set · The Unforgiven",
      tagline: "Ionian indigo, brushed steel, and wind-swept highlights for Yasuo (12 or 14-key packs).",
      description: [
        "The Yasuo Set · The Unforgiven pairs deep Ionian indigo and steel blue with tempest wind accents built for Yasuo.",
        "Available in 12 or 14-key packs, compatible with ISO and ANSI layouts in 1.5 mm OEM dye-sub PBT.",
      ],
    },
    de: {
      name: "Yasuo Set · Der Entehrte",
      tagline: "Ionisches Indigo, gebürsteter Stahl und Wind-Akzente für Yasuo (12- oder 14-Tasten-Packs).",
      description: [
        "Das Yasuo Set · Der Entehrte kombiniert tiefes ionisches Indigo, Stahltöne und stürmische Wind-Motive rund um den wandernden Schwertkämpfer Yasuo.",
        "Erhältlich als 12- oder 14-Tasten-Pack, kompatibel mit ISO-DE & ANSI aus 1,5 mm OEM-PBT.",
      ],
    },
  },
  "maitre-des-ombres": {
    en: {
      name: "Zed Set · Master of Shadows",
      tagline: "Dark steel, shinobi crimson, and ink shadows for Zed (12, 14, or 30-key packs).",
      description: [
        "The Zed Set · Master of Shadows fuses gunmetal steel and deep crimson in the signature palette of the Order of Shadow.",
        "Available in 12, 14, or 30-key packs, compatible with ISO and ANSI layouts in 1.5 mm OEM dye-sub PBT.",
      ],
    },
    de: {
      name: "Zed Set · Meister der Schatten",
      tagline: "Dunkler Stahl, Shinobi-Karmesin und Tintenschatte für Zed (12-, 14- oder 30-Tasten-Packs).",
      description: [
        "Das Zed Set · Meister der Schatten vereint dunklen Stahl und tiefes Karminrot im Stil des Schattenordens rund um Zed.",
        "Erhältlich als 12-, 14- oder 30-Tasten-Pack, kompatibel mit ISO-DE & ANSI aus 1,5 mm OEM-PBT.",
      ],
    },
  },
  "moine-aveugle": {
    en: {
      name: "Lee Sin Set · The Blind Monk",
      tagline: "Martial charcoal, crimson blindfold, and golden dragon energy for Lee Sin (12 or 14-key packs).",
      description: [
        "The Lee Sin Set · The Blind Monk pairs a dark martial chassis with crimson wraps and the golden dragon aura of Lee Sin.",
        "Available in 12 or 14-key packs, compatible with ISO and ANSI layouts in 1.5 mm OEM dye-sub PBT.",
      ],
    },
    de: {
      name: "Lee Sin Set · Der Blinde Mönch",
      tagline: "Kämpferisches Anthrazit, rote Bandagen und goldene Drachenkraft für Lee Sin (12- oder 14-Tasten-Packs).",
      description: [
        "Das Lee Sin Set · Der Blinde Mönch verbindet ein dunkles Gehäuse mit karmesinroten Bandagen und der goldenen Drachen-Aura von Lee Sin.",
        "Erhältlich als 12- oder 14-Tasten-Pack, kompatibel mit ISO-DE & ANSI aus 1,5 mm OEM-PBT.",
      ],
    },
  },
  "lame-sinistre": {
    en: {
      name: "Katarina Set · The Sinister Blade",
      tagline: "Obsidian leather, razor steel, and Noxian crimson daggers for Katarina (12, 14, or 30-key packs).",
      description: [
        "The Katarina Set · The Sinister Blade contrasts deep obsidian blacks with razor-sharp Noxian crimson built around Katarina’s daggers.",
        "Available in 12, 14, or 30-key packs, compatible with ISO and ANSI layouts in 1.5 mm OEM dye-sub PBT.",
      ],
    },
    de: {
      name: "Katarina Set · Die Unheimliche Klinge",
      tagline: "Tiefes Leder-Schwarz, Stahl und noxianisches Karmesin für Katarina (12-, 14- oder 30-Tasten-Packs).",
      description: [
        "Das Katarina Set · Die Unheimliche Klinge stellt tiefes Schwarz dem leuchtenden Karmesinrot von Katarinas Dolchen gegenüber.",
        "Erhältlich als 12-, 14- oder 30-Tasten-Pack, kompatibel mit ISO-DE & ANSI aus 1,5 mm OEM-PBT.",
      ],
    },
  },
  "explorateur-prodige": {
    en: {
      name: "Ezreal Set · The Prodigal Explorer",
      tagline: "Arcane navy, explorer leather, and Shuriman gold gauntlet accents for Ezreal.",
      description: [
        "The Ezreal Set · The Prodigal Explorer blends Piltover midnight navy with bright arcane cyan bursts and Ezreal’s golden gauntlet.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile.",
      ],
    },
    de: {
      name: "Ezreal Set · Der Verwegene Entdecker",
      tagline: "Arkan-Marineblau, Leder und goldener Shurima-Handschuh rund um Ezreal.",
      description: [
        "Das Ezreal Set · Der Verwegene Entdecker kombiniert Piltover-Dunkelblau mit arkanen Cyan-Blitzen und Ezreals goldenem Handschuh.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil.",
      ],
    },
  },
  "epee-des-darkin": {
    en: {
      name: "Aatrox Set · The Darkin Blade",
      tagline: "Obsidian steel, Darkin crimson, and fiery accents for Aatrox (12, 14, or 30-key packs).",
      description: [
        "The Aatrox Set · The Darkin Blade dresses your board in the charred obsidian and blood crimson of the Fallen God-Warrior Aatrox.",
        "Available in 12, 14, or 30-key packs, compatible with ISO and ANSI layouts in 1.5 mm OEM dye-sub PBT.",
      ],
    },
    de: {
      name: "Aatrox Set · Die Klinge der Darkin",
      tagline: "Obsidian-Stahl, Darkin-Karmesin und glühende Akzente für Aatrox (12-, 14- oder 30-Tasten-Packs).",
      description: [
        "Das Aatrox Set · Die Klinge der Darkin kleidet deine Tastatur in das verkohlte Obsidian und Blutrot des gefallenen Aufgestiegenen Aatrox.",
        "Erhältlich als 12-, 14- oder 30-Tasten-Pack, kompatibel mit ISO-DE & ANSI aus 1,5 mm OEM-PBT.",
      ],
    },
  },
  "sentinelle-rebelle": {
    en: {
      name: "Akshan Set · The Rogue Sentinel",
      tagline: "Shuriman ivory, relic gold, and Absolver turquoise styled after Akshan.",
      description: [
        "The Akshan Set · The Rogue Sentinel unites warm ivory, Shuriman gold trim, and Sentinels turquoise around the rogue sentinel Akshan.",
        "14-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile.",
      ],
    },
    de: {
      name: "Akshan Set · Der Abtrünnige Wächter",
      tagline: "Shurima-Elfenbein, Relikt-Gold und Türkis des Absolver rund um Akshan.",
      description: [
        "Das Akshan Set · Der Abtrünnige Wächter verbindet warmes Elfenbein, Gold aus Shurima und leuchtendes Türkis im Stil von Akshan.",
        "14-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil.",
      ],
    },
  },
  minotaure: {
    en: {
      name: "Alistar Set · The Minotaur",
      tagline: "Royal plum, wrought iron, and golden nose-ring accents for Alistar.",
      description: [
        "The Alistar Set · The Minotaur pairs deep plum tones with broken-chain wrought iron and warm gold accents for Alistar.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile.",
      ],
    },
    de: {
      name: "Alistar Set · Der Minotaurus",
      tagline: "Königliches Pflaumenlila, Schmiedeeisen und goldene Akzente für Alistar.",
      description: [
        "Das Alistar Set · Der Minotaurus kombiniert tiefes Violett mit dem dunklen Eisen gesprengter Ketten und Gold-Akzenten rund um Alistar.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil.",
      ],
    },
  },
  "matriarche-de-guerre": {
    en: {
      name: "Ambessa Set · Matriarch of War",
      tagline: "Dark steel, emerald fur, and Noxian war crimson styled after Ambessa.",
      description: [
        "The Ambessa Set · Matriarch of War combines Noxian dark steel, deep emerald tones, and battle crimson around Ambessa.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile.",
      ],
    },
    de: {
      name: "Ambessa Set · Matriarchin des Krieges",
      tagline: "Dunkler Stahl, Smaragd und noxianisches Kriegsrot rund um Ambessa.",
      description: [
        "Das Ambessa Set · Matriarchin des Krieges vereint noxianischen Stahl, tiefes Waldgrün und Kriegsrot im Stil von Ambessa.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil.",
      ],
    },
  },
  "momie-melancolique": {
    en: {
      name: "Amumu Set · The Sad Mummy",
      tagline: "Sage wrappings, Shuriman sand, and cyan curse tears for Amumu.",
      description: [
        "The Amumu Set · The Sad Mummy mixes sage green, weathered bandages, and glowing cyan curse energy around Amumu.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile.",
      ],
    },
    de: {
      name: "Amumu Set · Die Traurige Mumie",
      tagline: "Salbeigrün, Shurima-Sand und cyanfarbene Fluch-Tränen für Amumu.",
      description: [
        "Das Amumu Set · Die Traurige Mumie verbindet Salbeigrün, antike Bandagen und türkisfarbenes Fluchleuchten rund um Amumu.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil.",
      ],
    },
  },
  cryophenix: {
    en: {
      name: "Anivia Set · The Cryophoenix",
      tagline: "Freljord crystal ice, frost white, and azure highlights for Anivia.",
      description: [
        "The Anivia Set · The Cryophoenix wraps your keyboard in deep frost slate and crystalline ice-wing highlights inspired by Anivia.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile.",
      ],
    },
    de: {
      name: "Anivia Set · Der Kryophönix",
      tagline: "Freljord-Kristalleis, Frostweiß und Azur-Schimmer für Anivia.",
      description: [
        "Das Anivia Set · Der Kryophönix hüllt deine Tastatur in tiefes Frost-Blau und eisige Flügel-Motive inspiriert von Anivia.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil.",
      ],
    },
  },
  "enfant-des-tenebres": {
    en: {
      name: "Annie Set · The Dark Child",
      tagline: "Magenta rose, dark burgundy, and Tibbers embers for Annie.",
      description: [
        "The Annie Set · The Dark Child combines deep navy, dark burgundy, and fiery golden Tibbers embers around Annie.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile.",
      ],
    },
    de: {
      name: "Annie Set · Das Kind der Finsternis",
      tagline: "Magenta, dunkles Burgunderrot und Tibbers-Flammen für Annie.",
      description: [
        "Das Annie Set · Das Kind der Finsternis kombiniert tiefes Nachtblau, Burgunderrot und glühende Tibbers-Flammen rund um Annie.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil.",
      ],
    },
  },
  "arme-des-lunaris": {
    en: {
      name: "Aphelios Set · Weapon of the Faithful",
      tagline: "Nocturnal indigo, Lunari teal, and celestial moonlight for Aphelios (12, 14, or 30-key packs).",
      description: [
        "The Aphelios Set · Weapon of the Faithful captures the nocturnal indigo, violet, and pearl-moon palette of Aphelios.",
        "Available in 12, 14, or 30-key packs, compatible with ISO and ANSI layouts in 1.5 mm OEM dye-sub PBT.",
      ],
    },
    de: {
      name: "Aphelios Set · Waffe der Lunari",
      tagline: "Nacht-Indigo, Lunari-Türkis und Mondlicht-Glanz für Aphelios (12-, 14- oder 30-Tasten-Packs).",
      description: [
        "Das Aphelios Set · Waffe der Lunari greift das nächtliche Indigo, Violett und Perlmutt-Mondlicht von Aphelios auf.",
        "Erhältlich als 12-, 14- oder 30-Tasten-Pack, kompatibel mit ISO-DE & ANSI aus 1,5 mm OEM-PBT.",
      ],
    },
  },
  "archere-de-givre": {
    en: {
      name: "Ashe Set · The Frost Archer",
      tagline: "Avarosan royal blue, frosted gold, and true ice bow accents for Ashe (12, 14, or 30-key packs).",
      description: [
        "The Ashe Set · The Frost Archer unites deep frost slate with blush-ivory modifiers and crystalline ice bow spells inspired by Ashe.",
        "Available in 12, 14, or 30-key packs, compatible with ISO and ANSI layouts in 1.5 mm OEM dye-sub PBT.",
      ],
    },
    de: {
      name: "Ashe Set · Die Frostbogenschützin",
      tagline: "Avarosa-Königsblau, Eisgold und wahrer Eisbogen für Ashe (12-, 14- oder 30-Tasten-Packs).",
      description: [
        "Das Ashe Set · Die Frostbogenschützin verbindet dunklen Frost-Schiefer mit pastelligen Akzenten und Eiszaubern inspiriert von Ashe.",
        "Erhältlich als 12-, 14- oder 30-Tasten-Pack, kompatibel mit ISO-DE & ANSI aus 1,5 mm OEM-PBT.",
      ],
    },
  },
  "forgeur-d-etoiles": {
    en: {
      name: "Aurelion Sol Set · The Star Forger",
      tagline: "Starlight navy, celestial gold, and newborn starlight for Aurelion Sol.",
      description: [
        "The Aurelion Sol Set · The Star Forger immerses your keyboard in cosmic nebulae, crown gold, and radiant stars around Aurelion Sol.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile.",
      ],
    },
    de: {
      name: "Aurelion Sol Set · Der Sternenschmied",
      tagline: "Sternennacht, Himmelsgold und leuchtende Galaxien für Aurelion Sol.",
      description: [
        "Das Aurelion Sol Set · Der Sternenschmied taucht dein Setup in kosmische Nebel, Kronen-Gold und strahlende Sterne rund um Aurelion Sol.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil.",
      ],
    },
  },
  "empereur-des-sables": {
    en: {
      name: "Azir Set · Emperor of the Sands",
      tagline: "Shuriman imperial gold, royal purple, and sand soldiers for Azir.",
      description: [
        "The Azir Set · Emperor of the Sands brings gleaming Shuriman gold, deep purple accents, and Azir’s signature ability artwork to your keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile.",
      ],
    },
    de: {
      name: "Azir Set · Imperator der Sande",
      tagline: "Shurima-Gold, Königspurpur und Sandsoldaten für Azir.",
      description: [
        "Das Azir Set · Imperator der Sande bringt strahlendes Shurima-Gold, tiefe Purpur-Akzente und Azirs Fähigkeiten auf deine Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil.",
      ],
    },
  },
  "gardien-errant": {
    en: {
      name: "Bard Set · The Wandering Caretaker",
      tagline: "Cosmic gold, emerald forest, and mystic chimes for Bard.",
      description: [
        "The Bard Set · The Wandering Caretaker pairs warm amber gold and forest green with illustrated keys inspired by Bard’s cosmic horn and Meeps.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile.",
      ],
    },
    de: {
      name: "Bard Set · Der wandelnde Beschützer",
      tagline: "Kosmisches Gold, Waldgrün und mystische Glocken für Bard.",
      description: [
        "Das Bard Set · Der wandelnde Beschützer verbindet warmes Gold und sattes Waldgrün mit Illustrationen rund um Bards Horn und die Meeps.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil.",
      ],
    },
  },
  "golem-de-vapeur": {
    en: {
      name: "Blitzcrank Set · The Great Steam Golem",
      tagline: "Brushed steel, electric blue arcs, and brass fists for Blitzcrank.",
      description: [
        "The Blitzcrank Set · The Great Steam Golem charges your keyboard with gunmetal steel, brass highlights, and Blitzcrank’s lightning abilities.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile.",
      ],
    },
    de: {
      name: "Blitzcrank Set · Der große Dampfgolem",
      tagline: "Gebürsteter Stahl, Blitzblau und Messingfäuste für Blitzcrank.",
      description: [
        "Das Blitzcrank Set · Der große Dampfgolem lädt deine Tastatur mit Stahlgrau, Messing-Akzenten und Blitzcranks Blitzfähigkeiten auf.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil.",
      ],
    },
  },
  "vengeance-flamboyante": {
    en: {
      name: "Brand Set · The Burning Vengeance",
      tagline: "Violet flames, molten magma, and fiery spells for Brand (12 or 14-key packs).",
      description: [
        "The Brand Set · The Burning Vengeance ignites your setup with crisp ivory alphas, obsidian dark caps, and Brand’s violet-magma artwork.",
        "Available in 12-key or 14-key packs, compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile.",
      ],
    },
    de: {
      name: "Brand Set · Die brennende Vergeltung",
      tagline: "Violette Flammen, glühendes Magma und feurige Zauber für Brand (12- oder 14-Tasten-Pack).",
      description: [
        "Das Brand Set · Die brennende Vergeltung entzündet dein Setup mit hellen Alphas, Obsidian-Schwarz und Brands violetten Magma-Motiven.",
        "Erhältlich als 12- oder 14-Tasten-Pack, kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil.",
      ],
    },
  },
  "sherif-de-piltover": {
    en: {
      name: "Caitlyn Set · The Sheriff of Piltover",
      tagline: "Piltover indigo, Hextech brass, and precision rifle art for Caitlyn.",
      description: [
        "The Caitlyn Set · The Sheriff of Piltover dresses your keyboard in refined indigo, off-white alphas, and Caitlyn’s signature illustrations.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile.",
      ],
    },
    de: {
      name: "Caitlyn Set · Der Sheriff von Piltover",
      tagline: "Piltover-Indigo, Hextech-Messing und Präzisionsgewehr für Caitlyn.",
      description: [
        "Das Caitlyn Set · Der Sheriff von Piltover kleidet deine Tastatur in edles Indigo, helle Alphas und Caitlyns charakteristische Motive.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil.",
      ],
    },
  },
  "ombre-d-acier": {
    en: {
      name: "Camille Set · The Steel Shadow",
      tagline: "Hextech slate, steel blade-legs, and crimson highlights for Camille.",
      description: [
        "The Camille Set · The Steel Shadow pairs sleek slate-charcoal housing and crisp ivory keys with Camille’s sharp Hextech ability artwork.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile.",
      ],
    },
    de: {
      name: "Camille Set · Der stählerne Schatten",
      tagline: "Hextech-Schiefer, Stahlklingen und Karmin-Akzente für Camille.",
      description: [
        "Das Camille Set · Der stählerne Schatten verbindet edles Schiefergrau und helle Alphas mit Camilles präzisen Hextech-Motiven.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil.",
      ],
    },
  },
  "terreur-du-neant": {
    en: {
      name: "Cho’Gath Set · The Terror of the Void",
      tagline: "Crimson carapace, Void purple, and monstrous claws for Cho’Gath.",
      description: [
        "The Cho’Gath Set · The Terror of the Void brings towering Void energy with deep burgundy accents, purple spell caps, and a fiery spacebar.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile.",
      ],
    },
    de: {
      name: "Cho’Gath Set · Der Schrecken der Leere",
      tagline: "Karminroter Panzer, Leeren-Purpur und gewaltige Klauen für Cho’Gath.",
      description: [
        "Das Cho’Gath Set · Der Schrecken der Leere bringt die rohe Kraft der Leere mit dunklem Burgund, violetten Zaubern und feuriger Leertaste.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil.",
      ],
    },
  },
  "artilleur-temeraire": {
    en: {
      name: "Corki Set · The Daring Bombardier",
      tagline: "Aviation bronze, amber missiles, and explosive flair for Corki.",
      description: [
        "The Corki Set · The Daring Bombardier delivers warm retro-aviation styling with matte bronze framing, off-white alphas, and Corki’s explosive kit.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile.",
      ],
    },
    de: {
      name: "Corki Set · Der kühne Bombenschütze",
      tagline: "Flieger-Bronze, bernsteinfarbene Raketen und explosive Power für Corki.",
      description: [
        "Das Corki Set · Der kühne Bombenschütze sorgt mit mattem Bronze-Design, hellen Alphas und Corkis explosiven Motiven für Retro-Flieger-Look.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil.",
      ],
    },
  },
  "mepris-de-la-lune": {
    en: {
      name: "Diana Set · Scorn of the Moon",
      tagline: "Lunar silver, aurora cyan, and midnight indigo crescents for Diana.",
      description: [
        "The Diana Set · Scorn of the Moon wraps your keyboard in cool Lunari silver, polar cyan glow, and Diana’s curved crescent artwork.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile.",
      ],
    },
    de: {
      name: "Diana Set · Der Hohn des Mondes",
      tagline: "Mondsilber, Aurora-Cyan und mitternächtliches Indigo für Diana.",
      description: [
        "Das Diana Set · Der Hohn des Mondes hüllt deine Tastatur in kühles Lunari-Silber, polares Cyan-Leuchten und Dianas Sichel-Motive.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil.",
      ],
    },
  },
  "fou-de-zaun": {
    en: {
      name: "Dr. Mundo Set · The Madman of Zaun",
      tagline: "Zaun violet, toxic neon green, and heavy cleaver art for Dr. Mundo.",
      description: [
        "The Dr. Mundo Set · The Madman of Zaun shakes up your setup with dark violet charcoal, chemical green highlights, and Dr. Mundo’s wild humor.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile.",
      ],
    },
    de: {
      name: "Dr. Mundo Set · Der Irre von Zhaun",
      tagline: "Zhaun-Violett, Giftgrün und Fleischerbeil-Motive für Dr. Mundo.",
      description: [
        "Das Dr. Mundo Set · Der Irre von Zhaun bringt frische Energie mit dunklem Violett, leuchtendem Grün und Dr. Mundos chaotischem Stil.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil.",
      ],
    },
  },
  "roi-des-rivieres": {
    en: {
      name: "Tahm Kench Set · The River King",
      tagline: "Swamp slate, dark river teal, and demonic gold for Tahm Kench.",
      description: [
        "The Tahm Kench Set · The River King dresses your board in brooding swamp slate, crisp ivory keys, and Tahm Kench’s dark-and-gold artwork.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile.",
      ],
    },
    de: {
      name: "Tahm Kench Set · Der Flusskönig",
      tagline: "Sumpf-Schiefer, dunkles Türkis und dämonisches Gold für Tahm Kench.",
      description: [
        "Das Tahm Kench Set · Der Flusskönig verleiht deinem Setup düsteres Sumpf-Schiefer, helle Alphas und goldene Tahm-Kench-Illustrationen.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil.",
      ],
    },
  },
  "fractureur-du-temps": {
    en: {
      name: "Ekko Set · The Boy Who Shattered Time",
      tagline: "The Boy Who Shattered Time — 12-key custom illustrated PBT keycap set for Ekko.",
      description: [
        "The Ekko Set · The Boy Who Shattered Time brings custom illustrated PBT keycaps inspired by Ekko to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Ekko Set · Der Zeitbrecher",
      tagline: "Der Zeitbrecher — illustriertes 12-Tasten-PBT-Set für Ekko.",
      description: [
        "Das Ekko Set · Der Zeitbrecher bringt illustrierte PBT-Keycaps im Stil von Ekko auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "reine-araignee": {
    en: {
      name: "Elise Set · The Spider Queen",
      tagline: "The Spider Queen — 12-key custom illustrated PBT keycap set for Elise.",
      description: [
        "The Elise Set · The Spider Queen brings custom illustrated PBT keycaps inspired by Elise to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Elise Set · Die Spinnenkönigin",
      tagline: "Die Spinnenkönigin — illustriertes 12-Tasten-PBT-Set für Elise.",
      description: [
        "Das Elise Set · Die Spinnenkönigin bringt illustrierte PBT-Keycaps im Stil von Elise auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "demon-sadique": {
    en: {
      name: "Evelynn Set · Agony's Embrace",
      tagline: "Agony's Embrace — 12-key custom illustrated PBT keycap set for Evelynn.",
      description: [
        "The Evelynn Set · Agony's Embrace brings custom illustrated PBT keycaps inspired by Evelynn to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Evelynn Set · Umarmung der Qual",
      tagline: "Umarmung der Qual — illustriertes 12-Tasten-PBT-Set für Evelynn.",
      description: [
        "Das Evelynn Set · Umarmung der Qual bringt illustrierte PBT-Keycaps im Stil von Evelynn auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "effroi-nocturne": {
    en: {
      name: "Fiddlesticks Set · The Ancient Fear",
      tagline: "The Ancient Fear — 12-key custom illustrated PBT keycap set for Fiddlesticks.",
      description: [
        "The Fiddlesticks Set · The Ancient Fear brings custom illustrated PBT keycaps inspired by Fiddlesticks to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Fiddlesticks Set · Das uralte Unheil",
      tagline: "Das uralte Unheil — illustriertes 12-Tasten-PBT-Set für Fiddlesticks.",
      description: [
        "Das Fiddlesticks Set · Das uralte Unheil bringt illustrierte PBT-Keycaps im Stil von Fiddlesticks auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "filou-des-mers": {
    en: {
      name: "Fizz Set · The Tidal Trickster",
      tagline: "The Tidal Trickster — 12-key custom illustrated PBT keycap set for Fizz.",
      description: [
        "The Fizz Set · The Tidal Trickster brings custom illustrated PBT keycaps inspired by Fizz to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Fizz Set · Der Gezeitentäuscher",
      tagline: "Der Gezeitentäuscher — illustriertes 12-Tasten-PBT-Set für Fizz.",
      description: [
        "Das Fizz Set · Der Gezeitentäuscher bringt illustrierte PBT-Keycaps im Stil von Fizz auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "sublime-bretteuse": {
    en: {
      name: "Fiora Set · The Grand Duelist",
      tagline: "The Grand Duelist — 12-key custom illustrated PBT keycap set for Fiora.",
      description: [
        "The Fiora Set · The Grand Duelist brings custom illustrated PBT keycaps inspired by Fiora to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Fiora Set · Die große Duellantin",
      tagline: "Die große Duellantin — illustriertes 12-Tasten-PBT-Set für Fiora.",
      description: [
        "Das Fiora Set · Die große Duellantin bringt illustrierte PBT-Keycaps im Stil von Fiora auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "vertueuse": {
    en: {
      name: "Kayle Set · The Righteous",
      tagline: "The Righteous — 10-key custom illustrated PBT keycap set for Kayle.",
      description: [
        "The Kayle Set · The Righteous brings custom illustrated PBT keycaps inspired by Kayle to your mechanical keyboard.",
        "10-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Kayle Set · Die Rechtschaffene",
      tagline: "Die Rechtschaffene — illustriertes 10-Tasten-PBT-Set für Kayle.",
      description: [
        "Das Kayle Set · Die Rechtschaffene bringt illustrierte PBT-Keycaps im Stil von Kayle auf deine mechanische Tastatur.",
        "10-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "glorieux-executeur": {
    en: {
      name: "Draven Set · The Glorious Executioner",
      tagline: "The Glorious Executioner — 12-key custom illustrated PBT keycap set for Draven.",
      description: [
        "The Draven Set · The Glorious Executioner brings custom illustrated PBT keycaps inspired by Draven to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Draven Set · Der ruhmreiche Scharfrichter",
      tagline: "Der ruhmreiche Scharfrichter — illustriertes 12-Tasten-PBT-Set für Draven.",
      description: [
        "Das Draven Set · Der ruhmreiche Scharfrichter bringt illustrierte PBT-Keycaps im Stil von Draven auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "couturiere-sacree": {
    en: {
      name: "Gwen Set · The Hallowed Seamstress",
      tagline: "The Hallowed Seamstress — 12-key custom illustrated PBT keycap set for Gwen.",
      description: [
        "The Gwen Set · The Hallowed Seamstress brings custom illustrated PBT keycaps inspired by Gwen to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Gwen Set · Die begnadete Näherin",
      tagline: "Die begnadete Näherin — illustriertes 12-Tasten-PBT-Set für Gwen.",
      description: [
        "Das Gwen Set · Die begnadete Näherin bringt illustrierte PBT-Keycaps im Stil von Gwen auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "visionnaire": {
    en: {
      name: "Hwei Set · The Visionary",
      tagline: "The Visionary — 12-key custom illustrated PBT keycap set for Hwei.",
      description: [
        "The Hwei Set · The Visionary brings custom illustrated PBT keycaps inspired by Hwei to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Hwei Set · Der Visionär",
      tagline: "Der Visionär — illustriertes 12-Tasten-PBT-Set für Hwei.",
      description: [
        "Das Hwei Set · Der Visionär bringt illustrierte PBT-Keycaps im Stil von Hwei auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "colosse": {
    en: {
      name: "Galio Set · The Colossus",
      tagline: "The Colossus — 12-key custom illustrated PBT keycap set for Galio.",
      description: [
        "The Galio Set · The Colossus brings custom illustrated PBT keycaps inspired by Galio to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Galio Set · Der Koloss",
      tagline: "Der Koloss — illustriertes 12-Tasten-PBT-Set für Galio.",
      description: [
        "Das Galio Set · Der Koloss bringt illustrierte PBT-Keycaps im Stil von Galio auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "fleau-des-mers": {
    en: {
      name: "Gangplank Set · The Saltwater Scourge",
      tagline: "The Saltwater Scourge — 12-key custom illustrated PBT keycap set for Gangplank.",
      description: [
        "The Gangplank Set · The Saltwater Scourge brings custom illustrated PBT keycaps inspired by Gangplank to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Gangplank Set · Die Salzwassergeißel",
      tagline: "Die Salzwassergeißel — illustriertes 12-Tasten-PBT-Set für Gangplank.",
      description: [
        "Das Gangplank Set · Die Salzwassergeißel bringt illustrierte PBT-Keycaps im Stil von Gangplank auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "force-de-demacia": {
    en: {
      name: "Garen Set · The Might of Demacia",
      tagline: "The Might of Demacia — 12-key custom illustrated PBT keycap set for Garen.",
      description: [
        "The Garen Set · The Might of Demacia brings custom illustrated PBT keycaps inspired by Garen to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Garen Set · Die Macht von Demacia",
      tagline: "Die Macht von Demacia — illustriertes 12-Tasten-PBT-Set für Garen.",
      description: [
        "Das Garen Set · Die Macht von Demacia bringt illustrierte PBT-Keycaps im Stil von Garen auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "pretresse-du-kraken": {
    en: {
      name: "Illaoi Set · The Kraken Priestess",
      tagline: "The Kraken Priestess — 12-key custom illustrated PBT keycap set for Illaoi.",
      description: [
        "The Illaoi Set · The Kraken Priestess brings custom illustrated PBT keycaps inspired by Illaoi to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Illaoi Set · Die Krakenpriesterin",
      tagline: "Die Krakenpriesterin — illustriertes 12-Tasten-PBT-Set für Illaoi.",
      description: [
        "Das Illaoi Set · Die Krakenpriesterin bringt illustrierte PBT-Keycaps im Stil von Illaoi auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "danseuse-des-lames": {
    en: {
      name: "Irelia Set · The Blade Dancer",
      tagline: "The Blade Dancer — 12-key custom illustrated PBT keycap set for Irelia.",
      description: [
        "The Irelia Set · The Blade Dancer brings custom illustrated PBT keycaps inspired by Irelia to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Irelia Set · Die Klingentänzerin",
      tagline: "Die Klingentänzerin — illustriertes 12-Tasten-PBT-Set für Irelia.",
      description: [
        "Das Irelia Set · Die Klingentänzerin bringt illustrierte PBT-Keycaps im Stil von Irelia auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "aine-de-la-foret": {
    en: {
      name: "Ivern Set · The Green Father",
      tagline: "The Green Father — 12-key custom illustrated PBT keycap set for Ivern.",
      description: [
        "The Ivern Set · The Green Father brings custom illustrated PBT keycaps inspired by Ivern to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Ivern Set · Der Hüter der Haine",
      tagline: "Der Hüter der Haine — illustriertes 12-Tasten-PBT-Set für Ivern.",
      description: [
        "Das Ivern Set · Der Hüter der Haine bringt illustrierte PBT-Keycaps im Stil von Ivern auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "avatar-de-l-air": {
    en: {
      name: "Janna Set · The Storm's Fury",
      tagline: "The Storm's Fury — 12-key custom illustrated PBT keycap set for Janna.",
      description: [
        "The Janna Set · The Storm's Fury brings custom illustrated PBT keycaps inspired by Janna to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Janna Set · Die Wut des Sturms",
      tagline: "Die Wut des Sturms — illustriertes 12-Tasten-PBT-Set für Janna.",
      description: [
        "Das Janna Set · Die Wut des Sturms bringt illustrierte PBT-Keycaps im Stil von Janna auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "exemple-demacien": {
    en: {
      name: "Jarvan IV Set · The Exemplar of Demacia",
      tagline: "The Exemplar of Demacia — 12-key custom illustrated PBT keycap set for Jarvan IV.",
      description: [
        "The Jarvan IV Set · The Exemplar of Demacia brings custom illustrated PBT keycaps inspired by Jarvan IV to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Jarvan IV. Set · Das Vorbild von Demacia",
      tagline: "Das Vorbild von Demacia — illustriertes 12-Tasten-PBT-Set für Jarvan IV..",
      description: [
        "Das Jarvan IV. Set · Das Vorbild von Demacia bringt illustrierte PBT-Keycaps im Stil von Jarvan IV. auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "maitre-d-armes": {
    en: {
      name: "Jax Set · Grandmaster at Arms",
      tagline: "Grandmaster at Arms — 12-key custom illustrated PBT keycap set for Jax.",
      description: [
        "The Jax Set · Grandmaster at Arms brings custom illustrated PBT keycaps inspired by Jax to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Jax Set · Der Großmeister der Waffen",
      tagline: "Der Großmeister der Waffen — illustriertes 12-Tasten-PBT-Set für Jax.",
      description: [
        "Das Jax Set · Der Großmeister der Waffen bringt illustrierte PBT-Keycaps im Stil von Jax auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "protecteur-du-futur": {
    en: {
      name: "Jayce Set · The Defender of Tomorrow",
      tagline: "The Defender of Tomorrow — 12-key custom illustrated PBT keycap set for Jayce.",
      description: [
        "The Jayce Set · The Defender of Tomorrow brings custom illustrated PBT keycaps inspired by Jayce to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Jayce Set · Der Verteidiger von Morgen",
      tagline: "Der Verteidiger von Morgen — illustriertes 12-Tasten-PBT-Set für Jayce.",
      description: [
        "Das Jayce Set · Der Verteidiger von Morgen bringt illustrierte PBT-Keycaps im Stil von Jayce auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "virtuose": {
    en: {
      name: "Jhin Set · The Virtuoso",
      tagline: "The Virtuoso — 12-key custom illustrated PBT keycap set for Jhin.",
      description: [
        "The Jhin Set · The Virtuoso brings custom illustrated PBT keycaps inspired by Jhin to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Jhin Set · Der Virtuose",
      tagline: "Der Virtuose — illustriertes 12-Tasten-PBT-Set für Jhin.",
      description: [
        "Das Jhin Set · Der Virtuose bringt illustrierte PBT-Keycaps im Stil von Jhin auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "fille-du-neant": {
    en: {
      name: "Kai'Sa Set · Daughter of the Void",
      tagline: "Daughter of the Void — 12-key custom illustrated PBT keycap set for Kai'Sa.",
      description: [
        "The Kai'Sa Set · Daughter of the Void brings custom illustrated PBT keycaps inspired by Kai'Sa to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Kai'Sa Set · Tochter der Leere",
      tagline: "Tochter der Leere — illustriertes 12-Tasten-PBT-Set für Kai'Sa.",
      description: [
        "Das Kai'Sa Set · Tochter der Leere bringt illustrierte PBT-Keycaps im Stil von Kai'Sa auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "lance-de-la-vengeance": {
    en: {
      name: "Kalista Set · The Spear of Vengeance",
      tagline: "The Spear of Vengeance — 12-key custom illustrated PBT keycap set for Kalista.",
      description: [
        "The Kalista Set · The Spear of Vengeance brings custom illustrated PBT keycaps inspired by Kalista to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Kalista Set · Der Speer der Rache",
      tagline: "Der Speer der Rache — illustriertes 12-Tasten-PBT-Set für Kalista.",
      description: [
        "Das Kalista Set · Der Speer der Rache bringt illustrierte PBT-Keycaps im Stil von Kalista auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "sagesse-incarnee": {
    en: {
      name: "Karma Set · The Enlightened One",
      tagline: "The Enlightened One — 12-key custom illustrated PBT keycap set for Karma.",
      description: [
        "The Karma Set · The Enlightened One brings custom illustrated PBT keycaps inspired by Karma to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Karma Set · Die Erleuchtete",
      tagline: "Die Erleuchtete — illustriertes 12-Tasten-PBT-Set für Karma.",
      description: [
        "Das Karma Set · Die Erleuchtete bringt illustrierte PBT-Keycaps im Stil von Karma auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "liche": {
    en: {
      name: "Karthus Set · The Deathsinger",
      tagline: "The Deathsinger — 14-key custom illustrated PBT keycap set for Karthus.",
      description: [
        "The Karthus Set · The Deathsinger brings custom illustrated PBT keycaps inspired by Karthus to your mechanical keyboard.",
        "14-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Karthus Set · Der Todessänger",
      tagline: "Der Todessänger — illustriertes 14-Tasten-PBT-Set für Karthus.",
      description: [
        "Das Karthus Set · Der Todessänger bringt illustrierte PBT-Keycaps im Stil von Karthus auf deine mechanische Tastatur.",
        "14-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "chasseur-du-neant": {
    en: {
      name: "Kassadin Set · The Void Walker",
      tagline: "The Void Walker — 12-key custom illustrated PBT keycap set for Kassadin.",
      description: [
        "The Kassadin Set · The Void Walker brings custom illustrated PBT keycaps inspired by Kassadin to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Kassadin Set · Der Leerengänger",
      tagline: "Der Leerengänger — illustriertes 12-Tasten-PBT-Set für Kassadin.",
      description: [
        "Das Kassadin Set · Der Leerengänger bringt illustrierte PBT-Keycaps im Stil von Kassadin auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "faucheur-du-neant": {
    en: {
      name: "Kha'Zix Set · The Voidreaver",
      tagline: "The Voidreaver — 12-key custom illustrated PBT keycap set for Kha'Zix.",
      description: [
        "The Kha'Zix Set · The Voidreaver brings custom illustrated PBT keycaps inspired by Kha'Zix to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Kha'Zix Set · Räuber der Leere",
      tagline: "Räuber der Leere — illustriertes 12-Tasten-PBT-Set für Kha'Zix.",
      description: [
        "Das Kha'Zix Set · Räuber der Leere bringt illustrierte PBT-Keycaps im Stil von Kha'Zix auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "fierte-de-nazumah": {
    en: {
      name: "K'Sante Set · The Pride of Nazumah",
      tagline: "The Pride of Nazumah — 12-key custom illustrated PBT keycap set for K'Sante.",
      description: [
        "The K'Sante Set · The Pride of Nazumah brings custom illustrated PBT keycaps inspired by K'Sante to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "K'Sante Set · Der Stolz von Nazumah",
      tagline: "Der Stolz von Nazumah — illustriertes 12-Tasten-PBT-Set für K'Sante.",
      description: [
        "Das K'Sante Set · Der Stolz von Nazumah bringt illustrierte PBT-Keycaps im Stil von K'Sante auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "manipulatrice": {
    en: {
      name: "LeBlanc Set · The Deceiver",
      tagline: "The Deceiver — 12-key custom illustrated PBT keycap set for LeBlanc.",
      description: [
        "The LeBlanc Set · The Deceiver brings custom illustrated PBT keycaps inspired by LeBlanc to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "LeBlanc Set · Die Täuscherin",
      tagline: "Die Täuscherin — illustriertes 12-Tasten-PBT-Set für LeBlanc.",
      description: [
        "Das LeBlanc Set · Die Täuscherin bringt illustrierte PBT-Keycaps im Stil von LeBlanc auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "aube-radieuse": {
    en: {
      name: "Leona Set · The Radiant Dawn",
      tagline: "The Radiant Dawn — 12-key custom illustrated PBT keycap set for Leona.",
      description: [
        "The Leona Set · The Radiant Dawn brings custom illustrated PBT keycaps inspired by Leona to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Leona Set · Der strahlende Sonnenaufgang",
      tagline: "Der strahlende Sonnenaufgang — illustriertes 12-Tasten-PBT-Set für Leona.",
      description: [
        "Das Leona Set · Der strahlende Sonnenaufgang bringt illustrierte PBT-Keycaps im Stil von Leona auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "fleur-timide": {
    en: {
      name: "Lillia Set · The Bashful Bloom",
      tagline: "The Bashful Bloom — 12-key custom illustrated PBT keycap set for Lillia.",
      description: [
        "The Lillia Set · The Bashful Bloom brings custom illustrated PBT keycaps inspired by Lillia to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Lillia Set · Die scheue Blüte",
      tagline: "Die scheue Blüte — illustriertes 12-Tasten-PBT-Set für Lillia.",
      description: [
        "Das Lillia Set · Die scheue Blüte bringt illustrierte PBT-Keycaps im Stil von Lillia auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "sorciere-de-glace": {
    en: {
      name: "Lissandra Set · The Ice Witch",
      tagline: "The Ice Witch — 12-key custom illustrated PBT keycap set for Lissandra.",
      description: [
        "The Lissandra Set · The Ice Witch brings custom illustrated PBT keycaps inspired by Lissandra to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Lissandra Set · Die Eishexe",
      tagline: "Die Eishexe — illustriertes 12-Tasten-PBT-Set für Lissandra.",
      description: [
        "Das Lissandra Set · Die Eishexe bringt illustrierte PBT-Keycaps im Stil von Lissandra auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "purificateur": {
    en: {
      name: "Lucian Set · The Purifier",
      tagline: "The Purifier — 12-key custom illustrated PBT keycap set for Lucian.",
      description: [
        "The Lucian Set · The Purifier brings custom illustrated PBT keycaps inspired by Lucian to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Lucian Set · Der Läuterer",
      tagline: "Der Läuterer — illustriertes 12-Tasten-PBT-Set für Lucian.",
      description: [
        "Das Lucian Set · Der Läuterer bringt illustrierte PBT-Keycaps im Stil von Lucian auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "sorciere-feerique": {
    en: {
      name: "Lulu Set · The Fae Sorceress",
      tagline: "The Fae Sorceress — 12-key custom illustrated PBT keycap set for Lulu.",
      description: [
        "The Lulu Set · The Fae Sorceress brings custom illustrated PBT keycaps inspired by Lulu to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Lulu Set · Die Zauberin der Fae",
      tagline: "Die Zauberin der Fae — illustriertes 12-Tasten-PBT-Set für Lulu.",
      description: [
        "Das Lulu Set · Die Zauberin der Fae bringt illustrierte PBT-Keycaps im Stil von Lulu auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "eclat-du-monolithe": {
    en: {
      name: "Malphite Set · Shard of the Monolith",
      tagline: "Shard of the Monolith — 12-key custom illustrated PBT keycap set for Malphite.",
      description: [
        "The Malphite Set · Shard of the Monolith brings custom illustrated PBT keycaps inspired by Malphite to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Malphite Set · Der Splitter des Monolithen",
      tagline: "Der Splitter des Monolithen — illustriertes 12-Tasten-PBT-Set für Malphite.",
      description: [
        "Das Malphite Set · Der Splitter des Monolithen bringt illustrierte PBT-Keycaps im Stil von Malphite auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "prophete-du-neant": {
    en: {
      name: "Malzahar Set · The Prophet of the Void",
      tagline: "The Prophet of the Void — 12-key custom illustrated PBT keycap set for Malzahar.",
      description: [
        "The Malzahar Set · The Prophet of the Void brings custom illustrated PBT keycaps inspired by Malzahar to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Malzahar Set · Der Prophet der Leere",
      tagline: "Der Prophet der Leere — illustriertes 12-Tasten-PBT-Set für Malzahar.",
      description: [
        "Das Malzahar Set · Der Prophet der Leere bringt illustrierte PBT-Keycaps im Stil von Malzahar auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "reflet-de-l-ame": {
    en: {
      name: "Mel Set · The Soul's Reflection",
      tagline: "The Soul's Reflection — 12-key custom illustrated PBT keycap set for Mel.",
      description: [
        "The Mel Set · The Soul's Reflection brings custom illustrated PBT keycaps inspired by Mel to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Mel Set · Das Spiegelbild der Seele",
      tagline: "Das Spiegelbild der Seele — illustriertes 12-Tasten-PBT-Set für Mel.",
      description: [
        "Das Mel Set · Das Spiegelbild der Seele bringt illustrierte PBT-Keycaps im Stil von Mel auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "douce-flamme": {
    en: {
      name: "Milio Set · The Gentle Flame",
      tagline: "The Gentle Flame — 12-key custom illustrated PBT keycap set for Milio.",
      description: [
        "The Milio Set · The Gentle Flame brings custom illustrated PBT keycaps inspired by Milio to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Milio Set · Die schützende Flamme",
      tagline: "Die schützende Flamme — illustriertes 12-Tasten-PBT-Set für Milio.",
      description: [
        "Das Milio Set · Die schützende Flamme bringt illustrierte PBT-Keycaps im Stil von Milio auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "chasseuse-de-primes": {
    en: {
      name: "Miss Fortune Set · The Bounty Hunter",
      tagline: "The Bounty Hunter — 12-key custom illustrated PBT keycap set for Miss Fortune.",
      description: [
        "The Miss Fortune Set · The Bounty Hunter brings custom illustrated PBT keycaps inspired by Miss Fortune to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Miss Fortune Set · Die Kopfgeldjägerin",
      tagline: "Die Kopfgeldjägerin — illustriertes 12-Tasten-PBT-Set für Miss Fortune.",
      description: [
        "Das Miss Fortune Set · Die Kopfgeldjägerin bringt illustrierte PBT-Keycaps im Stil von Miss Fortune auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "revenant-de-fer": {
    en: {
      name: "Mordekaiser Set · The Iron Revenant",
      tagline: "The Iron Revenant — 12-key custom illustrated PBT keycap set for Mordekaiser.",
      description: [
        "The Mordekaiser Set · The Iron Revenant brings custom illustrated PBT keycaps inspired by Mordekaiser to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Mordekaiser Set · Der eiserne Albtraum",
      tagline: "Der eiserne Albtraum — illustriertes 12-Tasten-PBT-Set für Mordekaiser.",
      description: [
        "Das Mordekaiser Set · Der eiserne Albtraum bringt illustrierte PBT-Keycaps im Stil von Mordekaiser auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "dechue": {
    en: {
      name: "Morgana Set · The Fallen",
      tagline: "The Fallen — 12-key custom illustrated PBT keycap set for Morgana.",
      description: [
        "The Morgana Set · The Fallen brings custom illustrated PBT keycaps inspired by Morgana to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Morgana Set · Die Gefallene",
      tagline: "Die Gefallene — illustriertes 12-Tasten-PBT-Set für Morgana.",
      description: [
        "Das Morgana Set · Die Gefallene bringt illustrierte PBT-Keycaps im Stil von Morgana auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "aquamancienne": {
    en: {
      name: "Nami Set · The Tidecaller",
      tagline: "The Tidecaller — 12-key custom illustrated PBT keycap set for Nami.",
      description: [
        "The Nami Set · The Tidecaller brings custom illustrated PBT keycaps inspired by Nami to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Nami Set · Die Gezeitenruferin",
      tagline: "Die Gezeitenruferin — illustriertes 12-Tasten-PBT-Set für Nami.",
      description: [
        "Das Nami Set · Die Gezeitenruferin bringt illustrierte PBT-Keycaps im Stil von Nami auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "gardien-des-sables": {
    en: {
      name: "Nasus Set · The Curator of the Sands",
      tagline: "The Curator of the Sands — 12-key custom illustrated PBT keycap set for Nasus.",
      description: [
        "The Nasus Set · The Curator of the Sands brings custom illustrated PBT keycaps inspired by Nasus to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Nasus Set · Der Bewahrer des Sandes",
      tagline: "Der Bewahrer des Sandes — illustriertes 12-Tasten-PBT-Set für Nasus.",
      description: [
        "Das Nasus Set · Der Bewahrer des Sandes bringt illustrierte PBT-Keycaps im Stil von Nasus auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "titan-des-profondeurs": {
    en: {
      name: "Nautilus Set · The Titan of the Depths",
      tagline: "The Titan of the Depths — 12-key custom illustrated PBT keycap set for Nautilus.",
      description: [
        "The Nautilus Set · The Titan of the Depths brings custom illustrated PBT keycaps inspired by Nautilus to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Nautilus Set · Der Titan der Tiefen",
      tagline: "Der Titan der Tiefen — illustriertes 12-Tasten-PBT-Set für Nautilus.",
      description: [
        "Das Nautilus Set · Der Titan der Tiefen bringt illustrierte PBT-Keycaps im Stil von Nautilus auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "chasseresse-bestiale": {
    en: {
      name: "Nidalee Set · The Bestial Huntress",
      tagline: "The Bestial Huntress — 12-key custom illustrated PBT keycap set for Nidalee.",
      description: [
        "The Nidalee Set · The Bestial Huntress brings custom illustrated PBT keycaps inspired by Nidalee to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Nidalee Set · Die bestialische Jägerin",
      tagline: "Die bestialische Jägerin — illustriertes 12-Tasten-PBT-Set für Nidalee.",
      description: [
        "Das Nidalee Set · Die bestialische Jägerin bringt illustrierte PBT-Keycaps im Stil von Nidalee auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "joie-incarnee": {
    en: {
      name: "Nilah Set · The Joy Unbound",
      tagline: "The Joy Unbound — 12-key custom illustrated PBT keycap set for Nilah.",
      description: [
        "The Nilah Set · The Joy Unbound brings custom illustrated PBT keycaps inspired by Nilah to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Nilah Set · Die ungezügelte Freude",
      tagline: "Die ungezügelte Freude — illustriertes 12-Tasten-PBT-Set für Nilah.",
      description: [
        "Das Nilah Set · Die ungezügelte Freude bringt illustrierte PBT-Keycaps im Stil von Nilah auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "eternel-cauchemar": {
    en: {
      name: "Nocturne Set · The Eternal Nightmare",
      tagline: "The Eternal Nightmare — 12-key custom illustrated PBT keycap set for Nocturne.",
      description: [
        "The Nocturne Set · The Eternal Nightmare brings custom illustrated PBT keycaps inspired by Nocturne to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Nocturne Set · Der ewige Albtraum",
      tagline: "Der ewige Albtraum — illustriertes 12-Tasten-PBT-Set für Nocturne.",
      description: [
        "Das Nocturne Set · Der ewige Albtraum bringt illustrierte PBT-Keycaps im Stil von Nocturne auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "le-garcon-et-son-yeti": {
    en: {
      name: "Nunu & Willump Set · The Boy and His Yeti",
      tagline: "The Boy and His Yeti — 12-key custom illustrated PBT keycap set for Nunu & Willump.",
      description: [
        "The Nunu & Willump Set · The Boy and His Yeti brings custom illustrated PBT keycaps inspired by Nunu & Willump to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Nunu & Willump Set · Der Junge und sein Yeti",
      tagline: "Der Junge und sein Yeti — illustriertes 12-Tasten-PBT-Set für Nunu & Willump.",
      description: [
        "Das Nunu & Willump Set · Der Junge und sein Yeti bringt illustrierte PBT-Keycaps im Stil von Nunu & Willump auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "berzerker": {
    en: {
      name: "Olaf Set · The Berserker",
      tagline: "The Berserker — 12-key custom illustrated PBT keycap set for Olaf.",
      description: [
        "The Olaf Set · The Berserker brings custom illustrated PBT keycaps inspired by Olaf to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Olaf Set · Der Berserker",
      tagline: "Der Berserker — illustriertes 12-Tasten-PBT-Set für Olaf.",
      description: [
        "Das Olaf Set · Der Berserker bringt illustrierte PBT-Keycaps im Stil von Olaf auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "demoiselle-mecanique": {
    en: {
      name: "Orianna Set · The Lady of Clockwork",
      tagline: "The Lady of Clockwork — 12-key custom illustrated PBT keycap set for Orianna.",
      description: [
        "The Orianna Set · The Lady of Clockwork brings custom illustrated PBT keycaps inspired by Orianna to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Orianna Set · Die Aufziehpuppe",
      tagline: "Die Aufziehpuppe — illustriertes 12-Tasten-PBT-Set für Orianna.",
      description: [
        "Das Orianna Set · Die Aufziehpuppe bringt illustrierte PBT-Keycaps im Stil von Orianna auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "lance-eternelle": {
    en: {
      name: "Pantheon Set · The Unbreakable Spear",
      tagline: "The Unbreakable Spear — 12-key custom illustrated PBT keycap set for Pantheon.",
      description: [
        "The Pantheon Set · The Unbreakable Spear brings custom illustrated PBT keycaps inspired by Pantheon to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Pantheon Set · Der unbeugsame Speer",
      tagline: "Der unbeugsame Speer — illustriertes 12-Tasten-PBT-Set für Pantheon.",
      description: [
        "Das Pantheon Set · Der unbeugsame Speer bringt illustrierte PBT-Keycaps im Stil von Pantheon auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "eventreur-des-abysses": {
    en: {
      name: "Pyke Set · The Bloodharbor Ripper",
      tagline: "The Bloodharbor Ripper — 12-key custom illustrated PBT keycap set for Pyke.",
      description: [
        "The Pyke Set · The Bloodharbor Ripper brings custom illustrated PBT keycaps inspired by Pyke to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Pyke Set · Der Schlitzer vom Bluthafen",
      tagline: "Der Schlitzer vom Bluthafen — illustriertes 12-Tasten-PBT-Set für Pyke.",
      description: [
        "Das Pyke Set · Der Schlitzer vom Bluthafen bringt illustrierte PBT-Keycaps im Stil von Pyke auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "cameleon-curieux": {
    en: {
      name: "Neeko Set · The Curious Chameleon",
      tagline: "The Curious Chameleon — 12-key custom illustrated PBT keycap set for Neeko.",
      description: [
        "The Neeko Set · The Curious Chameleon brings custom illustrated PBT keycaps inspired by Neeko to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Neeko Set · Das wissbegierige Chamäleon",
      tagline: "Das wissbegierige Chamäleon — illustriertes 12-Tasten-PBT-Set für Neeko.",
      description: [
        "Das Neeko Set · Das wissbegierige Chamäleon bringt illustrierte PBT-Keycaps im Stil von Neeko auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "imperatrice-des-elements": {
    en: {
      name: "Qiyana Set · Empress of the Elements",
      tagline: "Empress of the Elements — 12-key custom illustrated PBT keycap set for Qiyana.",
      description: [
        "The Qiyana Set · Empress of the Elements brings custom illustrated PBT keycaps inspired by Qiyana to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Qiyana Set · Gebieterin der Elemente",
      tagline: "Gebieterin der Elemente — illustriertes 12-Tasten-PBT-Set für Qiyana.",
      description: [
        "Das Qiyana Set · Gebieterin der Elemente bringt illustrierte PBT-Keycaps im Stil von Qiyana auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "charmeur": {
    en: {
      name: "Rakan Set · The Charmer",
      tagline: "The Charmer — 12-key custom illustrated PBT keycap set for Rakan.",
      description: [
        "The Rakan Set · The Charmer brings custom illustrated PBT keycaps inspired by Rakan to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Rakan Set · Der Publikumsliebling",
      tagline: "Der Publikumsliebling — illustriertes 12-Tasten-PBT-Set für Rakan.",
      description: [
        "Das Rakan Set · Der Publikumsliebling bringt illustrierte PBT-Keycaps im Stil von Rakan auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "tatou-blinde": {
    en: {
      name: "Rammus Set · The Armordillo",
      tagline: "The Armordillo — 12-key custom illustrated PBT keycap set for Rammus.",
      description: [
        "The Rammus Set · The Armordillo brings custom illustrated PBT keycaps inspired by Rammus to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Rammus Set · Das Panzergürteltier",
      tagline: "Das Panzergürteltier — illustriertes 12-Tasten-PBT-Set für Rammus.",
      description: [
        "Das Rammus Set · Das Panzergürteltier bringt illustrierte PBT-Keycaps im Stil von Rammus auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "cavaliere-de-fer": {
    en: {
      name: "Rell Set · The Iron Maiden",
      tagline: "The Iron Maiden — 12-key custom illustrated PBT keycap set for Rell.",
      description: [
        "The Rell Set · The Iron Maiden brings custom illustrated PBT keycaps inspired by Rell to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Rell Set · Die eiserne Jungfrau",
      tagline: "Die eiserne Jungfrau — illustriertes 12-Tasten-PBT-Set für Rell.",
      description: [
        "Das Rell Set · Die eiserne Jungfrau bringt illustrierte PBT-Keycaps im Stil von Rell auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "devoreur-des-sables": {
    en: {
      name: "Renekton Set · The Butcher of the Sands",
      tagline: "The Butcher of the Sands — 12-key custom illustrated PBT keycap set for Renekton.",
      description: [
        "The Renekton Set · The Butcher of the Sands brings custom illustrated PBT keycaps inspired by Renekton to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Renekton Set · Der Schlächter des Sandes",
      tagline: "Der Schlächter des Sandes — illustriertes 12-Tasten-PBT-Set für Renekton.",
      description: [
        "Das Renekton Set · Der Schlächter des Sandes bringt illustrierte PBT-Keycaps im Stil von Renekton auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "fier-traqueur": {
    en: {
      name: "Rengar Set · The Pridestalker",
      tagline: "The Pridestalker — 12-key custom illustrated PBT keycap set for Rengar.",
      description: [
        "The Rengar Set · The Pridestalker brings custom illustrated PBT keycaps inspired by Rengar to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Rengar Set · Der stolze Jäger",
      tagline: "Der stolze Jäger — illustriertes 12-Tasten-PBT-Set für Rengar.",
      description: [
        "Das Rengar Set · Der stolze Jäger bringt illustrierte PBT-Keycaps im Stil von Rengar auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "exilee-brisee": {
    en: {
      name: "Riven Set · The Exile",
      tagline: "The Exile — 12-key custom illustrated PBT keycap set for Riven.",
      description: [
        "The Riven Set · The Exile brings custom illustrated PBT keycaps inspired by Riven to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Riven Set · Die Verbannte",
      tagline: "Die Verbannte — illustriertes 12-Tasten-PBT-Set für Riven.",
      description: [
        "Das Riven Set · Die Verbannte bringt illustrierte PBT-Keycaps im Stil von Riven auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "menace-mecanisee": {
    en: {
      name: "Rumble Set · The Mechanized Menace",
      tagline: "The Mechanized Menace — 12-key custom illustrated PBT keycap set for Rumble.",
      description: [
        "The Rumble Set · The Mechanized Menace brings custom illustrated PBT keycaps inspired by Rumble to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Rumble Set · Die mechanisierte Bedrohung",
      tagline: "Die mechanisierte Bedrohung — illustriertes 12-Tasten-PBT-Set für Rumble.",
      description: [
        "Das Rumble Set · Die mechanisierte Bedrohung bringt illustrierte PBT-Keycaps im Stil von Rumble auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "mage-runique": {
    en: {
      name: "Ryze Set · The Rune Mage",
      tagline: "The Rune Mage — 12-key custom illustrated PBT keycap set for Ryze.",
      description: [
        "The Ryze Set · The Rune Mage brings custom illustrated PBT keycaps inspired by Ryze to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Ryze Set · Der Runenmagier",
      tagline: "Der Runenmagier — illustriertes 12-Tasten-PBT-Set für Ryze.",
      description: [
        "Das Ryze Set · Der Runenmagier bringt illustrierte PBT-Keycaps im Stil von Ryze auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "rose-du-desert": {
    en: {
      name: "Samira Set · The Desert Rose",
      tagline: "The Desert Rose — 12-key custom illustrated PBT keycap set for Samira.",
      description: [
        "The Samira Set · The Desert Rose brings custom illustrated PBT keycaps inspired by Samira to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Samira Set · Die Wüstenrose",
      tagline: "Die Wüstenrose — illustriertes 12-Tasten-PBT-Set für Samira.",
      description: [
        "Das Samira Set · Die Wüstenrose bringt illustrierte PBT-Keycaps im Stil von Samira auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "fureur-du-nord": {
    en: {
      name: "Sejuani Set · Fury of the North",
      tagline: "Fury of the North — 12-key custom illustrated PBT keycap set for Sejuani.",
      description: [
        "The Sejuani Set · Fury of the North brings custom illustrated PBT keycaps inspired by Sejuani to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Sejuani Set · Zorn des Nordens",
      tagline: "Zorn des Nordens — illustriertes 12-Tasten-PBT-Set für Sejuani.",
      description: [
        "Das Sejuani Set · Zorn des Nordens bringt illustrierte PBT-Keycaps im Stil von Sejuani auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "redemptrice": {
    en: {
      name: "Senna Set · The Redeemer",
      tagline: "The Redeemer — 12-key custom illustrated PBT keycap set for Senna.",
      description: [
        "The Senna Set · The Redeemer brings custom illustrated PBT keycaps inspired by Senna to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Senna Set · Die Erlöserin",
      tagline: "Die Erlöserin — illustriertes 12-Tasten-PBT-Set für Senna.",
      description: [
        "Das Senna Set · Die Erlöserin bringt illustrierte PBT-Keycaps im Stil von Senna auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "chanteuse-reveuse": {
    en: {
      name: "Seraphine Set · The Starry-Eyed Songstress",
      tagline: "The Starry-Eyed Songstress — 12-key custom illustrated PBT keycap set for Seraphine.",
      description: [
        "The Seraphine Set · The Starry-Eyed Songstress brings custom illustrated PBT keycaps inspired by Seraphine to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Seraphine Set · Das verträumte Goldkehlchen",
      tagline: "Das verträumte Goldkehlchen — illustriertes 12-Tasten-PBT-Set für Seraphine.",
      description: [
        "Das Seraphine Set · Das verträumte Goldkehlchen bringt illustrierte PBT-Keycaps im Stil von Seraphine auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "patron": {
    en: {
      name: "Sett Set · The Boss",
      tagline: "The Boss — 12-key custom illustrated PBT keycap set for Sett.",
      description: [
        "The Sett Set · The Boss brings custom illustrated PBT keycaps inspired by Sett to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Sett Set · Der Boss",
      tagline: "Der Boss — illustriertes 12-Tasten-PBT-Set für Sett.",
      description: [
        "Das Sett Set · Der Boss bringt illustrierte PBT-Keycaps im Stil von Sett auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "oeil-du-crepuscule": {
    en: {
      name: "Shen Set · The Eye of Twilight",
      tagline: "The Eye of Twilight — 12-key custom illustrated PBT keycap set for Shen.",
      description: [
        "The Shen Set · The Eye of Twilight brings custom illustrated PBT keycaps inspired by Shen to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Shen Set · Das Auge des Zwielichts",
      tagline: "Das Auge des Zwielichts — illustriertes 12-Tasten-PBT-Set für Shen.",
      description: [
        "Das Shen Set · Das Auge des Zwielichts bringt illustrierte PBT-Keycaps im Stil von Shen auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "chimiste-fou": {
    en: {
      name: "Singed Set · The Mad Chemist",
      tagline: "The Mad Chemist — 12-key custom illustrated PBT keycap set for Singed.",
      description: [
        "The Singed Set · The Mad Chemist brings custom illustrated PBT keycaps inspired by Singed to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Singed Set · Der verrückte Chemiker",
      tagline: "Der verrückte Chemiker — illustriertes 12-Tasten-PBT-Set für Singed.",
      description: [
        "Das Singed Set · Der verrückte Chemiker bringt illustrierte PBT-Keycaps im Stil von Singed auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "colosse-mort-vivant": {
    en: {
      name: "Sion Set · The Undead Juggernaut",
      tagline: "The Undead Juggernaut — 12-key custom illustrated PBT keycap set for Sion.",
      description: [
        "The Sion Set · The Undead Juggernaut brings custom illustrated PBT keycaps inspired by Sion to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Sion Set · Der untote Moloch",
      tagline: "Der untote Moloch — illustriertes 12-Tasten-PBT-Set für Sion.",
      description: [
        "Das Sion Set · Der untote Moloch bringt illustrierte PBT-Keycaps im Stil von Sion auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "mercenaire-du-desert": {
    en: {
      name: "Sivir Set · The Battle Mistress",
      tagline: "The Battle Mistress — 12-key custom illustrated PBT keycap set for Sivir.",
      description: [
        "The Sivir Set · The Battle Mistress brings custom illustrated PBT keycaps inspired by Sivir to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Sivir Set · Die Kampfmeisterin",
      tagline: "Die Kampfmeisterin — illustriertes 12-Tasten-PBT-Set für Sivir.",
      description: [
        "Das Sivir Set · Die Kampfmeisterin bringt illustrierte PBT-Keycaps im Stil von Sivir auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "dragonnet-flamboyant": {
    en: {
      name: "Smolder Set · The Fiery Fledgling",
      tagline: "The Fiery Fledgling — 14-key custom illustrated PBT keycap set for Smolder.",
      description: [
        "The Smolder Set · The Fiery Fledgling brings custom illustrated PBT keycaps inspired by Smolder to your mechanical keyboard.",
        "14-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Smolder Set · Der feurige Welpling",
      tagline: "Der feurige Welpling — illustriertes 14-Tasten-PBT-Set für Smolder.",
      description: [
        "Das Smolder Set · Der feurige Welpling bringt illustrierte PBT-Keycaps im Stil von Smolder auf deine mechanische Tastatur.",
        "14-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "virtuose-de-la-harpe": {
    en: {
      name: "Sona Set · Maven of the Strings",
      tagline: "Maven of the Strings — 12-key custom illustrated PBT keycap set for Sona.",
      description: [
        "The Sona Set · Maven of the Strings brings custom illustrated PBT keycaps inspired by Sona to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Sona Set · Die Virtuosin",
      tagline: "Die Virtuosin — illustriertes 12-Tasten-PBT-Set für Sona.",
      description: [
        "Das Sona Set · Die Virtuosin bringt illustrierte PBT-Keycaps im Stil von Sona auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "enfant-des-etoiles": {
    en: {
      name: "Soraka Set · The Starchild",
      tagline: "The Starchild — 12-key custom illustrated PBT keycap set for Soraka.",
      description: [
        "The Soraka Set · The Starchild brings custom illustrated PBT keycaps inspired by Soraka to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Soraka Set · Das Sternenkind",
      tagline: "Das Sternenkind — illustriertes 12-Tasten-PBT-Set für Soraka.",
      description: [
        "Das Soraka Set · Das Sternenkind bringt illustrierte PBT-Keycaps im Stil von Soraka auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "grand-general-noxien": {
    en: {
      name: "Swain Set · The Noxian Grand General",
      tagline: "The Noxian Grand General — 12-key custom illustrated PBT keycap set for Swain.",
      description: [
        "The Swain Set · The Noxian Grand General brings custom illustrated PBT keycaps inspired by Swain to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Swain Set · Der noxianische Großgeneral",
      tagline: "Der noxianische Großgeneral — illustriertes 12-Tasten-PBT-Set für Swain.",
      description: [
        "Das Swain Set · Der noxianische Großgeneral bringt illustrierte PBT-Keycaps im Stil von Swain auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "revolutionnaire-dechaine": {
    en: {
      name: "Sylas Set · The Unshackled",
      tagline: "The Unshackled — 12-key custom illustrated PBT keycap set for Sylas.",
      description: [
        "The Sylas Set · The Unshackled brings custom illustrated PBT keycaps inspired by Sylas to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Sylas Set · Sprenger der Ketten",
      tagline: "Sprenger der Ketten — illustriertes 12-Tasten-PBT-Set für Sylas.",
      description: [
        "Das Sylas Set · Sprenger der Ketten bringt illustrierte PBT-Keycaps im Stil von Sylas auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "souveraine-obscure": {
    en: {
      name: "Syndra Set · The Dark Sovereign",
      tagline: "The Dark Sovereign — 12-key custom illustrated PBT keycap set for Syndra.",
      description: [
        "The Syndra Set · The Dark Sovereign brings custom illustrated PBT keycaps inspired by Syndra to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Syndra Set · Die dunkle Herrscherin",
      tagline: "Die dunkle Herrscherin — illustriertes 12-Tasten-PBT-Set für Syndra.",
      description: [
        "Das Syndra Set · Die dunkle Herrscherin bringt illustrierte PBT-Keycaps im Stil von Syndra auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "lame-des-tenebres": {
    en: {
      name: "Talon Set · The Blade's Shadow",
      tagline: "The Blade's Shadow — 12-key custom illustrated PBT keycap set for Talon.",
      description: [
        "The Talon Set · The Blade's Shadow brings custom illustrated PBT keycaps inspired by Talon to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Talon Set · Der Klingenschatten",
      tagline: "Der Klingenschatten — illustriertes 12-Tasten-PBT-Set für Talon.",
      description: [
        "Das Talon Set · Der Klingenschatten bringt illustrierte PBT-Keycaps im Stil von Talon auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "bouclier-de-valoran": {
    en: {
      name: "Taric Set · The Shield of Valoran",
      tagline: "The Shield of Valoran — 12-key custom illustrated PBT keycap set for Taric.",
      description: [
        "The Taric Set · The Shield of Valoran brings custom illustrated PBT keycaps inspired by Taric to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Taric Set · Der Schild von Valoran",
      tagline: "Der Schild von Valoran — illustriertes 12-Tasten-PBT-Set für Taric.",
      description: [
        "Das Taric Set · Der Schild von Valoran bringt illustrierte PBT-Keycaps im Stil von Taric auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "eclaireur-de-bandle": {
    en: {
      name: "Teemo Set · The Swift Scout",
      tagline: "The Swift Scout — 12-key custom illustrated PBT keycap set for Teemo.",
      description: [
        "The Teemo Set · The Swift Scout brings custom illustrated PBT keycaps inspired by Teemo to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Teemo Set · Der flinke Späher",
      tagline: "Der flinke Späher — illustriertes 12-Tasten-PBT-Set für Teemo.",
      description: [
        "Das Teemo Set · Der flinke Späher bringt illustrierte PBT-Keycaps im Stil von Teemo auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "roi-des-trolls": {
    en: {
      name: "Trundle Set · The Troll King",
      tagline: "The Troll King — 12-key custom illustrated PBT keycap set for Trundle.",
      description: [
        "The Trundle Set · The Troll King brings custom illustrated PBT keycaps inspired by Trundle to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Trundle Set · Der Trollkönig",
      tagline: "Der Trollkönig — illustriertes 12-Tasten-PBT-Set für Trundle.",
      description: [
        "Das Trundle Set · Der Trollkönig bringt illustrierte PBT-Keycaps im Stil von Trundle auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "canonniere-yordle": {
    en: {
      name: "Tristana Set · The Yordle Gunner",
      tagline: "The Yordle Gunner — 12-key custom illustrated PBT keycap set for Tristana.",
      description: [
        "The Tristana Set · The Yordle Gunner brings custom illustrated PBT keycaps inspired by Tristana to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Tristana Set · Die Yordle-Schützin",
      tagline: "Die Yordle-Schützin — illustriertes 12-Tasten-PBT-Set für Tristana.",
      description: [
        "Das Tristana Set · Die Yordle-Schützin bringt illustrierte PBT-Keycaps im Stil von Tristana auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "roi-barbare": {
    en: {
      name: "Tryndamere Set · The Barbarian King",
      tagline: "The Barbarian King — 12-key custom illustrated PBT keycap set for Tryndamere.",
      description: [
        "The Tryndamere Set · The Barbarian King brings custom illustrated PBT keycaps inspired by Tryndamere to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Tryndamere Set · Der Barbarenkönig",
      tagline: "Der Barbarenkönig — illustriertes 12-Tasten-PBT-Set für Tryndamere.",
      description: [
        "Das Tryndamere Set · Der Barbarenkönig bringt illustrierte PBT-Keycaps im Stil von Tryndamere auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "maitre-des-cartes": {
    en: {
      name: "Twisted Fate Set · The Card Master",
      tagline: "The Card Master — 12-key custom illustrated PBT keycap set for Twisted Fate.",
      description: [
        "The Twisted Fate Set · The Card Master brings custom illustrated PBT keycaps inspired by Twisted Fate to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Twisted Fate Set · Der Meister der Karten",
      tagline: "Der Meister der Karten — illustriertes 12-Tasten-PBT-Set für Twisted Fate.",
      description: [
        "Das Twisted Fate Set · Der Meister der Karten bringt illustrierte PBT-Keycaps im Stil von Twisted Fate auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "semeur-de-peste": {
    en: {
      name: "Twitch Set · The Plague Rat",
      tagline: "The Plague Rat — 12-key custom illustrated PBT keycap set for Twitch.",
      description: [
        "The Twitch Set · The Plague Rat brings custom illustrated PBT keycaps inspired by Twitch to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Twitch Set · Die Seuchenratte",
      tagline: "Die Seuchenratte — illustriertes 12-Tasten-PBT-Set für Twitch.",
      description: [
        "Das Twitch Set · Die Seuchenratte bringt illustrierte PBT-Keycaps im Stil von Twitch auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "broyeur": {
    en: {
      name: "Urgot Set · The Dreadnought",
      tagline: "The Dreadnought — 12-key custom illustrated PBT keycap set for Urgot.",
      description: [
        "The Urgot Set · The Dreadnought brings custom illustrated PBT keycaps inspired by Urgot to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Urgot Set · Der Chemtech-Terror",
      tagline: "Der Chemtech-Terror — illustriertes 12-Tasten-PBT-Set für Urgot.",
      description: [
        "Das Urgot Set · Der Chemtech-Terror bringt illustrierte PBT-Keycaps im Stil von Urgot auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "fleche-de-la-vengeance": {
    en: {
      name: "Varus Set · The Arrow of Retribution",
      tagline: "The Arrow of Retribution — 12-key custom illustrated PBT keycap set for Varus.",
      description: [
        "The Varus Set · The Arrow of Retribution brings custom illustrated PBT keycaps inspired by Varus to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Varus Set · Der Pfeil der Vergeltung",
      tagline: "Der Pfeil der Vergeltung — illustriertes 12-Tasten-PBT-Set für Varus.",
      description: [
        "Das Varus Set · Der Pfeil der Vergeltung bringt illustrierte PBT-Keycaps im Stil von Varus auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "chasseresse-nocturne": {
    en: {
      name: "Vayne Set · The Night Hunter",
      tagline: "The Night Hunter — 12-key custom illustrated PBT keycap set for Vayne.",
      description: [
        "The Vayne Set · The Night Hunter brings custom illustrated PBT keycaps inspired by Vayne to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Vayne Set · Die Jägerin der Nacht",
      tagline: "Die Jägerin der Nacht — illustriertes 12-Tasten-PBT-Set für Vayne.",
      description: [
        "Das Vayne Set · Die Jägerin der Nacht bringt illustrierte PBT-Keycaps im Stil von Vayne auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "il-du-neant": {
    en: {
      name: "Vel'Koz Set · The Eye of the Void",
      tagline: "The Eye of the Void — 12-key custom illustrated PBT keycap set for Vel'Koz.",
      description: [
        "The Vel'Koz Set · The Eye of the Void brings custom illustrated PBT keycaps inspired by Vel'Koz to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Vel'Koz Set · Das Auge der Leere",
      tagline: "Das Auge der Leere — illustriertes 12-Tasten-PBT-Set für Vel'Koz.",
      description: [
        "Das Vel'Koz Set · Das Auge der Leere bringt illustrierte PBT-Keycaps im Stil von Vel'Koz auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "ombre-du-desespoir": {
    en: {
      name: "Vex Set · The Gloomist",
      tagline: "The Gloomist — 12-key custom illustrated PBT keycap set for Vex.",
      description: [
        "The Vex Set · The Gloomist brings custom illustrated PBT keycaps inspired by Vex to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Vex Set · Die Schwarzseherin",
      tagline: "Die Schwarzseherin — illustriertes 12-Tasten-PBT-Set für Vex.",
      description: [
        "Das Vex Set · Die Schwarzseherin bringt illustrierte PBT-Keycaps im Stil von Vex auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "heraut-de-l-arcane": {
    en: {
      name: "Viktor Set · The Herald of the Arcane",
      tagline: "The Herald of the Arcane — 12-key custom illustrated PBT keycap set for Viktor.",
      description: [
        "The Viktor Set · The Herald of the Arcane brings custom illustrated PBT keycaps inspired by Viktor to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Viktor Set · Der Herold des Arcane",
      tagline: "Der Herold des Arcane — illustriertes 12-Tasten-PBT-Set für Viktor.",
      description: [
        "Das Viktor Set · Der Herold des Arcane bringt illustrierte PBT-Keycaps im Stil von Viktor auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "saigneur-pourpre": {
    en: {
      name: "Vladimir Set · The Crimson Reaper",
      tagline: "The Crimson Reaper — 12-key custom illustrated PBT keycap set for Vladimir.",
      description: [
        "The Vladimir Set · The Crimson Reaper brings custom illustrated PBT keycaps inspired by Vladimir to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Vladimir Set · Der blutrote Schnitter",
      tagline: "Der blutrote Schnitter — illustriertes 12-Tasten-PBT-Set für Vladimir.",
      description: [
        "Das Vladimir Set · Der blutrote Schnitter bringt illustrierte PBT-Keycaps im Stil von Vladimir auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "tempete-impitoyable": {
    en: {
      name: "Volibear Set · The Relentless Storm",
      tagline: "The Relentless Storm — 12-key custom illustrated PBT keycap set for Volibear.",
      description: [
        "The Volibear Set · The Relentless Storm brings custom illustrated PBT keycaps inspired by Volibear to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Volibear Set · Der unerbittliche Sturm",
      tagline: "Der unerbittliche Sturm — illustriertes 12-Tasten-PBT-Set für Volibear.",
      description: [
        "Das Volibear Set · Der unerbittliche Sturm bringt illustrierte PBT-Keycaps im Stil von Volibear auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "fureur-dechainee-de-zaun": {
    en: {
      name: "Warwick Set · The Uncaged Wrath of Zaun",
      tagline: "The Uncaged Wrath of Zaun — 12-key custom illustrated PBT keycap set for Warwick.",
      description: [
        "The Warwick Set · The Uncaged Wrath of Zaun brings custom illustrated PBT keycaps inspired by Warwick to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Warwick Set · Zhauns entfesselter Zorn",
      tagline: "Zhauns entfesselter Zorn — illustriertes 12-Tasten-PBT-Set für Warwick.",
      description: [
        "Das Warwick Set · Zhauns entfesselter Zorn bringt illustrierte PBT-Keycaps im Stil von Warwick auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "roi-des-singes": {
    en: {
      name: "Wukong Set · The Monkey King",
      tagline: "The Monkey King — 12-key custom illustrated PBT keycap set for Wukong.",
      description: [
        "The Wukong Set · The Monkey King brings custom illustrated PBT keycaps inspired by Wukong to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Wukong Set · Der Affenkönig",
      tagline: "Der Affenkönig — illustriertes 12-Tasten-PBT-Set für Wukong.",
      description: [
        "Das Wukong Set · Der Affenkönig bringt illustrierte PBT-Keycaps im Stil von Wukong auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "rebelle": {
    en: {
      name: "Xayah Set · The Rebel",
      tagline: "The Rebel — 12-key custom illustrated PBT keycap set for Xayah.",
      description: [
        "The Xayah Set · The Rebel brings custom illustrated PBT keycaps inspired by Xayah to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Xayah Set · Die Rebellin",
      tagline: "Die Rebellin — illustriertes 12-Tasten-PBT-Set für Xayah.",
      description: [
        "Das Xayah Set · Die Rebellin bringt illustrierte PBT-Keycaps im Stil von Xayah auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "mage-supreme": {
    en: {
      name: "Xerath Set · The Magus Ascendant",
      tagline: "The Magus Ascendant — 12-key custom illustrated PBT keycap set for Xerath.",
      description: [
        "The Xerath Set · The Magus Ascendant brings custom illustrated PBT keycaps inspired by Xerath to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Xerath Set · Der aufgestiegene Magier",
      tagline: "Der aufgestiegene Magier — illustriertes 12-Tasten-PBT-Set für Xerath.",
      description: [
        "Das Xerath Set · Der aufgestiegene Magier bringt illustrierte PBT-Keycaps im Stil von Xerath auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "senechal-de-demacia": {
    en: {
      name: "Xin Zhao Set · The Seneschal of Demacia",
      tagline: "The Seneschal of Demacia — 12-key custom illustrated PBT keycap set for Xin Zhao.",
      description: [
        "The Xin Zhao Set · The Seneschal of Demacia brings custom illustrated PBT keycaps inspired by Xin Zhao to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Xin Zhao Set · Der Seneschall von Demacia",
      tagline: "Der Seneschall von Demacia — illustriertes 12-Tasten-PBT-Set für Xin Zhao.",
      description: [
        "Das Xin Zhao Set · Der Seneschall von Demacia bringt illustrierte PBT-Keycaps im Stil von Xin Zhao auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "inoublie": {
    en: {
      name: "Yone Set · The Unforgotten",
      tagline: "The Unforgotten — 12-key custom illustrated PBT keycap set for Yone.",
      description: [
        "The Yone Set · The Unforgotten brings custom illustrated PBT keycaps inspired by Yone to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Yone Set · Der unvergessene Krieger",
      tagline: "Der unvergessene Krieger — illustriertes 12-Tasten-PBT-Set für Yone.",
      description: [
        "Das Yone Set · Der unvergessene Krieger bringt illustrierte PBT-Keycaps im Stil von Yone auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "berger-des-ames": {
    en: {
      name: "Yorick Set · Shepherd of Souls",
      tagline: "Shepherd of Souls — 12-key custom illustrated PBT keycap set for Yorick.",
      description: [
        "The Yorick Set · Shepherd of Souls brings custom illustrated PBT keycaps inspired by Yorick to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Yorick Set · Der Hirte der verlorenen Seelen",
      tagline: "Der Hirte der verlorenen Seelen — illustriertes 12-Tasten-PBT-Set für Yorick.",
      description: [
        "Das Yorick Set · Der Hirte der verlorenen Seelen bringt illustrierte PBT-Keycaps im Stil von Yorick auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "gardienne-du-grimoire": {
    en: {
      name: "Yuumi Set · The Magical Cat",
      tagline: "The Magical Cat — 12-key custom illustrated PBT keycap set for Yuumi.",
      description: [
        "The Yuumi Set · The Magical Cat brings custom illustrated PBT keycaps inspired by Yuumi to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Yuumi Set · Die magische Katze",
      tagline: "Die magische Katze — illustriertes 12-Tasten-PBT-Set für Yuumi.",
      description: [
        "Das Yuumi Set · Die magische Katze bringt illustrierte PBT-Keycaps im Stil von Yuumi auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "arme-secrete": {
    en: {
      name: "Zac Set · The Secret Weapon",
      tagline: "The Secret Weapon — 12-key custom illustrated PBT keycap set for Zac.",
      description: [
        "The Zac Set · The Secret Weapon brings custom illustrated PBT keycaps inspired by Zac to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Zac Set · Die Geheimwaffe",
      tagline: "Die Geheimwaffe — illustriertes 12-Tasten-PBT-Set für Zac.",
      description: [
        "Das Zac Set · Die Geheimwaffe bringt illustrierte PBT-Keycaps im Stil von Zac auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "expert-des-hexplosifs": {
    en: {
      name: "Ziggs Set · The Hexplosives Expert",
      tagline: "The Hexplosives Expert — 12-key custom illustrated PBT keycap set for Ziggs.",
      description: [
        "The Ziggs Set · The Hexplosives Expert brings custom illustrated PBT keycaps inspired by Ziggs to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Ziggs Set · Der Hexplosions-Experte",
      tagline: "Der Hexplosions-Experte — illustriertes 12-Tasten-PBT-Set für Ziggs.",
      description: [
        "Das Ziggs Set · Der Hexplosions-Experte bringt illustrierte PBT-Keycaps im Stil von Ziggs auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "gardien-du-temps": {
    en: {
      name: "Zilean Set · The Chronokeeper",
      tagline: "The Chronokeeper — 12-key custom illustrated PBT keycap set for Zilean.",
      description: [
        "The Zilean Set · The Chronokeeper brings custom illustrated PBT keycaps inspired by Zilean to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Zilean Set · Der Zeitwächter",
      tagline: "Der Zeitwächter — illustriertes 12-Tasten-PBT-Set für Zilean.",
      description: [
        "Das Zilean Set · Der Zeitwächter bringt illustrierte PBT-Keycaps im Stil von Zilean auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "manifestation-du-crepuscule": {
    en: {
      name: "Zoe Set · The Aspect of Twilight",
      tagline: "The Aspect of Twilight — 12-key custom illustrated PBT keycap set for Zoe.",
      description: [
        "The Zoe Set · The Aspect of Twilight brings custom illustrated PBT keycaps inspired by Zoe to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Zoe Set · Der Aspekt des Zwielichts",
      tagline: "Der Aspekt des Zwielichts — illustriertes 12-Tasten-PBT-Set für Zoe.",
      description: [
        "Das Zoe Set · Der Aspekt des Zwielichts bringt illustrierte PBT-Keycaps im Stil von Zoe auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "dame-aux-ronces": {
    en: {
      name: "Zyra Set · Rise of the Thorns",
      tagline: "Rise of the Thorns — 12-key custom illustrated PBT keycap set for Zyra.",
      description: [
        "The Zyra Set · Rise of the Thorns brings custom illustrated PBT keycaps inspired by Zyra to your mechanical keyboard.",
        "12-key pack compatible with ISO and ANSI layouts, crafted in 1.5 mm dye-sub PBT on OEM profile."
      ],
    },
    de: {
      name: "Zyra Set · Die Gebieterin der Dornen",
      tagline: "Die Gebieterin der Dornen — illustriertes 12-Tasten-PBT-Set für Zyra.",
      description: [
        "Das Zyra Set · Die Gebieterin der Dornen bringt illustrierte PBT-Keycaps im Stil von Zyra auf deine mechanische Tastatur.",
        "12-Tasten-Pack kompatibel mit ISO-DE & ANSI aus 1,5 mm sublimiertem PBT im OEM-Profil."
      ],
    },
  },
  "tableau-renarde-neuf-queues": {
    en: {
      name: "Wall Art · “The Nine-Tailed Fox” (Ahri)",
      tagline: "Ahri and her glowing blue orbs on a 90 × 53 cm stretched canvas.",
      description: [
        "“The Nine-Tailed Fox” reproduces Ahri’s iconic Ionian illustration on stretched cotton canvas over a pine frame, keeping her blue spirit orbs and crimson robe deeply saturated.",
        "Ships ready to hang with wall hooks and anchors included.",
      ],
    },
    de: {
      name: "Wandbild · „Die neunschwänzige Füchsin“ (Ahri)",
      tagline: "Ahri und ihre blauen Kugeln auf einer bespannten Leinwand (90 × 53 cm).",
      description: [
        "Das Wandbild „Die neunschwänzige Füchsin“ zeigt Ahri aus Ionia auf einer hochwertig bespannten Baumwoll-Leinwand mit satten Blau- und Rottönen.",
        "Wird aufhängfertig inklusive Haken und Dübeln geliefert.",
      ],
    },
  },
  "tableau-chaos-zaun": {
    en: {
      name: "Wall Art · “Chaos in Zaun” (Jinx)",
      tagline: "Jinx on a 60 × 35 cm brushed metal print: vivid color, zero nails required.",
      description: [
        "“Chaos in Zaun” prints Jinx’s artwork directly onto a 1 mm aluminum plate so her electric blue braids and neon-pink explosions pop off the wall.",
        "Adhesive magnetic mount attaches cleanly without drilling—swap plates in seconds.",
      ],
    },
    de: {
      name: "Wandbild · „Chaos in Zhaun“ (Jinx)",
      tagline: "Jinx auf einer 60 × 35 cm Alu-Platte: brillante Farben, Montage ganz ohne Bohren.",
      description: [
        "Das Wandbild „Chaos in Zhaun“ bringt Jinx’ Illustration auf eine 1 mm starke Aluminiumplatte, sodass ihre blauen Zöpfe und pinken Explosionen intensiv leuchten.",
        "Die selbstklebende Magnethalterung hält ganz ohne Bohren und lässt dich Motive blitzschnell tauschen.",
      ],
    },
  },
  "set-vent-arriere": {
    en: {
      name: "Jett Set · Tailwind",
      tagline: "Cloud white, vivid cyan, and illustrated Jett keycaps (14 or 30-key packs).",
      description: [
        "The Jett Set · Tailwind outfits your keyboard around Valorant’s fastest Duelist. Cloud-white alphas, vivid teal modifiers stamped “VALORANT” and “WATCH THIS,” plus 14 or 30 illustrated keycaps with her abilities, knives, chibi, full left column, and panoramic spacebar.",
        "Thick dye-sub PBT legends keep crisp white and glacial cyan clear round after round until the final clutch.",
      ],
    },
    de: {
      name: "Jett Set · Rückenwind",
      tagline: "Wolkenweiß, leuchtendes Türkis und illustrierte Jett-Keycaps (14- oder 30-Tasten-Packs).",
      description: [
        "Das Jett Set · Rückenwind baut dein Keyboard rund um Valorants schnellste Duellantin auf. Wolkenweiße Alphas, türkisfarbene Akzente mit „VALORANT“ und „WATCH THIS“ sowie 14 oder 30 illustrierte Tasten inklusive Chibi und Leertaste.",
        "Dickes sublimiertes PBT sorgt für dauerhaft scharfe Weiß- und Eisblau-Kontraste – Runde für Runde.",
      ],
    },
  },
  "set-imperatrice": {
    en: {
      name: "Reyna Set · Empress",
      tagline: "Pure white, deep magenta, and illustrated Reyna keycaps (14 or 30-key packs).",
      description: [
        "The Reyna Set · Empress dresses your board around Valorant’s Mexican Duelist. Pure white alphas, deep magenta accents stamped “VALORANT,” “REYNA,” and “THE HUNT BEGINS,” plus 14 or 30 illustrated keycaps with her abilities, weapons, chibi, and spacebar.",
        "Sublimated into thick PBT so rich plum and orchid-magenta hues stay crisp duel after duel.",
      ],
    },
    de: {
      name: "Reyna Set · Herrscherin",
      tagline: "Reinweiß, tiefes Magenta und illustrierte Reyna-Keycaps (14- oder 30-Tasten-Packs).",
      description: [
        "Das Reyna Set · Herrscherin gestaltet dein Keyboard rund um Valorants mexikanische Duellantin. Reinweiße Alphas, tiefes Magenta mit „VALORANT“, „REYNA“ und „THE HUNT BEGINS“ sowie 14 oder 30 illustrierte Tasten samt Leertaste.",
        "In dickem PBT sublimiert, damit Pflaume und Magenta auch nach unzähligen Duellen gestochen scharf bleiben.",
      ],
    },
  },
  "set-division-cosmique": {
    en: {
      name: "Astra Set · Astral Divide",
      tagline: "Cosmic violet, pure white alphas, and illustrated Astra keycaps (14 or 30-key packs).",
      description: [
        "The Astra Set · Astral Divide channels Valorant’s Ghanaian Controller onto your desk. Pure white alphas, cosmic-violet chassis and accents stamped “VALORANT,” “KILL AM!,” and “ASTRA,” plus 14 or 30 illustrated keycaps with her astral stars and spacebar.",
        "Sublimated into 1.5 mm OEM-profile PBT for lasting violet and gold brilliance.",
      ],
    },
    de: {
      name: "Astra Set · Kosmische Teilung",
      tagline: "Kosmisch-Violett, reinweiße Alphas und illustrierte Astra-Keycaps (14- oder 30-Tasten-Packs).",
      description: [
        "Das Astra Set · Kosmische Teilung bringt Valorants Taktikerin aus Ghana auf deine Tastatur. Reinweiße Alphas, kosmisch-violettes Gehäuse mit „VALORANT“, „KILL AM!“ und „ASTRA“ sowie 14 oder 30 illustrierte Tasten.",
        "Sublimiert in 1,5 mm OEM-PBT für dauerhafte Violett- und Gold-Brillanz.",
      ],
    },
  },
  "set-ligne-de-faille": {
    en: {
      name: "Breach Set · Fault Line",
      tagline: "Espresso charcoal, seismic orange, and 14 illustrated Breach keycaps.",
      description: [
        "The Breach Set · Fault Line outfits your keyboard around Valorant’s bionic Swedish Initiator. Crisp white alphas, espresso-charcoal frame stamped “VALORANT,” “POPPED!,” and “BREACH,” plus 14 seismic ability, portrait, and spacebar keycaps.",
        "Sublimated into 1.5 mm OEM-profile PBT so burnt-orange legends stay crisp through every flash.",
      ],
    },
    de: {
      name: "Breach Set · Verwerfungslinie",
      tagline: "Espresso-Anthrazit, seismisches Orange und 14 illustrierte Breach-Keycaps.",
      description: [
        "Das Breach Set · Verwerfungslinie kleidet deine Tastatur im Stil des bionischen Initiators aus Schweden. Weiße Alphas, Anthrazit-Akzente mit „VALORANT“, „POPPED!“ und „BREACH“ sowie 14 illustrierte Tasten samt Leertaste.",
        "Aus 1,5 mm sublimiertem PBT im OEM-Profil für bestmögliche Lesbarkeit.",
      ],
    },
  },
  "set-frappe-orbitale": {
    en: {
      name: "Brimstone Set · Orbital Strike",
      tagline: "Tactical black, orbital amber, and illustrated Brimstone keycaps (14 or 30-key packs).",
      description: [
        "The Brimstone Set · Orbital Strike puts Valorant’s commander in charge of your board. Pure white alphas, matte black accents stamped “VALORANT,” “DEEP FRIED!,” and “BS1,” plus 14 or 30 illustrated smoke, portrait, and spacebar keycaps.",
        "Built in 1.5 mm OEM dye-sub PBT to endure every site execute.",
      ],
    },
    de: {
      name: "Brimstone Set · Orbitalschlag",
      tagline: "Taktisches Schwarz, Orbital-Amber und illustrierte Brimstone-Keycaps (14- oder 30-Tasten-Packs).",
      description: [
        "Das Brimstone Set · Orbitalschlag bringt den Commander aus Valorant ans Steuer deines Setups. Reinweiße Alphas, mattschwarze Akzente mit „VALORANT“, „DEEP FRIED!“ und „BS1“ sowie 14 oder 30 illustrierte Tasten.",
        "1,5 mm OEM-PBT – bereit für jede Site-Execute.",
      ],
    },
  },
  "set-tour-de-force": {
    en: {
      name: "Chamber Set · Tour de Force",
      tagline: "Bronze taupe, champagne gold, and illustrated Chamber keycaps (14 or 30-key packs).",
      description: [
        "The Chamber Set · Tour de Force reflects the tailored elegance of Valorant’s French Sentinel. Pure white alphas, bronze-taupe accents stamped “VALORANT,” “I LOVE THIS GUN,” and “CHAMBER,” plus golden weapons, chibi, and spacebar keycaps.",
        "Sublimated into 1.5 mm OEM-profile PBT pairing watchmaker precision with enduring gold contrast.",
      ],
    },
    de: {
      name: "Chamber Set · Glanzstück",
      tagline: "Bronze-Taupe, Champagner-Gold und illustrierte Chamber-Keycaps (14- oder 30-Tasten-Packs).",
      description: [
        "Das Chamber Set · Glanzstück verkörpert den Stil von Valorants französischem Sentinel. Reinweiße Alphas, Bronze-Taupe-Akzente mit „VALORANT“, „I LOVE THIS GUN“ und „CHAMBER“ sowie goldene Waffen-Keycaps.",
        "1,5 mm OEM-PBT – Uhrmacher-Präzision mit beständigem Goldkontrast.",
      ],
    },
  },
  "set-papillon-immortel": {
    en: {
      name: "Clove Set · Undying Butterfly",
      tagline: "Royal plum, lilac pastel, and illustrated Clove keycaps (14 or 30-key packs).",
      description: [
        "The Clove Set · Undying Butterfly styles your keyboard around Valorant’s Scottish immortal Controller. Crisp white alphas, royal-plum chassis, orchid-violet keys stamped “VALORANT,” “CLOVE,” and “LIKE I NEVER LEFT,” plus butterfly abilities and spacebar.",
        "Sublimated into 1.5 mm OEM-profile PBT to preserve lavender and magenta highlights round after round.",
      ],
    },
    de: {
      name: "Clove Set · Unsterblicher Schmetterling",
      tagline: "Königliches Pflaumenlila, Flieder und illustrierte Clove-Keycaps (14- oder 30-Tasten-Packs).",
      description: [
        "Das Clove Set · Unsterblicher Schmetterling bringt Valorants schottische Taktikerin auf dein Board. Weiße Alphas, tiefes Pflaumenlila und Orchideen-Violett mit „VALORANT“, „CLOVE“ und „LIKE I NEVER LEFT“.",
        "1,5 mm sublimiertes OEM-PBT bewahrt jeden Flieder- und Magenta-Ton dauerhaft.",
      ],
    },
  },
  "set-fil-de-detente": {
    en: {
      name: "Cypher Set · Trapwire",
      tagline: "Cool slate gray, matte black keys, and illustrated Cypher keycaps (14 or 30-key packs).",
      description: [
        "The Cypher Set · Trapwire builds a surveillance station around Valorant’s Moroccan information broker. Crisp white alphas, cool gray chassis, matte-black keys stamped “VALORANT,” “HEAD SHOT,” and “CYPHER,” plus spycam abilities and spacebar.",
        "Sublimated into 1.5 mm OEM-profile PBT for sharp black-and-white clarity round after round.",
      ],
    },
    de: {
      name: "Cypher Set · Stolperdraht",
      tagline: "Helles Grau, mattes Schwarz und illustrierte Cypher-Keycaps (14- oder 30-Tasten-Packs).",
      description: [
        "Das Cypher Set · Stolperdraht holt Valorants marokkanischen Meisterspion auf deine Tastatur. Reinweiße Alphas, hellgraues Gehäuse und mattschwarze Tasten mit „VALORANT“, „HEAD SHOT“ und „CYPHER“.",
        "Aus 1,5 mm sublimiertem OEM-PBT für gestochen scharfen Schwarz-Weiß-Kontrast.",
      ],
    },
  },
  "set-anneau-de-stase": {
    en: {
      name: "Deadlock Set · Barrier Mesh",
      tagline: "Glacier slate, steel blue, and illustrated Deadlock keycaps (14 or 30-key packs).",
      description: [
        "The Deadlock Set · Barrier Mesh equips your keyboard after Valorant’s Norwegian Sentinel. High-contrast slate-navy chassis, icy pearl-white keys stamped “VALORANT,” “GOTCHU!,” and “DEADLOCK,” plus nanowire abilities and spacebar.",
        "Sublimated into 1.5 mm OEM-profile PBT, ready for the toughest overtime rounds on Icebox.",
      ],
    },
    de: {
      name: "Deadlock Set · Stase-Netz",
      tagline: "Eisgrau, Stahlblau und illustrierte Deadlock-Keycaps (14- oder 30-Tasten-Packs).",
      description: [
        "Das Deadlock Set · Stase-Netz gestaltet dein Keyboard rund um Valorants norwegische Sentinel-Agentin. Kontrastreiches Schieferblau mit perlweißen Akzenten („VALORANT“, „GOTCHU!“, „DEADLOCK“) und Nanodraht-Leertaste.",
        "Robustes 1,5-mm-PBT im OEM-Profil – gemacht für harte Overtime-Runden auf Icebox.",
      ],
    },
  },
  "set-tombee-de-la-nuit": {
    en: {
      name: "Fade Set · Nightfall",
      tagline: "Obsidian black, coral crimson, and illustrated Fade keycaps (14 or 30-key packs).",
      description: [
        "The Fade Set · Nightfall pulls your keyboard into the nightmares of Valorant’s Turkish Initiator. Crisp white alphas, obsidian-black chassis and keys stamped “VALORANT,” “FACE YOUR FEAR!,” and “FADE,” with coral-crimson accents and spacebar.",
        "Sublimated into 1.5 mm OEM-profile PBT to keep crimson legends sharp game after game.",
      ],
    },
    de: {
      name: "Fade Set · Einbruch der Nacht",
      tagline: "Obsidianschwarz, Korallenrot und illustrierte Fade-Keycaps (14- oder 30-Tasten-Packs).",
      description: [
        "Das Fade Set · Einbruch der Nacht taucht deine Tastatur in die Albträume der türkischen Initiatorin ein. Reinweiße Alphas, tiefschwarzes Gehäuse und korallenrote Akzente mit „VALORANT“, „FACE YOUR FEAR!“ und „FADE“.",
        "In 1,5 mm OEM-PBT sublimiert für dauerhaft scharfe Kontraste.",
      ],
    },
  },
  "set-bande-a-gekko": {
    en: {
      name: "Gekko Set · Gekko’s Crew",
      tagline: "Electric lime, royal violet, and illustrated Gekko keycaps (14 or 30-key packs).",
      description: [
        "The Gekko Set · Gekko’s Crew brings LA’s vibrant Initiator crew to your keyboard. Crisp white alphas, electric chartreuse chassis stamped “VALORANT,” “GOTCHA,” and purple “GEKKO,” plus Dizzy, Wingman, and panoramic spacebar.",
        "Sublimated into 1.5 mm OEM-profile PBT so neon lime and violet stay vivid round after round.",
      ],
    },
    de: {
      name: "Gekko Set · Gekkos Crew",
      tagline: "Neon-Limette, Violett und illustrierte Gekko-Keycaps (14- oder 30-Tasten-Packs).",
      description: [
        "Das Gekko Set · Gekkos Crew holt den Initiator aus Los Angeles samt seiner Kreaturen auf dein Board. Reinweiße Alphas, neongrünes Gehäuse mit „VALORANT“, „GOTCHA“ und violettem „GEKKO“.",
        "1,5 mm sublimiertes OEM-PBT erhält jeden Neon- und Violett-Ton gestochen scharf.",
      ],
    },
  },
  "set-maree-haute": {
    en: {
      name: "Harbor Set · High Tide",
      tagline: "Mist gray, ocean slate, and 14 illustrated Harbor keycaps.",
      description: [
        "The Harbor Set · High Tide styles your keyboard after Valorant’s Indian Controller. Pure white alphas, mist-gray accents stamped “VALORANT,” “चल हट,” and “Harbor,” plus tidal water abilities, portrait, and panoramic spacebar.",
        "Sublimated into 1.5 mm OEM-profile PBT with a smooth matte texture built to last.",
      ],
    },
    de: {
      name: "Harbor Set · Flutwelle",
      tagline: "Nebelgrau, Ozeanschiefer und 14 illustrierte Harbor-Keycaps.",
      description: [
        "Das Harbor Set · Flutwelle kleidet deine Tastatur in die Farben von Valorants indischem Taktiker. Reinweiße Alphas, nebelgraue Akzente mit „VALORANT“, „चल हट“ und „Harbor“ sowie Wasser-Fähigkeiten.",
        "Aus 1,5 mm starkem OEM-PBT mit angenehmem, mattem Finish.",
      ],
    },
  },
  "set-contrat-mortel": {
    en: {
      name: "Iso Set · Kill Contract",
      tagline: "Royal indigo, pure white, and illustrated Iso keycaps (14 or 30-key packs).",
      description: [
        "The Iso Set · Kill Contract equips your board around Valorant’s Chinese Duelist. Crisp white alphas, royal-indigo frame and keys stamped “VALORANT,” “壹決,” and “ISO,” plus shield abilities, portrait, and spacebar.",
        "Sublimated into 1.5 mm OEM-profile PBT to keep violet and white contrasts sharp duel after duel.",
      ],
    },
    de: {
      name: "Iso Set · Tödlicher Auftrag",
      tagline: "Königsindigo, Reinweiß und illustrierte Iso-Keycaps (14- oder 30-Tasten-Packs).",
      description: [
        "Das Iso Set · Tödlicher Auftrag gestaltet deine Tastatur rund um Valorants chinesischen Duellanten. Reinweiße Alphas, königsindigofarbenes Gehäuse mit „VALORANT“, „壹決“ und „ISO“ samt Schild-Fähigkeiten.",
        "Sublimiert in 1,5 mm OEM-PBT für scharfe Violett-Weiß-Kontraste.",
      ],
    },
  },
  "set-haute-tension": {
    en: {
      name: "Neon Set · High Gear",
      tagline: "Electric cobalt blue, crisp white, and illustrated Neon keycaps (14 or 30-key packs).",
      description: [
        "The Neon Set · High Gear supercharges your keyboard around Valorant’s Filipina Duelist. Pure white alphas, electric cobalt chassis and accents stamped “VALORANT,” “ZAPPED,” and “NEON,” plus lightning abilities, chibi, and spacebar.",
        "Built in 1.5 mm OEM dye-sub PBT to endure high-speed sprints and slides game after game.",
      ],
    },
    de: {
      name: "Neon Set · Hochspannung",
      tagline: "Elektrisches Kobaltblau, Reinweiß und illustrierte Neon-Keycaps (14- oder 30-Tasten-Packs).",
      description: [
        "Das Neon Set · Hochspannung elektrisiert dein Setup im Stil von Valorants philippinischer Duellantin. Reinweiße Alphas, kobaltblaues Gehäuse mit „VALORANT“, „ZAPPED“ und „NEON“ sowie Blitz-Keycaps.",
        "Aus 1,5 mm OEM-PBT – gemacht für Highspeed-Sprints und Slides.",
      ],
    },
  },
  "set-commandement-null": {
    en: {
      name: "KAY/O Set · NULL/cmd",
      tagline: "High-contrast crisp white, obsidian chassis, electric cyan, and KAY/O keycaps (14 or 30-key packs).",
      description: [
        "The KAY/O Set · NULL/cmd arms your keyboard around Valorant’s cybernetic Initiator. Crisp white alphas, obsidian chassis stamped “VALORANT,” “KILL!,” and cyan “KAY/O,” icy cyan WASD, left-column art, and “NO ONE WALKS AWAY” spacebar.",
        "Sublimated into 1.5 mm OEM-profile PBT for razor-sharp contrast built to suppress enemy teams.",
      ],
    },
    de: {
      name: "KAY/O Set · NULL/cmd",
      tagline: "Kontrastreiches Reinweiß, Obsidian, elektrisches Cyan und KAY/O-Keycaps (14- oder 30-Tasten-Packs).",
      description: [
        "Das KAY/O Set · NULL/cmd rüstet dein Keyboard für Valorants kybernetischen Initiator aus. Kontrastreiche weiße Alphas, mattschwarzes Chassis mit „VALORANT“, „KILL!“ und cyanfarbenem „KAY/O“ sowie „NO ONE WALKS AWAY“-Leertaste.",
        "1,5 mm sublimiertes OEM-PBT mit maximalem Schwarz-Weiß-Kontrast.",
      ],
    },
  },
  "set-confinement": {
    en: {
      name: "Killjoy Set · Lockdown",
      tagline: "Emerald green, bright yellow, crisp white, and 14 illustrated Killjoy keycaps.",
      description: [
        "The Killjoy Set · Lockdown styles your keyboard after Valorant’s German engineer. Crisp white alphas, emerald-green accents stamped “VALORANT,” “INITIATED!,” and “KILLJOY,” plus turret abilities, portrait, and holographic spacebar.",
        "Sublimated into 1.5 mm OEM-profile PBT to preserve bright emerald and yellow contrasts round after round.",
      ],
    },
    de: {
      name: "Killjoy Set · Lockdown",
      tagline: "Smaragdgrün, leuchtendes Gelb, Reinweiß und 14 illustrierte Killjoy-Keycaps.",
      description: [
        "Das Killjoy Set · Lockdown holt Valorants deutsche Erfinderin direkt auf deinen Schreibtisch. Reinweiße Alphas, smaragdgrüne Akzente mit „VALORANT“, „INITIATED!“ und „KILLJOY“ sowie Geschütz-Icons.",
        "Sublimiertes 1,5-mm-PBT im OEM-Profil für langanhaltend brillante Smaragd- und Gelb-Töne.",
      ],
    },
  },
  "set-depuis-les-ombres": {
    en: {
      name: "Omen Set · From the Shadows",
      tagline: "Spectral violet, crisp white, and illustrated Omen keycaps (14 or 30-key packs).",
      description: [
        "The Omen Set · From the Shadows shrouds your keyboard in the phantom aura of Valorant’s Shadow Controller. Crisp white alphas, deep spectral-violet accents stamped “VALORANT,” “BEHIND YOU,” and Omen’s hood, plus smoke abilities and spacebar.",
        "Sublimated into 1.5 mm OEM-profile PBT for haunting violet and cyan highlights.",
      ],
    },
    de: {
      name: "Omen Set · Aus den Schatten",
      tagline: "Spektrales Violett, Reinweiß und illustrierte Omen-Keycaps (14- oder 30-Tasten-Packs).",
      description: [
        "Das Omen Set · Aus den Schatten hüllt dein Board in die gespenstische Aura von Valorants Schatten-Taktiker. Reinweiße Alphas, tiefes Spektralviolett mit „VALORANT“, „BEHIND YOU“ und Omens Kapuze.",
        "1,5 mm sublimiertes OEM-PBT bewahrt jedes Violett- und Cyan-Detail.",
      ],
    },
  },
  "set-revanche-ardente": {
    en: {
      name: "Phoenix Set · Run It Back",
      tagline: "Solar gold, blazing orange, and illustrated Phoenix keycaps (14 or 30-key packs).",
      description: [
        "The Phoenix Set · Run It Back ignites your keyboard around Valorant’s British Duelist. Pure white alphas, solar-gold accents stamped “VALORANT,” “SKRRA,” and “PHOENIX,” plus flame abilities and blazing spacebar.",
        "Sublimated into 1.5 mm OEM-profile PBT so golden and fiery hues stay bright through match point.",
      ],
    },
    de: {
      name: "Phoenix Set · Zweite Chance",
      tagline: "Sonnengold, flammendes Orange und illustrierte Phoenix-Keycaps (14- oder 30-Tasten-Packs).",
      description: [
        "Das Phoenix Set · Zweite Chance entfacht die Flammen des britischen Duellanten auf deiner Tastatur. Reinweiße Alphas, Sonnengold-Akzente mit „VALORANT“, „SKRRA“ und „PHOENIX“ sowie feurige Leertaste.",
        "Sublimiert in 1,5 mm OEM-PBT – strahlt bis zum letzten Matchball.",
      ],
    },
  },
  "set-boum-boum": {
    en: {
      name: "Raze Set · Boom Bot",
      tagline: "Explosive orange, teal graffiti, and illustrated Raze keycaps (14 or 30-key packs).",
      description: [
        "The Raze Set · Boom Bot blasts Valorant’s Brazilian Duelist energy onto your desk. Crisp white alphas, vivid orange chassis and keys stamped “VALORANT,” “FIRE IN THE HOLE,” and “RAZE,” plus satchel abilities and spacebar.",
        "Sublimated into 1.5 mm OEM-profile PBT built to survive double-satchel launches and keep graffiti sharp.",
      ],
    },
    de: {
      name: "Raze Set · Sprengstoff",
      tagline: "Explosives Orange, Türkis-Graffiti und illustrierte Raze-Keycaps (14- oder 30-Tasten-Packs).",
      description: [
        "Das Raze Set · Sprengstoff bringt die geballte Energie von Valorants brasilianischer Duellantin auf dein Board. Reinweiße Alphas, knallorange Akzente mit „VALORANT“, „FIRE IN THE HOLE“ und „RAZE“.",
        "Robustes 1,5-mm-PBT im OEM-Profil hält jedes Graffiti gestochen scharf.",
      ],
    },
  },
  "set-orbe-de-jade": {
    en: {
      name: "Sage Set · Healing Orb",
      tagline: "Celadon jade, crisp white, and illustrated Sage keycaps (14 or 30-key packs).",
      description: [
        "The Sage Set · Healing Orb brings the calm precision of Valorant’s Chinese Sentinel to your setup. Crisp white alphas, jade-green accents stamped “VALORANT,” “SHIELD SWORD,” and calligraphic “SAGE,” plus healing orb keys and spacebar.",
        "Sublimated into 1.5 mm OEM-profile PBT to maintain crisp mineral jade clarity round after round.",
      ],
    },
    de: {
      name: "Sage Set · Heilende Sphäre",
      tagline: "Jadetürkis, Reinweiß und illustrierte Sage-Keycaps (14- oder 30-Tasten-Packs).",
      description: [
        "Das Sage Set · Heilende Sphäre bringt die ruhige Präzision der chinesischen Sentinel-Agentin an deinen Platz. Reinweiße Alphas, Jadegrün mit „VALORANT“, „SHIELD SWORD“ und kalligraphischem „SAGE“.",
        "1,5 mm sublimiertes OEM-PBT erhält den mineralischen Jade-Glanz Runde für Runde.",
      ],
    },
  },
  "set-esprit-guide": {
    en: {
      name: "Skye Set · Guiding Light",
      tagline: "Forest emerald, warm botanical cream, and illustrated Skye keycaps (14 or 30-key packs).",
      description: [
        "The Skye Set · Guiding Light outfits your keyboard in the woodland palette of Valorant’s Australian Initiator. Crisp white alphas, forest-green chassis stamped “VALORANT,” “BURIED,” and “SKYE,” plus trailblazer spirits and spacebar.",
        "Sublimated into 1.5 mm OEM-profile PBT pairing comfortable feel with crisp green-and-cream contrast.",
      ],
    },
    de: {
      name: "Skye Set · Leitlicht",
      tagline: "Waldgrün, sanftes Creme und illustrierte Skye-Keycaps (14- oder 30-Tasten-Packs).",
      description: [
        "Das Skye Set · Leitlicht kleidet deine Tastatur in die Naturtöne der australischen Initiatorin. Reinweiße Alphas, Waldgrün mit „VALORANT“, „BURIED“ und „SKYE“ samt ihren Tiergeistern.",
        "1,5 mm OEM-PBT verbindet angenehmes Tippgefühl mit langlebigem Grün-Creme-Kontrast.",
      ],
    },
  },
  "set-fureur-du-chasseur": {
    en: {
      name: "Sova Set · Hunter’s Fury",
      tagline: "Glacial cobalt blue, crisp white, and illustrated Sova keycaps (14 or 30-key packs).",
      description: [
        "The Sova Set · Hunter’s Fury equips your keyboard around Valorant’s tundra marksman. Crisp white alphas, cobalt-blue chassis stamped “VALORANT,” “HUNTER,” and “SOVA,” plus Owl Drone, shock darts, and panoramic spacebar.",
        "Sublimated into 1.5 mm OEM-profile PBT for pinpoint lineups and crystal-clear legends.",
      ],
    },
    de: {
      name: "Sova Set · Zorn des Jägers",
      tagline: "Eisiges Kobaltblau, Reinweiß und illustrierte Sova-Keycaps (14- oder 30-Tasten-Packs).",
      description: [
        "Das Sova Set · Zorn des Jägers rüstet dein Board für den Tundra-Scharfschützen aus Valorant. Reinweiße Alphas, Kobaltblau mit „VALORANT“, „HUNTER“ und „SOVA“ sowie Drohnen- und Pfeil-Tasten.",
        "1,5 mm OEM-PBT – für präzise Lineups und klare Legenden bei jedem Licht.",
      ],
    },
  },
  "set-salve-guidee": {
    en: {
      name: "Tejo Set · Guided Salvo",
      tagline: "High-contrast espresso charcoal, warm golden-cream keys, and 14 illustrated Tejo keycaps.",
      description: [
        "The Tejo Set · Guided Salvo pairs a dark espresso-charcoal base with 14 golden-cream keycaps built around Valorant’s Colombian Initiator: “TEJO” Enter key, “VALORANT” Backspace, portrait Caps Lock, and explosive spacebar.",
        "Sublimated into 1.5 mm OEM-profile PBT, giving every bronze ability icon bold separation.",
      ],
    },
    de: {
      name: "Tejo Set · Gelenkte Salve",
      tagline: "Kontrastreiches Espresso-Anthrazit, Goldcreme-Tasten und 14 illustrierte Tejo-Keycaps.",
      description: [
        "Das Tejo Set · Gelenkte Salve kombiniert eine dunkle Espresso-Anthrazit-Basis mit 14 goldcremefarbenen Keycaps des kolumbianischen Initiators: „TEJO“-Enter, „VALORANT“-Rücktaste, Portrait und explosive Leertaste.",
        "Aus 1,5 mm OEM-PBT – hebt jedes Bronze-Icon kontrastreich hervor.",
      ],
    },
  },
  "set-nid-de-viper": {
    en: {
      name: "Viper Set · Viper’s Pit",
      tagline: "Deep venom green, crisp white, and illustrated Viper keycaps (14 or 30-key packs).",
      description: [
        "The Viper Set · Viper’s Pit unleashes the acid palette of Valorant’s American chemist onto your desk. Crisp white alphas, deep forest-venom accents stamped “VALORANT,” “TOXINS GOING UP!,” and coiled snake emblem, plus toxin spacebar.",
        "Sublimated into 1.5 mm OEM-profile PBT to keep acid-green and white contrasts razor sharp.",
      ],
    },
    de: {
      name: "Viper Set · Schlangengrube",
      tagline: "Tiefes Giftgrün, Reinweiß und illustrierte Viper-Keycaps (14- oder 30-Tasten-Packs).",
      description: [
        "Das Viper Set · Schlangengrube entfesselt das Säuredesign der US-Chemikerin auf deiner Tastatur. Reinweiße Alphas, tiefes Giftgrün mit „VALORANT“, „TOXINS GOING UP!“ und Schlangen-Enter.",
        "1,5 mm sublimiertes OEM-PBT erhält den giftgrün-weißen Kontrast dauerhaft scharf.",
      ],
    },
  },
  "set-jardin-d-acier": {
    en: {
      name: "Vyse Set · Steel Garden",
      tagline: "High-contrast violet slate, metallic lavender-silver, and illustrated Vyse keycaps (14 or 30-key packs).",
      description: [
        "The Vyse Set · Steel Garden sets a dark obsidian-violet base against metallic lavender-silver keycaps inspired by Valorant’s metallurgist Sentinel: thorny “VYSE” Enter key, “VALORANT” Backspace, and “ALL PATHS END WITH VYSE” spacebar.",
        "Sublimated into 1.5 mm OEM-profile PBT so every metallic thorn stands out sharply.",
      ],
    },
    de: {
      name: "Vyse Set · Stahlgarten",
      tagline: "Kontrastreiches Schieferviolett, Silber-Lavendel und illustrierte Vyse-Keycaps (14- oder 30-Tasten-Packs).",
      description: [
        "Das Vyse Set · Stahlgarten setzt ein dunkles Obsidian-Violett gegen metallisch-silberne Tasten im Design der Metallurgist-Sentinel-Agentin: mit dornigem „VYSE“-Enter, „VALORANT“-Rücktaste und „ALL PATHS END WITH VYSE“-Leertaste.",
        "Aus 1,5 mm OEM-PBT – jede violette Rose und Klinge sticht gestochen scharf hervor.",
      ],
    },
  },
  "set-prisme-convergent": {
    en: {
      name: "Waylay Set · Convergent Light",
      tagline: "High-contrast deep indigo and expanded 30-key prismatic pack for Waylay.",
      description: [
        "The Waylay Set · Convergent Light styles your keyboard after Valorant’s Thai prismatic Duelist. High-contrast dark indigo alphas frame 30 iridescent white & lavender keycaps: full left-column art, WASD cluster, “WAYLAY” tag, chibi Shift, and luminous spacebar.",
        "Sublimated into 1.5 mm OEM-profile PBT, covering every major action zone on your keyboard.",
      ],
    },
    de: {
      name: "Waylay Set · Konvergierendes Prisma",
      tagline: "Kontrastreiches Tief-Indigo und erweitertes 30-Tasten-Prismapack für Waylay.",
      description: [
        "Das Waylay Set · Konvergierendes Prisma gestaltet dein Board rund um Valorants thailändische Licht-Duellantin. Dunkle Indigo-Alphas umrahmen 30 schillernd weiße und lavendelfarbene Tasten samt linker Spalte, WASD, „WAYLAY“ und Leertaste.",
        "Aus 1,5 mm OEM-PBT – deckt alle zentralen Aktionszonen ab.",
      ],
    },
  },
  "set-faille-dimensionnelle": {
    en: {
      name: "Yoru Set · Dimensional Drift",
      tagline: "Electric sapphire blue, crisp white, and illustrated Yoru keycaps (14 or 30-key packs).",
      description: [
        "The Yoru Set · Dimensional Drift tears open a dimensional rift across your board for Valorant’s Japanese Duelist. Crisp white alphas, electric sapphire-blue accents stamped “VALORANT,” “HEADSHOT,” and “YORU,” plus Oni mask and rift spacebar.",
        "Sublimated into 1.5 mm OEM-profile PBT to keep electric blue highlights sharp across every teleport.",
      ],
    },
    de: {
      name: "Yoru Set · Dimensionsdrift",
      tagline: "Elektrisches Saphirblau, Reinweiß und illustrierte Yoru-Keycaps (14- oder 30-Tasten-Packs).",
      description: [
        "Das Yoru Set · Dimensionsdrift öffnet einen Dimensionsriss auf deiner Tastatur für Valorants japanischen Duellanten. Reinweiße Alphas, saphirblaue Akzente mit „VALORANT“, „HEADSHOT“ und „YORU“ samt Oni-Maske.",
        "1,5 mm sublimiertes OEM-PBT erhält jedes elektrische Blau bei jedem Teleport klar.",
      ],
    },
  },
};
