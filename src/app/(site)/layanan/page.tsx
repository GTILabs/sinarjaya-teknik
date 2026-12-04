import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { getServices } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "Layanan Service",
  description:
    "Service panggilan kulkas, mesin cuci, freezer, showcase dan chiller semua merk di Bandung & Cimahi.",
  path: "/layanan",
});

export default async function LayananPage() {
  const services = await getServices();
  return (
    <>
      <PageHero
        eyebrow="Layanan"
        title="Service elektronik panggilan"
        description="Semua tipe dan merk. Teknisi datang ke lokasi, cek, beri estimasi, dan kerjakan di tempat setelah sepakat."
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
