"use client";

import { useEffect, useRef, useState } from "react";

const DEMO_MP3 = "https://www.bensound.com/bensound-music/bensound-littleidea.mp3";

// Estado global simples — só uma faixa toca por vez na página
let currentAudio: HTMLAudioElement | null = null;
const listeners = new Set<() => void>();
function notify() {
  listeners.forEach((cb) => cb());
}

export default function TrackPlayButton({
  trackId,
  size = "md",
}: {
  trackId: string;
  size?: "sm" | "md" | "lg";
}) {
  const ownAudio = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const cb = () => {
      // se outro audio começou, esse aqui não é mais o atual
      if (currentAudio !== ownAudio.current) setPlaying(false);
    };
    listeners.add(cb);
    return () => {
      listeners.delete(cb);
      if (ownAudio.current) {
        ownAudio.current.pause();
        if (currentAudio === ownAudio.current) currentAudio = null;
      }
    };
  }, []);

  const toggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!ownAudio.current) {
      const a = new Audio(DEMO_MP3);
      a.preload = "none";
      a.addEventListener("ended", () => setPlaying(false));
      ownAudio.current = a;
    }
    if (playing) {
      ownAudio.current.pause();
      setPlaying(false);
      if (currentAudio === ownAudio.current) currentAudio = null;
    } else {
      // pausa qualquer outro
      if (currentAudio && currentAudio !== ownAudio.current) {
        currentAudio.pause();
      }
      currentAudio = ownAudio.current;
      ownAudio.current
        .play()
        .then(() => {
          setPlaying(true);
          notify();
        })
        .catch(() => {
          setPlaying(true);
          notify();
        });
    }
  };

  const dim = size === "sm" ? "h-8 w-8" : size === "lg" ? "h-14 w-14" : "h-10 w-10";
  const iconSize = size === "sm" ? 12 : size === "lg" ? 22 : 16;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? "Pausar" : "Tocar"}
      data-track-id={trackId}
      className={`inline-flex items-center justify-center rounded-full bg-green-500 hover:bg-green-400 text-black hover:scale-105 transition shadow-glow ${dim}`}
    >
      {playing ? (
        <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>
      ) : (
        <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
      )}
    </button>
  );
}
