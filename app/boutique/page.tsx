import { ShopCatalogue } from "@/app/components/shop/shop-catalogue";
import { SiteHeader } from "@/app/components/site-header";
import { pageMetadata } from "@/content/pages";

export const metadata = pageMetadata("/boutique");

export default function ShopPage() {
  return (
    <>
      <SiteHeader current="/boutique" />
      <main id="contenu" tabIndex={-1} className="shell">
        <div className="section-heading section section--tight">
          <p className="eyebrow">Boutique</p>
          <h1>Toutes les touches</h1>
          <p className="lead">Quatorze références, de la touche unique au jeu complet. Filtrez par catégorie ou par profil.</p>
        </div>
        <ShopCatalogue />
      </main>
    </>
  );
}
