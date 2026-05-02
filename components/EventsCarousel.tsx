"use client";

import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useCallback, useEffect, useState } from "react";

type EventItem = {
  image: string;
  title: string;
  date: string;
  description: string;
  badge: string;
  badgeAccent: "red" | "blue";
};

const EVENTS: EventItem[] = [
  {
    image:
      "https://images.unsplash.com/photo-1519491050282-7ceaee2a4cee?w=1200&h=750&fit=crop&q=80",
    title: "Culto de Celebração",
    date: "Domingo • 19h",
    description:
      "Adoração, palavra e comunhão pra fechar a semana com a alma renovada.",
    badge: "Esta semana",
    badgeAccent: "red",
  },
  {
    image:
      "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=1200&h=750&fit=crop&q=80",
    title: "Encontro de Jovens",
    date: "Sexta • 20h",
    description:
      "Noite de louvor, mensagem e amizade pra galera nova da Kerigma.",
    badge: "Esta semana",
    badgeAccent: "red",
  },
  {
    image:
      "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1200&h=750&fit=crop&q=80",
    title: "Café com a Família",
    date: "Sábado • 9h",
    description:
      "Manhã de comunhão no salão — café, pão e papo de coração com a igreja.",
    badge: "Esta semana",
    badgeAccent: "red",
  },
  {
    image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&h=750&fit=crop&q=80",
    title: "Ensaio do Ziv",
    date: "Quarta • 19h30",
    description:
      "A banda se reúne pra preparar o louvor do próximo culto. Aberto pra quem quer integrar.",
    badge: "Esta semana",
    badgeAccent: "red",
  },
  {
    image:
      "https://images.unsplash.com/photo-1496545672447-f699b503d270?w=1200&h=750&fit=crop&q=80",
    title: "Recriar — Retiro de Carnaval",
    date: "Carnaval • em breve",
    description:
      "Quatro dias de comunhão, palavra e renovação. Inscrições em breve.",
    badge: "Em breve",
    badgeAccent: "blue",
  },
];

export default function EventsCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", containScroll: "trimSnaps" },
    [
      Autoplay({
        delay: 5000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]
  );
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollTo = useCallback(
    (i: number) => emblaApi?.scrollTo(i),
    [emblaApi]
  );
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    onSelect();
  }, [emblaApi]);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-12 md:-mt-16 relative z-10">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
            Programação
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-kerigma-ink">
            Esta semana na Kerigma
          </h2>
          <p className="mt-2 text-kerigma-muted max-w-xl">
            Um pulinho na nossa agenda — vem ver o que tá rolando.
          </p>
        </div>

        {/* Setas — só desktop */}
        <div className="hidden md:flex items-center gap-2">
          <button
            type="button"
            onClick={scrollPrev}
            aria-label="Anterior"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-kerigma-skyDark bg-white text-kerigma-blueDark hover:bg-kerigma-sky transition"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5" />
              <path d="M11 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={scrollNext}
            aria-label="Próximo"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-kerigma-skyDark bg-white text-kerigma-blueDark hover:bg-kerigma-sky transition"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="M13 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Carrossel */}
      <div className="mt-6 -mx-4 sm:-mx-1 lg:-mx-2">
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex touch-pan-y">
            {EVENTS.map((ev, i) => (
              <div
                key={i}
                className="flex-[0_0_88%] sm:flex-[0_0_70%] md:flex-[0_0_60%] lg:flex-[0_0_48%] min-w-0 pl-4 sm:pl-5"
              >
                <article className="group relative h-72 md:h-80 overflow-hidden rounded-3xl bg-kerigma-blueDark shadow-soft">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={ev.image}
                    alt={ev.title}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

                  <span
                    className={`absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow ${
                      ev.badgeAccent === "red"
                        ? "bg-kerigma-red"
                        : "bg-kerigma-blueDark/90 ring-1 ring-white/30"
                    }`}
                  >
                    {ev.badgeAccent === "red" && (
                      <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                    )}
                    {ev.badge}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5 md:p-7 text-white">
                    <p className="text-xs uppercase tracking-wider text-white/85 font-semibold">
                      {ev.date}
                    </p>
                    <h3 className="mt-1 text-xl md:text-2xl font-semibold leading-tight">
                      {ev.title}
                    </h3>
                    <p className="mt-2 text-sm text-white/85 max-w-md">
                      {ev.description}
                    </p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Indicadores */}
      <div className="mt-6 flex items-center justify-center gap-2">
        {scrollSnaps.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => scrollTo(i)}
            aria-label={`Ir para slide ${i + 1}`}
            className={`h-2 rounded-full transition-all ${
              i === selectedIndex
                ? "w-8 bg-kerigma-red"
                : "w-2 bg-kerigma-skyDark hover:bg-kerigma-blue/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
