"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Phone, ShoppingCart, X } from "lucide-react";
import { useCart } from "@/lib/cart-store";
import { nav, site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const { count } = useCart();
  const [openPath, setOpenPath] = useState<string | null>(null);
  // Menu mobile otomatis tertutup saat pindah halaman.
  const open = openPath === pathname;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-ink text-white/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 font-mono text-[11px] tracking-wider uppercase sm:px-6">
          <span className="truncate">Melayani {site.area}</span>
          <a
            href={`tel:${site.phoneTel}`}
            className="flex shrink-0 items-center gap-1.5 text-white hover:text-safety"
          >
            <Phone className="size-3" aria-hidden />
            {site.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="border-b border-ink/10 bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/images/lst.png"
              alt=""
              width={40}
              height={40}
              className="size-10"
              priority
            />
            <span className="leading-none">
              <span className="block font-display text-xl font-bold tracking-tight text-ink uppercase">
                Sinar Jaya Teknik
              </span>
              <span className="block font-mono text-[10px] tracking-[0.2em] text-ink/60 uppercase">
                Bandung · sejak 10+ th
              </span>
            </span>
          </Link>

          <nav aria-label="Utama" className="ml-auto hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="rounded px-3 py-2 text-sm font-medium text-ink/70 transition-colors hover:text-ink aria-[current=page]:text-ink aria-[current=page]:shadow-[inset_0_-2px_0_var(--color-safety)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <Link
              href="/keranjang"
              aria-label={`Keranjang, ${count} barang`}
              className="relative grid size-10 place-items-center rounded-md border border-ink/15 bg-white text-ink transition-colors hover:border-ink/40"
            >
              <ShoppingCart className="size-5" aria-hidden />
              {count > 0 && (
                <span className="absolute -top-1.5 -right-1.5 grid min-w-5 place-items-center rounded-full bg-safety px-1 font-mono text-[11px] font-semibold text-white">
                  {count}
                </span>
              )}
            </Link>
            <Link
              href="/booking"
              className="hidden rounded-md bg-safety px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-safety-deep sm:inline-block"
            >
              Pesan Teknisi
            </Link>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-md border border-ink/15 bg-white text-ink lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Tutup menu" : "Buka menu"}
              onClick={() => setOpenPath(open ? null : pathname)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="border-t border-ink/10 bg-paper lg:hidden"
          >
            <ul className="mx-auto max-w-7xl px-4 py-2 sm:px-6">
              {[...nav, { href: "/booking", label: "Pesan Teknisi" }].map(
                (item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className="flex items-center justify-between border-b border-ink/5 py-3 font-display text-lg font-semibold text-ink uppercase aria-[current=page]:text-safety-deep"
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
