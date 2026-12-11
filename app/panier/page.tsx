import { CartView } from "@/app/components/cart/cart-view";
import { SiteHeader } from "@/app/components/site-header";
import { pageMetadata } from "@/content/pages";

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
        <CartView />
      </main>
    </>
  );
}
