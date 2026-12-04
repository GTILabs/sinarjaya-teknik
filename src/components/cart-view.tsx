"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { productCode } from "@/components/product-card";
import { ProductImage } from "@/components/product-image";
import { cart, useCart } from "@/lib/cart-store";
import { formatRupiah } from "@/lib/site";

export function EmptyCart() {
  return (
    <div className="mt-8 rounded-lg border border-dashed border-ink/20 p-14 text-center">
      <ShoppingCart className="mx-auto size-10 text-ink/30" strokeWidth={1.5} aria-hidden />
      <p className="mt-4 font-display text-2xl font-bold text-ink uppercase">
        Keranjang masih kosong
      </p>
      <p className="mt-2 text-sm text-ink/60">Cari sparepart yang Anda butuhkan di toko kami.</p>
      <Link
        href="/toko"
        className="mt-6 inline-block rounded-md bg-safety px-6 py-3 font-semibold text-white hover:bg-safety-deep"
      >
        Ke Toko Sparepart
      </Link>
    </div>
  );
}

export function CartView() {
  const { items, count, total } = useCart();

  if (items.length === 0) return <EmptyCart />;

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
      <ul className="divide-y divide-ink/10 rounded-lg border border-ink/10 bg-white">
        {items.map((item) => (
          <li key={item.slug} className="flex gap-4 p-4">
            <Link href={`/toko/${item.slug}`} className="w-20 shrink-0 overflow-hidden rounded sm:w-24">
              <ProductImage
                imageUrl={item.imageUrl}
                category={item.category}
                name={item.name}
                code=""
                sizes="96px"
              />
            </Link>
            <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
              <div className="flex-1">
                <Link
                  href={`/toko/${item.slug}`}
                  className="font-semibold text-ink hover:text-safety-deep"
                >
                  {item.name}
                </Link>
                <p className="font-mono text-[11px] text-ink/50">{productCode(item)}</p>
                <p className="mt-1 text-sm text-ink/70">{formatRupiah(item.price)}</p>
              </div>
              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <div className="flex items-center rounded-md border border-ink/15">
                  <button
                    type="button"
                    className="grid size-9 place-items-center disabled:opacity-30"
                    onClick={() => cart.setQty(item.slug, item.qty - 1)}
                    aria-label={`Kurangi ${item.name}`}
                  >
                    <Minus className="size-3.5" />
                  </button>
                  <span className="w-8 text-center font-mono tabular-nums">{item.qty}</span>
                  <button
                    type="button"
                    className="grid size-9 place-items-center disabled:opacity-30"
                    onClick={() => cart.setQty(item.slug, item.qty + 1)}
                    disabled={item.qty >= item.stock}
                    aria-label={`Tambah ${item.name}`}
                  >
                    <Plus className="size-3.5" />
                  </button>
                </div>
                <p className="w-28 text-right font-semibold text-ink">{formatRupiah(item.subtotal)}</p>
                <button
                  type="button"
                  onClick={() => cart.remove(item.slug)}
                  className="grid size-9 place-items-center rounded text-ink/40 hover:bg-danger/10 hover:text-danger"
                  aria-label={`Hapus ${item.name}`}
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <aside className="rounded-lg bg-ink p-6 text-white lg:sticky lg:top-32">
        <p className="font-mono text-xs tracking-widest text-safety uppercase">Ringkasan</p>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-white/60">Jumlah barang</dt>
            <dd>{count}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-white/60">Ongkir / pemasangan</dt>
            <dd className="text-white/60">dikonfirmasi admin</dd>
          </div>
          <div className="flex justify-between border-t border-white/10 pt-3 text-base">
            <dt>Subtotal</dt>
            <dd className="font-display text-2xl font-bold">{formatRupiah(total)}</dd>
          </div>
        </dl>
        <Link
          href="/checkout"
          className="mt-6 block rounded-md bg-safety py-3.5 text-center font-semibold text-white hover:bg-safety-deep"
        >
          Lanjut Checkout
        </Link>
        <Link href="/toko" className="mt-3 block text-center text-sm text-white/60 hover:text-white">
          Lanjut belanja
        </Link>
      </aside>
    </div>
  );
}
