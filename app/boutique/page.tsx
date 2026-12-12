import { ShopCatalogue } from "@/app/components/shop/shop-catalogue";
import { SiteHeader } from "@/app/components/site-header";
import { cardVisualsBySlug } from "@/app/lib/fan-art";
import { pageMetadata } from "@/content/pages";
import { PRODUCTS } from "@/content/products";
export const metadata = pageMetadata("/boutique");
/** Longueur maximale retenue pour une recherche (paramètre d'adresse, donc saisie libre). */
const MAX_QUERY = 80;
export default async function ShopPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q ?? "").trim().slice(0, MAX_QUERY);
  return (
    <>
      <SiteHeader current="/boutique" />
      <main id="contenu" tabIndex={-1} className="shell">
        <div className="section-heading section section--tight">
          <p className="eyebrow">Boutique</p>
          <h1>Toute la boutique</h1>
          <p className="lead">Keycaps League of Legends et Valorant, tableaux des champions de Runeterra. Recherchez un produit, ou filtrez par type, univers, collection et profil.</p>
        </div>
        {/* key : une nouvelle recherche repart de filtres vierges. */}
        <ShopCatalogue key={query} visuals={cardVisualsBySlug(PRODUCTS)} query={query} />
      </main>
    </>
  );
}
