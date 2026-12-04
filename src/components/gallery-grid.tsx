"use client";

import Image from "next/image";
import { useState } from "react";
import { Modal } from "@heroui/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { gallery } from "@/lib/site";

export function GalleryGrid() {
  const [active, setActive] = useState<number | null>(null);
  const current = active !== null ? gallery[active] : null;
  const step = (d: number) =>
    setActive((i) => (i === null ? i : (i + d + gallery.length) % gallery.length));

  return (
    <>
      <ul className="columns-2 gap-3 sm:columns-3 lg:columns-4">
        {gallery.map((g, i) => (
          <li key={g.src} className="mb-3 break-inside-avoid">
            <button
              type="button"
              onClick={() => setActive(i)}
              className="block w-full overflow-hidden rounded-md bg-frost focus-visible:ring-2 focus-visible:ring-safety focus-visible:outline-none"
              aria-label={`Perbesar foto ${i + 1}`}
            >
              <Image
                src={g.src}
                alt={g.alt}
                width={600}
                height={800}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="h-auto w-full transition-transform duration-500 hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      <Modal.Backdrop
        isOpen={current !== null}
        onOpenChange={(open) => !open && setActive(null)}
        variant="blur"
      >
        <Modal.Container size="lg">
          <Modal.Dialog
            aria-label="Foto galeri"
            className="bg-ink p-2"
          >
            <Modal.CloseTrigger className="z-10 bg-white text-ink hover:bg-white/90" />
            {current && (
              <div
                className="relative"
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") step(1);
                  if (e.key === "ArrowLeft") step(-1);
                }}
              >
                <Image
                  src={current.src}
                  alt={current.alt}
                  width={1200}
                  height={1600}
                  sizes="90vw"
                  className="mx-auto max-h-[80vh] w-auto rounded object-contain"
                />
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Foto sebelumnya"
                  className="absolute top-1/2 left-2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Foto berikutnya"
                  className="absolute top-1/2 right-2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink"
                >
                  <ChevronRight className="size-5" />
                </button>
                <p className="mt-2 text-center font-mono text-xs text-white/60">
                  {(active ?? 0) + 1} / {gallery.length}
                </p>
              </div>
            )}
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </>
  );
}
