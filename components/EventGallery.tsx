"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";

export default function EventGallery({ images }: { images: string[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    setSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <div>
      <div className="flex items-end justify-between gap-2 flex-wrap mb-4">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
            Edições anteriores
          </p>
          <h3 className="mt-1 text-xl font-semibold text-kerigma-ink">
            Como foi
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={scrollPrev}
            aria-label="Anterior"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-kerigma-skyDark bg-white text-kerigma-blueDark hover:bg-kerigma-sky transition"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button
            type="button"
            onClick={scrollNext}
            aria-label="Próxima"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-kerigma-skyDark bg-white text-kerigma-blueDark hover:bg-kerigma-sky transition"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>
      </div>

      <div ref={emblaRef} className="overflow-hidden -mx-2">
        <div className="flex">
          {images.map((src, i) => (
            <div
              key={i}
              className="flex-[0_0_75%] sm:flex-[0_0_45%] lg:flex-[0_0_33%] min-w-0 px-2"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`Foto ${i + 1}`}
                className="w-full aspect-[3/2] object-cover rounded-2xl"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-1.5">
        {snaps.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full transition-all ${
              i === selectedIndex ? "w-6 bg-kerigma-red" : "w-1.5 bg-kerigma-skyDark"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
