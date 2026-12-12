import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/app/components/cart/add-to-cart-button";
import { ProductCard } from "@/app/components/shop/product-card";
import { ProductZoom } from "@/app/components/shop/product-zoom";
import { SiteHeader } from "@/app/components/site-header";
import { cssSized, getCardVisual, getSceneVisual, visualCredit } from "@/app/lib/fan-art";
import { CATEGORIES, PRODUCTS, SHIPPING, formatPrice, getCollection, getProduct, getUniverse, type Product } from "@/content/products";
import { SITE } from "@/content/site";

export const dynamicParams = false;

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const url = `/boutique/${product.slug}`;
  return {
    title: product.name,
    description: product.tagline,
    alternates: { canonical: url },
    openGraph: { title: `${product.name} | ${SITE.name}`, description: product.tagline, url }
  };
}

function specsOf(product: Product): [string, string][] {
  const universe = getUniverse(product.universe);
  const inspiration: [string, string] = [universe.figureLabel, `${product.figure} · ${getCollection(product.collection).name}`];
  if (product.category === "tableaux") {
    return [inspiration, ["Support", product.material], ...(product.layout ? ([["Format", product.layout]] as [string, string][]) : []), ["Accrochage", product.compatibility]];
  }
  return [
    inspiration,
    ...(product.scene ? ([["Carte", product.scene]] as [string, string][]) : []),
    ["Matière", product.material],
    ...(product.profile ? ([["Profil", product.profile]] as [string, string][]) : []),
    ...(product.layout ? ([["Disposition", product.layout]] as [string, string][]) : []),
    ["Compatibilité", product.compatibility]
  ];
}

/** Produits proches : même univers, d'abord même collection, puis même catégorie. */
function relatedTo(product: Product): Product[] {
  const others = PRODUCTS.filter((item) => item.universe === product.universe && item.slug !== product.slug);
  const sameCollection = others.filter((item) => item.collection === product.collection);
  const sameCategory = others.filter((item) => item.category === product.category && item.collection !== product.collection);
  const rest = others.filter((item) => !sameCollection.includes(item) && !sameCategory.includes(item));
  return [...sameCollection, ...sameCategory, ...rest].slice(0, 4);
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const universe = getUniverse(product.universe);
  const category = CATEGORIES.find((item) => item.id === product.category);
  const collection = getCollection(product.collection);
  const visual = getSceneVisual(product);
  const credit = visualCredit(product, visual);
  const isPrint = product.category === "tableaux";
  const related = relatedTo(product);
  // Tableaux : le fond est l'œuvre floutée, le petit format suffit.
  const sceneStyle = {
    "--glow": product.art.colors[2],
    ...(isPrint ? cssSized("scene-image", visual.print && { large: visual.print.small, small: visual.print.small }) : cssSized("scene-image", visual.backdrop)),
    ...cssSized("figure-image", visual.figure)
  } as CSSProperties;

  return (
    <>
      <SiteHeader current={`${universe.route}/${product.slug}`} />
      <main id="contenu" tabIndex={-1} data-universe={product.universe}>
        <section className={isPrint ? "scene scene--gallery" : "scene"} style={sceneStyle} aria-labelledby="product-title">
          <div className="scene__backdrop" aria-hidden="true" />
          {visual.figure ? <div className="scene__figure" aria-hidden="true" /> : null}
          <div className="scene__inner shell">
            <nav className="breadcrumb" aria-label="Fil d’Ariane">
              <ol>
                <li><Link href={universe.route}>{universe.name}</Link></li>
                <li>{category?.label}</li>
                <li aria-current="page">{product.name}</li>
              </ol>
            </nav>
            <div className="product-page">
              <div className="product-page__info">
                <p className="eyebrow">{collection.name} · d’après {product.figure}</p>
                {product.badge ? <span className="badge">{product.badge}</span> : null}
                <h1 id="product-title">{product.name}</h1>
                <p className="lead">{product.tagline}</p>
                <p className="product-page__price">{formatPrice(product.priceCents)}</p>
                <p className="product-page__tax">TTC. Livraison offerte dès {formatPrice(SHIPPING.freeFromCents)}.</p>
                <AddToCartButton slug={product.slug} name={product.name} />
              </div>
              <div className={isPrint ? "product-page__visual product-page__visual--print" : "product-page__visual"}>
                <ProductZoom product={product} image={visual.print?.large} universe={product.universe} />
              </div>
            </div>
            {credit ? <p className="scene__credit">{credit}</p> : null}
          </div>
        </section>
        <div className="shell">
          <div className="product-details">
            <section aria-labelledby="description-title">
              <h2 id="description-title">Description</h2>
              {product.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
            <section aria-labelledby="specs-title">
              <h2 id="specs-title">Fiche technique</h2>
              <dl className="specs">
                {specsOf(product).map(([term, detail]) => (
                  <div key={term}>
                    <dt>{term}</dt>
                    <dd>{detail}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section aria-labelledby="includes-title">
              <h2 id="includes-title">Dans la boîte</h2>
              <ul className="includes">
                {product.includes.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          </div>
          {related.length > 0 ? (
            <section className="section section--tight" aria-labelledby="related-title">
              <h2 id="related-title">Vous aimerez aussi</h2>
              <ul className="product-grid">
                {related.map((item) => (
                  <li key={item.slug}><ProductCard product={item} visual={getCardVisual(item)} /></li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </main>
    </>
  );
}
