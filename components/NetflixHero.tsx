"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export type HeroItem = {
  slug: string;
  title: string;
  synopsis: string;
  hero: string;
  category?: string;
  duration?: string;
  year?: number;
};

export default function NetflixHero({
  items,
  baseHref,
  themeAccent = "red",
}: {
  items: HeroItem[];
  baseHref: string;
  themeAccent?: "red" | "rose";
}) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const i = setInterval(() => {
      setIdx((p) => (p + 1) % items.length);
    }, 8000);
    return () => clearInterval(i);
  }, [items.length]);

  const cur = items[idx];
  const accent = themeAccent === "rose" ? "bg-rose-500 hover:bg-rose-400" : "bg-red-600 hover:bg-red-500";

  return (
    <section className="relative h-[80vh] min-h-[500px] overflow-hidden">
      {items.map((it, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={it.slug}
          src={it.hero}
          alt={it.title}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            i === idx ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

      <div className="absolute inset-0 flex items-end">
        <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pb-12 md:pb-20 text-white">
          {cur.category && (
            <p className="text-xs uppercase tracking-[0.18em] text-white/85 font-semibold">
              {cur.category}
            </p>
          )}
          <h2 className="mt-2 text-4xl md:text-6xl font-bold leading-[1.05] max-w-2xl drop-shadow">
            {cur.title}
          </h2>
          <p className="mt-3 text-white/85 max-w-xl text-lg drop-shadow">
            {cur.synopsis}
          </p>
          <div className="mt-5 flex items-center gap-3 flex-wrap">
            <Link
              href={`${baseHref}/${cur.slug}`}
              className={`inline-flex items-center gap-2 rounded-md ${accent} text-white text-sm font-bold px-6 py-3 transition shadow-glow`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
              Assistir
            </Link>
            <Link
              href={`${baseHref}/${cur.slug}`}
              className="inline-flex items-center gap-2 rounded-md bg-white/15 backdrop-blur border border-white/30 hover:bg-white/25 text-white text-sm font-semibold px-6 py-3 transition"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
              Mais info
            </Link>
          </div>
        </div>
      </div>

      {/* Indicadores */}
      <div className="absolute bottom-5 right-5 flex items-center gap-1.5 z-10">
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIdx(i)}
            aria-label={`Slide ${i + 1}`}
            className={`h-1 rounded-full transition-all ${
              i === idx ? "w-8 bg-white" : "w-2 bg-white/40 hover:bg-white/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
