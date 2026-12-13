"use client";

import Link from "next/link";
import { countItems, useCart } from "@/app/components/cart/cart-store";
import { useLocale } from "@/app/components/locale-provider";
import { UI_COPY } from "@/content/i18n";

export function CartLink() {
  const count = countItems(useCart());
  const locale = useLocale();
  const copy = UI_COPY[locale].nav;
  return (
    <Link className="cart-link" href="/panier" aria-label={copy.cartAria(count)}>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
        <path d="M3 4h2.5l2.2 10.2h9.6L19.5 7H6.4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="9" cy="19" r="1.5" fill="currentColor" />
        <circle cx="17" cy="19" r="1.5" fill="currentColor" />
      </svg>
      <span className="cart-link__count" aria-hidden="true">{count}</span>
    </Link>
  );
}
