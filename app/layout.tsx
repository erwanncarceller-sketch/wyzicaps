import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { SiteFooter } from "@/app/components/site-footer";
import { SITE } from "@/content/site";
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
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: SITE.name,
    template: `%s | ${SITE.name}`
  },
  description: SITE.description,
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: SITE.locale,
    title: SITE.name,
    description: SITE.description
  },
  robots: {
    index: indexable,
    follow: indexable
  }
};
export const viewport: Viewport = {
  themeColor: "#070B14",
  colorScheme: "dark"
};
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    // data-scroll-behavior : depuis Next 16, sans cet attribut, le défilement doux (globals.css) reste actif pendant
    // une navigation ; le retour en haut de la nouvelle page est alors annulé et la page s'ouvre au milieu ou en bas.
    <html lang="fr" data-scroll-behavior="smooth" className={`${cinzel.variable} ${teko.variable}`}>
      <body>
        <a className="skip-link" href="#contenu">Aller au contenu principal</a>
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
