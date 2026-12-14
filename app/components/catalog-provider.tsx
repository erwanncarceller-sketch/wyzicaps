"use client";

import { createContext, useContext, type ReactNode } from "react";
import { DEFAULT_SHIPPING_CONFIG, type Product, type ShippingConfig } from "@/content/product-helpers";
import type { ProductCopy } from "@/content/product-translations";
import type { TrackingConfig } from "@/lib/tracking";

type CatalogContextValue = {
  products: readonly Product[];
  translations: Readonly<Record<string, { readonly en: ProductCopy; readonly de: ProductCopy }>>;
  shipping: ShippingConfig;
  tracking: TrackingConfig;
};

const CatalogContext = createContext<CatalogContextValue>({
  products: [],
  translations: {},
  shipping: DEFAULT_SHIPPING_CONFIG,
  tracking: {},
});

export function CatalogProvider({
  products,
  translations,
  shipping = DEFAULT_SHIPPING_CONFIG,
  tracking = {},
  children,
}: {
  products: readonly Product[];
  translations: Readonly<Record<string, { readonly en: ProductCopy; readonly de: ProductCopy }>>;
  shipping?: ShippingConfig;
  tracking?: TrackingConfig;
  children: ReactNode;
}) {
  return (
    <CatalogContext.Provider value={{ products, translations, shipping, tracking }}>
      {children}
    </CatalogContext.Provider>
  );
}

export function useCatalog(): CatalogContextValue {
  return useContext(CatalogContext);
}

export function useShipping(): ShippingConfig {
  return useContext(CatalogContext).shipping;
}

export function useTracking(): TrackingConfig {
  return useContext(CatalogContext).tracking;
}
