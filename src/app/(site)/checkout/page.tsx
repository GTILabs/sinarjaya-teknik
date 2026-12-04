import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout-form";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="eyebrow">Langkah terakhir</p>
      <h1 className="mt-2 font-display text-5xl font-bold text-ink uppercase">Checkout</h1>
      <CheckoutForm />
    </div>
  );
}
