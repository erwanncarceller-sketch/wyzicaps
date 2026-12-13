import { SITE } from "./site";

export const LEGAL = {
  publisher: {
    name: "WyZiCaps (WyZiCorp — Dorthe Logan)",
    legalForm: "Entrepreneur individuel (EI)",
    postalAddress: "28 rue de la Visitation, 26200 Montélimar, France",
    registration: "SIRET 108 111 436 00011",
    vatNumber: "TVA non applicable, art. 293 B du CGI",
    email: `${SITE.email} / wyzicorp@gmail.com`,
    phone: "+33 6 79 37 44 53",
    publicationDirector: "Dorthe Logan",
  },
  hosting: {
    provider: "Vercel",
    legalName: "Vercel Inc.",
    postalAddress: "440 N Barranca Ave #4133, Covina, CA 91723, United States",
    phone: "Support en ligne (vercel.com/contact)",
    email: "privacy@vercel.com",
  },
  privacy: {
    contact: `${SITE.email} / wyzicorp@gmail.com`,
    retention: "Données de commande conservées pendant la durée légale applicable (obligations comptables et garanties), puis supprimées ou anonymisées.",
  },
  tracking: {
    usesConsentRequiredTrackers: false,
    statement: "Aucun cookie publicitaire ni traceur d’audience n’est déposé. Le panier est conservé dans le stockage local de votre navigateur (clé wyzicaps:panier:v1), et vos préférences de langue (wyzicaps_lang) et de devise (wyzicaps_currency) sont enregistrées dans des cookies strictement fonctionnels.",
  },
} as const;

