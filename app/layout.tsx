import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { CatalogProvider } from "@/app/components/catalog-provider";
import { LocaleProvider } from "@/app/components/locale-provider";
import { SiteFooter } from "@/app/components/site-footer";
import { TrackingConsent } from "@/app/components/tracking-consent";
import { getCatalog, getShippingConfig, getTrackingConfig, toClientCatalog } from "@/app/lib/catalog";
import { getCurrency, getLocale } from "@/app/lib/locale-server";
import { LOCALE_OPTIONS, UI_COPY } from "@/content/i18n";
import { SITE } from "@/content/site";
import { buildOrganizationJsonLd, preconnectSanityCdn, serializeJsonLd } from "@/lib/seo";
import { buildGoogleConsentBootstrapScript } from "@/lib/tracking";
import "./globals.css";

// Polices des univers, auto-hébergées (SIL Open Font License 1.1, licences dans app/fonts/) : compatibles avec font-src 'self'.
// Cinzel : League of Legends. Teko : Valorant. Le socle WyziCaps garde les polices système.
// Fichiers WOFF2 réduits aux caractères latins (français compris) : 40 Ko au total au lieu de 410 Ko en TTF.
const cinzel = localFont({
  src: "./fonts/Cinzel-Variable-latin.woff2",
  variable: "--font-cinzel",
  weight: "400 900",
  display: "swap",
  fallback: ["Georgia", "serif"]
});
const teko = localFont({
  src: "./fonts/Teko-Variable-latin.woff2",
  variable: "--font-teko",
  weight: "300 700",
  display: "swap",
  fallback: ["Bahnschrift", "Arial Narrow", "sans-serif"]
});

const indexable = process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const description = locale === "en" ? SITE.description : UI_COPY[locale].siteDescription;
  const ogLocale = LOCALE_OPTIONS.find((item) => item.id === locale)?.ogLocale ?? SITE.locale;
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: SITE.name,
      template: `%s | ${SITE.name}`
    },
    description,
    icons: {
      icon: [
        { url: "/brand/wyzicaps-icon-48.png", sizes: "48x48", type: "image/png" },
        { url: "/brand/wyzicaps-icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/brand/wyzicaps-icon.png", sizes: "512x512", type: "image/png" },
        { url: "/icon.svg", type: "image/svg+xml" },
      ],
      shortcut: "/brand/wyzicaps-icon-48.png",
    },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: ogLocale,
      title: SITE.name,
      description
    },
    robots: {
      index: indexable,
      follow: indexable
    },
    verification: {
      google: "fFpF23UsZ1Ai4G0fotIdme05c3XrEdqT8yErKcRfvug",
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#070B14",
  colorScheme: "dark"
};

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  preconnectSanityCdn();
  const [locale, catalog, shipping, tracking] = await Promise.all([
    getLocale(),
    getCatalog(),
    getShippingConfig(),
    getTrackingConfig(),
  ]);
  const currency = await getCurrency(locale);
  const clientCatalog = toClientCatalog(catalog);
  const copy = UI_COPY[locale];
  return (
    // data-scroll-behavior : depuis Next 16, sans cet attribut, le défilement doux (globals.css) reste actif pendant
    // une navigation ; le retour en haut de la nouvelle page est alors annulé et la page s'ouvre au milieu ou en bas.
    <html lang={locale} data-scroll-behavior="smooth" className={`${cinzel.variable} ${teko.variable}`}>
      <head>
        <meta name="facebook-domain-verification" content="gej1peymmimmhcv10vgybh4rktycaa" />
        {tracking.gtmId || tracking.googleAdsId || tracking.ga4Id ? (
          <script
            id="wyzicaps-consent-default"
            dangerouslySetInnerHTML={{
              __html: buildGoogleConsentBootstrapScript(
                tracking.gtmId,
                tracking.googleAdsId,
                tracking.ga4Id
              ),
            }}
          />
        ) : null}
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildOrganizationJsonLd(siteUrl)) }}
        />
        <LocaleProvider initialLocale={locale} initialCurrency={currency}>
          <CatalogProvider products={clientCatalog.products} translations={clientCatalog.translations} shipping={shipping} tracking={tracking}>
            <a className="skip-link" href="#contenu">{copy.skipLink}</a>
            {children}
            <SiteFooter />
            <TrackingConsent />
          </CatalogProvider>
        </LocaleProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
