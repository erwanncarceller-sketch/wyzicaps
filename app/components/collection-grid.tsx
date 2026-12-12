import type { CSSProperties } from "react";
import Link from "next/link";
import { cssImage, getSceneVisual } from "@/app/lib/fan-art";
import { COLLECTIONS, PRODUCTS, getProduct, type Universe } from "@/content/products";

/** Cartes des collections d'un univers (régions de Runeterra ou rôles Valorant), chacune ouvrant sa création phare. */
export function CollectionGrid({ universe }: { universe: Universe }) {
  const collections = COLLECTIONS.filter((item) => item.universe === universe);
  return (
    <ul className="region-grid" data-count={collections.length}>
      {collections.map((collection) => {
        const flagship = getProduct(collection.flagship);
        if (!flagship) return null;
        const visual = getSceneVisual(flagship);
        const count = PRODUCTS.filter((product) => product.collection === collection.id).length;
        // Cartes d'environ 30 rem : le petit format suffit.
        const style = {
          "--glow": flagship.art.colors[2],
          "--scene-image": cssImage((visual.backdrop ?? visual.print)?.small),
          "--figure-image": cssImage(visual.figure?.small)
        } as CSSProperties;
        return (
          <li key={collection.id} className="region-card" style={style}>
            <div className="region-card__art" aria-hidden="true" />
            {visual.figure ? <div className="region-card__figure" aria-hidden="true" /> : null}
            <div className="region-card__body">
              <p className="region-card__count">{count} {count > 1 ? "créations" : "création"}</p>
              <h3>{collection.name}</h3>
              <p>{collection.blurb}</p>
              <Link className="region-card__link" href={`/boutique/${flagship.slug}`} prefetch={false}>
                {flagship.name}
                <span className="sr-only"> : création phare, {collection.name}</span>
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
