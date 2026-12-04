import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { GalleryGrid } from "@/components/gallery-grid";
import { PageHero } from "@/components/section-heading";

export const metadata: Metadata = pageMetadata({
  title: "Galeri Service",
  description:
    "Dokumentasi pekerjaan service kulkas, mesin cuci, freezer dan showcase oleh Sinar Jaya Teknik Bandung.",
  path: "/galeri",
});

export default function GaleriPage() {
  return (
    <>
      <PageHero
        eyebrow="Galeri"
        title="Dokumentasi pekerjaan"
        description="Sebagian pekerjaan teknisi kami di rumah dan tempat usaha pelanggan."
      />
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <GalleryGrid />
      </section>
    </>
  );
}
