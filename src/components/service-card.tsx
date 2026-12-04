import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/lib/services";
import { formatRupiah } from "@/lib/site";

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-lg border border-ink/10 bg-white">
      <div className="relative aspect-[4/3] overflow-hidden bg-frost">
        <Image
          src={service.image}
          alt={service.name}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded bg-ink/85 px-2 py-1 font-mono text-[11px] text-white">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-2xl font-bold text-ink uppercase">
          <Link
            href={`/layanan/${service.slug}`}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {service.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-ink/65">{service.short}</p>
        <div className="mt-auto flex items-center justify-between pt-5">
          <p className="font-mono text-xs text-ink/65">
            Cek mulai{" "}
            <span className="font-semibold text-ink">{formatRupiah(service.checkFee)}</span>
          </p>
          <ArrowRight
            className="size-5 text-safety transition-transform group-hover:translate-x-1"
            aria-hidden
          />
        </div>
      </div>
    </article>
  );
}
