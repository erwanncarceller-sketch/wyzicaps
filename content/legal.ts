import { SITE } from "./site";

export const LEGAL = {
  publisher: {
    name: SITE.name,
    legalForm: "À compléter avant publication",
    postalAddress: "À compléter avant publication",
    registration: "À compléter si applicable (SIREN, RCS ou RM)",
    vatNumber: "À compléter si applicable",
    email: SITE.email,
    phone: "À compléter avant publication",
    publicationDirector: "À compléter avant publication",
  },
  hosting: {
    provider: "À compléter avant publication",
    legalName: "À compléter avant publication",
    postalAddress: "À compléter avant publication",
    phone: "À compléter avant publication",
    email: "À compléter avant publication",
  },
  privacy: {
    contact: SITE.email,
    retention: "Durée strictement nécessaire au traitement de la demande, puis archivage selon les obligations applicables.",
  },
  tracking: {
    usesConsentRequiredTrackers: false,
    statement: "Aucun cookie ni traceur n’est déposé. Le panier est conservé dans le stockage local de votre navigateur (clé wyzikeycaps:panier:v1), strictement nécessaire au service demandé, et n’est jamais transmis.",
  },
} as const;

