"use client";

import { useEffect, useState } from "react";
import { usePlayer } from "@/lib/usePlayer";
import { share } from "@/lib/share";

function fmt(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function NowPlaying() {
  const {
    isPlaying,
    currentTrack,
    togglePlay,
    progress,
    volume,
    setVolume,
    playNext,
  } = usePlayer();

  // Ouvintes online — fake animado
  const [listeners, setListeners] = useState(127);
  useEffect(() => {
    const t = setInterval(() => {
      setListeners((n) => {
        const delta = Math.round((Math.random() - 0.45) * 8);
        const next = n + delta;
        return Math.max(78, Math.min(214, next));
      });
    }, 5000);
    return () => clearInterval(t);
  }, []);

  // Toast de share
  const [toast, setToast] = useState<string | null>(null);
  const onShare = async () => {
    const r = await share({
      title: "Rádio Kerigma",
      text: `Tô ouvindo "${currentTrack.title}" — ${currentTrack.artist} na Rádio Kerigma`,
      url: typeof window !== "undefined" ? window.location.origin + "/radio" : "/radio",
    });
    if (r.success) {
      setToast(r.method === "clipboard" ? "Link copiado" : "Compartilhado!");
      setTimeout(() => setToast(null), 2200);
    }
  };

  const dur = currentTrack.duration ?? 240;
  const elapsed = progress * dur;

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-kerigma-blueDark via-kerigma-ink to-black p-5 md:p-8 text-white shadow-glow">
      <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-kerigma-blue/40 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-kerigma-red/30 blur-3xl" />

      <div className="relative">
        {/* Header — ao vivo + ouvintes */}
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-white/85">
            <span className="relative inline-flex h-2 w-2">
              {isPlaying && (
                <span className="absolute inline-flex h-full w-full rounded-full bg-kerigma-red opacity-75 animate-ping" />
              )}
              <span className="relative inline-flex rounded-full h-2 w-2 bg-kerigma-red" />
            </span>
            {isPlaying ? "Ao vivo agora" : "Ao vivo — pronto pra tocar"}
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs text-white/70">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span><strong className="text-white">{listeners}</strong> ouvintes online</span>
          </span>
        </div>

        {/* Now playing */}
        <div className="mt-5 flex flex-col sm:flex-row gap-5 items-center sm:items-start">
          <div className="relative shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentTrack.cover}
              alt={currentTrack.album ?? currentTrack.title}
              className={`h-32 w-32 sm:h-40 sm:w-40 rounded-2xl object-cover shadow-glow ${
                isPlaying ? "animate-[spin_24s_linear_infinite]" : ""
              }`}
            />
            {isPlaying && (
              <span className="absolute inset-0 rounded-2xl ring-2 ring-white/40 animate-pulse" />
            )}
          </div>

          <div className="flex-1 text-center sm:text-left min-w-0">
            <p className="text-xs uppercase tracking-wider text-white/60">
              Tocando agora
            </p>
            <h2 className="mt-1 text-2xl md:text-3xl font-semibold leading-tight">
              {currentTrack.title}
            </h2>
            <p className="mt-1 text-white/85">{currentTrack.artist}</p>
            {currentTrack.album && (
              <p className="text-sm text-white/60">{currentTrack.album}</p>
            )}

            {/* Botões */}
            <div className="mt-5 flex items-center justify-center sm:justify-start gap-3">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pausar rádio" : "Tocar rádio"}
                className="relative h-16 w-16 rounded-full bg-white text-kerigma-blueDark flex items-center justify-center hover:scale-105 transition shadow-glow"
              >
                {isPlaying && (
                  <span className="absolute inset-0 rounded-full ring-4 ring-white/40 animate-ping" />
                )}
                {isPlaying ? (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="6" y="5" width="4" height="14" rx="1" />
                    <rect x="14" y="5" width="4" height="14" rx="1" />
                  </svg>
                ) : (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>

              <button
                type="button"
                onClick={playNext}
                aria-label="Próxima música"
                className="h-12 w-12 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition"
                title="Próxima"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 5h2v14h-2zM6 5l10 7-10 7V5z" />
                </svg>
              </button>

              <button
                type="button"
                onClick={onShare}
                aria-label="Compartilhar rádio"
                className="h-12 w-12 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition"
                title="Compartilhar"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Progresso */}
        <div className="mt-6">
          <div className="h-1.5 rounded-full bg-white/15 relative overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-kerigma-red via-white to-kerigma-blue transition-all"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>
          <div className="mt-1.5 flex justify-between text-[11px] text-white/60 font-mono">
            <span>{fmt(elapsed)}</span>
            <span>{fmt(dur)}</span>
          </div>
        </div>

        {/* Volume */}
        <div className="mt-5 flex items-center gap-3">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/70">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            {volume > 0.5 && <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />}
            {volume > 0.05 && <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />}
          </svg>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="flex-1 accent-kerigma-red h-1"
            aria-label="Volume"
          />
          <span className="text-xs text-white/60 font-mono w-9 text-right">
            {Math.round(volume * 100)}%
          </span>
        </div>

        {toast && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 rounded-full bg-white text-kerigma-blueDark text-xs font-semibold px-4 py-1.5 shadow-glow">
            {toast}
          </div>
        )}
      </div>
    </div>
  );
}
