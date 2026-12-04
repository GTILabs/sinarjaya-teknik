import type { Metadata } from "next";
import { ShopCatalog } from "@/components/shop-catalog";
import { PageHero } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Toko Sparepart",
  description:
    "Beli sparepart kulkas, mesin cuci, freezer, showcase dan freon online. Kirim ke alamat atau sekalian dipasang teknisi di Bandung & Cimahi.",
};

export default function TokoPage() {
  return (
    <>
      <PageHero
        eyebrow="Toko sparepart"
        title="Suku cadang kulkas & mesin cuci"
        description="Harga jelas, stok terpantau. Kirim ke alamat Anda atau minta sekalian dipasang oleh teknisi kami."
      />
      <ShopCatalog />
    </>
  );
}
