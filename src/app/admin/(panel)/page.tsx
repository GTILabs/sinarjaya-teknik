import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CheckCircle2, Plus } from "lucide-react";
import AdminLoading from "./loading";
import { productCode } from "@/components/product-card";
import { ProductImage } from "@/components/product-image";
import { requireAdmin } from "@/lib/auth";
import { adminListProducts } from "@/lib/data";
import { categoryLabel } from "@/lib/products";
import { formatRupiah } from "@/lib/site";

export const metadata: Metadata = { title: "Produk" };

const messages: Record<string, string> = {
  tersimpan: "Produk tersimpan dan sudah tampil di toko.",
  terhapus: "Produk dihapus.",
};

export default function AdminProductsPage(props: PageProps<"/admin">) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <ProductList searchParams={props.searchParams} />
    </Suspense>
  );
}

async function ProductList({
  searchParams,
}: {
  searchParams: PageProps<"/admin">["searchParams"];
}) {
  await requireAdmin();
  const { status } = await searchParams;
  const products = await adminListProducts();
  const message = typeof status === "string" ? messages[status] : undefined;

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold text-ink uppercase">Produk</h1>
          <p className="text-sm text-ink/60">{products.length} produk sparepart</p>
        </div>
        <Link
          href="/admin/produk/baru"
          className="inline-flex items-center gap-2 rounded-md bg-safety px-4 py-2.5 text-sm font-semibold text-white hover:bg-safety-deep"
        >
          <Plus className="size-4" aria-hidden /> Tambah produk
        </Link>
      </div>

      {message && (
        <p
          role="status"
          className="mt-6 flex items-center gap-2 rounded-md bg-success/10 px-4 py-3 text-sm text-ink"
        >
          <CheckCircle2 className="size-4 text-success" aria-hidden /> {message}
        </p>
      )}

      <div className="mt-6 overflow-x-auto rounded-lg bg-white ring-1 ring-ink/10">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-ink/10 font-mono text-[11px] tracking-wider text-ink/50 uppercase">
            <tr>
              <th className="px-4 py-3 font-normal">Produk</th>
              <th className="px-4 py-3 font-normal">Kategori</th>
              <th className="px-4 py-3 text-right font-normal">Harga</th>
              <th className="px-4 py-3 text-right font-normal">Stok</th>
              <th className="px-4 py-3 font-normal">Status</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/5">
            {products.map((p) => (
              <tr key={p.id} className={p.active ? "" : "opacity-55"}>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 shrink-0 overflow-hidden rounded ring-1 ring-ink/10">
                      <ProductImage
                        imageUrl={p.imageUrl}
                        category={p.category}
                        name={p.name}
                        code=""
                        sizes="48px"
                      />
                    </div>
                    <div>
                      <p className="font-medium text-ink">{p.name}</p>
                      <p className="font-mono text-[11px] text-ink/45">{productCode(p)}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-ink/70">{categoryLabel(p.category)}</td>
                <td className="px-4 py-3 text-right font-medium text-ink">
                  {formatRupiah(p.price)}
                </td>
                <td
                  className={`px-4 py-3 text-right font-mono ${p.stock === 0 ? "text-danger" : p.stock <= 5 ? "text-warning" : "text-ink"}`}
                >
                  {p.stock}
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    <span
                      className={`rounded px-2 py-0.5 text-[11px] font-medium ${p.active ? "bg-success/15 text-ink" : "bg-ink/10 text-ink/60"}`}
                    >
                      {p.active ? "Tampil" : "Disembunyikan"}
                    </span>
                    {p.featured && (
                      <span className="rounded bg-safety/15 px-2 py-0.5 text-[11px] font-medium text-safety-deep">
                        Unggulan
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3 text-right">
                  <Link
                    href={`/admin/produk/${p.id}`}
                    className="font-medium text-ink underline decoration-safety decoration-2 underline-offset-4 hover:text-safety-deep"
                  >
                    Ubah
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
