import type { Metadata } from "next";
import { CartView } from "@/components/cart-view";

export const metadata: Metadata = {
  title: "Keranjang",
  robots: { index: false },
};

export default function KeranjangPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="eyebrow">Belanja</p>
      <h1 className="mt-2 font-display text-5xl font-bold text-ink uppercase">Keranjang</h1>
      <CartView />
    </div>
  );
}
