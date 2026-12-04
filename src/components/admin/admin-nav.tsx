"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/admin", label: "Produk", match: (p: string) => p === "/admin" || p.startsWith("/admin/produk") },
  { href: "/admin/layanan", label: "Layanan", match: (p: string) => p.startsWith("/admin/layanan") },
  { href: "/admin/pengaturan", label: "Pengaturan", match: (p: string) => p.startsWith("/admin/pengaturan") },
];

export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin">
      <ul className="flex gap-1 text-sm">
        {items.map((i) => (
          <li key={i.href}>
            <Link
              href={i.href}
              aria-current={i.match(pathname) ? "page" : undefined}
              className="rounded px-3 py-1.5 text-white/70 hover:text-white aria-[current=page]:bg-white/10 aria-[current=page]:text-white"
            >
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
