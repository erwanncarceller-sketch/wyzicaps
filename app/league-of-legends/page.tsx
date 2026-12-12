import { CollectionGrid } from "@/app/components/collection-grid";
import { UniverseHero } from "@/app/components/scene-stack";
import { ProductCard } from "@/app/components/shop/product-card";
import { SiteHeader } from "@/app/components/site-header";
import { getProductVisual } from "@/app/lib/fan-art";
import { pageMetadata } from "@/content/pages";
import { getProduct, getUniverse, productsOf, type Product } from "@/content/products";

export const metadata = pageMetadata("/league-of-legends");

const HERO = ["renarde-celeste", "chaos-neon", "lumiere-prismatique", "lanterne-spectrale"] as const;

export default function LeagueOfLegendsPage() {
  const universe = getUniverse("lol");
  const items = productsOf("lol");
  const keycaps = items.filter((product) => product.category !== "tableaux");
  const prints = items.filter((product) => product.category === "tableaux");
  const scenes = HERO.map((slug) => getProduct(slug)).filter((product): product is Product => Boolean(product));
  return (
    <>
      <SiteHeader current="/league-of-legends" />
      <main id="contenu" tabIndex={-1} data-universe="lol" className="universe-page">
        <UniverseHero
          universe={universe}
          scenes={scenes}
          eyebrow="Univers League of Legends"
          title={universe.tagline}
          lead="Six régions de Runeterra, des keycaps inspirées des champions, et leurs illustrations en tableaux prêts à accrocher."
          actions={[
            { href: "#keycaps", label: "Voir les keycaps", primary: true },
            { href: "#tableaux", label: "Voir les tableaux" }
          ]}
        />

        <section className="section shell" id="regions" aria-labelledby="regions-title">
          <div className="section-heading">
            <p className="eyebrow">Runeterra</p>
            <h2 id="regions-title">Choisissez votre région</h2>
            <p className="lead">Chaque région a sa palette, ses matières et son caractère. Ouvrez une carte pour découvrir sa création phare.</p>
          </div>
          <CollectionGrid universe="lol" />
        </section>

        <section className="section shell" id="keycaps" aria-labelledby="keycaps-title">
          <div className="section-heading">
            <p className="eyebrow">Keycaps</p>
            <h2 id="keycaps-title">Jeux de touches et touches uniques</h2>
            <p className="lead">{keycaps.length} créations, du jeu complet de 129 touches à l’Échap coulée à la main.</p>
          </div>
          <ul className="product-grid">
            {keycaps.map((product) => (
              <li key={product.slug}><ProductCard product={product} visual={getProductVisual(product)} /></li>
            ))}
          </ul>
        </section>

        <section className="section shell" id="tableaux" aria-labelledby="tableaux-title">
          <div className="section-heading">
            <p className="eyebrow">Tableaux</p>
            <h2 id="tableaux-title">Les champions au mur</h2>
            <p className="lead">Toiles tendues sur châssis ou plaques d’aluminium : les illustrations des champions, prêtes à accrocher au-dessus du bureau.</p>
          </div>
          <ul className="product-grid">
            {prints.map((product) => (
              <li key={product.slug}><ProductCard product={product} visual={getProductVisual(product)} /></li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
