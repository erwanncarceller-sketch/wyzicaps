"use client";

import { createContext, useContext, type ReactNode } from "react";
import { DEFAULT_SHIPPING_CONFIG, type Product, type ShippingConfig } from "@/content/product-helpers";
import type { ProductCopy } from "@/content/product-translations";

type CatalogContextValue = {
  products: readonly Product[];
  translations: Readonly<Record<string, { readonly en: ProductCopy; readonly de: ProductCopy }>>;
  shipping: ShippingConfig;
};

const CatalogContext = createContext<CatalogContextValue>({
  products: [],
  translations: {},
  shipping: DEFAULT_SHIPPING_CONFIG,
});

export function CatalogProvider({
  products,
  translations,
  shipping = DEFAULT_SHIPPING_CONFIG,
  children,
}: {
  products: readonly Product[];
  translations: Readonly<Record<string, { readonly en: ProductCopy; readonly de: ProductCopy }>>;
  shipping?: ShippingConfig;
  children: ReactNode;
}) {
  return <CatalogContext.Provider value={{ products, translations, shipping }}>{children}</CatalogContext.Provider>;
}

export function useCatalog(): CatalogContextValue {
  return useContext(CatalogContext);
}

export function useShipping(): ShippingConfig {
  return useContext(CatalogContext).shipping;
}
