import { getImageProps } from "next/image";
import { BILDQUALITAET } from "@/lib/bilder";

/**
 * Vollflächiges Startbild (Sektion h-screen, object-cover).
 *
 * Auf hochformatigen Bildschirmen zeigt object-cover nur die Mitte des
 * 16:9-Bildes, stark vergrössert. Mit sizes="100vw" lud der Browser dafür viel
 * zu kleine Varianten, das Startbild war auf dem Handy unscharf. Deshalb:
 * - Hochformat (schmaler als 9:16): eigener 9:16-Mittelausschnitt (gleicher
 *   Bildausschnitt wie bisher, nur in voller Auflösung und kleiner Datei).
 * - Sonst: sizes nach der tatsächlich gezeigten Breite (Höhe × 16/9, wenn der
 *   Bildschirm schmaler als 16:9 ist).
 */
export function HeroBild({ quer, hoch, alt }: { quer: string; hoch: string; alt: string }) {
  const gemeinsam = { alt, fill: true, quality: BILDQUALITAET, loading: "eager" as const, fetchPriority: "high" as const };
  const {
    props: { srcSet: hochSrcSet },
  } = getImageProps({ ...gemeinsam, src: hoch, sizes: "56.25vh" });
  const { props } = getImageProps({ ...gemeinsam, src: quer, sizes: "(max-aspect-ratio: 16/9) 177.78vh, 100vw" });

  return (
    <picture>
      <source media="(max-aspect-ratio: 9/16)" srcSet={hochSrcSet} sizes="56.25vh" />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- Art Direction nach Next-Doku, alt kommt aus props */}
      <img {...props} className="object-cover" />
    </picture>
  );
}
