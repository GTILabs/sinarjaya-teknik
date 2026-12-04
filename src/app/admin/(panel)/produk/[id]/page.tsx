import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AdminLoading from "../../loading";
import { DeleteProductButton, ProductForm } from "@/components/admin/product-form";
import { requireAdmin } from "@/lib/auth";
import { adminGetProduct } from "@/lib/data";

export const metadata: Metadata = { title: "Ubah produk" };

export default function EditProductPage(props: PageProps<"/admin/produk/[id]">) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <EditProduct params={props.params} />
    </Suspense>
  );
}

async function EditProduct({ params }: { params: PageProps<"/admin/produk/[id]">["params"] }) {
  await requireAdmin();
  const { id } = await params;
  const product = /^\d+$/.test(id) ? await adminGetProduct(Number(id)) : undefined;
  if (!product) notFound();

  return (
    <>
      <Link href="/admin" className="text-sm text-ink/65 hover:text-ink">
        ← Semua produk
      </Link>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-4xl font-bold text-ink uppercase">{product.name}</h1>
        <DeleteProductButton id={product.id} />
      </div>
      <ProductForm product={product} />
    </>
  );
}
