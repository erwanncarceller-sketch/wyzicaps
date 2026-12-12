import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/app/components/cart/add-to-cart-button";
import { ProductArt } from "@/app/components/shop/product-art";
import { ProductCard } from "@/app/components/shop/product-card";
import { SiteHeader } from "@/app/components/site-header";
import { cssImage, getFanArt } from "@/app/lib/fan-art";
import { CATEGORIES, PRODUCTS, SHIPPING, formatPrice, getProduct, getRegion } from "@/content/products";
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

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const category = CATEGORIES.find((item) => item.id === product.category);
  const region = getRegion(product.region);
  const art = getFanArt(product.champion);
  const sameRegion = PRODUCTS.filter((item) => item.region === product.region && item.slug !== product.slug);
  const sameCategory = PRODUCTS.filter((item) => item.category === product.category && item.slug !== product.slug && item.region !== product.region);
  const related = [...sameRegion, ...sameCategory].slice(0, 3);
  const specs: [string, string][] = [
    ["Inspiration", `${product.champion} · ${region.name}`],
    ["Matière", product.material],
    ...(product.profile ? ([["Profil", product.profile]] as [string, string][]) : []),
    ...(product.layout ? ([["Disposition", product.layout]] as [string, string][]) : []),
    ["Compatibilité", product.compatibility]
  ];
  const sceneStyle = { "--glow": product.art.colors[2], "--scene-image": cssImage(art.splash) } as CSSProperties;

  return (
    <>
      <SiteHeader current="/boutique" />
      <main id="contenu" tabIndex={-1}>
        <section className="scene" style={sceneStyle} aria-labelledby="product-title">
          <div className="scene__backdrop" aria-hidden="true" />
          <div className="scene__inner shell">
            <nav className="breadcrumb" aria-label="Fil d’Ariane">
              <ol>
                <li><Link href="/boutique">Boutique</Link></li>
                <li>{category?.label}</li>
                <li aria-current="page">{product.name}</li>
              </ol>
            </nav>
            <div className="product-page">
              <div className="product-page__info">
                <p className="eyebrow">Collection {region.name} · d’après {product.champion}</p>
                {product.badge ? <span className="badge">{product.badge}</span> : null}
                <h1 id="product-title">{product.name}</h1>
                <p className="lead">{product.tagline}</p>
                <p className="product-page__price">{formatPrice(product.priceCents)}</p>
                <p className="product-page__tax">TTC. Livraison offerte dès {formatPrice(SHIPPING.freeFromCents)}.</p>
                <AddToCartButton slug={product.slug} name={product.name} />
              </div>
              <div className="product-page__visual">
                <ProductArt product={product} bare variant="page" />
              </div>
            </div>
            {art.splash ? <p className="scene__credit">Illustration de fond : {product.champion} © Riot Games</p> : null}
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
                {specs.map(([term, detail]) => (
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
                  <li key={item.slug}><ProductCard product={item} portrait={getFanArt(item.champion).loading} /></li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </main>
    </>
  );
}
