import { ShopCatalogue } from "@/app/components/shop/shop-catalogue";
import { SiteHeader } from "@/app/components/site-header";
import { cardVisualsBySlug } from "@/app/lib/fan-art";
import { pageMetadata } from "@/content/pages";
import { PRODUCTS } from "@/content/products";
export const metadata = pageMetadata("/boutique");
export default function ShopPage() {
  return (
    <>
      <SiteHeader current="/boutique" />
      <main id="contenu" tabIndex={-1} className="shell">
        <div className="section-heading section section--tight">
          <p className="eyebrow">Boutique</p>
          <h1>Toute la boutique</h1>
          <p className="lead">Keycaps League of Legends et Valorant, tableaux des champions de Runeterra. Filtrez par type, univers, collection ou profil.</p>
        </div>
        <ShopCatalogue visuals={cardVisualsBySlug(PRODUCTS)} />
      </main>
    </>
  );
}
