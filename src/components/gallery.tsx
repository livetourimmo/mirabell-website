"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { BILDQUALITAET } from "@/lib/bilder";

interface GalleryImage {
  id: string;
  alt: string;
  src: string;
  className: string;
  /** Tatsächlich gezeigte Bildbreite: object-cover vergrössert das Bild, wenn die
   *  Kachel ein anderes Seitenverhältnis hat (Kachelhöhe × Bildseitenverhältnis). */
  sizes: string;
}

// Mobil: 4:3-Kachel über die Inhaltsbreite (100vw − 64px), 16:9-Bild → × 4/3.
const MOBIL = "calc(133vw - 85px)";

const IMAGES: GalleryImage[] = [
  { id: "hof-seeblick", alt: "Blick vom Hof zwischen Haus A und Haus B Richtung Obersee", src: "/images/aussen4.jpg", className: "md:col-span-4 md:row-span-2 aspect-[4/3] md:aspect-auto", sizes: `(min-width: 1680px) 1270px, (min-width: 768px) 77vw, ${MOBIL}` },
  { id: "interieur", alt: "Offener Wohn- und Kochbereich mit Seesicht", src: "/images/innen1.jpg", className: "md:col-span-2 aspect-[4/3]", sizes: `(min-width: 1680px) 635px, (min-width: 768px) 38vw, ${MOBIL}` },
  { id: "aussenansicht", alt: "Architektur-Visualisierung Mirabell, Aussenansicht Haus A und Haus B", src: "/images/aussen2.jpg", className: "md:col-span-2 aspect-[4/3]", sizes: `(min-width: 1680px) 635px, (min-width: 768px) 38vw, ${MOBIL}` },
  { id: "wohnen-dining", alt: "Wohn- und Essbereich mit Zugang zur Terrasse", src: "/images/innen2.jpg", className: "md:col-span-2 aspect-[4/3]", sizes: `(min-width: 1680px) 635px, (min-width: 768px) 38vw, ${MOBIL}` },
  { id: "wohnen-kueche", alt: "Wohnbereich mit offener Küche und Balkonzugang", src: "/images/innen3.jpg", className: "md:col-span-2 aspect-[4/3]", sizes: `(min-width: 1680px) 635px, (min-width: 768px) 38vw, ${MOBIL}` },
  { id: "terrasse", alt: "Sitzplatz auf der Loggia mit Blick in den Wohnbereich", src: "/images/innen6.jpg", className: "md:col-span-2 aspect-[4/3]", sizes: `(min-width: 1680px) 635px, (min-width: 768px) 38vw, ${MOBIL}` },
  { id: "balkon", alt: "Gedeckter Balkon mit Sitzgruppe und Weitsicht über Uetliburg Richtung Obersee", src: "/images/balkon.jpg", className: "md:col-span-3 aspect-[4/3] md:aspect-[16/10]", sizes: `(min-width: 1680px) 790px, (min-width: 768px) 48vw, ${MOBIL}` },
  { id: "schlafzimmer", alt: "Schlafzimmer mit direktem Zugang zum Bad", src: "/images/innen4.jpg", className: "md:col-span-3 aspect-[4/3] md:aspect-[16/10]", sizes: `(min-width: 1680px) 790px, (min-width: 768px) 48vw, ${MOBIL}` },
];

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const open = activeIndex !== null;

  const showNext = () => setActiveIndex((i) => (i === null ? i : (i + 1) % IMAGES.length));
  const showPrev = () => setActiveIndex((i) => (i === null ? i : (i - 1 + IMAGES.length) % IMAGES.length));

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const active = activeIndex !== null ? IMAGES[activeIndex] : null;

  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
        {IMAGES.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`group relative overflow-hidden rounded-[var(--radius-base)] text-left focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] ${image.className}`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={image.sizes}
              quality={BILDQUALITAET}
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>

      <Dialog open={open} onOpenChange={(next) => !next && setActiveIndex(null)}>
        <DialogContent
          showCloseButton={false}
          className="max-w-5xl border-none bg-transparent p-0 shadow-none ring-0 sm:max-w-5xl"
        >
          <DialogTitle className="sr-only">{active?.alt}</DialogTitle>
          {active && (
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-base)] bg-black">
              <button
                type="button"
                onClick={showNext}
                aria-label="Nächstes Bild"
                className="absolute inset-0 z-10 cursor-pointer"
              />
              <Image
                key={active.id}
                src={active.src}
                alt={active.alt}
                fill
                sizes="(min-width: 1024px) 1024px, 100vw"
                quality={BILDQUALITAET}
                className="object-contain"
              />

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(null);
                }}
                aria-label="Schliessen"
                className="absolute top-3 right-3 z-20 flex size-9 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70"
              >
                ✕
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Vorheriges Bild"
                className="absolute top-1/2 left-3 z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70"
              >
                <ChevronLeft className="size-5" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Nächstes Bild"
                className="absolute top-1/2 right-3 z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70"
              >
                <ChevronRight className="size-5" strokeWidth={1.5} />
              </button>

              <p className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 text-xs font-medium uppercase tracking-[0.1em] text-white/80">
                {activeIndex !== null ? activeIndex + 1 : 0} / {IMAGES.length}
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
