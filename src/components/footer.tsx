import Link from "next/link";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { getServices, getSettings } from "@/lib/data";
import { nav, site, waLink } from "@/lib/site";

export async function Footer() {
  const [services, settings] = await Promise.all([getServices(), getSettings()]);
  return (
    <footer className="mt-24 bg-ink text-white/75">
      <div className="hazard h-2" aria-hidden />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <p className="font-display text-2xl font-bold text-white uppercase">
            {site.name}
          </p>
          <p className="mt-3 text-sm leading-relaxed">
            Service elektronik panggilan bergaransi & toko suku cadang untuk
            kulkas, mesin cuci, freezer, showcase dan chiller.
          </p>
        </div>

        <div>
          <p className="font-mono text-xs tracking-widest text-safety uppercase">
            Layanan
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/layanan/${s.slug}`} className="hover:text-white">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs tracking-widest text-safety uppercase">
            Navigasi
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/keranjang" className="hover:text-white">
                Keranjang
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs tracking-widest text-safety uppercase">
            Hubungi Kami
          </p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href={`tel:${site.phoneTel}`}
                className="flex items-center gap-2 hover:text-white"
              >
                <Phone className="size-4 text-safety" aria-hidden />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={waLink("Halo admin, saya ingin berkonsultasi mengenai service.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white"
              >
                <MessageCircle className="size-4 text-safety" aria-hidden />
                WhatsApp {site.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-safety" aria-hidden />
              <span className="whitespace-pre-line">{settings.address || site.area}</span>
            </li>
            {settings.hours && (
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 size-4 shrink-0 text-safety" aria-hidden />
                <span className="whitespace-pre-line">{settings.hours}</span>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 font-mono text-xs text-white/50 sm:flex-row sm:justify-between sm:px-6">
          <span>© {site.name}</span>
          <span>Semua merk · Semua tipe · Bergaransi</span>
        </div>
      </div>
    </footer>
  );
}
