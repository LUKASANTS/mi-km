import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { APRESENTACOES, getApresentacao } from "@/lib/danca";

type Props = { params: { apresentacao: string } };

export function generateStaticParams() {
  return APRESENTACOES.map((a) => ({ apresentacao: a.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const a = getApresentacao(params.apresentacao);
  if (!a) return { title: "Apresentação — Dança | MI-KM" };
  return { title: `${a.title} — Ministério de Dança | MI-KM`, description: a.synopsis };
}

export default function ApresentacaoPage({ params }: Props) {
  const ap = getApresentacao(params.apresentacao);
  if (!ap) notFound();

  const related = APRESENTACOES.filter(
    (a) => a.slug !== ap.slug && a.styles.some((s) => ap.styles.includes(s))
  ).slice(0, 4);

  return (
    <div className="bg-[#1a0d1f] text-white min-h-screen -mt-px">
      <section className="relative aspect-video bg-black">
        <iframe
          title={ap.title}
          src={`https://www.youtube.com/embed/${ap.youtubeId}`}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        />
        <Link
          href="/ministerios/danca"
          className="absolute top-4 left-4 inline-flex items-center gap-1 rounded-full bg-black/70 backdrop-blur text-white text-xs px-3 py-1.5 hover:bg-black/90 transition"
        >
          ← Catálogo
        </Link>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          <p className="text-xs uppercase tracking-[0.18em] text-rose-300 font-semibold">
            {ap.styles.join(" · ")}
          </p>
          <h1 className="mt-2 text-4xl md:text-6xl font-bold leading-[1.05]">
            {ap.title}
          </h1>
          <p className="mt-3 text-white/85 max-w-2xl text-lg">{ap.synopsis}</p>

          <div className="mt-5 flex items-center gap-4 text-sm text-white/55">
            <span>{ap.year}</span>
            <span>•</span>
            <span>{ap.duration}</span>
            <span>•</span>
            <span>Coreografia: {ap.coreografia}</span>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-md bg-white text-black text-sm font-bold px-5 py-2.5 hover:bg-white/85 transition"
            >
              ▶ Reproduzir
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-md bg-white/10 hover:bg-white/20 text-white text-sm font-semibold px-5 py-2.5 transition"
            >
              + Minha lista
            </button>
          </div>

          <div className="mt-8">
            <h2 className="text-xl font-bold">Sobre a apresentação</h2>
            <p className="mt-3 text-white/85 leading-relaxed">{ap.longSynopsis}</p>
          </div>
        </div>

        <aside>
          <div className="rounded-xl bg-white/5 p-5">
            <p className="text-xs uppercase tracking-wider text-white/55 font-semibold">
              Estilos
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {ap.styles.map((s) => (
                <span
                  key={s}
                  className="inline-flex rounded-full bg-rose-500/20 text-rose-200 text-xs px-3 py-1"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 border-t border-white/10 pt-10">
          <h2 className="text-2xl font-bold">Apresentações relacionadas</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/ministerios/danca/${r.slug}`}
                className="group rounded-md overflow-hidden bg-white/5 hover:bg-white/10 transition"
              >
                <div className="relative aspect-[16/10]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={r.thumb}
                    alt={r.title}
                    className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-3">
                  <p className="font-semibold text-sm line-clamp-1">{r.title}</p>
                  <p className="text-[11px] text-white/55">{r.year} · {r.duration}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
