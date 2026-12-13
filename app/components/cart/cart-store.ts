"use client";

import { useSyncExternalStore } from "react";
import { getProduct, getVariant } from "@/content/products";

export type CartLine = { readonly slug: string; readonly variantId?: string; readonly qty: number };

export function lineKey(slug: string, variantId?: string): string {
  return variantId ? `${slug}::${variantId}` : slug;
}

export const CART_KEY = "wyzicaps:panier:v1";
export const MAX_QTY = 10;

const EMPTY: readonly CartLine[] = [];
const listeners = new Set<() => void>();
let lastRaw: string | null | undefined;
let lastLines: readonly CartLine[] = EMPTY;

function parse(raw: string | null): readonly CartLine[] {
  if (!raw) return EMPTY;
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return EMPTY;
    const seen = new Set<string>();
    const lines: CartLine[] = [];
    for (const entry of data) {
      if (typeof entry !== "object" || entry === null) continue;
      const { slug, qty, variantId } = entry as Record<string, unknown>;
      if (typeof slug !== "string") continue;
      const cleanSlug = slug.trim();
      if (cleanSlug.length === 0 || cleanSlug.length > 120) continue;
      if (typeof qty !== "number" || !Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) continue;
      const cleanVariant = typeof variantId === "string" && variantId.trim().length > 0 ? variantId.trim() : undefined;
      const product = getProduct(cleanSlug);
      const resolvedVariantId = product ? getVariant(product, cleanVariant)?.id : cleanVariant;
      const key = lineKey(cleanSlug, resolvedVariantId);
      if (seen.has(key)) continue;
      seen.add(key);
      lines.push(resolvedVariantId ? { slug: cleanSlug, variantId: resolvedVariantId, qty } : { slug: cleanSlug, qty });
    }
    return lines;
  } catch {
    return EMPTY;
  }
}

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(CART_KEY);
  } catch {
    return null;
  }
}

function getSnapshot(): readonly CartLine[] {
  const raw = readRaw();
  if (raw !== lastRaw) {
    lastRaw = raw;
    lastLines = parse(raw);
  }
  return lastLines;
}

function getServerSnapshot(): readonly CartLine[] {
  return EMPTY;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === CART_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function write(lines: readonly CartLine[]) {
  try {
    if (lines.length === 0) window.localStorage.removeItem(CART_KEY);
    else window.localStorage.setItem(CART_KEY, JSON.stringify(lines));
  } catch {
    // Stockage indisponible : le panier reste vide, sans erreur.
  }
  for (const listener of listeners) listener();
}

function resolveVariantId(slug: string, variantId?: string): string | undefined {
  const product = getProduct(slug);
  return product ? getVariant(product, variantId)?.id : variantId;
}

export function addItem(slug: string, variantId?: string) {
  const cleanSlug = slug.trim();
  if (cleanSlug.length === 0 || cleanSlug.length > 120) return;
  const cleanVariant = typeof variantId === "string" && variantId.trim().length > 0 ? variantId.trim() : undefined;
  const product = getProduct(cleanSlug);
  const resolvedVariantId = product ? getVariant(product, cleanVariant)?.id : cleanVariant;
  const targetKey = lineKey(cleanSlug, resolvedVariantId);
  const lines = getSnapshot();
  const existing = lines.find((line) => lineKey(line.slug, line.variantId) === targetKey);
  if (existing) {
    write(
      lines.map((line) =>
        lineKey(line.slug, line.variantId) === targetKey
          ? { ...line, qty: Math.min(MAX_QTY, line.qty + 1) }
          : line
      )
    );
  } else {
    write([...lines, resolvedVariantId ? { slug: cleanSlug, variantId: resolvedVariantId, qty: 1 } : { slug: cleanSlug, qty: 1 }]);
  }
}

export function setQty(slug: string, qty: number, variantId?: string) {
  const next = Math.min(MAX_QTY, Math.max(1, Math.trunc(qty)));
  const targetKey = lineKey(slug, resolveVariantId(slug, variantId));
  write(getSnapshot().map((line) => (lineKey(line.slug, line.variantId) === targetKey ? { ...line, qty: next } : line)));
}

export function removeItem(slug: string, variantId?: string) {
  const targetKey = lineKey(slug, resolveVariantId(slug, variantId));
  write(getSnapshot().filter((line) => lineKey(line.slug, line.variantId) !== targetKey));
}

export function clear() {
  write(EMPTY);
}

export function useCart(): readonly CartLine[] {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function countItems(lines: readonly CartLine[]): number {
  return lines.reduce((total, line) => total + line.qty, 0);
}
