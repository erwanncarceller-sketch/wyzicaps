"use client";

import Link from "next/link";
import { useState } from "react";
import { MAX_QTY, removeItem, setQty, useCart } from "@/app/components/cart/cart-store";
import { ProductArt } from "@/app/components/shop/product-art";
import { SHIPPING, formatPrice, getProduct, type Product } from "@/content/products";

/** visuals : illustrations des tableaux (voir app/lib/fan-art.ts), transmises par la page serveur. */
export function CartView({ visuals = {} }: { visuals?: Readonly<Record<string, { print?: string }>> }) {
  const lines = useCart();
  const [confirmed, setConfirmed] = useState(false);

  const rows = lines.flatMap((line) => {
    const product = getProduct(line.slug);
    return product ? [{ product, qty: line.qty }] : [];
  }) as { product: Product; qty: number }[];

  if (rows.length === 0) {
    return (
      <div className="empty">
        <p>Votre panier est vide. Champions et agents vous attendent à l’atelier.</p>
        <Link className="button" href="/boutique">Voir la boutique</Link>
      </div>
    );
  }

  const subtotal = rows.reduce((sum, row) => sum + row.product.priceCents * row.qty, 0);
  const shipping = subtotal >= SHIPPING.freeFromCents ? 0 : SHIPPING.flatCents;

  return (
    <div className="cart">
      <ul className="cart__lines">
        {rows.map(({ product, qty }) => (
          <li className="cart-line" key={product.slug}>
            <div className="cart-line__visual"><ProductArt product={product} decorative variant="cart" image={visuals[product.slug]?.print} /></div>
            <div className="cart-line__info">
              <h2><Link href={`/boutique/${product.slug}`}>{product.name}</Link></h2>
              <p className="cart-line__unit">{formatPrice(product.priceCents)} l’unité</p>
              <button className="link-button" type="button" onClick={() => removeItem(product.slug)}>
                Retirer<span className="sr-only"> {product.name}</span>
              </button>
            </div>
            <div className="cart-line__qty" role="group" aria-label={`Quantité de ${product.name}`}>
              <button className="qty-button" type="button" disabled={qty <= 1} onClick={() => setQty(product.slug, qty - 1)} aria-label={`Diminuer la quantité de ${product.name}`}>−</button>
              <span className="qty-value" aria-live="polite">{qty}</span>
              <button className="qty-button" type="button" disabled={qty >= MAX_QTY} onClick={() => setQty(product.slug, qty + 1)} aria-label={`Augmenter la quantité de ${product.name}`}>+</button>
            </div>
            <p className="cart-line__total">{formatPrice(product.priceCents * qty)}</p>
          </li>
        ))}
      </ul>
      <aside className="cart__summary" aria-labelledby="summary-title">
        <h2 id="summary-title">Récapitulatif</h2>
        <dl>
          <div><dt>Sous-total</dt><dd>{formatPrice(subtotal)}</dd></div>
          <div><dt>Livraison</dt><dd>{shipping === 0 ? "Offerte" : formatPrice(shipping)}</dd></div>
          <div className="cart__total"><dt>Total</dt><dd>{formatPrice(subtotal + shipping)}</dd></div>
        </dl>
        <p className="cart__hint">Livraison offerte dès {formatPrice(SHIPPING.freeFromCents)}.</p>
        <button className="button button--buy" type="button" onClick={() => setConfirmed(true)}>Valider la commande (démo)</button>
        <p className="cart__status" role="status">
          {confirmed ? "Boutique de démonstration : aucun paiement n’est pris et aucune commande n’est enregistrée." : ""}
        </p>
      </aside>
    </div>
  );
}
