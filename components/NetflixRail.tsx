"use client";

import Link from "next/link";
import { useRef } from "react";

export type RailItem = {
  slug: string;
  title: string;
  thumb: string;
  duration?: string;
  year?: number;
  genres?: string[];
  category?: string;
};

export default function NetflixRail({
  title,
  items,
  baseHref,
}: {
  title: string;
  items: RailItem[];
  baseHref: string;
}) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const scrollBy = (px: number) => {
    scrollRef.current?.scrollBy({ left: px, behavior: "smooth" });
  };

  return (
    <section className="mt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <h3 className="text-xl md:text-2xl font-bold">{title}</h3>
        <div className="hidden md:flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollBy(-600)}
            aria-label="Anterior"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button
            type="button"
            onClick={() => scrollBy(600)}
            aria-label="Próxima"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>
      </div>
      <div
        ref={scrollRef}
        className="mt-4 flex gap-3 overflow-x-auto pb-3 scroll-px-4 sm:scroll-px-6 lg:scroll-px-8 snap-x snap-mandatory"
        style={{ scrollbarWidth: "thin" }}
      >
        <div className="shrink-0 w-4 sm:w-6 lg:w-8" />
        {items.map((it) => (
          <Link
            key={it.slug}
            href={`${baseHref}/${it.slug}`}
            className="shrink-0 w-64 md:w-72 snap-start group"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={it.thumb}
                alt={it.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              {it.duration && (
                <span className="absolute top-2 right-2 inline-flex rounded bg-black/75 text-white text-[10px] px-1.5 py-0.5 font-mono">
                  {it.duration}
                </span>
              )}
            </div>
            <div className="mt-2 px-1">
              <p className="text-sm font-semibold leading-tight line-clamp-1">
                {it.title}
              </p>
              <p className="text-[11px] text-white/55">
                {it.year ?? ""}
                {it.genres?.length ? ` · ${it.genres.join(" · ")}` : ""}
              </p>
            </div>
          </Link>
        ))}
        <div className="shrink-0 w-4 sm:w-6 lg:w-8" />
      </div>
    </section>
  );
}
