import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import AdminLoading from "../../loading";
import { ProductForm } from "@/components/admin/product-form";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Tambah produk" };

export default function NewProductPage() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <NewProduct />
    </Suspense>
  );
}

async function NewProduct() {
  await requireAdmin();
  return (
    <>
      <Link href="/admin" className="text-sm text-ink/65 hover:text-ink">
        ← Semua produk
      </Link>
      <h1 className="mt-2 font-display text-4xl font-bold text-ink uppercase">Tambah produk</h1>
      <ProductForm />
    </>
  );
}
