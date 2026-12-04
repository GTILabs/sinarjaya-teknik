import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgePercent,
  ClipboardList,
  MessageCircle,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { Faq } from "@/components/faq";
import { FaqJsonLd } from "@/components/json-ld";
import { LocalBusinessJsonLd } from "@/components/local-business-jsonld";
import { ServiceAreaMap } from "@/components/service-area-map";
import { getProducts, getServices } from "@/lib/data";
import { faqs } from "@/lib/faqs";
import { pageMetadata } from "@/lib/seo";
import { gallery, site, waLink } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Service Kulkas & Mesin Cuci Bandung | Sinar Jaya Teknik",
  description:
    "Service panggilan kulkas, mesin cuci, freezer, showcase & chiller di Bandung–Cimahi. Teknisi berpengalaman, bergaransi, plus toko sparepart online.",
  path: "/",
  absoluteTitle: true,
});

const steps = [
  {
    icon: MessageCircle,
    title: "Hubungi Kami",
    body: "Chat WhatsApp atau isi form booking. Ceritakan keluhan dan merk unit Anda.",
  },
  {
    icon: ClipboardList,
    title: "Pengecekan Barang",
    body: "Teknisi datang ke lokasi, mengecek kerusakan dan memberi estimasi biaya.",
  },
  {
    icon: Wrench,
    title: "Pengerjaan",
    body: "Setelah harga disepakati, perbaikan langsung dikerjakan di tempat Anda.",
  },
];

const reasons = [
  {
    icon: BadgePercent,
    title: "Harga Bersahabat",
    body: "Estimasi biaya transparan sebelum pengerjaan. Tidak ada biaya tersembunyi.",
  },
  {
    icon: Wrench,
    title: "Profesional",
    body: `Teknisi berpengalaman lebih dari ${site.experienceYears} tahun menangani semua merk.`,
  },
  {
    icon: ShieldCheck,
    title: "Bergaransi",
    body: "Setiap pekerjaan bergaransi sesuai kesepakatan kedua belah pihak.",
  },
  {
    icon: Truck,
    title: "Datang ke Lokasi",
    body: "Service panggilan ke rumah, toko, dan tempat usaha di Bandung & Cimahi.",
  },
];

