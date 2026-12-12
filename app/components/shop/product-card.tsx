import type { CSSProperties } from "react";
import Link from "next/link";
import { ProductArt } from "@/app/components/shop/product-art";
import { formatPrice, getRegion, type Product } from "@/content/products";

type ProductCardProps = {
  product: Product;
  /** Portrait du champion (/fan-art/…-loading.jpg), absent si l'illustration n'est pas téléchargée. */
  portrait?: string;
};

export function ProductCard({ product, portrait }: ProductCardProps) {
  const style = {
    "--glow": product.art.colors[2],
    "--portrait": portrait ? `url("${portrait}")` : "none"
  } as CSSProperties;
  return (
    <article className="product-card" style={style}>
      <div className="product-card__visual">
        <div className="product-card__portrait" aria-hidden="true" />
        <ProductArt product={product} decorative bare variant="card" />
        {product.badge ? <span className="badge">{product.badge}</span> : null}
      </div>
      <div className="product-card__body">
        <p className="product-card__meta">
          {getRegion(product.region).name}
          {product.profile ? ` · ${product.profile}` : ""}
        </p>
        <h3>
          <Link className="product-card__link" href={`/boutique/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="product-card__tagline">{product.tagline}</p>
        <p className="product-card__price">{formatPrice(product.priceCents)}</p>
      </div>
    </article>
  );
}
