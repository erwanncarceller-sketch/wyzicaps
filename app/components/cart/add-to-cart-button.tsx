"use client";

import { useState } from "react";
import { addItem } from "@/app/components/cart/cart-store";

export function AddToCartButton({ slug, name }: { slug: string; name: string }) {
  const [added, setAdded] = useState(false);
  return (
    <div className="add-to-cart">
      <button
        className="button button--buy"
        type="button"
        onClick={() => {
          addItem(slug);
          setAdded(true);
        }}
      >
        Ajouter au panier<span className="sr-only"> : {name}</span>
      </button>
      <p className="add-to-cart__status" role="status">{added ? "Ajouté au panier" : ""}</p>
    </div>
  );
}
