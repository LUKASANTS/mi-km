"use client";

import { useMemo, useState } from "react";
import { SERMOES, type Sermao } from "@/lib/cultos";

const SERIES = ["Todas", "Cristão real", "Família que floresce"];

export default function SermonArchive() {
  const [serie, setSerie] = useState<string>("Todas");
  const [active, setActive] = useState<Sermao | null>(null);

  const list = useMemo(() => {
    if (serie === "Todas") return SERMOES;
    return SERMOES.filter((s) => s.series === serie);
  }, [serie]);

  return (
    <div>
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
            Arquivo
          </p>
          <h2 className="mt-1 text-3xl md:text-4xl font-semibold text-kerigma-ink">
            Pregações anteriores
          </h2>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto -mx-1 px-1">
          {SERIES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSerie(s)}
              className={`shrink-0 inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                serie === s
                  ? "bg-kerigma-blueDark text-white"
                  : "bg-white border border-kerigma-skyDark text-kerigma-blueDark hover:bg-kerigma-sky"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((s) => (
          <article
            key={s.slug}
            className="group rounded-2xl bg-white border border-kerigma-skyDark/60 overflow-hidden shadow-soft hover:shadow-glow transition flex flex-col"
          >
            <button
              type="button"
              onClick={() => setActive(s)}
              className="relative h-36 overflow-hidden text-left"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.thumb}
                alt={s.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-kerigma-blueDark shadow-glow group-hover:scale-110 transition">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                </span>
              </span>
              <span className="absolute bottom-2 right-2 inline-flex rounded-full bg-black/65 text-white text-[10px] px-2 py-0.5 font-mono">
                {s.duration}
              </span>
              {s.series && (
                <span className="absolute top-2 left-2 inline-flex rounded-full bg-kerigma-red text-white text-[10px] font-semibold px-2 py-0.5 uppercase tracking-wider">
                  {s.series}
                </span>
              )}
            </button>
            <div className="p-4 flex flex-col flex-1">
              <h3 className="text-sm font-semibold text-kerigma-ink leading-tight">
                {s.title}
              </h3>
              <p className="mt-1 text-xs text-kerigma-blueDark font-semibold">
                {s.preacher}
              </p>
              <p className="mt-1 text-xs text-kerigma-muted">{s.date}</p>
              <div className="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActive(s)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-kerigma-blueDark text-white text-xs font-semibold px-3 py-1.5 hover:bg-kerigma-ink transition"
                >
                  ▶ Assistir
                </button>
                <button
                  type="button"
                  onClick={() => alert("Em breve as notas em PDF!")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white border border-kerigma-skyDark text-kerigma-blueDark text-xs font-semibold px-3 py-1.5 hover:bg-kerigma-sky transition"
                  title="Baixar notas do sermão"
                >
                  📄 Notas
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Modal player */}
      {active && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && setActive(null)}
        >
          <div className="relative w-full max-w-3xl">
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Fechar"
              className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <div className="aspect-video rounded-2xl overflow-hidden bg-black shadow-glow">
              <iframe
                title={active.title}
                src={`https://www.youtube.com/embed/${active.youtubeId}?autoplay=1`}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
            <div className="mt-4 text-white">
              <h3 className="text-xl font-semibold">{active.title}</h3>
              <p className="text-sm text-white/70 mt-1">
                {active.preacher} • {active.date} • {active.duration}
              </p>
              <p className="mt-2 text-sm text-white/85">{active.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
