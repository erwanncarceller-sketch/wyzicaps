"use client";

import { useState } from "react";
import { addItem } from "@/app/components/cart/cart-store";
import { useLocale } from "@/app/components/locale-provider";
import { UI_COPY } from "@/content/i18n";

type AddToCartButtonProps = {
  slug: string;
  name: string;
  variantId?: string;
  variantLabel?: string;
};

export function AddToCartButton({ slug, name, variantId, variantLabel }: AddToCartButtonProps) {
  const [addedFor, setAddedFor] = useState<string | null>(null);
  const locale = useLocale();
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
