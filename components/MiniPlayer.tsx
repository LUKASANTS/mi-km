"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePlayer } from "@/lib/usePlayer";

export default function MiniPlayer() {
  const { hasStarted, isPlaying, currentTrack, togglePlay, progress } = usePlayer();
  const pathname = usePathname();

  // Esconde quando estamos na página da rádio (já tem player full)
  // e antes do usuário ter dado o primeiro play.
  if (!hasStarted) return null;
  if (pathname === "/radio") return null;

  return (
    <div className="fixed bottom-3 inset-x-3 md:bottom-4 md:left-auto md:right-4 md:max-w-sm z-50">
      <div className="rounded-2xl bg-kerigma-blueDark text-white shadow-glow border border-white/15 backdrop-blur-md overflow-hidden">
        {/* Barra de progresso */}
        <div className="h-0.5 bg-white/15 relative overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-kerigma-red via-white to-kerigma-blue transition-all"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>

        <div className="flex items-center gap-3 p-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={currentTrack.cover}
            alt={currentTrack.album ?? currentTrack.title}
            className="h-12 w-12 rounded-lg object-cover"
            loading="lazy"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-white/70 font-semibold">
              <span className="relative inline-flex h-1.5 w-1.5">
                {isPlaying && (
                  <span className="absolute inline-flex h-full w-full rounded-full bg-kerigma-red opacity-75 animate-ping" />
                )}
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-kerigma-red" />
              </span>
              Rádio Kerigma
            </div>
            <p className="text-sm font-semibold truncate">{currentTrack.title}</p>
            <p className="text-xs text-white/70 truncate">{currentTrack.artist}</p>
          </div>
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pausar" : "Tocar"}
            className="shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-kerigma-blueDark hover:scale-105 transition"
          >
            {isPlaying ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="5" width="4" height="14" rx="1" />
                <rect x="14" y="5" width="4" height="14" rx="1" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
          <Link
            href="/radio"
            className="shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition"
            aria-label="Abrir rádio"
            title="Abrir rádio"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
