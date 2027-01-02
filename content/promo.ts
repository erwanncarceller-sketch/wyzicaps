import type { Locale } from "@/content/i18n";

export type PromoBannerCopy = {
  readonly regionAria: string;
  readonly badge: string;
  readonly message: string;
  readonly copyAria: string;
  readonly copiedLabel: string;
  readonly dismissAria: string;
};

export const PROMO_BANNER = {
  enabled: true,
  code: "WYZI20",
  discountPercent: 20,
  expiresAt: "2027-01-09T04:02:00+01:00",
  copy: {
    en: {
      regionAria: "Launch promotion",
      badge: "-20%",
      message: "Launch offer: 20% off your 1st order until Jan 9 with code",
      copyAria: "Copy promo code WYZI20",
      copiedLabel: "Copied!",
      dismissAria: "Close announcement",
    },
    fr: {
      regionAria: "Offre de lancement",
      badge: "-20 %",
      message: "Offre de lancement : -20 % sur votre 1ʳᵉ commande jusqu’au 9 janv. avec le code",
      copyAria: "Copier le code promo WYZI20",
      copiedLabel: "Copié !",
      dismissAria: "Fermer le bandeau",
    },
    de: {
      regionAria: "Launch-Angebot",
      badge: "-20 %",
      message: "Launch-Angebot: 20 % Rabatt auf deine 1. Bestellung bis 9. Jan. mit Code",
      copyAria: "Rabattcode WYZI20 kopieren",
      copiedLabel: "Kopiert!",
      dismissAria: "Hinweis schließen",
    },
  } satisfies Record<Locale, PromoBannerCopy>,
} as const;

export function isPromoBannerActive(nowMs: number = Date.now()): boolean {
  return PROMO_BANNER.enabled && nowMs < Date.parse(PROMO_BANNER.expiresAt);
}
