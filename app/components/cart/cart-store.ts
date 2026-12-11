"use client";

import { useSyncExternalStore } from "react";
import { getProduct } from "@/content/products";

export type CartLine = { readonly slug: string; readonly qty: number };

export const CART_KEY = "wyzikeycaps:panier:v1";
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
      const { slug, qty } = entry as Record<string, unknown>;
      if (typeof slug !== "string" || !getProduct(slug) || seen.has(slug)) continue;
      if (typeof qty !== "number" || !Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) continue;
      seen.add(slug);
      lines.push({ slug, qty });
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

export function addItem(slug: string) {
  if (!getProduct(slug)) return;
  const lines = getSnapshot();
  const existing = lines.find((line) => line.slug === slug);
  if (existing) write(lines.map((line) => (line.slug === slug ? { slug, qty: Math.min(MAX_QTY, line.qty + 1) } : line)));
  else write([...lines, { slug, qty: 1 }]);
}

export function setQty(slug: string, qty: number) {
  const next = Math.min(MAX_QTY, Math.max(1, Math.trunc(qty)));
  write(getSnapshot().map((line) => (line.slug === slug ? { slug, qty: next } : line)));
}

export function removeItem(slug: string) {
  write(getSnapshot().filter((line) => line.slug !== slug));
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
