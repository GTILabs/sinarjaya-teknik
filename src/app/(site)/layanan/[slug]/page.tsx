import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, MessageCircle } from "lucide-react";
import { BreadcrumbJsonLd } from "@/components/json-ld";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { getProducts, getService, getServices } from "@/lib/data";
import type { ProductCategory } from "@/lib/products";
import { clampDescription, pageMetadata } from "@/lib/seo";
import { formatRupiah, site, waLink } from "@/lib/site";

const relatedCategory: Record<string, ProductCategory[]> = {
  "service-kulkas": ["kulkas", "freon"],
  "service-mesin-cuci": ["mesin-cuci"],
  "service-freezer": ["freezer-showcase", "freon"],
  "service-showcase": ["freezer-showcase", "freon"],
  "service-chiller": ["freon", "umum"],
};

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/layanan/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const service = await getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: `${service.name} Panggilan Bandung`,
    description: clampDescription(service.description),
    path: `/layanan/${service.slug}`,
    image: service.image,
    imageAlt: service.name,
  });
}

export default async function ServiceDetailPage(props: PageProps<"/layanan/[slug]">) {
  const { slug } = await props.params;
  const service = await getService(slug);
  if (!service) notFound();

  const related = (await getProducts())
    .filter((p) => relatedCategory[service.slug]?.includes(p.category))
    .slice(0, 4);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Beranda", path: "/" },
          { name: "Layanan", path: "/layanan" },
          { name: service.name, path: `/layanan/${service.slug}` },
        ]}
      />
      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-20">
          <div>
            <nav aria-label="Breadcrumb" className="font-mono text-xs text-white/50">
              <Link href="/layanan" className="hover:text-white">
                Layanan
              </Link>{" "}
              / <span className="text-white/80">{service.name}</span>
            </nav>
            <h1 className="mt-4 font-display text-6xl leading-[0.9] font-bold uppercase">
              {service.name} <span className="text-safety">Panggilan</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
              {service.description}
            </p>
            <div className="mt-6 inline-flex items-baseline gap-2 rounded-md border border-white/15 px-4 py-3">
              <span className="font-mono text-xs tracking-wider text-white/60 uppercase">
                Biaya cek mulai
              </span>
              <span className="font-display text-3xl font-bold">
                {formatRupiah(service.checkFee)}
              </span>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/booking?layanan=${service.slug}`}
                className="rounded-md bg-safety px-6 py-3.5 font-semibold text-white hover:bg-safety-deep"
              >
                Booking Teknisi
              </Link>
              <a
                href={waLink(
                  `Halo admin, saya ingin berkonsultasi mengenai ${service.name.toLowerCase()}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/25 px-6 py-3.5 font-semibold hover:bg-white/10"
              >
                <MessageCircle className="size-4" aria-hidden />
                Konsultasi Gratis
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src={service.image}
              alt={service.name}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Yang kami tangani" title="Keluhan umum" />
          <ul className="mt-8 space-y-3">
            {service.problems.map((p) => (
              <li
                key={p}
                className="flex items-start gap-3 rounded-md border border-ink/10 bg-white p-4"
              >
                <Check className="mt-0.5 size-5 shrink-0 text-safety" aria-hidden />
                <span className="text-ink">{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg bg-white p-7 ring-1 ring-ink/10">
          <p className="eyebrow">Ketentuan</p>
          <ul className="mt-4 space-y-4 text-sm leading-relaxed text-ink/75">
            <li>
              <strong className="text-ink">Area layanan:</strong> {site.area}.
            </li>
            <li>
              <strong className="text-ink">Biaya pengecekan</strong> dipotong dari total jika
              perbaikan dilanjutkan.
            </li>
            <li>
              <strong className="text-ink">Estimasi biaya</strong> disampaikan sebelum pengerjaan —
              Anda bebas memutuskan.
            </li>
            <li>
              <strong className="text-ink">Garansi</strong> pekerjaan sesuai kesepakatan kedua belah
              pihak.
            </li>
          </ul>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Sparepart terkait" title="Butuh suku cadang?" />
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
