import type { CSSProperties } from "react";
import Link from "next/link";
import { HeroStage } from "@/app/components/hero-stage";
import { ProductArt } from "@/app/components/shop/product-art";
import { ProductCard } from "@/app/components/shop/product-card";
import { SiteHeader } from "@/app/components/site-header";
import { cssImage, getFanArt } from "@/app/lib/fan-art";
import { pageMetadata } from "@/content/pages";
import { PRODUCTS, REGIONS, formatPrice, getProduct, type Product } from "@/content/products";
import { SITE } from "@/content/site";

export const metadata = pageMetadata("/");

/** Champions du fondu d'accueil, dans l'ordre : un par jeu phare. */
const HERO_SLUGS = ["renarde-celeste", "chaos-neon", "lumiere-prismatique", "lanterne-spectrale"] as const;

/** Particules lumineuses : position horizontale (%), délai (s), taille (px), durée (s). */
const MOTES: readonly (readonly [number, number, number, number])[] = [
  [6, 0, 3, 14], [14, 3, 2, 18], [22, 6, 4, 16], [31, 1.5, 2, 20], [38, 8, 3, 15], [46, 4.5, 2, 19], [53, 10, 3, 17],
  [61, 2, 4, 13], [68, 7, 2, 21], [74, 11, 3, 16], [81, 5, 2, 18], [87, 9, 4, 14], [92, 12, 3, 20], [97, 3.5, 2, 17]
];

const commitments = [
  { title: "Fidèles aux champions", text: "Chaque création part d’un champion : sa palette, ses matières, son caractère. Les couleurs restent lisibles sur un vrai clavier." },
  { title: "Matériaux annoncés", text: "PBT, ABS, résine ou aluminium : matière, épaisseur et profil figurent sur chaque fiche, sans approximation." },
  { title: "Retours sous 30 jours", text: "Une touche ne vous convient pas ? Elle repart chez nous (promesse fictive, comme tout le reste de cette démo)." }
] as const;

const profiles = [
  { name: "Cherry", text: "Bas et régulier, le profil des claviers de bureau modernes." },
  { name: "OEM", text: "Un peu plus haut que Cherry, légèrement incliné : le profil des claviers d’origine." },
  { name: "XDA", text: "Plat et uniforme, avec de larges dessus pour une frappe douce." },
  { name: "SA", text: "Haut et sculpté, pour la frappe rétro et un son plus rond." },
  { name: "MT3", text: "Très creusé et profond, pour un toucher marqué." }
] as const;

function glowStyle(product: Product, extra: Record<string, string | number> = {}): CSSProperties {
  return { "--glow": product.art.colors[2], ...extra } as CSSProperties;
}

