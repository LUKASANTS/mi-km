"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import Countdown from "@/components/Countdown";
import { EVENTOS, fmtDate, TIPO_LABELS, type EventoTipo } from "@/lib/eventos";

const FILTERS: { id: "todos" | EventoTipo | "proximos"; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "proximos", label: "Próximos" },
  { id: "retiro", label: "Retiros" },
  { id: "conferencia", label: "Conferências" },
  { id: "treinamento", label: "Treinamentos" },
  { id: "encontro", label: "Encontros" },
  { id: "infantil", label: "Infantil" },
];

export default function EventosListing() {
  const [filter, setFilter] = useState<typeof FILTERS[number]["id"]>("todos");

  const filtered = useMemo(() => {
    const sorted = [...EVENTOS].sort(
      (a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime()
    );
    if (filter === "todos") return sorted;
    if (filter === "proximos") {
      return sorted.filter((e) => new Date(e.startsAt).getTime() > Date.now());
    }
    return sorted.filter((e) => e.tipo === filter);
  }, [filter]);

  const next = useMemo(
    () =>
      [...EVENTOS]
        .filter((e) => new Date(e.startsAt).getTime() > Date.now())
        .sort(
          (a, b) =>
            new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime()
        )[0],
    []
  );

  return (
    <>
      {next && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10">
          <Link
            href={`/eventos/${next.slug}`}
            className="group relative block overflow-hidden rounded-3xl shadow-glow"
          >
            <div className="relative h-72 md:h-96">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={next.cover}
                alt={next.name}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />
              <div className="absolute inset-0 flex items-end">
                <div className="p-6 md:p-10 text-white w-full">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-kerigma-red text-white text-[10px] font-semibold px-3 py-1 uppercase tracking-[0.18em]">
                    <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                    Próximo evento
                  </span>
                  <h2 className="mt-3 text-3xl md:text-5xl font-semibold leading-tight max-w-2xl">
                    {next.name}
                  </h2>
                  <p className="mt-2 text-white/85 max-w-xl">
                    {next.shortDescription}
                  </p>
                  <div className="mt-5 flex items-end gap-6 flex-wrap">
                    <Countdown targetIso={next.startsAt} />
                    <span className="inline-flex items-center gap-2 rounded-full bg-white text-kerigma-blueDark text-sm font-semibold px-5 py-2.5 group-hover:bg-kerigma-sky transition">
                      Ver detalhes →
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-1 px-1">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`shrink-0 inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold transition ${
                filter === f.id
                  ? "bg-kerigma-blueDark text-white shadow-soft"
                  : "bg-white border border-kerigma-skyDark text-kerigma-blueDark hover:bg-kerigma-sky"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ev) => {
            const upcoming = new Date(ev.startsAt).getTime() > Date.now();
            const pct = Math.min(
              100,
              Math.round((ev.vagas.ocupadas / ev.vagas.total) * 100)
            );
            return (
              <Link
                key={ev.slug}
                href={`/eventos/${ev.slug}`}
                className="group rounded-3xl bg-white border border-kerigma-skyDark/60 overflow-hidden shadow-soft hover:shadow-glow transition flex flex-col"
              >
                <div className="relative h-44 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={ev.cover}
                    alt={ev.name}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute top-3 left-3 inline-flex items-center rounded-full bg-white text-kerigma-blueDark text-[10px] font-semibold px-2.5 py-1 uppercase tracking-wider">
                    {TIPO_LABELS[ev.tipo]}
                  </span>
                  {upcoming && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-kerigma-red text-white text-[10px] font-semibold px-2.5 py-1 uppercase tracking-wider">
                      <Countdown targetIso={ev.startsAt} compact />
                    </span>
                  )}
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-lg font-semibold text-kerigma-ink">
                    {ev.name}
                  </h3>
                  <p className="mt-1 text-xs text-kerigma-blueDark font-semibold">
                    {fmtDate(ev.startsAt)}
                  </p>
                  <p className="mt-2 text-sm text-kerigma-muted flex-1 line-clamp-3">
                    {ev.shortDescription}
                  </p>
                  <div className="mt-4">
                    <div className="h-1.5 rounded-full bg-kerigma-sky overflow-hidden">
                      <div
                        className={`h-full ${
                          pct > 85 ? "bg-kerigma-red" : "bg-kerigma-blueDark"
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <p className="mt-1 text-[11px] text-kerigma-muted">
                      {ev.vagas.ocupadas}/{ev.vagas.total} vagas
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <p className="mt-10 text-center text-kerigma-muted py-12">
            Nenhum evento nesta categoria.
          </p>
        )}
      </section>
    </>
  );
}
