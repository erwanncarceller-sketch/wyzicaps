"use client";
import { useState } from "react";
import Link from "next/link";
import { ProductCard, type CardVisual } from "@/app/components/shop/product-card";
import { CATEGORIES, COLLECTIONS, PRODUCTS, UNIVERSES, type ProductCategory, type Universe } from "@/content/products";
import { searchProducts } from "@/content/search";
const PROFILES = ["Cherry", "OEM", "XDA", "SA", "MT3"] as const;
type SortKey = "selection" | "prix-asc" | "prix-desc";

/**
 * Catalogue filtrable. Les résultats restent rangés par univers : chaque section porte sa propre identité visuelle.
 * query vient de l'adresse (?q=), lue par la page côté serveur : les résultats sont dans le HTML dès le premier affichage.
 */
export function ShopCatalogue({ visuals, query = "" }: { visuals: Readonly<Record<string, CardVisual>>; query?: string }) {
  const [category, setCategory] = useState<ProductCategory | "all">("all");
  const [universe, setUniverse] = useState<Universe | "all">("all");
  const [collection, setCollection] = useState("all");
  const [profile, setProfile] = useState("all");
  const [sort, setSort] = useState<SortKey>("selection");
  // Avec une recherche, l'ordre « Sélection » devient l'ordre de pertinence.
  const base = query ? searchProducts(query) : PRODUCTS;
  const visible = base.filter(
    (product) =>
      (category === "all" || product.category === category) &&
      (universe === "all" || product.universe === universe) &&
      (collection === "all" || product.collection === collection) &&
      (profile === "all" || product.profile === profile)
  ).sort((a, b) => {
    if (sort === "prix-asc") return a.priceCents - b.priceCents;
    if (sort === "prix-desc") return b.priceCents - a.priceCents;
    return 0;
  });
  const options = [{ id: "all" as const, label: "Tout" }, ...CATEGORIES.map((item) => ({ id: item.id, label: item.label }))];
  const groups = UNIVERSES.map((info) => ({ info, items: visible.filter((product) => product.universe === info.id) })).filter((group) => group.items.length > 0);
  return (
    <div className="catalogue">
      <div className="catalogue__filters">
        <div className="catalogue__group" role="group" aria-label="Type de produit">
          {options.map((option) => (
            <button key={option.id} type="button" className="chip" aria-pressed={category === option.id} onClick={() => setCategory(option.id)}>
              {option.label}
            </button>
          ))}
        </div>
        <div className="catalogue__selects">
          <label>
            Univers
            <select
              value={universe}
              onChange={(event) => {
                setUniverse(event.target.value as Universe | "all");
                setCollection("all");
              }}
            >
              <option value="all">Tous les univers</option>
              {UNIVERSES.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
          </label>
          <label>
            Collection
            <select value={collection} onChange={(event) => setCollection(event.target.value)}>
              <option value="all">Toutes les collections</option>
              {UNIVERSES.filter((item) => universe === "all" || item.id === universe).map((item) => (
                <optgroup key={item.id} label={item.name}>
                  {COLLECTIONS.filter((entry) => entry.universe === item.id).map((entry) => (
                    <option key={entry.id} value={entry.id}>{entry.name}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          <label>
            Profil
            <select value={profile} onChange={(event) => setProfile(event.target.value)}>
              <option value="all">Tous les profils</option>
              {PROFILES.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label>
            Trier par
            <select value={sort} onChange={(event) => setSort(event.target.value as SortKey)}>
              <option value="selection">{query ? "Pertinence" : "Sélection de l’atelier"}</option>
              <option value="prix-asc">Prix croissant</option>
              <option value="prix-desc">Prix décroissant</option>
            </select>
          </label>
        </div>
      </div>
      {query ? (
        <p className="catalogue__query">
          Résultats pour « <strong>{query}</strong> »
          <Link href="/boutique" scroll={false}>Effacer la recherche</Link>
        </p>
      ) : null}
      <p className="catalogue__count" role="status">
        {visible.length} {visible.length > 1 ? "produits" : "produit"}
      </p>
      {groups.length > 0 ? (
        groups.map(({ info, items }) => (
          <section key={info.id} className="catalogue__universe" data-universe={info.id} aria-labelledby={`catalogue-${info.id}`}>
            <h2 id={`catalogue-${info.id}`} className="catalogue__universe-title">
              {info.name}
              <span>{items.length} {items.length > 1 ? "produits" : "produit"}</span>
            </h2>
            <ul className="product-grid">
              {items.map((product) => (
                <li key={product.slug}><ProductCard product={product} visual={visuals[product.slug]} /></li>
              ))}
            </ul>
          </section>
        ))
      ) : query && base.length === 0 ? (
        <p className="empty">Aucun produit ne correspond à « {query} ». Essayez le nom d’un champion, d’un agent, d’une région ou d’un rôle.</p>
      ) : (
        <p className="empty">Aucun produit ne correspond à ces filtres. Essayez un autre univers, une autre collection, ou revenez à « Tout ».</p>
      )}
    </div>
  );
}
