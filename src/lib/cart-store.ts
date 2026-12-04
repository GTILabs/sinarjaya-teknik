"use client";

import { useSyncExternalStore } from "react";
import { getProduct, type Product } from "./products";

export type CartLine = { slug: string; qty: number };
export type CartItem = CartLine & { product: Product; subtotal: number };

const STORAGE_KEY = "sjt-cart-v1";
const EMPTY: CartLine[] = [];

let lines: CartLine[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) {
      lines = parsed.filter(
        (l): l is CartLine =>
          typeof l?.slug === "string" &&
          typeof l?.qty === "number" &&
          l.qty > 0 &&
          !!getProduct(l.slug),
      );
    }
  } catch {
    lines = EMPTY;
  }
}

function commit(next: CartLine[]) {
  lines = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* storage penuh / diblokir: tetap jalan di memori */
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      loaded = false;
      load();
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  load();
  return lines;
}

function getServerSnapshot() {
  return EMPTY;
}

function clampQty(slug: string, qty: number) {
  const max = getProduct(slug)?.stock ?? 0;
  return Math.max(0, Math.min(Math.floor(qty), max));
}

export const cart = {
  add(slug: string, qty = 1) {
    load();
    const existing = lines.find((l) => l.slug === slug);
    const nextQty = clampQty(slug, (existing?.qty ?? 0) + qty);
    if (nextQty === 0) return;
    commit(
      existing
        ? lines.map((l) => (l.slug === slug ? { ...l, qty: nextQty } : l))
        : [...lines, { slug, qty: nextQty }],
    );
  },
  setQty(slug: string, qty: number) {
    load();
    const nextQty = clampQty(slug, qty);
    commit(
      nextQty === 0
        ? lines.filter((l) => l.slug !== slug)
        : lines.map((l) => (l.slug === slug ? { ...l, qty: nextQty } : l)),
    );
  },
  remove(slug: string) {
    load();
    commit(lines.filter((l) => l.slug !== slug));
  },
  clear() {
    commit(EMPTY);
  },
};

export function useCartLines() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function toItems(cartLines: CartLine[]): CartItem[] {
  return cartLines.flatMap((l) => {
    const product = getProduct(l.slug);
    return product ? [{ ...l, product, subtotal: product.price * l.qty }] : [];
  });
}

export function useCart() {
  const cartLines = useCartLines();
  const items = toItems(cartLines);
  const count = items.reduce((n, i) => n + i.qty, 0);
  const total = items.reduce((n, i) => n + i.subtotal, 0);
  return { items, count, total };
}