export default async function Home() {
  const [products, services] = await Promise.all([getProducts(), getServices()]);
  const featured = products.filter((p) => p.featured).slice(0, 4);

  return (
    <>
      <LocalBusinessJsonLd />
      <FaqJsonLd faqs={faqs} />
      {/* HERO */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="blueprint absolute inset-0" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pt-14 pb-20 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:pt-20 lg:pb-28">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] tracking-[0.18em] text-white/80 uppercase">
              <span className="size-1.5 animate-pulse rounded-full bg-[#25D366]" />
              Teknisi siap berangkat hari ini
            </p>
            <h1 className="mt-6 font-display text-6xl leading-[0.85] font-extrabold uppercase sm:text-7xl xl:text-8xl">
              Kulkas mati?
              <br />
              Mesin cuci <span className="text-safety">mogok?</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
              Service panggilan bergaransi untuk kulkas, mesin cuci, freezer, showcase & chiller —
              semua merk. Plus toko sparepart dengan harga jelas — pesan online, konfirmasi cepat
              via WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 rounded-md bg-safety px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-safety-bright"
              >
                Pesan Teknisi <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link
                href="/toko"
                className="inline-flex items-center gap-2 rounded-md border border-white/25 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
              >
                Belanja Sparepart
              </Link>
            </div>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-6">
              {[
                [`${site.experienceYears}+`, "Tahun pengalaman"],
                [String(services.length), "Jenis layanan"],
                ["100%", "Bergaransi"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-display text-4xl font-bold text-white">{n}</dd>
                  <dd className="mt-1 font-mono text-[11px] tracking-wider text-white/50 uppercase">
                    {l}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative grid grid-cols-5 grid-rows-6 gap-3 lg:h-[540px]">
            <div className="relative col-span-5 row-span-3 overflow-hidden rounded-lg max-lg:aspect-[16/9]">
              <Image
                src="/images/gallery/g2.jpg"
                alt="Teknisi mendiagnosis kode error pada panel mesin cuci"
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover object-[50%_25%]"
              />
              <span className="absolute bottom-3 left-3 rounded bg-ink/80 px-2 py-1 font-mono text-[11px] text-white backdrop-blur">
                DIAGNOSA · ERROR E40
              </span>
            </div>
            <div className="relative col-span-2 row-span-3 overflow-hidden rounded-lg max-lg:aspect-[3/4]">
              <Image
                src="/images/gallery/g10.jpg"
                alt="Service mesin cuci front loading"
                fill
                sizes="(min-width: 1024px) 18vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="relative col-span-3 row-span-3 overflow-hidden rounded-lg max-lg:aspect-[4/3]">
              <Image
                src="/images/gallery/g6.jpg"
                alt="Pengecekan kulkas dua pintu di rumah pelanggan"
                fill
                sizes="(min-width: 1024px) 27vw, 60vw"
                className="object-cover"
              />
              <div className="absolute inset-x-3 bottom-3 rounded-md bg-white p-3 text-ink shadow-lg">
                <p className="font-mono text-[10px] tracking-widest text-ink/65 uppercase">
                  Area layanan
                </p>
                <p className="font-semibold">Bandung · Cimahi · sekitarnya</p>
              </div>
            </div>
          </div>
        </div>
        <div className="hazard h-2" aria-hidden />
      </section>

      {/* STEPS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeading eyebrow="Cara kerja" title="Tiga langkah, unit kembali normal" />
        <ol className="mt-10 grid gap-px overflow-hidden rounded-lg border border-ink/10 bg-ink/10 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="relative bg-white p-7">
              {/* Angka dekoratif via ::before — bukan konten teks, tidak dibaca pembaca layar */}
              <span
                data-step={`0${i + 1}`}
                className="absolute top-5 right-6 font-display text-6xl font-extrabold text-ink/[0.06] before:content-[attr(data-step)]"
                aria-hidden
              />
              <s.icon className="size-8 text-safety" strokeWidth={1.5} aria-hidden />
              <h3 className="mt-5 font-display text-2xl font-bold text-ink uppercase">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* SERVICES */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Layanan service"
              title="Semua tipe & merk, langsung di tempat"
              description="Teknisi kami melayani panggilan ke rumah maupun tempat usaha. Biaya pengecekan dipotong jika perbaikan dilanjutkan."
            />
            <Link
              href="/layanan"
              className="inline-flex items-center gap-1 font-semibold text-ink hover:text-safety-deep"
            >
              Semua layanan <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {services.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* SHOP */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Toko sparepart"
            title="Suku cadang terlaris"
            description="Thermostat, kapasitor, pompa, freon dan lainnya. Pesan online, kirim ke alamat atau sekalian dipasang teknisi."
          />
          <Link
            href="/toko"
            className="inline-flex items-center gap-1 font-semibold text-ink hover:text-safety-deep"
          >
            Lihat semua produk <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="bg-ink py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-safety uppercase">Kenapa kami</p>
            <h2 className="mt-2 font-display text-5xl leading-[0.95] font-bold uppercase">
              Kenapa harus Sinar Jaya Teknik Bandung?
            </h2>
            <p className="mt-5 leading-relaxed text-white/65">
              Kami adalah penyedia jasa service elektronik panggilan dengan pengalaman lebih dari{" "}
              {site.experienceYears} tahun. Fokus kami sederhana: unit Anda kembali bekerja, dengan
              harga yang jelas di awal dan garansi setelahnya.
            </p>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-lg bg-white/10 sm:grid-cols-2">
            {reasons.map((r) => (
              <li key={r.title} className="bg-ink p-7">
                <r.icon className="size-7 text-safety" strokeWidth={1.5} aria-hidden />
                <h3 className="mt-4 font-display text-2xl font-bold uppercase">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{r.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* GALLERY */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Galeri service" title="Dari lapangan" />
          <Link
            href="/galeri"
            className="inline-flex items-center gap-1 font-semibold text-ink hover:text-safety-deep"
          >
            Lihat lebih banyak <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
          {gallery.slice(0, 10).map((g, i) => (
            <div
              key={g.src}
              className={`relative overflow-hidden rounded-md bg-frost ${i === 0 ? "col-span-2 row-span-2" : "aspect-square"}`}
            >
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes={
                  i === 0 ? "(min-width: 1024px) 40vw, 100vw" : "(min-width: 1024px) 20vw, 50vw"
                }
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>

      {/* AREA LAYANAN */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <ServiceAreaMap />
      </section>

      {/* FAQ */}
      <section className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.5fr]">
        <SectionHeading
          eyebrow="FAQ"
          title="Pertanyaan yang sering ditanyakan"
          description="Belum terjawab? Tanyakan langsung lewat WhatsApp, konsultasi gratis."
        />
        <Faq />
      </section>

      {/* CTA */}
      <section className="mx-auto mt-20 max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-xl bg-safety px-6 py-12 text-ink sm:px-12">
          <div className="blueprint absolute inset-0 opacity-60" aria-hidden />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-display text-4xl leading-none font-bold uppercase sm:text-5xl">
                Konsultasi gratis sekarang
              </h2>
              <p className="mt-3 max-w-xl text-ink/90">
                Ceritakan keluhan unit Anda, admin kami bantu cek kemungkinan kerusakan dan estimasi
                biayanya.
              </p>
            </div>
            <a
              href={waLink("Halo admin, saya ingin berkonsultasi mengenai service.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-ink px-6 py-4 font-semibold text-white transition-colors hover:bg-ink-soft"
            >
              <MessageCircle className="size-5" aria-hidden />
              WhatsApp {site.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
