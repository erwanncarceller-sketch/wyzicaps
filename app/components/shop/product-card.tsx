import type { CSSProperties } from "react";
import Link from "next/link";
import { ProductArt } from "@/app/components/shop/product-art";
import { ProductCardInteractive } from "@/app/components/shop/product-card-interactive";
import { DEFAULT_LOCALE, defaultCurrencyForLocale, formatLocalizedPrice, type Currency, type Locale } from "@/content/i18n";
import { categoryShortLabel, getLocalizedCardPrice, localizeBadge, localizeProduct, type ProductTranslationsMap } from "@/content/product-i18n";
import { getVariantPhoto, resolveVariantPricing, type Product } from "@/content/product-helpers";

/** Visuels Riot Games en petit format (voir getCardVisual dans app/lib/fan-art.ts), absents si non téléchargés. */
export type CardVisual = { backdrop?: string; figure?: string; portrait?: string; print?: string };

function url(file?: string): string {
  return file ? `url("${file}")` : "none";
}

export function ProductCard({
  product: rawProduct,
  visual = {},
  locale = DEFAULT_LOCALE,
  currency,
  translations,
}: {
  product: Product;
  visual?: CardVisual;
  locale?: Locale;
  currency?: Currency;
  translations?: ProductTranslationsMap;
}) {
  const activeCurrency = currency ?? defaultCurrencyForLocale(locale);
  const isPrint = rawProduct.category === "tableaux";
  const style = {
    "--glow": rawProduct.art.colors[2],
    "--portrait": url(rawProduct.universe === "valorant" ? visual.backdrop : visual.portrait),
    "--figure": url(visual.figure),
  } as CSSProperties;
  const hasMultiVisualVariants =
    !isPrint &&
    (rawProduct.variants?.length ?? 0) > 1 &&
    new Set((rawProduct.variants ?? []).map((variant) => getVariantPhoto(rawProduct, variant)).filter(Boolean)).size > 1;

  if (hasMultiVisualVariants) {
    return <ProductCardInteractive product={rawProduct} visual={visual} style={style} currency={currency} />;
  }

  const product = localizeProduct(rawProduct, locale, translations);
  const badgeText = localizeBadge(product.badge, locale);
  const singlePricing =
    (product.variants?.length ?? 0) <= 1
      ? resolveVariantPricing(product, product.variants?.[0], activeCurrency)
      : undefined;

  return (
    <article
      className="product-card"
      data-universe={product.universe}
      data-category={product.category}
      data-has-figure={visual.figure ? "true" : undefined}
      style={style}
    >
      <div className="product-card__visual">
        <div className="product-card__portrait" aria-hidden="true" />
        <ProductArt product={product} decorative bare={!isPrint} variant="card" image={visual.print} locale={locale} />
        {badgeText ? <span className="badge">{badgeText}</span> : null}
      </div>
      <div className="product-card__body">
        <p className="product-card__meta">
          {categoryShortLabel(product.category, locale)}
          {product.profile ? ` · ${product.profile}` : ""}
          {isPrint && product.layout ? ` · ${product.layout.split(",")[0]}` : ""}
        </p>
        <h3>
          {/* Pas de préchargement : une grille de 24 cartes déclencherait 24 requêtes avant le moindre clic. */}
          <Link className="product-card__link" href={`/boutique/${product.slug}`} prefetch={false}>{product.name}</Link>
        </h3>
        <p className="product-card__tagline">{product.tagline}</p>
        {singlePricing?.compareAtCents ? (
          <p className="product-card__price">
            <span>{formatLocalizedPrice(singlePricing.priceCents, locale, activeCurrency)}</span>
            <del className="price-compare">{formatLocalizedPrice(singlePricing.compareAtCents, locale, activeCurrency)}</del>
            {singlePricing.discountPercent ? (
              <span className="price-badge">-{singlePricing.discountPercent}%</span>
            ) : null}
          </p>
        ) : (
          <p className="product-card__price">{getLocalizedCardPrice(product, locale, activeCurrency)}</p>
        )}
      </div>
    </article>
  );
}
