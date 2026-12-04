"use client";

import { useState } from "react";
import { Button, toast } from "@heroui/react";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { cart } from "@/lib/cart-store";
import type { Product } from "@/lib/products";

export function AddToCartButton({
  product,
  size = "md",
  fullWidth,
}: {
  product: Product;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}) {
  const soldOut = product.stock === 0;
  return (
    <Button
      variant="primary"
      size={size}
      fullWidth={fullWidth}
      isDisabled={soldOut}
      onPress={() => {
        cart.add(product.slug, 1);
        toast.success(`${product.name} masuk keranjang`);
      }}
    >
      <ShoppingCart className="size-4" aria-hidden />
      {soldOut ? "Stok habis" : "Tambah"}
    </Button>
  );
}

export function AddToCartWithQty({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const soldOut = product.stock === 0;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div
        className="flex items-center rounded-md border border-ink/15 bg-white"
        role="group"
        aria-label="Jumlah"
      >
        <button
          type="button"
          className="grid size-11 place-items-center text-ink disabled:opacity-30"
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          disabled={qty <= 1}
          aria-label="Kurangi"
        >
          <Minus className="size-4" />
        </button>
        <output className="w-10 text-center font-mono text-lg tabular-nums" aria-live="polite">
          {qty}
        </output>
        <button
          type="button"
          className="grid size-11 place-items-center text-ink disabled:opacity-30"
          onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
          disabled={qty >= product.stock}
          aria-label="Tambah"
        >
          <Plus className="size-4" />
        </button>
      </div>
      <Button
        variant="primary"
        size="lg"
        isDisabled={soldOut}
        onPress={() => {
          cart.add(product.slug, qty);
          toast.success(`${qty} × ${product.name} masuk keranjang`);
        }}
      >
        <ShoppingCart className="size-4" aria-hidden />
        {soldOut ? "Stok habis" : "Masukkan Keranjang"}
      </Button>
    </div>
  );
}
