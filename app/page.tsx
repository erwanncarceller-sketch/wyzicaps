import type { Metadata } from "next";
import Link from "next/link";
import { HeroStage } from "@/app/components/hero-stage";
import { SceneStack } from "@/app/components/scene-stack";
import { ProductCard } from "@/app/components/shop/product-card";
import { SiteHeader } from "@/app/components/site-header";
import { getCatalog } from "@/app/lib/catalog";
import { getCardVisual } from "@/app/lib/fan-art";
import { getCurrency, getLocale } from "@/app/lib/locale-server";
import { UI_COPY, UNIVERSES_COPY } from "@/content/i18n";
import { pageMetadata } from "@/content/pages";
import { UNIVERSES, type Product, type Universe } from "@/content/products";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/", await getLocale());
}

/** Quatre personnages par univers dans l'écran de choix. */
const GATE_SCENES: Record<Universe, readonly string[]> = {
  lol: ["faux-des-ombres", "renarde-celeste", "dame-de-lumiere", "epee-des-darkin"],
  valorant: ["set-vent-arriere", "set-imperatrice", "set-nid-de-viper", "set-revanche-ardente"]
};

function bySlugs(slugs: readonly string[], products: readonly Product[]): Product[] {
  return slugs.map((slug) => products.find((p) => p.slug === slug)).filter((product): product is Product => Boolean(product));
}

export default async function HomePage() {
  const [locale, catalog] = await Promise.all([getLocale(), getCatalog()]);
  const currency = await getCurrency(locale);
  const allProducts = catalog.products;
  const copy = UI_COPY[locale];
  const uCopy = UNIVERSES_COPY[locale];

  return (
    <>
      <SiteHeader current="/" />
      <main id="contenu" tabIndex={-1}>
        <HeroStage labelledBy="gate-title" className="gate">
          <h1 id="gate-title" className="sr-only">{copy.hero.chooseUniverse}</h1>
          <div className="gate__panels">
            {UNIVERSES.map((universe, index) => {
              const items = allProducts.filter((p) => p.universe === universe.id);
              const prints = items.filter((product) => product.category === "tableaux").length;
              const keycaps = items.length - prints;
              const uInfo = uCopy[universe.id];
              return (
                <div key={universe.id} className="gate__panel" data-universe={universe.id}>
                  <SceneStack products={bySlugs(GATE_SCENES[universe.id], allProducts)} offset={index * 3.5} />
                  <div className="gate__veil" aria-hidden="true" />
                  <div className="gate__content">
                    <p className="eyebrow">
                      {keycaps} {copy.hero.keycapsWord}{prints > 0 ? ` · ${prints} ${copy.hero.printsWord}` : ""}
                    </p>
                    <h2>{universe.name}</h2>
                    <p className="gate__tagline">{uInfo.tagline}</p>
                    <Link className="button button--buy gate__link" href={universe.route}>
                      {copy.hero.viewProducts}
                      <span className="sr-only"> : {copy.hero.universePrefix} {universe.name}</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </HeroStage>

        <div className="showcase shell">
          {UNIVERSES.map((universe) => {
            const sets = allProducts.filter((product) => product.universe === universe.id && product.category === "sets");
            const featured = sets.filter((product) => product.featured).slice(0, 6);
            const uInfo = uCopy[universe.id];
            return (
              <section key={universe.id} className="showcase__half" data-universe={universe.id} aria-labelledby={`showcase-${universe.id}`}>
                <div className="section-heading section-heading--row">
                  <div>
                    <p className="eyebrow">{copy.home.featuredEyebrow} · {sets.length} {uInfo.figurePlural}</p>
                    <h2 id={`showcase-${universe.id}`}>{universe.name}</h2>
                  </div>
                  <Link className="button secondary" href={universe.route}>
                    {copy.home.allUniverse}<span className="sr-only"> {universe.name}</span>
                  </Link>
                </div>
                <ul className="product-grid product-grid--pair">
                  {featured.map((product) => (
                    <li key={product.slug}><ProductCard product={product} visual={getCardVisual(product)} locale={locale} currency={currency} translations={catalog.translations} /></li>
                  ))}
                </ul>
                <div className="showcase__footer">
                  <Link className="button secondary" href={universe.route}>
                    {copy.home.viewAllSets(sets.length, universe.name)}
                  </Link>
                </div>
              </section>
            );
          })}
        </div>

        <section className="section shell" aria-labelledby="commitments-title">
          <div className="section-heading">
            <p className="eyebrow">{copy.home.workshopEyebrow}</p>
            <h2 id="commitments-title">{copy.home.commitmentsTitle}</h2>
          </div>
          <ul className="commitments">
            {copy.home.commitments.map((item, index) => (
              <li key={item.title}>
                <span className="commitments__rune" aria-hidden="true">{["I", "II", "III"][index]}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
