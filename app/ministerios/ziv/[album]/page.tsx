import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALBUNS, getAlbum } from "@/lib/ziv";
import TrackPlayButton from "@/components/TrackPlayButton";
import ShareButton from "@/components/ShareButton";

type Props = { params: { album: string } };

export function generateStaticParams() {
  return ALBUNS.map((a) => ({ album: a.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const a = getAlbum(params.album);
  if (!a) return { title: "Álbum — Ziv | MI-KM" };
  return { title: `${a.title} (${a.year}) — Ziv | MI-KM` };
}

export default function AlbumPage({ params }: Props) {
  const album = getAlbum(params.album);
  if (!album) notFound();

  // Soma total
  const totalSecs = album.tracks.reduce((acc, t) => {
    const [m, s] = t.duration.split(":").map(Number);
    return acc + m * 60 + s;
  }, 0);
  const totalMin = Math.round(totalSecs / 60);

  return (
    <div className="bg-black text-white min-h-screen -mt-px">
      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={album.cover}
            alt=""
            className="absolute inset-0 h-full w-full object-cover blur-3xl opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/85 to-black" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-10 md:pt-16 md:pb-16">
          <Link
            href="/ministerios/ziv"
            className="inline-flex items-center gap-1 text-sm text-white/85 hover:text-white"
          >
            ← Ziv
          </Link>
          <div className="mt-6 flex flex-col md:flex-row gap-8 items-start md:items-end">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={album.cover}
              alt={album.title}
              className="h-44 w-44 md:h-56 md:w-56 rounded-xl object-cover shadow-glow"
            />
            <div className="flex-1">
              <p className="text-xs uppercase tracking-[0.18em] text-white/85 font-semibold">
                Álbum
              </p>
              <h1 className="mt-2 text-4xl md:text-6xl font-bold leading-[0.95]">
                {album.title}
              </h1>
              <p className="mt-3 text-white/75">
                <strong className="text-white">Ziv</strong> · {album.year} ·{" "}
                {album.trackCount} faixas · {totalMin}min
              </p>
              <div className="mt-5 flex items-center gap-3 flex-wrap">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-full bg-green-500 hover:bg-green-400 hover:scale-105 transition text-black text-sm font-bold px-7 py-3 shadow-glow"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                  Reproduzir
                </button>
                <ShareButton
                  title={`${album.title} — Ziv`}
                  url={`/ministerios/ziv/${album.slug}`}
                  label="Compartilhar"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 hover:border-white text-white text-sm font-semibold px-5 py-3 transition"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tracklist */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-6">
        <div className="grid grid-cols-[24px_1fr_60px] sm:grid-cols-[24px_1fr_120px_60px] gap-4 px-3 py-2 text-[11px] uppercase tracking-wider text-white/55 border-b border-white/10">
          <span className="text-center">#</span>
          <span>Título</span>
          <span className="hidden sm:inline text-right">Plays</span>
          <span className="text-right">⏱</span>
        </div>
        <ol className="mt-1">
          {album.tracks.map((t, i) => (
            <li
              key={i}
              className="group grid grid-cols-[24px_1fr_60px] sm:grid-cols-[24px_1fr_120px_60px] gap-4 px-3 py-2.5 rounded-md hover:bg-white/5 items-center"
            >
              <span className="text-center text-white/50 group-hover:hidden tabular-nums">
                {i + 1}
              </span>
              <span className="text-center hidden group-hover:flex justify-center">
                <TrackPlayButton trackId={`${album.slug}-${i}`} size="sm" />
              </span>
              <div className="min-w-0">
                <p className="font-semibold truncate">{t.title}</p>
                <p className="text-xs text-white/55 truncate">Ziv</p>
              </div>
              <span className="hidden sm:inline text-right text-sm text-white/55 tabular-nums">
                {Math.floor(Math.random() * 80 + 10)}.{Math.floor(Math.random() * 900 + 100)}
              </span>
              <span className="text-right text-sm text-white/55 tabular-nums">
                {t.duration}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <div className="h-24" />
    </div>
  );
}
