import Link from "next/link";
import { HeroStage } from "@/app/components/hero-stage";
import { SceneStack } from "@/app/components/scene-stack";
import { ProductCard } from "@/app/components/shop/product-card";
import { SiteHeader } from "@/app/components/site-header";
import { getCardVisual } from "@/app/lib/fan-art";
import { pageMetadata } from "@/content/pages";
import { UNIVERSES, getProduct, productsOf, type Product, type Universe } from "@/content/products";

export const metadata = pageMetadata("/");

/** Quatre personnages par univers dans l'écran de choix. */
const GATE_SCENES: Record<Universe, readonly string[]> = {
  lol: ["renarde-celeste", "chaos-neon", "lanterne-spectrale", "vent-acier"],
  valorant: ["set-vent-arriere", "set-imperatrice", "set-mains-brulantes", "set-paranoia"]
};

const commitments = [
  { title: "Fidèles aux personnages", text: "Chaque création part d’un champion ou d’un agent : sa palette, ses matières, son caractère. Les couleurs restent lisibles sur un vrai clavier." },
  { title: "Matériaux annoncés", text: "PBT, ABS, résine, aluminium, toile ou métal : matière, profil et format figurent sur chaque fiche, sans approximation." },
  { title: "Retours sous 30 jours", text: "Une touche ou un tableau ne vous convient pas ? Il repart chez nous (promesse fictive, comme tout le reste de cette démo)." }
] as const;

function bySlugs(slugs: readonly string[]): Product[] {
  return slugs.map((slug) => getProduct(slug)).filter((product): product is Product => Boolean(product));
}

export default function HomePage() {
  return (
    <>
      <SiteHeader current="/" />
      <main id="contenu" tabIndex={-1}>
        <HeroStage labelledBy="gate-title" className="gate">
          <div className="gate__heading">
            <p className="gate__brand">WyziCaps · keycaps et tableaux</p>
            <h1 id="gate-title">Choisissez votre univers</h1>
          </div>
          <div className="gate__panels">
            {UNIVERSES.map((universe, index) => {
              const items = productsOf(universe.id);
              const prints = items.filter((product) => product.category === "tableaux").length;
              const keycaps = items.length - prints;
              return (
                <div key={universe.id} className="gate__panel" data-universe={universe.id}>
                  <SceneStack products={bySlugs(GATE_SCENES[universe.id])} offset={index * 3.5} />
                  <div className="gate__veil" aria-hidden="true" />
                  <div className="gate__content">
                    <p className="eyebrow">
                      {keycaps} keycaps{prints > 0 ? ` · ${prints} tableaux` : ""}
                    </p>
                    <h2>{universe.name}</h2>
                    <p className="gate__tagline">{universe.tagline}</p>
                    <Link className="button button--buy gate__link" href={universe.route}>
                      Voir les produits
                      <span className="sr-only"> : univers {universe.name}</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </HeroStage>

        <div className="showcase shell">
          {UNIVERSES.map((universe) => {
            const featured = productsOf(universe.id).filter((product) => product.featured).slice(0, 4);
            return (
              <section key={universe.id} className="showcase__half" data-universe={universe.id} aria-labelledby={`showcase-${universe.id}`}>
                <div className="section-heading section-heading--row">
                  <div>
                    <p className="eyebrow">À la une</p>
                    <h2 id={`showcase-${universe.id}`}>{universe.name}</h2>
                  </div>
                  <Link className="button secondary" href={universe.route}>
                    Tout l’univers<span className="sr-only"> {universe.name}</span>
                  </Link>
                </div>
                <ul className="product-grid product-grid--pair">
                  {featured.map((product) => (
                    <li key={product.slug}><ProductCard product={product} visual={getCardVisual(product)} /></li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <section className="section shell" aria-labelledby="commitments-title">
          <div className="section-heading">
            <p className="eyebrow">L’atelier</p>
            <h2 id="commitments-title">Nos engagements</h2>
          </div>
          <ul className="commitments">
            {commitments.map((item, index) => (
              <li key={item.title}>
                <span className="commitments__rune" aria-hidden="true">{["I", "II", "III"][index]}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="cta shell" aria-labelledby="cta-title">
          <div className="cta__body">
            <p className="eyebrow">Besoin d’un conseil ?</p>
            <h2 id="cta-title">Un doute sur la compatibilité ?</h2>
            <p>Toutes nos touches vont sur des switches à tige MX. Écrivez-nous, nous répondons avec le modèle de votre clavier en tête.</p>
            <Link className="button button--buy" href="/contact">Écrire à l’atelier</Link>
          </div>
        </section>
      </main>
    </>
  );
}
