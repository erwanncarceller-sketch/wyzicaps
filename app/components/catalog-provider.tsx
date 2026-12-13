"use client";

import { createContext, useContext, type ReactNode } from "react";
import { PRODUCT_TRANSLATIONS, type ProductCopy } from "@/content/product-translations";
import { PRODUCTS, type Product } from "@/content/products";

type CatalogContextValue = {
  products: readonly Product[];
  translations: Readonly<Record<string, { readonly en: ProductCopy; readonly de: ProductCopy }>>;
};

const CatalogContext = createContext<CatalogContextValue>({
  products: PRODUCTS,
  translations: PRODUCT_TRANSLATIONS,
});

export function CatalogProvider({
  products,
  translations,
  children,
}: {
  products: readonly Product[];
  translations: Readonly<Record<string, { readonly en: ProductCopy; readonly de: ProductCopy }>>;
  children: ReactNode;
}) {
  return <CatalogContext.Provider value={{ products, translations }}>{children}</CatalogContext.Provider>;
}

export function useCatalog(): CatalogContextValue {
  return useContext(CatalogContext);
}
