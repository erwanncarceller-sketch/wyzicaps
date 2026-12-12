import type { CSSProperties } from "react";
import Link from "next/link";
import { ProductArt } from "@/app/components/shop/product-art";
import { formatPrice, getCollection, type Product } from "@/content/products";

/** Visuels Riot Games disponibles pour ce produit (voir app/lib/fan-art.ts), absents si non téléchargés. */
export type CardVisual = { backdrop?: string; figure?: string; portrait?: string; print?: string };

function url(file?: string): string {
  return file ? `url("${file}")` : "none";
}

export function ProductCard({ product, visual = {} }: { product: Product; visual?: CardVisual }) {
  const isPrint = product.category === "tableaux";
  const style = {
    "--glow": product.art.colors[2],
    "--portrait": url(product.universe === "valorant" ? visual.backdrop : visual.portrait),
    "--figure": url(visual.figure)
  } as CSSProperties;
  return (
    <article className="product-card" data-universe={product.universe} data-category={product.category} style={style}>
      <div className="product-card__visual">
        <div className="product-card__portrait" aria-hidden="true" />
        <ProductArt product={product} decorative bare={!isPrint} variant="card" image={visual.print} />
        {product.badge ? <span className="badge">{product.badge}</span> : null}
      </div>
      <div className="product-card__body">
        <p className="product-card__meta">
          {getCollection(product.collection).name}
          {product.profile ? ` · ${product.profile}` : ""}
          {isPrint && product.layout ? ` · ${product.layout.split(",")[0]}` : ""}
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
