"use client";
import { useState } from "react";
import Link from "next/link";
import { useCatalog } from "@/app/components/catalog-provider";
import { useCurrency, useLocale } from "@/app/components/locale-provider";
import { ProductCard, type CardVisual } from "@/app/components/shop/product-card";
import { CATEGORIES_COPY, UI_COPY } from "@/content/i18n";
import { CATEGORIES, UNIVERSES, getMinPriceCents, type ProductCategory, type Universe } from "@/content/product-helpers";
import { searchProducts } from "@/content/search";

type SortKey = "selection" | "prix-asc" | "prix-desc";

/**
 * Catalogue filtrable. Les résultats restent rangés par univers : chaque section porte sa propre identité visuelle.
 * query vient de l'adresse (?q=), lue par la page côté serveur : les résultats sont dans le HTML dès le premier affichage.
 */
export function ShopCatalogue({ visuals, query = "" }: { visuals: Readonly<Record<string, CardVisual>>; query?: string }) {
  const locale = useLocale();
  const currency = useCurrency();
  const { products: catalogProducts, translations } = useCatalog();
  const copy = UI_COPY[locale].shop;
  const catCopy = CATEGORIES_COPY[locale];

  const [category, setCategory] = useState<ProductCategory | "all">("all");
  const [universe, setUniverse] = useState<Universe | "all">("all");
  const [profile, setProfile] = useState("all");
  const [sort, setSort] = useState<SortKey>("selection");

  const profiles = (["Cherry", "OEM", "XDA", "SA", "MT3"] as const).filter((item) =>
    catalogProducts.some((product) => product.profile === item)
  );
  const base = query ? searchProducts(query, catalogProducts, translations) : catalogProducts;
  const visible = base
    .filter(
      (product) =>
        (category === "all" || product.category === category) &&
        (universe === "all" || product.universe === universe) &&
        (profile === "all" || product.profile === profile)
    )
    .sort((a, b) => {
      if (sort === "prix-asc") return getMinPriceCents(a) - getMinPriceCents(b);
      if (sort === "prix-desc") return getMinPriceCents(b) - getMinPriceCents(a);
      return 0;
    });

  const activeCategories = CATEGORIES.filter((item) => catalogProducts.some((product) => product.category === item.id));
  const options = [
    { id: "all" as const, label: copy.allChip },
    ...activeCategories.map((item) => ({ id: item.id, label: catCopy[item.id].label }))
  ];
  const groups = UNIVERSES.map((info) => ({ info, items: visible.filter((product) => product.universe === info.id) })).filter(
    (group) => group.items.length > 0
  );

  return (
    <div className="catalogue">
      <div className="catalogue__filters">
        <div className="catalogue__group" role="group" aria-label={copy.productTypeAria}>
          {options.map((option) => (
            <button key={option.id} type="button" className="chip" aria-pressed={category === option.id} onClick={() => setCategory(option.id)}>
              {option.label}
            </button>
          ))}
        </div>
        <div className="catalogue__selects">
          <label>
            {copy.universeLabel}
            <select
              value={universe}
              onChange={(event) => {
                setUniverse(event.target.value as Universe | "all");
              }}
            >
              <option value="all">{copy.allUniverses}</option>
              {UNIVERSES.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
          </label>
          <label>
            {copy.profileLabel}
            <select value={profile} onChange={(event) => setProfile(event.target.value)}>
              <option value="all">{copy.allProfiles}</option>
              {profiles.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label>
            {copy.sortLabel}
            <select value={sort} onChange={(event) => setSort(event.target.value as SortKey)}>
              <option value="selection">{query ? copy.sortRelevance : copy.sortFeatured}</option>
              <option value="prix-asc">{copy.sortPriceAsc}</option>
              <option value="prix-desc">{copy.sortPriceDesc}</option>
            </select>
          </label>
        </div>
      </div>
      {query ? (
        <p className="catalogue__query">
          {copy.resultsFor} « <strong>{query}</strong> »
          <Link href="/boutique" scroll={false}>{copy.clearSearch}</Link>
        </p>
      ) : null}
      <p className="catalogue__count" role="status">
        {copy.countLabel(visible.length)}
      </p>
      {groups.length > 0 ? (
        groups.map(({ info, items }) => (
          <section key={info.id} className="catalogue__universe" data-universe={info.id} aria-labelledby={`catalogue-${info.id}`}>
            <h2 id={`catalogue-${info.id}`} className="catalogue__universe-title">
              {info.name}
              <span>{copy.countLabel(items.length)}</span>
            </h2>
            <ul className="product-grid">
              {items.map((product) => (
                <li key={product.slug}><ProductCard product={product} visual={visuals[product.slug]} locale={locale} currency={currency} translations={translations} /></li>
              ))}
            </ul>
          </section>
        ))
      ) : query && base.length === 0 ? (
        <p className="empty">{copy.emptySearch(query)}</p>
      ) : (
        <p className="empty">{copy.emptyFilters}</p>
      )}
    </div>
  );
}
