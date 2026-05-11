import Link from "next/link";
import type { Metadata } from "next";
import { ZIV_INFO, ALBUNS, TOP_TRACKS, VIDEOS } from "@/lib/ziv";
import TrackPlayButton from "@/components/TrackPlayButton";
import ShareButton from "@/components/ShareButton";

export const metadata: Metadata = {
  title: "Ziv — Banda da Kerigma | MI-KM",
  description:
    "A banda da Kerigma. Discografia, vídeos e shows do Ziv.",
};

export default function ZivPage() {
  return (
    <div className="bg-black text-white min-h-screen -mt-px">
      {/* HERO Spotify-style */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-green-900/60 via-black to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-green-700/30 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-12 md:pt-16 md:pb-16">
          <Link
            href="/ministerios"
            className="inline-flex items-center gap-1 text-sm text-white/85 hover:text-white"
          >
            ← Todos os ministérios
          </Link>
          <div className="mt-6 flex flex-col md:flex-row gap-8 items-start md:items-end">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={ALBUNS[0].cover}
              alt={ZIV_INFO.name}
              className="h-44 w-44 md:h-60 md:w-60 rounded-2xl object-cover shadow-glow"
            />
            <div className="flex-1">
              <p className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-white/85 font-semibold">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-green-400">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="9 12 11 14 15 10" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Artista verificado
              </p>
              <h1 className="mt-2 text-6xl md:text-8xl font-bold leading-[0.9]">
                {ZIV_INFO.name}
              </h1>
              <p className="mt-3 text-white/75">
                <strong className="text-white tabular-nums">
                  {ZIV_INFO.monthlyListeners.toLocaleString("pt-BR")}
                </strong>{" "}
                ouvintes mensais ·{" "}
                <strong className="text-white tabular-nums">
                  {ZIV_INFO.followers.toLocaleString("pt-BR")}
                </strong>{" "}
                seguidores
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3 flex-wrap">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full bg-green-500 hover:bg-green-400 hover:scale-105 transition text-black text-sm font-bold px-7 py-3 shadow-glow"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
              Reproduzir
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 hover:border-white text-white text-sm font-semibold px-5 py-3 transition"
            >
              + Seguir
            </button>
            <ShareButton
              title="Ziv — Banda Kerigma"
              text="Ouça o Ziv, banda do Ministério Internacional Kerigma"
              url="/ministerios/ziv"
              label="Compartilhar"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 hover:border-white text-white text-sm font-semibold px-5 py-3 transition"
            />
          </div>
        </div>
      </section>

      {/* TOP MÚSICAS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8">
        <h2 className="text-2xl md:text-3xl font-bold">Populares</h2>
        <ol className="mt-4">
          {TOP_TRACKS.map((t) => (
            <li
              key={t.rank}
              className="group flex items-center gap-4 px-3 py-2.5 rounded-md hover:bg-white/5 transition"
            >
              <span className="w-6 text-center text-white/50 group-hover:hidden tabular-nums">
                {t.rank}
              </span>
              <span className="w-6 text-center hidden group-hover:flex justify-center">
                <TrackPlayButton trackId={`top-${t.rank}`} size="sm" />
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={t.cover}
                alt={t.title}
                className="h-12 w-12 rounded object-cover"
                loading="lazy"
              />
              <div className="flex-1 min-w-0">
                <p className="font-semibold truncate">{t.title}</p>
                <p className="text-xs text-white/55 truncate">{t.album}</p>
              </div>
              <span className="hidden md:inline text-sm text-white/55 tabular-nums">
                {t.plays}
              </span>
              <span className="text-sm text-white/55 tabular-nums w-12 text-right">
                {t.duration}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* DISCOGRAFIA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl md:text-3xl font-bold">Discografia</h2>
        </div>
        <div className="mt-5 grid gap-5 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {ALBUNS.map((a) => (
            <Link
              key={a.slug}
              href={`/ministerios/ziv/${a.slug}`}
              className="group rounded-xl bg-white/5 hover:bg-white/10 transition p-3"
            >
              <div className="relative aspect-square overflow-hidden rounded-lg shadow-glow">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={a.cover}
                  alt={a.title}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute bottom-2 right-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-green-500 text-black opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-2 transition">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                </span>
              </div>
              <p className="mt-3 font-semibold truncate">{a.title}</p>
              <p className="text-xs text-white/55">
                {a.year} · {a.trackCount} faixas
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* VÍDEOS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        <h2 className="text-2xl md:text-3xl font-bold">Vídeos</h2>
        <div className="mt-5 -mx-4 sm:mx-0 overflow-x-auto sm:overflow-visible scroll-px-4 snap-x snap-mandatory">
          <div className="flex gap-4 px-4 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-3">
            {VIDEOS.map((v) => (
              <a
                key={v.id}
                href={`https://www.youtube.com/watch?v=${v.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 sm:shrink w-72 sm:w-auto snap-start group rounded-xl overflow-hidden bg-white/5 hover:bg-white/10 transition"
              >
                <div className="relative aspect-video overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={v.thumb}
                    alt={v.title}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white opacity-90">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                    </span>
                  </span>
                  <span className="absolute bottom-2 right-2 inline-flex rounded bg-black/80 text-white text-[11px] px-1.5 py-0.5 font-mono">
                    {v.duration}
                  </span>
                </div>
                <div className="p-3">
                  <p className="font-semibold leading-tight line-clamp-2">
                    {v.title}
                  </p>
                  <p className="mt-1 text-xs text-white/55">{v.views} visualizações</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SOBRE + INTEGRANTES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <h2 className="text-2xl md:text-3xl font-bold">Sobre</h2>
          <p className="mt-3 text-white/80 leading-relaxed">{ZIV_INFO.bio}</p>
          <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-lg bg-white/5 p-4">
              <p className="text-xs uppercase tracking-wider text-white/55">Ouvintes mensais</p>
              <p className="mt-1 text-2xl font-bold tabular-nums">
                {ZIV_INFO.monthlyListeners.toLocaleString("pt-BR")}
              </p>
            </div>
            <div className="rounded-lg bg-white/5 p-4">
              <p className="text-xs uppercase tracking-wider text-white/55">Seguidores</p>
              <p className="mt-1 text-2xl font-bold tabular-nums">
                {ZIV_INFO.followers.toLocaleString("pt-BR")}
              </p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-2">
          <h3 className="text-xl font-bold">Integrantes</h3>
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {ZIV_INFO.membros.map((m) => (
              <div key={m.nome} className="rounded-xl bg-white/5 p-4 text-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={m.foto}
                  alt={m.nome}
                  className="h-20 w-20 rounded-full object-cover mx-auto"
                  loading="lazy"
                />
                <p className="mt-3 font-semibold">{m.nome}</p>
                <p className="text-xs text-white/55">{m.instrumento}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRÓXIMOS SHOWS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        <h2 className="text-2xl md:text-3xl font-bold">Próximos shows</h2>
        <p className="mt-2 text-white/55">
          Onde você vai poder ver o Ziv ao vivo nas próximas semanas.
        </p>
        <ul className="mt-5 space-y-3">
          <li className="rounded-xl bg-white/5 p-4 flex items-center gap-4">
            <div className="text-center min-w-[60px]">
              <p className="text-xs text-white/55 uppercase">Dom</p>
              <p className="text-2xl font-bold tabular-nums">17</p>
              <p className="text-[10px] text-white/55 uppercase">Mai</p>
            </div>
            <div className="flex-1">
              <p className="font-semibold">Culto de Celebração</p>
              <p className="text-sm text-white/55">19h · Sede MI-KM</p>
            </div>
            <Link
              href="/cultos"
              className="inline-flex rounded-full bg-white text-black text-xs font-semibold px-4 py-1.5 hover:bg-white/85 transition"
            >
              Ver
            </Link>
          </li>
          <li className="rounded-xl bg-white/5 p-4 flex items-center gap-4">
            <div className="text-center min-w-[60px]">
              <p className="text-xs text-white/55 uppercase">Sáb</p>
              <p className="text-2xl font-bold tabular-nums">8</p>
              <p className="text-[10px] text-white/55 uppercase">Ago</p>
            </div>
            <div className="flex-1">
              <p className="font-semibold">Conferência de Jovens — Movimento Kerigma</p>
              <p className="text-sm text-white/55">19h · Templo principal</p>
            </div>
            <Link
              href="/eventos/conferencia-jovens"
              className="inline-flex rounded-full bg-white text-black text-xs font-semibold px-4 py-1.5 hover:bg-white/85 transition"
            >
              Ver
            </Link>
          </li>
          <li className="rounded-xl bg-white/5 p-4 flex items-center gap-4">
            <div className="text-center min-w-[60px]">
              <p className="text-xs text-white/55 uppercase">Qui</p>
              <p className="text-2xl font-bold tabular-nums">12</p>
              <p className="text-[10px] text-white/55 uppercase">Fev</p>
            </div>
            <div className="flex-1">
              <p className="font-semibold">Recriar 2027</p>
              <p className="text-sm text-white/55">Carnaval · Sítio Recanto da Paz</p>
            </div>
            <Link
              href="/eventos/recriar-2027"
              className="inline-flex rounded-full bg-white text-black text-xs font-semibold px-4 py-1.5 hover:bg-white/85 transition"
            >
              Ver
            </Link>
          </li>
        </ul>
      </section>

      <div className="h-24" />
    </div>
  );
}
