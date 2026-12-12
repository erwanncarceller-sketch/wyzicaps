import { ShopCatalogue } from "@/app/components/shop/shop-catalogue";
import { SiteHeader } from "@/app/components/site-header";
import { getFanArt } from "@/app/lib/fan-art";
import { pageMetadata } from "@/content/pages";
import { PRODUCTS } from "@/content/products";
export const metadata = pageMetadata("/boutique");
export default function ShopPage() {
  const portraits = Object.fromEntries(PRODUCTS.map((product) => [product.slug, getFanArt(product.champion).loading]));
  return (
    <>
      <SiteHeader current="/boutique" />
      <main id="contenu" tabIndex={-1} className="shell">
        <div className="section-heading section section--tight">
          <p className="eyebrow">Boutique</p>
          <h1>Toutes les touches</h1>
          <p className="lead">Quatorze créations venues de six régions de Runeterra, de la touche unique au jeu complet. Filtrez par catégorie, région ou profil.</p>
        </div>
        <ShopCatalogue portraits={portraits} />
      </main>
    </>
  );
}
