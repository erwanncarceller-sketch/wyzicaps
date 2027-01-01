"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AddToCartButton } from "@/app/components/cart/add-to-cart-button";
import { useCatalog, useShipping, useTracking } from "@/app/components/catalog-provider";
import { useCurrency, useLocale } from "@/app/components/locale-provider";
import type { ReviewSummary } from "@/app/lib/reviews";
import { ProductZoom } from "@/app/components/shop/product-zoom";
import { CATEGORIES_COPY, UI_COPY, UNIVERSES_COPY, formatLocalizedPrice, type Currency, type Locale } from "@/content/i18n";
import { figureDisplayName, localizeBadge, localizeProduct } from "@/content/product-i18n";
import type { ProductCopy } from "@/content/product-translations";
import { CONSENT_CHANGE_EVENT, hasActiveTrackers, readStoredConsent, trackViewItem } from "@/lib/tracking";
import {
  getFeedItemId,
  getVariant,
  getVariantMedia,
  resolveVariantPricing,
  type Product,
  type UniverseInfo
} from "@/content/product-helpers";

type ProductDetailProps = {
  product: Product;
  productTranslation?: { readonly en: ProductCopy; readonly de: ProductCopy };
  universe: UniverseInfo;
  categoryLabel?: string;
  figureName: string;
  initialPack?: string;
  initialLocale?: Locale;
  initialCurrency?: Currency;
  isPrint: boolean;
  hasFigure: boolean;
  printImage?: string;
  sceneStyle: CSSProperties;
  credit?: string;
  reviewSummary?: ReviewSummary;
};

function specsOf(product: Product, universe: UniverseInfo, figureName: string, locale: Locale, layout?: string): [string, string][] {
  const labels = UI_COPY[locale].product.specLabels;
  const figLabel = UNIVERSES_COPY[locale][universe.id].figureLabel;
  const inspiration: [string, string] = [figLabel, figureName];
  if (product.category === "tableaux") {
    return [
      inspiration,
      [labels.support, product.material],
      ...(layout ? ([[labels.format, layout]] as [string, string][]) : []),
      [labels.hanging, product.compatibility]
    ];
  }
  return [
    inspiration,
    ...(product.scene ? ([[labels.map, product.scene]] as [string, string][]) : []),
    [labels.material, product.material],
    ...(product.profile ? ([[labels.profile, product.profile]] as [string, string][]) : []),
    ...(layout ? ([[labels.layout, layout]] as [string, string][]) : []),
    [labels.compatibility, product.compatibility]
  ];
}

const emptySubscribe = () => () => {};

function subscribeConsent(callback: () => void) {
  window.addEventListener(CONSENT_CHANGE_EVENT, callback);
  return () => window.removeEventListener(CONSENT_CHANGE_EVENT, callback);
}

