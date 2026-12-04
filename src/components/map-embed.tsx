"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";

/**
 * Peta Google Maps yang baru dimuat setelah diklik (facade).
 * Menghemat ~400 KiB JavaScript pihak ketiga pada pemuatan awal halaman.
 */
export function MapEmbed({
  src,
  title,
  label,
  className = "",
}: {
  src: string;
  title: string;
  label: string;
  className?: string;
}) {
  const [active, setActive] = useState(false);

  if (active) {
    return (
      <iframe
        title={title}
        src={src}
        className={`border-0 ${className}`}
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setActive(true)}
      className={`group relative grid place-items-center overflow-hidden bg-ink text-white ${className}`}
      aria-label={`Tampilkan peta: ${label}`}
    >
      <span className="blueprint absolute inset-0" aria-hidden />
      <span
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0,var(--color-ink)_75%)]"
        aria-hidden
      />
      <span className="relative flex flex-col items-center gap-4 px-6 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-safety text-ink shadow-lg ring-8 ring-safety/20 transition-transform group-hover:scale-110">
          <MapPin className="size-8" aria-hidden />
        </span>
        <span className="font-display text-2xl font-bold uppercase">{label}</span>
        <span className="rounded-md border border-white/25 px-4 py-2 text-sm font-semibold transition-colors group-hover:border-safety group-hover:text-safety">
          Tampilkan peta interaktif
        </span>
      </span>
    </button>
  );
}
