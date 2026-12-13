import type { Metadata } from "next";
import { DEFAULT_LOCALE, type Locale } from "@/content/i18n";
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

// Source unique de la navigation, du sitemap, des métadonnées et des tests (EN par défaut).
export const PAGES: readonly PageEntry[] = [
  {
    route: "/",
    label: "Home",
    title: "League of Legends & Valorant Keycaps",
    description: "Custom keycap sets inspired by League of Legends champions and Valorant agents in a demo storefront.",
    nav: false,
  },
  {
    route: "/league-of-legends",
    label: "League of Legends",
    title: "League of Legends Universe",
    description: "Keycap sets inspired by League of Legends champions.",
    nav: true,
    universe: "lol",
  },
  {
    route: "/valorant",
    label: "Valorant",
    title: "Valorant Universe",
    description: "Custom keycap sets inspired by Valorant agents.",
    nav: true,
    universe: "valorant",
  },
  {
    route: "/boutique",
    label: "Shop",
    title: "Full catalog",
    description: "Browse all keycaps filtered by type, universe, profile, and price.",
    nav: true,
  },
  {
    route: "/panier",
    label: "Cart",
    title: "Your cart",
    description: "Review your cart items, adjust quantities, and check shipping and totals in the demo store.",
    nav: false,
  },
];

const PAGES_LOCALE: Record<Locale, Record<string, { label: string; title: string; description: string }>> = {
  en: Object.fromEntries(PAGES.map((p) => [p.route, { label: p.label, title: p.title, description: p.description }])),
  fr: {
    "/": {
      label: "Accueil",
      title: "Keycaps League of Legends et Valorant",
      description: "Keycaps inspirées des champions de League of Legends et des agents de Valorant, dans une boutique de démonstration.",
    },
    "/league-of-legends": {
      label: "League of Legends",
      title: "Univers League of Legends",
      description: "Jeux de touches inspirés des champions de League of Legends.",
    },
    "/valorant": {
      label: "Valorant",
      title: "Univers Valorant",
      description: "Jeux de touches inspirés des agents de Valorant.",
    },
    "/boutique": {
      label: "Boutique",
      title: "Toute la boutique",
      description: "Parcourez toutes les keycaps, filtrées par type, univers, profil et prix.",
    },
    "/panier": {
      label: "Panier",
      title: "Votre panier",
      description: "Relisez les articles de votre panier, ajustez les quantités et consultez la livraison et le total de la commande de démonstration.",
    },
  },
  de: {
    "/": {
      label: "Startseite",
      title: "Keycaps für League of Legends und Valorant",
      description: "Von League-of-Legends-Champions und Valorant-Agenten inspirierte Keycaps im Demo-Shop.",
    },
    "/league-of-legends": {
      label: "League of Legends",
      title: "League of Legends Universum",
      description: "Tastenkappen-Sets inspiriert von League-of-Legends-Champions.",
    },
    "/valorant": {
      label: "Valorant",
      title: "Valorant Universum",
      description: "Tastenkappen-Sets inspiriert von Valorant-Agenten.",
    },
    "/boutique": {
      label: "Shop",
      title: "Gesamter Katalog",
      description: "Alle Keycaps gefiltert nach Typ, Universum, Profil und Preis.",
    },
    "/panier": {
      label: "Warenkorb",
      title: "Dein Warenkorb",
      description: "Überprüfe deine Artikel im Warenkorb, passe Mengen an und sieh dir Versand sowie Gesamtsumme im Demo-Shop an.",
    },
  },
};

export function getPageCopy(route: string, locale: Locale = DEFAULT_LOCALE) {
  return PAGES_LOCALE[locale][route] ?? PAGES_LOCALE.en[route];
}

export function pageMetadata(route: string, locale: Locale = DEFAULT_LOCALE): Metadata {
  const base = PAGES.find((entry) => entry.route === route);
  if (!base) throw new Error(`Unknown page: ${route}`);
  const copy = getPageCopy(route, locale) ?? base;
  const isHome = route === "/";
  const shownTitle = isHome ? `${SITE.name} | ${copy.title}` : `${copy.title} | ${SITE.name}`;
  return {
    title: isHome ? { absolute: shownTitle } : copy.title,
    description: copy.description,
    alternates: { canonical: route },
    openGraph: { title: shownTitle, description: copy.description, url: route },
  };
}
