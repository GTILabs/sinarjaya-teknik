import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { LocalBusinessJsonLd } from "@/components/local-business-jsonld";
import { PageHero, SectionHeading } from "@/components/section-heading";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Tentang Kami",
  description: `${site.name} — penyedia jasa service elektronik panggilan berpengalaman lebih dari ${site.experienceYears} tahun di Bandung & Cimahi.`,
  path: "/tentang-kami",
});

const values = [
  ["Jujur", "Diagnosa apa adanya. Kalau unit tidak layak diperbaiki, kami sampaikan."],
  ["Transparan", "Estimasi biaya disepakati sebelum pengerjaan dimulai."],
  ["Bertanggung jawab", "Setiap pekerjaan bergaransi sesuai kesepakatan."],
] as const;

export default function TentangPage() {
  return (
    <>
      <LocalBusinessJsonLd />
      <PageHero
        eyebrow="Tentang kami"
        title={site.name}
        description={`Service elektronik panggilan berpengalaman & profesional sejak lebih dari ${site.experienceYears} tahun.`}
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center">
        <div className="space-y-5 text-lg leading-relaxed text-ink/75">
          <SectionHeading eyebrow="Cerita kami" title="Teknisi lokal yang datang ke rumah Anda" />
          <p>
            {site.name} adalah penyedia jasa service elektronik panggilan yang siap melayani
            perbaikan kulkas, mesin cuci, freezer, showcase dan chiller langsung di tempat Anda —
            aman dan terpercaya.
          </p>
          <p>
            Dengan pengalaman lebih dari {site.experienceYears} tahun, teknisi kami terbiasa
            menangani semua tipe dan merk, baik untuk kebutuhan rumah tangga maupun usaha seperti
            toko, kafe, dan restoran.
          </p>
          <p>
            Kini kami juga menyediakan toko sparepart online agar Anda bisa memesan suku cadang
            dengan harga jelas — dikirim ke alamat atau sekalian dipasang oleh teknisi kami.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/booking"
              className="rounded-md bg-safety px-6 py-3 text-base font-semibold text-white hover:bg-safety-deep"
            >
              Pesan Teknisi
            </Link>
            <Link
              href="/toko"
              className="rounded-md border border-ink/20 px-6 py-3 text-base font-semibold text-ink hover:border-ink"
            >
              Toko Sparepart
            </Link>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-lg bg-frost">
          <Image
            src="/images/ss.jpg"
            alt="Sinar Jaya Teknik melayani service kulkas, freezer, showcase, chiller dan mesin cuci"
            width={1920}
            height={800}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-auto w-full"
          />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <ul className="grid gap-px overflow-hidden rounded-lg border border-ink/10 bg-ink/10 md:grid-cols-3">
          {values.map(([t, b], i) => (
            <li key={t} className="bg-white p-7">
              <p className="font-mono text-xs text-safety-deep">0{i + 1}</p>
              <p className="mt-3 font-display text-2xl font-bold text-ink uppercase">{t}</p>
              <p className="mt-2 text-sm text-ink/65">{b}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
