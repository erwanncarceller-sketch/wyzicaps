"use client";

import Link from "next/link";
import { useState } from "react";
import { MAX_QTY, lineKey, removeItem, setQty, useCart } from "@/app/components/cart/cart-store";
import { useCatalog, useShipping, useTracking } from "@/app/components/catalog-provider";
import { useCurrency, useLocale } from "@/app/components/locale-provider";
import { ProductArt } from "@/app/components/shop/product-art";
import { UI_COPY, formatLocalizedPrice } from "@/content/i18n";
import { localizeProduct } from "@/content/product-i18n";
import { hasActiveTrackers, trackBeginCheckout } from "@/lib/tracking";
import {
  computeShippingCents,
  getFeedItemId,
  getVariant,
  getVariantPhoto,
  resolveVariantPricing,
  type Product,
  type ProductVariant
} from "@/content/product-helpers";

type CartRow = {
  product: Product;
  variant?: ProductVariant;
  variantId?: string;
  unitPriceCents: number;
  compareAtCents?: number;
  photo?: string;
  qty: number;
};

/** visuals : illustrations des tableaux (voir app/lib/fan-art.ts), transmises par la page serveur. */
export function CartView({
  visuals = {},
  canceled = false,
}: {
  visuals?: Readonly<Record<string, { print?: string }>>;
  canceled?: boolean;
}) {
  const locale = useLocale();
  const currency = useCurrency();
  const shippingConfig = useShipping();
  const shippingRule = shippingConfig[currency];
  const tracking = useTracking();
  const { products: catalogProducts, translations } = useCatalog();
  const copy = UI_COPY[locale].cart;
  const lines = useCart();
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState(() => (canceled ? copy.checkoutCanceled : ""));

  const rows: CartRow[] = lines.flatMap((line) => {
    const raw = catalogProducts.find((p) => p.slug === line.slug);
    if (!raw) return [];
    const product = localizeProduct(raw, locale, translations);
    const variant = getVariant(product, line.variantId);
    const variantId = variant?.id ?? line.variantId;
    const pricing = resolveVariantPricing(product, variant, currency);
    const photo = getVariantPhoto(product, variant);
    return [{
      product,
      variant,
      variantId,
      unitPriceCents: pricing.priceCents,
      compareAtCents: pricing.compareAtCents,
      photo,
      qty: line.qty,
    }];
  });

  if (rows.length === 0) {
    return (
      <div className="empty">
        <p>{copy.empty}</p>
        <Link className="button" href="/boutique">{copy.browseShop}</Link>
      </div>
    );
  }

  const subtotal = rows.reduce((sum, row) => sum + row.unitPriceCents * row.qty, 0);
  const shipping = computeShippingCents(subtotal, shippingRule);

  async function handleCheckout() {
    if (loading) return;
    setLoading(true);
    setStatusMessage("");
    if (hasActiveTrackers(tracking)) {
      trackBeginCheckout({
        items: rows.map((row) => ({
          id: getFeedItemId(row.product, row.variantId),
          name: row.product.name,
          variant: row.variant?.label,
          price: row.unitPriceCents / 100,
          quantity: row.qty,
        })),
        value: (subtotal + shipping) / 100,
        currency,
        config: tracking,
      });
    }
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          currency,
          items: rows.map((row) => ({
            slug: row.product.slug,
            variantId: row.variantId,
            qty: row.qty,
          })),
        }),
      });
      const payload = (await response.json().catch(() => null)) as { url?: string; error?: string } | null;
      if (response.status === 503 || payload?.error === "stripe_not_configured") {
        setStatusMessage(copy.checkoutUnavailable);
        return;
      }
      if (!response.ok || !payload?.url) {
        setStatusMessage(copy.checkoutError);
        return;
      }
      window.location.assign(payload.url);
    } catch {
      setStatusMessage(copy.checkoutError);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="cart">
      <ul className="cart__lines">
        {rows.map(({ product, variant, variantId, unitPriceCents, compareAtCents, photo, qty }) => {
          const itemLabel = variant ? `${product.name} (${variant.label})` : product.name;
          return (
            <li className="cart-line" key={lineKey(product.slug, variantId)}>
              <div className="cart-line__visual">
                <ProductArt
                  product={{ ...product, photo: photo ?? product.photo }}
                  decorative
                  variant="cart"
                  image={visuals[product.slug]?.print}
                  locale={locale}
                />
              </div>
              <div className="cart-line__info">
                <h2><Link href={`/boutique/${product.slug}`}>{product.name}</Link></h2>
                {variant ? <p className="cart-line__variant">{variant.label}</p> : null}
                <p className="cart-line__unit">
                  {copy.unitPrice(formatLocalizedPrice(unitPriceCents, locale, currency))}
                  {compareAtCents ? (
                    <> <del className="price-compare">{formatLocalizedPrice(compareAtCents, locale, currency)}</del></>
                  ) : null}
                </p>
                <button className="link-button" type="button" onClick={() => removeItem(product.slug, variantId)}>
                  {copy.remove}<span className="sr-only"> {itemLabel}</span>
                </button>
              </div>
              <div className="cart-line__qty" role="group" aria-label={copy.qtyGroupAria(itemLabel)}>
                <button
                  className="qty-button"
                  type="button"
                  disabled={qty <= 1}
                  onClick={() => setQty(product.slug, qty - 1, variantId)}
                  aria-label={copy.qtyDecAria(itemLabel)}
                >
                  −
                </button>
                <span className="qty-value" aria-live="polite">{qty}</span>
                <button
                  className="qty-button"
                  type="button"
                  disabled={qty >= MAX_QTY}
                  onClick={() => setQty(product.slug, qty + 1, variantId)}
                  aria-label={copy.qtyIncAria(itemLabel)}
                >
                  +
                </button>
              </div>
              <p className="cart-line__total">{formatLocalizedPrice(unitPriceCents * qty, locale, currency)}</p>
            </li>
          );
        })}
      </ul>
      <aside className="cart__summary" aria-labelledby="summary-title">
        <h2 id="summary-title">{copy.summaryTitle}</h2>
        <dl>
          <div><dt>{copy.subtotal}</dt><dd>{formatLocalizedPrice(subtotal, locale, currency)}</dd></div>
          <div><dt>{copy.shipping}</dt><dd>{shipping === 0 ? copy.freeShipping : formatLocalizedPrice(shipping, locale, currency)}</dd></div>
          <div className="cart__total"><dt>{copy.total}</dt><dd>{formatLocalizedPrice(subtotal + shipping, locale, currency)}</dd></div>
        </dl>
        {shippingRule.flatCents <= 0 ? (
          <p className="cart__hint">{copy.alwaysFreeHint}</p>
        ) : shippingRule.freeFromCents > 0 ? (
          <p className="cart__hint">{copy.freeHint(formatLocalizedPrice(shippingRule.freeFromCents, locale, currency))}</p>
        ) : null}
        <button className="button button--buy" type="button" disabled={loading} onClick={handleCheckout}>
          {loading ? copy.checkoutLoading : copy.checkout}
        </button>
        <p className="cart__status" role="status">
          {statusMessage}
        </p>
      </aside>
    </div>
  );
}
