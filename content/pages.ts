import type { Metadata } from "next";
import { SITE } from "@/content/site";
export type PageEntry = {
  readonly route: string;
  readonly label: string;
  readonly title: string;
  readonly description: string;
  readonly nav: boolean;
  /** Univers dont la page porte l'identité visuelle (repère coloré dans la navigation). */
  readonly universe?: "lol" | "valorant";
};
// Source unique de la navigation, du sitemap, des métadonnées et des tests.
export const PAGES: readonly PageEntry[] = [
  {
    "route": "/",
    "label": "Accueil",
    "title": "Keycaps et tableaux League of Legends et Valorant",
    "description": "Keycaps inspirées des champions de League of Legends et des agents de Valorant, et tableaux des champions, dans une boutique de démonstration.",
    "nav": false
  },
  {
    "route": "/league-of-legends",
    "label": "League of Legends",
    "title": "Univers League of Legends",
    "description": "Jeux de touches, touches artisanales et tableaux inspirés des champions et des six régions de Runeterra.",
    "nav": true,
    "universe": "lol"
  },
  {
    "route": "/valorant",
    "label": "Valorant",
    "title": "Univers Valorant",
    "description": "Jeux de touches et touches uniques inspirés des agents de Valorant : duellistes, initiateurs, contrôleurs et sentinelles.",
    "nav": true,
    "universe": "valorant"
  },
  {
    "route": "/boutique",
    "label": "Boutique",
    "title": "Toute la boutique",
    "description": "Parcourez toutes les keycaps et tous les tableaux, filtrés par type, univers, collection, profil et prix.",
    "nav": true
  },
  {
    "route": "/a-propos",
    "label": "À propos",
    "title": "L’atelier et sa manière de faire",
    "description": "L’histoire imaginaire de l’atelier WyziCaps, projet de fan de League of Legends et de Valorant : ses matériaux, sa méthode et ses engagements.",
    "nav": true
  },
  {
    "route": "/contact",
    "label": "Contact",
    "title": "Écrire à l’atelier",
    "description": "Une question sur une touche, un tableau ou une commande ? Écrivez à l’atelier avec le formulaire : votre messagerie s’ouvre avec le message prêt.",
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
