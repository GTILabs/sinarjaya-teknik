"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { inputClass } from "@/components/form-field";
import { ProductCard } from "@/components/product-card";
import { categories, type Product, type ProductCategory } from "@/lib/products";

type Sort = "populer" | "termurah" | "termahal";

export function ShopCatalog({ products }: { products: Product[] }) {
  const [category, setCategory] = useState<ProductCategory | "semua">("semua");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("populer");

  const result = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter(
      (p) =>
        (category === "semua" || p.category === category) &&
        (!q ||
          p.name.toLowerCase().includes(q) ||
          p.compatible.toLowerCase().includes(q)),
    );
    if (sort === "termurah") return list.toSorted((a, b) => a.price - b.price);
    if (sort === "termahal") return list.toSorted((a, b) => b.price - a.price);
    return list.toSorted((a, b) => Number(!!b.featured) - Number(!!a.featured));
  }, [products, category, query, sort]);

  const tabs = [{ id: "semua" as const, label: "Semua" }, ...categories];

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Kategori" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={category === t.id}
              onClick={() => setCategory(t.id)}
              className="shrink-0 rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-medium text-ink/75 transition-colors hover:border-ink/40 aria-selected:border-ink aria-selected:bg-ink aria-selected:text-white"
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="flex gap-3">
          <label className="relative flex-1 lg:w-64">
            <span className="sr-only">Cari sparepart</span>
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink/65" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari sparepart / merk…"
              className={`${inputClass} pl-9`}
            />
          </label>
          <label>
            <span className="sr-only">Urutkan</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className={inputClass}
            >
              <option value="populer">Populer</option>
              <option value="termurah">Termurah</option>
              <option value="termahal">Termahal</option>
            </select>
          </label>
        </div>
      </div>

      <p className="mt-6 font-mono text-xs text-ink/65" aria-live="polite">
        {result.length} produk
      </p>

      {result.length > 0 ? (
        <div className="mt-4 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {result.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-lg border border-dashed border-ink/20 p-12 text-center">
          <p className="font-display text-2xl font-bold text-ink uppercase">
            Sparepart tidak ditemukan
          </p>
          <p className="mt-2 text-sm text-ink/65">
            Coba kata kunci lain, atau tanyakan ketersediaan lewat WhatsApp — banyak
            stok yang belum tercantum di katalog.
          </p>
        </div>
      )}
    </section>
  );
}
