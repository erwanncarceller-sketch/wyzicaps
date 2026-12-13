import type { Metadata } from "next";
import { ShopCatalogue } from "@/app/components/shop/shop-catalogue";
import { SiteHeader } from "@/app/components/site-header";
import { getCatalogProducts } from "@/app/lib/catalog";
import { cardVisualsBySlug } from "@/app/lib/fan-art";
import { getLocale } from "@/app/lib/locale-server";
import { UI_COPY } from "@/content/i18n";
import { pageMetadata } from "@/content/pages";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/boutique", await getLocale());
}

/** Longueur maximale retenue pour une recherche (paramètre d'adresse, donc saisie libre). */
const MAX_QUERY = 80;

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q ?? "").trim().slice(0, MAX_QUERY);
  const [locale, products] = await Promise.all([getLocale(), getCatalogProducts()]);
  const copy = UI_COPY[locale].shop;

  return (
    <>
      <SiteHeader current="/boutique" />
      <main id="contenu" tabIndex={-1} className="shell">
        <div className="section-heading section section--tight">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1>{copy.title}</h1>
          <p className="lead">{copy.lead}</p>
        </div>
        {/* key : une nouvelle recherche repart de filtres vierges. */}
        <ShopCatalogue key={query} visuals={cardVisualsBySlug(products)} query={query} />
      </main>
    </>
  );
}