export function ProductDetail({
  product: rawProduct,
  productTranslation,
  universe,
  isPrint,
  hasFigure,
  initialPack,
  initialLocale,
  initialCurrency,
  printImage,
  sceneStyle,
  credit,
  reviewSummary
}: ProductDetailProps) {
  const contextLocale = useLocale();
  const locale = initialLocale ?? contextLocale;
  const contextCurrency = useCurrency();
  const currency = initialCurrency ?? contextCurrency;
  const shippingConfig = useShipping();
  const shippingRule = shippingConfig[currency];
  const tracking = useTracking();
  const { translations: ctxTranslations } = useCatalog();
  const mergedTranslations = productTranslation
    ? { ...ctxTranslations, [rawProduct.slug]: productTranslation }
    : ctxTranslations;
  const copy = UI_COPY[locale].product;
  const product = localizeProduct(rawProduct, locale, mergedTranslations);
  const figureName = figureDisplayName(rawProduct.figure, locale);
  const categoryLabel = CATEGORIES_COPY[locale][rawProduct.category].label;
  const badgeText = localizeBadge(rawProduct.badge, locale);

  const [pickedVariantId, setPickedVariantId] = useState<string | undefined>(undefined);
  const search = useSyncExternalStore(emptySubscribe, () => window.location.search, () => "");
  const queryPack = search ? (new URLSearchParams(search).get("pack") ?? undefined) : initialPack;
  const validQueryPack = queryPack && product.variants?.some((variant) => variant.id === queryPack) ? queryPack : undefined;
  const variantId = pickedVariantId ?? validQueryPack ?? product.variants?.[0]?.id;
  const activeVariant = getVariant(product, variantId);
  const activePricing = resolveVariantPricing(product, activeVariant, currency);
  const activeIncludes = activeVariant?.includes ?? product.includes;
  const activeLayout = activeVariant?.layout ?? product.layout;
  const activeMedia = getVariantMedia(product, activeVariant);
  const hasVariants = (product.variants?.length ?? 0) > 1;
  const trackingItemId = getFeedItemId(product, activeVariant?.id);
  const consent = useSyncExternalStore(subscribeConsent, readStoredConsent, () => null);
  const lastGaViewKeyRef = useRef<string | null>(null);
  const lastMetaViewKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (!hasActiveTrackers(tracking)) return;
    const viewKey = `${trackingItemId}:${currency}`;
    const shouldTrackGa = lastGaViewKeyRef.current !== viewKey;
    const shouldTrackMeta = consent === "granted" && lastMetaViewKeyRef.current !== viewKey;
    if (!shouldTrackGa && !shouldTrackMeta) return;
    if (shouldTrackGa) lastGaViewKeyRef.current = viewKey;
    if (shouldTrackMeta) lastMetaViewKeyRef.current = viewKey;
    trackViewItem({
      item: {
        id: trackingItemId,
        name: product.name,
        variant: activeVariant?.label,
        price: activePricing.priceCents / 100,
        quantity: 1,
      },
      value: activePricing.priceCents / 100,
      currency,
      config: tracking,
      skipGtag: !shouldTrackGa,
    });
  }, [tracking, trackingItemId, product.name, activeVariant?.label, activePricing.priceCents, currency, consent]);

  return (
    <>
      <section className={isPrint ? "scene scene--gallery" : "scene"} style={sceneStyle} aria-labelledby="product-title">
        <div className="scene__backdrop" aria-hidden="true" />
        {hasFigure ? <div className="scene__figure" aria-hidden="true" /> : null}
        <div className="scene__inner shell">
          <nav className="breadcrumb" aria-label={copy.breadcrumbAria}>
            <ol>
              <li><Link href={universe.route}>{universe.name}</Link></li>
              <li>{categoryLabel}</li>
              <li aria-current="page">{product.name}</li>
            </ol>
          </nav>
          <div className="product-page">
            <div className="product-page__info">
              <p className="eyebrow">{copy.basedOn(universe.name, figureName)}</p>
              {badgeText ? <span className="badge">{badgeText}</span> : null}
              <h1 id="product-title">{product.name}</h1>
              {reviewSummary && reviewSummary.count > 0 ? (
                <a
                  href="#reviews"
                  className="product-rating-pill"
                  aria-label={UI_COPY[locale].reviews.pillAria(reviewSummary.average, reviewSummary.count)}
                >
                  <span className="review-stars" aria-hidden="true">
                    {"★".repeat(Math.round(reviewSummary.average))}
                  </span>
                  <span>{UI_COPY[locale].reviews.summaryText(reviewSummary.average, reviewSummary.count)}</span>
                </a>
              ) : null}
              <p className="lead">{product.tagline}</p>

              {hasVariants && product.variants ? (
                <div className="variant-picker" role="group" aria-label={copy.chooseOptionAria}>
                  <p className="variant-picker__label">{copy.packFormatLabel}</p>
                  <div className="variant-picker__list">
                    {product.variants.map((variant) => {
                      const pressed = variant.id === activeVariant?.id;
                      const vp = resolveVariantPricing(product, variant, currency);
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          className="variant-option"
                          aria-pressed={pressed}
                          onClick={() => setPickedVariantId(variant.id)}
                        >
                          <span className="variant-option__name">{variant.label}</span>
                          <span className="variant-option__price">
                            <span>{formatLocalizedPrice(vp.priceCents, locale, currency)}</span>
                            {vp.compareAtCents ? (
                              <del className="price-compare">{formatLocalizedPrice(vp.compareAtCents, locale, currency)}</del>
                            ) : null}
                            {vp.discountPercent ? (
                              <span className="price-badge">-{vp.discountPercent}%</span>
                            ) : null}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              <p className="product-page__price">
                <span>{formatLocalizedPrice(activePricing.priceCents, locale, currency)}</span>
                {activePricing.compareAtCents ? (
                  <del className="price-compare">{formatLocalizedPrice(activePricing.compareAtCents, locale, currency)}</del>
                ) : null}
                {activePricing.discountPercent ? (
                  <span className="price-badge">-{activePricing.discountPercent}%</span>
                ) : null}
              </p>
              <p className="product-page__tax">
                {copy.taxNotice(
                  shippingRule.flatCents > 0 && shippingRule.freeFromCents > 0
                    ? formatLocalizedPrice(shippingRule.freeFromCents, locale, currency)
                    : "",
                  currency,
                  shippingRule.flatCents <= 0
                )}
              </p>
              <AddToCartButton
                slug={product.slug}
                name={product.name}
                variantId={activeVariant?.id}
                variantLabel={activeVariant?.label}
                itemId={trackingItemId}
                priceCents={activePricing.priceCents}
                currency={currency}
                locale={locale}
              />
            </div>
            <div className={isPrint ? "product-page__visual product-page__visual--print" : "product-page__visual"}>
              <ProductZoom
                key={activeVariant?.id ?? "default"}
                product={product}
                media={activeMedia}
                image={printImage}
                universe={product.universe}
              />
            </div>
          </div>
          {credit ? <p className="scene__credit">{credit}</p> : null}
        </div>
      </section>

      <div className="shell">
        <div className="product-details">
          <section aria-labelledby="description-title">
            <h2 id="description-title">{copy.descriptionTitle}</h2>
            {product.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
          <section aria-labelledby="specs-title">
            <h2 id="specs-title">{copy.specsTitle}</h2>
            <dl className="specs">
              {specsOf(product, universe, figureName, locale, activeLayout).map(([term, detail]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section aria-labelledby="includes-title">
            <h2 id="includes-title">{copy.inTheBoxTitle}</h2>
            <ul className="includes">
              {activeIncludes.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
