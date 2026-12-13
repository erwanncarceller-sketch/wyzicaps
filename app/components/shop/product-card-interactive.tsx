"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { useState } from "react";
import { useCatalog } from "@/app/components/catalog-provider";
import { useCurrency, useLocale } from "@/app/components/locale-provider";
import type { CardVisual } from "@/app/components/shop/product-card";
import { UI_COPY, formatLocalizedPrice, type Currency } from "@/content/i18n";
import { categoryShortLabel, localizeBadge, localizeProduct, variantShortChip } from "@/content/product-i18n";
import { getVariantPhoto, resolveVariantPricing, type Product } from "@/content/product-helpers";

type ProductCardInteractiveProps = {
  product: Product;
  visual?: CardVisual;
  style: CSSProperties;
  currency?: Currency;
};

export function ProductCardInteractive({
  product: rawProduct,
  visual = {},
  style,
  currency: currencyProp,
}: ProductCardInteractiveProps) {
  const locale = useLocale();
  const contextCurrency = useCurrency();
  const currency = currencyProp ?? contextCurrency;
  const { translations } = useCatalog();
  const product = localizeProduct(rawProduct, locale, translations);
  const copy = UI_COPY[locale];
  const badgeText = localizeBadge(product.badge, locale);

  const variants = product.variants ?? [];
  const defaultVariant = variants[0];
  const [selectedId, setSelectedId] = useState<string>(defaultVariant?.id ?? "");
  const [locked, setLocked] = useState(false);
  const [hovered, setHovered] = useState(false);

  const activeVariant =
    !locked && hovered && variants.length >= 2
      ? variants[variants.length - 1]
      : (variants.find((variant) => variant.id === selectedId) ?? defaultVariant);

  const baseSrc = (defaultVariant ? getVariantPhoto(product, defaultVariant) : undefined) ?? product.photo ?? "";
  const activeId = activeVariant?.id ?? "";
  const activePricing = resolveVariantPricing(product, activeVariant, currency);
  const href =
    activeVariant && defaultVariant && activeVariant.id !== defaultVariant.id
      ? `/boutique/${product.slug}?pack=${activeVariant.id}`
      : `/boutique/${product.slug}`;

  return (
    <article
      className="product-card"
      data-universe={product.universe}
      data-category={product.category}
      data-has-figure={visual.figure ? "true" : undefined}
      style={style}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setHovered(false);
      }}
    >
      <div className="product-card__visual">
        <div className="product-card__portrait" aria-hidden="true" />
        <div className="product-card__stage" aria-hidden="true">
          {baseSrc ? (
            <Image
              className="product-art product-art--photo product-art--photo-card"
              src={baseSrc}
              alt=""
              aria-hidden="true"
              width={1024}
              height={768}
              loading="lazy"
              unoptimized
              decoding="async"
            />
          ) : null}
          {variants.slice(1).map((variant) => {
            const src = getVariantPhoto(product, variant);
            if (!src || src === baseSrc) return null;
            return (
              <Image
                key={variant.id}
                className="product-art product-art--photo product-art--photo-card product-card__swap"
                data-active={activeId === variant.id ? "true" : undefined}
                src={src}
                alt=""
                aria-hidden="true"
                width={1024}
                height={768}
                loading="lazy"
                unoptimized
                decoding="async"
              />
            );
          })}
        </div>
        {badgeText ? <span className="badge">{badgeText}</span> : null}
      </div>
      <div className="product-card__body">
        <p className="product-card__meta">
          {categoryShortLabel(product.category, locale)}{product.profile ? ` · ${product.profile}` : ""}
        </p>
        <h3>
          <Link className="product-card__link" href={href} prefetch={false}>{product.name}</Link>
        </h3>
        <p className="product-card__tagline">{product.tagline}</p>
        <div className="product-card__footer">
          <p className="product-card__price">
            <span>{formatLocalizedPrice(activePricing.priceCents, locale, currency)}</span>
            {activePricing.compareAtCents ? (
              <del className="price-compare">{formatLocalizedPrice(activePricing.compareAtCents, locale, currency)}</del>
            ) : null}
            {activePricing.discountPercent ? (
              <span className="price-badge">-{activePricing.discountPercent}%</span>
            ) : null}
          </p>
          <div className="product-card__swatches" role="group" aria-label={copy.card.formatGroupAria}>
            {variants.map((variant) => {
              const pressed = activeId === variant.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  className="product-card__swatch"
                  aria-pressed={pressed}
                  aria-label={copy.card.formatPreviewAria(variant.label)}
                  onClick={(event) => {
                    event.stopPropagation();
                    setSelectedId(variant.id);
                    setLocked(true);
                  }}
                >
                  {variantShortChip(variant, locale)}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
}
