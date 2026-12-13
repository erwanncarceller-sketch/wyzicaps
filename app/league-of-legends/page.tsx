import type { Metadata } from "next";
import { UniverseHero } from "@/app/components/scene-stack";
import { ProductCard } from "@/app/components/shop/product-card";
import { SiteHeader } from "@/app/components/site-header";
import { getCatalog } from "@/app/lib/catalog";
import { getCardVisual } from "@/app/lib/fan-art";
import { getCurrency, getLocale } from "@/app/lib/locale-server";
import { UI_COPY, UNIVERSES_COPY } from "@/content/i18n";
import { pageMetadata } from "@/content/pages";
import { getUniverse, type Product } from "@/content/products";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/league-of-legends", await getLocale());
}

const HERO = ["faux-des-ombres", "renarde-celeste", "dame-de-lumiere", "epee-des-darkin"] as const;

export default async function LeagueOfLegendsPage() {
  const [locale, catalog] = await Promise.all([getLocale(), getCatalog()]);
  const currency = await getCurrency(locale);
  const keycaps = catalog.products.filter((product) => product.universe === "lol");
  const copy = UI_COPY[locale].universePage;
  const uInfo = UNIVERSES_COPY[locale].lol;
  const universe = getUniverse("lol");
  const scenes = HERO.map((slug) => keycaps.find((p) => p.slug === slug)).filter((product): product is Product => Boolean(product));

  return (
    <>
      <SiteHeader current="/league-of-legends" />
      <main id="contenu" tabIndex={-1} data-universe="lol" className="universe-page">
        <UniverseHero
          universe={universe}
          scenes={scenes}
          eyebrow={copy.lolEyebrow}
          title={uInfo.tagline}
          lead={copy.lolLead}
          actions={[
            { href: "#keycaps", label: copy.lolCtaPrimary, primary: true }
          ]}
          locale={locale}
          currency={currency}
          translations={catalog.translations}
        />

        <section className="section shell" id="keycaps" aria-labelledby="keycaps-title">
          <div className="section-heading">
            <p className="eyebrow">Keycaps</p>
            <h2 id="keycaps-title">{copy.lolSetsHeading}</h2>
            <p className="lead">{copy.lolSetsLead(keycaps.length)}</p>
          </div>
          <ul className="product-grid">
            {keycaps.map((product) => (
              <li key={product.slug}><ProductCard product={product} visual={getCardVisual(product)} locale={locale} currency={currency} translations={catalog.translations} /></li>
            ))}
          </ul>
        </section>

      </main>
    </>
  );
}
