import { CollectionGrid } from "@/app/components/collection-grid";
import { UniverseHero } from "@/app/components/scene-stack";
import { ProductCard } from "@/app/components/shop/product-card";
import { SiteHeader } from "@/app/components/site-header";
import { getProductVisual } from "@/app/lib/fan-art";
import { pageMetadata } from "@/content/pages";
import { getProduct, getUniverse, productsOf, type Product } from "@/content/products";

export const metadata = pageMetadata("/valorant");

const HERO = ["set-vent-arriere", "set-imperatrice", "set-jade", "set-paranoia"] as const;

export default function ValorantPage() {
  const universe = getUniverse("valorant");
  const keycaps = productsOf("valorant");
  const scenes = HERO.map((slug) => getProduct(slug)).filter((product): product is Product => Boolean(product));
  return (
    <>
      <SiteHeader current="/valorant" />
      <main id="contenu" tabIndex={-1} data-universe="valorant" className="universe-page">
        <UniverseHero
          universe={universe}
          scenes={scenes}
          eyebrow="Univers Valorant"
          title={universe.tagline}
          lead="Duellistes, initiateurs, contrôleurs, sentinelles : des keycaps inspirées des agents, pensées pour les parties classées."
          actions={[
            { href: "#keycaps", label: "Voir les keycaps", primary: true },
            { href: "#roles", label: "Choisir un rôle" }
          ]}
        />

        <section className="section shell" id="roles" aria-labelledby="roles-title">
          <div className="section-heading">
            <p className="eyebrow">Protocole Valorant</p>
            <h2 id="roles-title">Choisissez votre rôle</h2>
            <p className="lead">Quatre rôles, quatre façons de jouer. Chaque carte ouvre la création phare de son rôle.</p>
          </div>
          <CollectionGrid universe="valorant" />
        </section>

        <section className="section shell" id="keycaps" aria-labelledby="keycaps-title">
          <div className="section-heading">
            <p className="eyebrow">Keycaps</p>
            <h2 id="keycaps-title">Jeux de touches et touches uniques</h2>
            <p className="lead">{keycaps.length} créations inspirées des agents, du jeu complet à la touche signature.</p>
          </div>
          <ul className="product-grid">
            {keycaps.map((product) => (
              <li key={product.slug}><ProductCard product={product} visual={getProductVisual(product)} /></li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