export default function HomePage() {
  const scenes = HERO_SLUGS.map((slug) => getProduct(slug)).filter((product): product is Product => Boolean(product));
  const featured = PRODUCTS.filter((product) => product.featured).slice(0, 4);
  const ctaProduct = getProduct("pave-faille-temporelle");
  return (
    <>
      <SiteHeader current="/" />
      <main id="contenu" tabIndex={-1}>
        <HeroStage labelledBy="hero-title">
          <div className="hero__scenes" aria-hidden="true">
            {scenes.map((product, index) => (
              <div key={product.slug} className="hero__scene" style={glowStyle(product, { "--i": index })}>
                <div className="hero__scene-bg" style={{ "--scene-image": cssImage(getFanArt(product.champion).splash) } as CSSProperties} />
              </div>
            ))}
          </div>
          <div className="hero__veil" aria-hidden="true" />
          <div className="hero__motes" aria-hidden="true">
            {MOTES.map(([x, delay, size, duration]) => (
              <span key={`${x}-${delay}`} style={{ "--x": `${x}%`, "--d": `${delay}s`, "--s": `${size}px`, "--t": `${duration}s` } as CSSProperties} />
            ))}
          </div>
          <div className="hero__inner shell">
            <div className="hero__copy">
              <p className="eyebrow">Keycaps inspirées de League of Legends</p>
              <h1 id="hero-title">{SITE.tagline}</h1>
              <p className="lead">Six régions de Runeterra, quatorze créations : jeux complets, touches artisanales et accessoires pour clavier mécanique.</p>
              <div className="actions">
                <Link className="button button--buy" href="/boutique">Entrer dans la boutique</Link>
                <Link className="button secondary" href="#regions">Explorer les régions</Link>
              </div>
            </div>
          </div>
          <div className="hero__captions" aria-hidden="true">
            {scenes.map((product, index) => (
              <div key={product.slug} className="hero__caption" style={glowStyle(product, { "--i": index })}>
                <ProductArt product={product} decorative variant="caption" />
                <p className="hero__caption-name">
                  <span>D’après {product.champion}</span>
                  {product.name}
                </p>
                <p className="hero__caption-price">{formatPrice(product.priceCents)}</p>
              </div>
            ))}
          </div>
        </HeroStage>

        <section className="section shell" id="regions" aria-labelledby="regions-title">
          <div className="section-heading">
            <p className="eyebrow">Runeterra</p>
            <h2 id="regions-title">Choisissez votre région</h2>
            <p className="lead">Chaque région a sa palette, ses matières et son caractère. Ouvrez une carte pour découvrir sa création phare.</p>
          </div>
          <ul className="region-grid">
            {REGIONS.map((region) => {
              const flagship = getProduct(region.flagship);
              if (!flagship) return null;
              const count = PRODUCTS.filter((product) => product.region === region.id).length;
              return (
                <li key={region.id} className="region-card" style={glowStyle(flagship, { "--scene-image": cssImage(getFanArt(flagship.champion).splash) })}>
                  <div className="region-card__art" aria-hidden="true" />
                  <div className="region-card__body">
                    <p className="region-card__count">{count} {count > 1 ? "créations" : "création"}</p>
                    <h3>{region.name}</h3>
                    <p>{region.blurb}</p>
                    <Link className="region-card__link" href={`/boutique/${flagship.slug}`}>
                      {flagship.name}
                      <span className="sr-only"> : création phare de la région {region.name}</span>
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="section shell" aria-labelledby="selection-title">
          <div className="section-heading section-heading--row">
            <div>
              <p className="eyebrow">Sélection</p>
              <h2 id="selection-title">Les incontournables de l’atelier</h2>
            </div>
            <Link className="button secondary" href="/boutique">Toute la boutique</Link>
          </div>
          <ul className="product-grid product-grid--four">
            {featured.map((product) => (
              <li key={product.slug}><ProductCard product={product} portrait={getFanArt(product.champion).loading} /></li>
            ))}
          </ul>
        </section>

        <section className="section shell" aria-labelledby="commitments-title">
          <div className="section-heading">
            <p className="eyebrow">Engagements</p>
            <h2 id="commitments-title">Forgé avec soin</h2>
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

        <section className="section shell" aria-labelledby="profiles-title">
          <div className="section-heading">
            <p className="eyebrow">Conseils</p>
            <h2 id="profiles-title">Quel profil choisir ?</h2>
            <p className="lead">Le profil est la forme et la hauteur des touches. Il change la frappe plus que la couleur.</p>
          </div>
          <dl className="profile-list">
            {profiles.map((item) => (
              <div key={item.name}>
                <dt>{item.name}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section
          className="cta shell"
          aria-labelledby="cta-title"
          style={ctaProduct ? glowStyle(ctaProduct, { "--scene-image": cssImage(getFanArt(ctaProduct.champion).splash) }) : undefined}
        >
          <div className="cta__art" aria-hidden="true" />
          <div className="cta__body">
            <p className="eyebrow">Besoin d’un conseil ?</p>
            <h2 id="cta-title">Un doute sur la compatibilité ?</h2>
            <p>Tous nos jeux vont sur des switches à tige MX. Écrivez-nous, nous répondons avec le modèle de votre clavier en tête.</p>
            <Link className="button button--buy" href="/contact">Écrire à l’atelier</Link>
          </div>
        </section>
      </main>
    </>
  );
}
