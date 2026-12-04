import type { Metadata } from "next";
import { PageHero } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Layanan Service",
  description:
    "Service panggilan kulkas, mesin cuci, freezer, showcase dan chiller semua merk di Bandung & Cimahi.",
};

export default function LayananPage() {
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
