import Link from "next/link";
import { ProductArt } from "@/app/components/shop/product-art";
import { formatPrice, type Product } from "@/content/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <div className="product-card__visual">
        <ProductArt product={product} decorative />
        {product.badge ? <span className="badge">{product.badge}</span> : null}
      </div>
      <div className="product-card__body">
        <p className="product-card__meta">
          {product.collection}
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
