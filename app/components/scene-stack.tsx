import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { HeroStage } from "@/app/components/hero-stage";
import { ProductArt } from "@/app/components/shop/product-art";
import { cssSized, getSceneVisual } from "@/app/lib/fan-art";
import { DEFAULT_LOCALE, UI_COPY, defaultCurrencyForLocale, formatLocalizedPrice, type Currency, type Locale } from "@/content/i18n";
import { figureDisplayName, localizeProduct, type ProductTranslationsMap } from "@/content/product-i18n";
import { resolveVariantPricing, type Product, type UniverseInfo } from "@/content/product-helpers";

/**
 * Pile de quatre scènes en fondu (7 s chacune, voir .hero__scene dans globals.css).
 * offset (s) décale le cycle : deux piles voisines ne changent pas d'image en même temps.
 * Seule la première scène charge son image tout de suite ; les suivantes attendent data-ready (voir HeroStage).
 */
export function SceneStack({ products, offset = 0 }: { products: readonly Product[]; offset?: number }) {
  return (
    <div className="hero__scenes" aria-hidden="true" style={offset ? ({ "--offset": `${-offset}s` } as CSSProperties) : undefined}>
      {products.map((product, index) => {
        const visual = getSceneVisual(product);
        return (
          <div key={`${product.slug}-${index}`} className="hero__scene" style={{ "--i": index, "--glow": product.art.colors[2] } as CSSProperties}>
            <div className="hero__scene-bg" style={cssSized("scene-image", visual.backdrop ?? visual.print) as CSSProperties} />
            {visual.figure ? <div className="hero__figure" style={cssSized("figure-image", visual.figure) as CSSProperties} /> : null}
          </div>
        );
      })}
    </div>
  );
}

/** Particules lumineuses : position horizontale (%), délai (s), taille (px), durée (s). */
const MOTES: readonly (readonly [number, number, number, number])[] = [
  [6, 0, 3, 14], [14, 3, 2, 18], [22, 6, 4, 16], [31, 1.5, 2, 20], [38, 8, 3, 15], [46, 4.5, 2, 19], [53, 10, 3, 17],
  [61, 2, 4, 13], [68, 7, 2, 21], [74, 11, 3, 16], [81, 5, 2, 18], [87, 9, 4, 14], [92, 12, 3, 20], [97, 3.5, 2, 17]
];

export function Motes() {
  return (
    <div className="hero__motes" aria-hidden="true">
      {MOTES.map(([x, delay, size, duration]) => (
        <span key={`${x}-${delay}`} style={{ "--x": `${x}%`, "--d": `${delay}s`, "--s": `${size}px`, "--t": `${duration}s` } as CSSProperties} />
      ))}
    </div>
  );
}

type Action = { href: string; label: string; primary?: boolean };

/** Accueil d'un univers : scènes des personnages, texte, appels à l'action et vignette du produit affiché. */
export function UniverseHero({
  universe,
  scenes,
  eyebrow,
  title,
  lead,
  actions,
  locale = DEFAULT_LOCALE,
  currency,
  translations,
  children
}: {
  universe: UniverseInfo;
  scenes: readonly Product[];
  eyebrow: string;
  title: string;
  lead: string;
  actions: readonly Action[];
  locale?: Locale;
  currency?: Currency;
  translations?: ProductTranslationsMap;
  children?: ReactNode;
}) {
  const copy = UI_COPY[locale].hero;
  const activeCurrency = currency ?? defaultCurrencyForLocale(locale);
  return (
    <HeroStage labelledBy="hero-title" universe={universe.id}>
      <SceneStack products={scenes} />
      <div className="hero__veil" aria-hidden="true" />
      <Motes />
      <div className="hero__inner shell">
        <div className="hero__copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1 id="hero-title">{title}</h1>
          <p className="lead">{lead}</p>
          <div className="actions">
            {actions.map((action) => (
              <Link key={action.href} className={action.primary ? "button button--buy" : "button secondary"} href={action.href}>
                {action.label}
              </Link>
            ))}
          </div>
          {children}
        </div>
      </div>
      <div className="hero__captions" aria-hidden="true">
        {scenes.map((product, index) => {
          const localized = localizeProduct(product, locale, translations);
          const figure = figureDisplayName(product.figure, locale);
          return (
            <div key={`${product.slug}-${index}`} className="hero__caption" style={{ "--i": index, "--glow": product.art.colors[2] } as CSSProperties}>
              <ProductArt product={localized} decorative variant="caption" locale={locale} />
              <p className="hero__caption-name">
                <span>{copy.inspiredBy(figure)}</span>
                {localized.name}
              </p>
              <p className="hero__caption-price">
                {formatLocalizedPrice(
                  resolveVariantPricing(product, product.variants?.[0], activeCurrency).priceCents,
                  locale,
                  activeCurrency
                )}
              </p>
            </div>
          );
        })}
      </div>
    </HeroStage>
  );
}
