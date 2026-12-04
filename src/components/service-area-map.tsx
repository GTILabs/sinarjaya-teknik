import { Clock, ExternalLink, MapPin, Navigation } from "lucide-react";
import { MapEmbed } from "@/components/map-embed";
import { getSettings } from "@/lib/data";
import { site } from "@/lib/site";
import { mapEmbedUrl, mapLinkUrl } from "@/lib/settings";

/** Peta Google Maps (embed tanpa API key) + info alamat & jam buka dari admin. */
export async function ServiceAreaMap({ className = "" }: { className?: string }) {
  const settings = await getSettings();
  const hours = settings.hours.split("\n").filter(Boolean);
  const mapLabel = settings.address.split(/[,\n]/)[0]?.trim() || "Bandung & Cimahi";

  return (
    <div
      className={`grid overflow-hidden rounded-xl bg-white ring-1 ring-ink/10 lg:grid-cols-[360px_1fr] ${className}`}
    >
      <div className="flex flex-col gap-6 p-7">
        <div>
          <p className="eyebrow">Area layanan</p>
          <p className="mt-2 font-display text-3xl leading-none font-bold text-ink uppercase">
            Bandung, Cimahi & sekitarnya
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink/65">
            Teknisi kami datang ke rumah, toko, dan tempat usaha di seluruh {site.area}.
          </p>
        </div>

        <ul className="space-y-4 text-sm">
          {settings.address && (
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-safety" aria-hidden />
              <span>
                <span className="block font-medium text-ink">Alamat</span>
                <span className="whitespace-pre-line text-ink/70">{settings.address}</span>
              </span>
            </li>
          )}
          {hours.length > 0 && (
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-5 shrink-0 text-safety" aria-hidden />
              <span>
                <span className="block font-medium text-ink">Jam operasional</span>
                {hours.map((h) => (
                  <span key={h} className="block text-ink/70">
                    {h}
                  </span>
                ))}
              </span>
            </li>
          )}
          <li className="flex gap-3">
            <Navigation className="mt-0.5 size-5 shrink-0 text-safety" aria-hidden />
            <span>
              <span className="block font-medium text-ink">Service panggilan</span>
              <span className="text-ink/70">Kami yang datang ke lokasi Anda.</span>
            </span>
          </li>
        </ul>

        <a
          href={mapLinkUrl(settings)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center gap-2 self-start text-sm font-semibold text-ink underline decoration-safety decoration-2 underline-offset-4 hover:text-safety-deep"
        >
          Buka di Google Maps <ExternalLink className="size-3.5" aria-hidden />
        </a>
      </div>

      <MapEmbed
        title={`Peta area layanan ${site.name}`}
        src={mapEmbedUrl(settings)}
        label={mapLabel}
        className="h-[360px] w-full lg:h-full lg:min-h-[420px]"
      />
    </div>
  );
}
