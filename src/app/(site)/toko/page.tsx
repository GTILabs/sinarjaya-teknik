import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ShopCatalog } from "@/components/shop-catalog";
import { PageHero } from "@/components/section-heading";
import { getProducts } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "Toko Sparepart",
  description:
    "Beli sparepart kulkas, mesin cuci, freezer, showcase dan freon online. Kirim ke alamat atau sekalian dipasang teknisi di Bandung & Cimahi.",
  path: "/toko",
});

export default async function TokoPage() {
  const products = await getProducts();
  return (
    <>
      <PageHero
        eyebrow="Toko sparepart"
        title="Suku cadang kulkas & mesin cuci"
        description="Harga jelas, stok terpantau. Kirim ke alamat Anda atau minta sekalian dipasang oleh teknisi kami."
      />
      <ShopCatalog products={products} />
    </>
  );
}
