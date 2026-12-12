import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { SiteFooter } from "@/app/components/site-footer";
import { SITE } from "@/content/site";
import "./globals.css";
// Cinzel (SIL Open Font License 1.1, voir app/fonts/OFL.txt) : auto-hébergée, donc compatible avec font-src 'self'.
const cinzel = localFont({
  src: "./fonts/Cinzel-Variable.ttf",
  variable: "--font-cinzel",
  weight: "400 900",
  display: "swap",
  fallback: ["Georgia", "serif"]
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
    <html lang="fr" className={cinzel.variable}>
      <body>
        <a className="skip-link" href="#contenu">Aller au contenu principal</a>
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
