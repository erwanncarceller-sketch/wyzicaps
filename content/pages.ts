import type { Metadata } from "next";
import { SITE } from "@/content/site";

export type PageEntry = {
  readonly route: string;
  readonly label: string;
  readonly title: string;
  readonly description: string;
  readonly nav: boolean;
};

// Généré depuis presets/<nom>/preset.json : source unique de la navigation, du sitemap, des métadonnées et des tests.
export const PAGES: readonly PageEntry[] = [
  {
    "route": "/",
    "label": "Accueil",
    "title": "Une offre claire pour vos clients",
    "description": "Présentez votre promesse, trois bénéfices vérifiables et la prochaine étape pour vous contacter, en quelques secondes de lecture.",
    "nav": false
  },
  {
    "route": "/offres",
    "label": "Offres",
    "title": "Offres et tarifs",
    "description": "Comparez les formules proposées, leur contenu et leur tarif, puis retrouvez les réponses aux questions les plus fréquentes.",
    "nav": true
  },
  {
    "route": "/a-propos",
    "label": "À propos",
    "title": "À propos de l’entreprise",
    "description": "Découvrez qui est derrière l’entreprise, sa manière de travailler et les engagements pris auprès de chaque client.",
    "nav": true
  },
  {
    "route": "/contact",
    "label": "Contact",
    "title": "Contacter l’entreprise",
    "description": "Décrivez votre besoin avec le formulaire de contact : l’entreprise vous répond avec une proposition claire et un délai.",
    "nav": true
  }
];

export function pageMetadata(route: string): Metadata {
  const page = PAGES.find((entry) => entry.route === route);
  if (!page) throw new Error(`Page inconnue : ${route}`);
  const isHome = route === "/";
  const shownTitle = isHome ? `${SITE.name} | ${page.title}` : `${page.title} | ${SITE.name}`;
  return {
    title: isHome ? { absolute: shownTitle } : page.title,
    description: page.description,
    alternates: { canonical: route },
    openGraph: { title: shownTitle, description: page.description, url: route }
  };
}
