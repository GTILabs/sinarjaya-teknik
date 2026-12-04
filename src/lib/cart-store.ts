"use client";

import { useSyncExternalStore } from "react";
import { isCategory, type Product, type ProductCategory } from "./products";

/** Snapshot produk saat dimasukkan keranjang; harga final dikonfirmasi admin. */
export type CartLine = {
  slug: string;
  name: string;
  price: number;
  stock: number;
  unit: string;
  category: ProductCategory;
  imageUrl: string | null;
  qty: number;
};
export type CartItem = CartLine & { subtotal: number };

const STORAGE_KEY = "sjt-cart-v2";
const EMPTY: CartLine[] = [];

let lines: CartLine[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function isLine(l: unknown): l is CartLine {
  if (!l || typeof l !== "object") return false;
  const x = l as Record<string, unknown>;
  return (
    typeof x.slug === "string" &&
    typeof x.name === "string" &&
    typeof x.price === "number" &&
    typeof x.stock === "number" &&
    typeof x.unit === "string" &&
    typeof x.category === "string" &&
    isCategory(x.category) &&
    (x.imageUrl === null || typeof x.imageUrl === "string") &&
    typeof x.qty === "number" &&
    x.qty > 0
  );
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    lines = Array.isArray(parsed) ? parsed.filter(isLine) : EMPTY;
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

const clamp = (qty: number, max: number) => Math.max(0, Math.min(Math.floor(qty), max));

export const cart = {
  add(product: Product, qty = 1) {
    load();
    const existing = lines.find((l) => l.slug === product.slug);
    const nextQty = clamp((existing?.qty ?? 0) + qty, product.stock);
    if (nextQty === 0) return;
    const line: CartLine = {
      slug: product.slug,
      name: product.name,
      price: product.price,
      stock: product.stock,
      unit: product.unit,
      category: product.category,
      imageUrl: product.imageUrl,
      qty: nextQty,
    };
    commit(
      existing ? lines.map((l) => (l.slug === product.slug ? line : l)) : [...lines, line],
    );
  },
  setQty(slug: string, qty: number) {
    load();
    commit(
      lines.flatMap((l) => {
        if (l.slug !== slug) return [l];
        const next = clamp(qty, l.stock);
        return next === 0 ? [] : [{ ...l, qty: next }];
      }),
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

export function useCart() {
  const cartLines = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const items: CartItem[] = cartLines.map((l) => ({ ...l, subtotal: l.price * l.qty }));
  const count = items.reduce((n, i) => n + i.qty, 0);
  const total = items.reduce((n, i) => n + i.subtotal, 0);
  return { items, count, total };
}
