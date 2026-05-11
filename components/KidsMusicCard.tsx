"use client";

import { useRef, useState } from "react";
import type { SongKid } from "@/lib/criancas";

// MP3 demo público (Bensound — CC0-style instrumental, hospedagem confiável).
// Usado pra TODAS as músicas no protótipo (placeholder).
const DEMO_MP3 = "https://www.bensound.com/bensound-music/bensound-littleidea.mp3";

export default function KidsMusicCard({ song }: { song: SongKid }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    if (!audioRef.current) {
      const a = new Audio(DEMO_MP3);
      a.preload = "none";
      a.addEventListener("ended", () => setPlaying(false));
      audioRef.current = a;
    }
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().then(() => setPlaying(true)).catch(() => {
        // Fallback: simula que tá tocando
        setPlaying(true);
      });
    }
  };

  return (
    <div className="rounded-3xl bg-white shadow-soft p-3 hover:shadow-glow transition group">
      <div className="relative aspect-square overflow-hidden rounded-2xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={song.cover}
          alt={song.title}
          className={`absolute inset-0 h-full w-full object-cover transition duration-700 ${
            playing ? "scale-105" : "group-hover:scale-105"
          }`}
          loading="lazy"
        />
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pausar" : "Tocar"}
          className="absolute inset-0 flex items-center justify-center bg-black/0 hover:bg-black/30 transition"
        >
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-yellow-300 text-pink-700 shadow-glow group-hover:scale-110 transition">
            {playing ? (
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>
            ) : (
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            )}
          </span>
        </button>
      </div>
      <p className="mt-3 px-1 font-bold text-pink-700">{song.title}</p>
      <p className="px-1 text-xs text-pink-500/80 font-mono">{song.duration}</p>
    </div>
  );
}
