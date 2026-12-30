import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductCard } from "@/app/components/shop/product-card";
import { ProductDetail } from "@/app/components/shop/product-detail";
import { ProductFaq } from "@/app/components/shop/product-faq";
import { ProductReviews } from "@/app/components/shop/product-reviews";
import { SiteHeader } from "@/app/components/site-header";
import { getCatalog, getCatalogProducts, getShippingConfig } from "@/app/lib/catalog";
import { getProductReviews, summarizeReviews } from "@/app/lib/reviews";
import { cssSized, getCardVisual, getSceneVisual, visualCredit } from "@/app/lib/fan-art";
import { getCurrency, getLocale } from "@/app/lib/locale-server";
import { CATEGORIES_COPY, UI_COPY, buildProductFaqItems, parseCurrency, type Locale } from "@/content/i18n";
import { getPageCopy } from "@/content/pages";
import { figureDisplayName, localizeProduct } from "@/content/product-i18n";
import { getUniverse, getVariantPhoto, type Product } from "@/content/products";
import { SITE } from "@/content/site";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildProductJsonLd, serializeJsonLd } from "@/lib/seo";

export const dynamicParams = true;

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  const products = await getCatalogProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const [locale, catalog] = await Promise.all([getLocale(), getCatalog()]);
  const raw = catalog.products.find((p) => p.slug === slug);
  if (!raw) return {};
  const product = localizeProduct(raw, locale, catalog.translations);
  const url = `/boutique/${product.slug}`;
  const primaryPhoto = getVariantPhoto(product, product.variants?.[0]) ?? product.photo;
  let ogImage: string | undefined;
  if (primaryPhoto) {
    try {
      ogImage = new URL(primaryPhoto, siteUrl).toString();
    } catch {
      ogImage = undefined;
    }
  }
  const fullTitle = `${product.name} | ${SITE.name}`;
  return {
    title: product.name,
    description: product.tagline,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description: product.tagline,
      url,
      ...(ogImage ? { images: [{ url: ogImage, width: 1024, height: 768, alt: product.name }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: product.tagline,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

/** Produits proches : même univers, d'abord même catégorie. */
function relatedTo(product: Product, products: readonly Product[]): Product[] {
  const others = products.filter((item) => item.universe === product.universe && item.slug !== product.slug);
  const sameCategory = others.filter((item) => item.category === product.category);
  const rest = others.filter((item) => !sameCategory.includes(item));
  return [...sameCategory, ...rest].slice(0, 4);
}

export default async function ProductPage({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams?: Promise<{ pack?: string; currency?: string; lang?: string }>;
}) {
  const [{ slug }, resolvedSearchParams, cookieLocale, catalog, shipping, reviews] = await Promise.all([
    params,
    searchParams ?? Promise.resolve(undefined),
    getLocale(),
    getCatalog(),
    getShippingConfig(),
    params.then(({ slug: productSlug }) => getProductReviews(productSlug)),
  ]);
  const initialPack = resolvedSearchParams?.pack;
  const queryCurrency = resolvedSearchParams?.currency;
  const rawLang = resolvedSearchParams?.lang?.toLowerCase();
  const queryLocale: Locale | undefined =
    rawLang === "fr" || rawLang === "de" || rawLang === "en" ? rawLang : undefined;
  const activeLocale: Locale = queryLocale ?? cookieLocale;
  const cookieCurrency = await getCurrency(activeLocale);
  const activeCurrency = queryCurrency ? parseCurrency(queryCurrency, activeLocale) : cookieCurrency;
  const product = catalog.products.find((p) => p.slug === slug);
  if (!product) notFound();
  const reviewSummary = summarizeReviews(reviews);
  const copy = UI_COPY[activeLocale].product;
  const universe = getUniverse(product.universe);
  const categoryLabel = CATEGORIES_COPY[activeLocale][product.category].label;
  const visual = getSceneVisual(product);
  const credit = visualCredit(product, visual, activeLocale);
  const isPrint = product.category === "tableaux";
  const related = relatedTo(product, catalog.products);
  const localizedProduct = localizeProduct(product, activeLocale, catalog.translations);
  const homeLabel = getPageCopy("/", activeLocale).label;
  const universeLabel = getPageCopy(universe.route, activeLocale).label;
  const jsonLd = serializeJsonLd([
    buildProductJsonLd({
      product: localizedProduct,
      siteUrl,
      currency: activeCurrency,
      locale: activeLocale,
      selectedVariantId: initialPack,
      reviews,
    }),
    buildBreadcrumbJsonLd([
      { name: homeLabel, url: siteUrl },
      { name: universeLabel, url: `${siteUrl}${universe.route}` },
      { name: localizedProduct.name, url: `${siteUrl}/boutique/${localizedProduct.slug}` },
    ]),
    buildFaqJsonLd(buildProductFaqItems(activeLocale, activeCurrency, shipping[activeCurrency])),
  ]);

  const sceneStyle = {
    "--glow": product.art.colors[2],
    ...(isPrint ? cssSized("scene-image", visual.print && { large: visual.print.small, small: visual.print.small }) : cssSized("scene-image", visual.backdrop)),
    ...cssSized("figure-image", visual.figure)
  } as CSSProperties;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <SiteHeader current={`${universe.route}/${product.slug}`} />
      <main id="contenu" tabIndex={-1} data-universe={product.universe}>
        <ProductDetail
          product={product}
          productTranslation={catalog.translations[product.slug]}
          universe={universe}
          categoryLabel={categoryLabel}
          figureName={figureDisplayName(product.figure, activeLocale)}
          initialPack={initialPack}
          initialLocale={queryLocale}
          initialCurrency={queryCurrency ? activeCurrency : undefined}
          isPrint={isPrint}
          hasFigure={Boolean(visual.figure)}
          printImage={visual.print?.large}
          sceneStyle={sceneStyle}
          credit={credit}
          reviewSummary={reviewSummary}
        />
        <ProductReviews
          productSlug={product.slug}
          productName={localizedProduct.name}
          initialReviews={reviews}
          locale={queryLocale}
        />
        <ProductFaq currency={activeCurrency} locale={queryLocale} />
        {related.length > 0 ? (
          <div className="shell">
            <section className="section section--tight" aria-labelledby="related-title">
              <h2 id="related-title">{copy.relatedTitle}</h2>
              <ul className="product-grid">
                {related.map((item) => (
                  <li key={item.slug}><ProductCard product={item} visual={getCardVisual(item)} locale={activeLocale} currency={activeCurrency} translations={catalog.translations} /></li>
                ))}
              </ul>
            </section>
          </div>
        ) : null}
      </main>
    </>
  );
}
