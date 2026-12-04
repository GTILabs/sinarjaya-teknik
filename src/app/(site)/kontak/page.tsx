import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { LocalBusinessJsonLd } from "@/components/local-business-jsonld";
import { PageHero } from "@/components/section-heading";
import { ServiceAreaMap } from "@/components/service-area-map";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Kontak",
  description: `Hubungi ${site.name} di ${site.phoneDisplay} (telepon & WhatsApp). Melayani ${site.area}.`,
  path: "/kontak",
});

export default function KontakPage() {
  const cards = [
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: site.phoneDisplay,
      href: waLink("Halo admin, saya ingin berkonsultasi mengenai service."),
      cta: "Chat sekarang",
      external: true,
    },
    {
      icon: Phone,
      label: "Telepon",
      value: site.phoneDisplay,
      href: `tel:${site.phoneTel}`,
      cta: "Telepon",
      external: false,
    },
    {
      icon: MapPin,
      label: "Area layanan",
      value: site.area,
      href: "/booking",
      cta: "Pesan teknisi",
      external: false,
    },
  ];

  return (
    <>
      <LocalBusinessJsonLd />
      <PageHero
        eyebrow="Kontak"
        title="Hubungi kami"
        description="Konsultasi gratis. Ceritakan keluhan unit Anda dan admin kami akan membantu."
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <ul className="grid gap-5 md:grid-cols-3">
          {cards.map((c) => (
            <li key={c.label} className="flex flex-col rounded-lg bg-white p-7 ring-1 ring-ink/10">
              <c.icon className="size-8 text-safety" strokeWidth={1.5} aria-hidden />
              <p className="mt-5 font-mono text-xs tracking-widest text-ink/50 uppercase">
                {c.label}
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-ink">{c.value}</p>
              <a
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="mt-6 inline-block self-start rounded-md bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-ink-soft"
              >
                {c.cta}
              </a>
            </li>
          ))}
        </ul>
        <ServiceAreaMap className="mt-10" />
      </section>
    </>
  );
}
