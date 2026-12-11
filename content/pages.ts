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
    "title": "Touches de clavier mécanique à personnaliser",
    "description": "Jeux de touches, touches uniques et accessoires pour clavier mécanique, choisis et décrits avec soin dans une boutique de démonstration.",
    "nav": false
  },
  {
    "route": "/boutique",
    "label": "Boutique",
    "title": "Boutique de touches et d’accessoires",
    "description": "Parcourez les jeux de touches, touches uniques et accessoires de la boutique, filtrés par catégorie, profil et prix.",
    "nav": true
  },
  {
    "route": "/a-propos",
    "label": "À propos",
    "title": "L’atelier et sa manière de faire",
    "description": "L’histoire imaginaire de l’atelier WyziKeyCaps, ses matériaux, sa méthode et ses trois engagements.",
    "nav": true
  },
  {
    "route": "/contact",
    "label": "Contact",
    "title": "Écrire à l’atelier",
    "description": "Une question sur une touche, un profil ou une commande ? Écrivez à l’atelier avec le formulaire : votre messagerie s’ouvre avec le message prêt.",
    "nav": true
  },
  {
    "route": "/panier",
    "label": "Panier",
    "title": "Votre panier",
    "description": "Relisez les articles de votre panier, ajustez les quantités et consultez la livraison et le total de la commande de démonstration.",
    "nav": false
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

