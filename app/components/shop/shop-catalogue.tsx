"use client";
import { useState } from "react";
import { ProductCard } from "@/app/components/shop/product-card";
import { CATEGORIES, PRODUCTS, REGIONS, type ProductCategory } from "@/content/products";
const PROFILES = ["Cherry", "OEM", "XDA", "SA", "MT3"] as const;
type SortKey = "selection" | "prix-asc" | "prix-desc";
export function ShopCatalogue({ portraits }: { portraits: Readonly<Record<string, string | undefined>> }) {
  const [category, setCategory] = useState<ProductCategory | "all">("all");
  const [region, setRegion] = useState("all");
  const [profile, setProfile] = useState("all");
  const [sort, setSort] = useState<SortKey>("selection");
  const visible = PRODUCTS.filter(
    (product) =>
      (category === "all" || product.category === category) &&
      (region === "all" || product.region === region) &&
      (profile === "all" || product.profile === profile)
  ).sort((a, b) => {
    if (sort === "prix-asc") return a.priceCents - b.priceCents;
    if (sort === "prix-desc") return b.priceCents - a.priceCents;
    return 0;
  });
  const options = [{ id: "all" as const, label: "Tout" }, ...CATEGORIES.map((item) => ({ id: item.id, label: item.label }))];
  return (
    <div className="catalogue">
      <div className="catalogue__filters">
        <div className="catalogue__group" role="group" aria-label="Catégorie">
          {options.map((option) => (
            <button key={option.id} type="button" className="chip" aria-pressed={category === option.id} onClick={() => setCategory(option.id)}>
              {option.label}
            </button>
          ))}
        </div>
        <div className="catalogue__selects">
          <label>
            Région
            <select value={region} onChange={(event) => setRegion(event.target.value)}>
              <option value="all">Toutes les régions</option>
              {REGIONS.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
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
              <option value="selection">Sélection de l’atelier</option>
              <option value="prix-asc">Prix croissant</option>
              <option value="prix-desc">Prix décroissant</option>
            </select>
          </label>
        </div>
      </div>
      <p className="catalogue__count" role="status">
        {visible.length} {visible.length > 1 ? "produits" : "produit"}
      </p>
      {visible.length > 0 ? (
        <ul className="product-grid">
          {visible.map((product) => (
            <li key={product.slug}><ProductCard product={product} portrait={portraits[product.slug]} /></li>
          ))}
        </ul>
      ) : (
        <p className="empty">Aucune touche ne correspond à ces filtres. Essayez une autre région, un autre profil, ou revenez à « Tout ».</p>
      )}
    </div>
  );
}
