"use client";

import { useState } from "react";
import { addItem } from "@/app/components/cart/cart-store";
import { useTracking } from "@/app/components/catalog-provider";
import { useCurrency, useLocale } from "@/app/components/locale-provider";
import { UI_COPY, type Currency, type Locale } from "@/content/i18n";
import { hasActiveTrackers, trackAddToCart } from "@/lib/tracking";

type AddToCartButtonProps = {
  slug: string;
  name: string;
  variantId?: string;
  variantLabel?: string;
  itemId?: string;
  priceCents?: number;
  currency?: Currency;
  locale?: Locale;
};

export function AddToCartButton({
  slug,
  name,
  variantId,
  variantLabel,
  itemId,
  priceCents,
  currency: currencyProp,
  locale: localeProp,
}: AddToCartButtonProps) {
  const [addedFor, setAddedFor] = useState<string | null>(null);
  const contextLocale = useLocale();
  const locale = localeProp ?? contextLocale;
  const contextCurrency = useCurrency();
  const activeCurrency = currencyProp ?? contextCurrency;
  const tracking = useTracking();
  const copy = UI_COPY[locale].product;
  const currentKey = variantId ?? "__default__";
  const isAdded = addedFor === currentKey;

  return (
    <div className="add-to-cart">
      <button
        className="button button--buy"
        type="button"
        onClick={() => {
          addItem(slug, variantId);
          setAddedFor(currentKey);
          if (hasActiveTrackers(tracking) && typeof priceCents === "number") {
            const value = priceCents / 100;
            trackAddToCart({
              item: {
                id: itemId ?? (variantId ? `${slug}-${variantId}` : slug),
                name,
                variant: variantLabel,
                price: value,
                quantity: 1,
              },
              value,
              currency: activeCurrency,
              config: tracking,
            });
          }
        }}
      >
        {copy.addToCart}<span className="sr-only"> : {name}{variantLabel ? ` (${variantLabel})` : ""}</span>
      </button>
      <p className="add-to-cart__status" role="status">
        {isAdded ? (variantLabel ? `${copy.addedToCart} · ${variantLabel}` : copy.addedToCart) : ""}
      </p>
    </div>
  );
}
