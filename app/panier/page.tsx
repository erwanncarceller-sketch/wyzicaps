import { CartView } from "@/app/components/cart/cart-view";
import { SiteHeader } from "@/app/components/site-header";
import { cardVisualsBySlug } from "@/app/lib/fan-art";
import { pageMetadata } from "@/content/pages";
import { PRODUCTS } from "@/content/products";
export const metadata = pageMetadata("/panier");
export default function CartPage() {
  return (
    <>
      <SiteHeader current="/panier" />
      <main id="contenu" tabIndex={-1} className="shell">
        <div className="section-heading section section--tight">
          <p className="eyebrow">Panier</p>
          <h1>Votre panier</h1>
        </div>
        <CartView visuals={cardVisualsBySlug(PRODUCTS)} />
      </main>
    </>
  );
}
