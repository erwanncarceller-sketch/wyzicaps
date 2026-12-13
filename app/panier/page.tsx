import type { Metadata } from "next";
import { CartView } from "@/app/components/cart/cart-view";
import { SiteHeader } from "@/app/components/site-header";
import { getCatalogProducts } from "@/app/lib/catalog";
import { cardVisualsBySlug } from "@/app/lib/fan-art";
import { getLocale } from "@/app/lib/locale-server";
import { UI_COPY } from "@/content/i18n";
import { pageMetadata } from "@/content/pages";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/panier", await getLocale());
}

export default async function CartPage({
  searchParams,
}: {
  searchParams: Promise<{ canceled?: string | string[] }>;
}) {
  const [locale, products, params] = await Promise.all([getLocale(), getCatalogProducts(), searchParams]);
  const copy = UI_COPY[locale].cart;
  return (
    <>
      <SiteHeader current="/panier" />
      <main id="contenu" tabIndex={-1} className="shell">
        <div className="section-heading section section--tight">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1>{copy.title}</h1>
        </div>
        <CartView visuals={cardVisualsBySlug(products)} canceled={params.canceled === "1"} />
      </main>
    </>
  );
}
