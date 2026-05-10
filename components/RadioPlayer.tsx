"use client";

import { useState } from "react";

export default function RadioPlayer() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-kerigma-blueDark to-kerigma-ink p-7 md:p-10 text-white shadow-glow">
      <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-kerigma-blue/40 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-kerigma-red/30 blur-3xl" />

      <div className="relative flex flex-col md:flex-row md:items-center gap-6 md:gap-8">
        {/* Botão play */}
        <button
          type="button"
          onClick={() => setPlaying((v) => !v)}
          aria-label={playing ? "Pausar rádio" : "Tocar rádio"}
          className="relative shrink-0 h-24 w-24 md:h-28 md:w-28 rounded-full bg-white text-kerigma-blueDark flex items-center justify-center shadow-glow hover:scale-105 transition"
        >
          {/* Anel pulsante quando tocando */}
          {playing && (
            <span className="absolute inset-0 rounded-full ring-4 ring-white/40 animate-ping" />
          )}
          {playing ? (
            <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-white/80">
            <span className="relative inline-flex h-2 w-2">
              {playing && (
                <span className="absolute inline-flex h-full w-full rounded-full bg-kerigma-red opacity-75 animate-ping" />
              )}
              <span className="relative inline-flex rounded-full h-2 w-2 bg-kerigma-red" />
            </span>
            {playing ? "Ao vivo agora" : "Pronto pra tocar"}
          </div>
          <p className="mt-2 text-2xl md:text-3xl font-semibold">
            Tua Graça Me Basta
          </p>
          <p className="mt-1 text-white/80">Davi Sacer</p>
          <div className="mt-4 flex items-center gap-3 flex-wrap text-xs text-white/70">
            <span className="inline-flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="opacity-80">
                <path d="M9 18V5l12-2v13" />
              </svg>
              No ar: <strong className="text-white">Louvor & Adoração</strong>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              19h — 21h
            </span>
          </div>
        </div>
      </div>

      {/* Barra de progresso decorativa */}
      <div className="relative mt-6 h-1.5 rounded-full bg-white/15 overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r from-kerigma-red via-white to-kerigma-blue rounded-full transition-all ${
            playing ? "w-2/3 animate-pulse" : "w-1/3"
          }`}
        />
      </div>

      <p className="relative mt-3 text-[11px] text-white/60">
        * Player demonstrativo — em breve com o áudio real da Rádio Kerigma.
      </p>
    </div>
  );
}
