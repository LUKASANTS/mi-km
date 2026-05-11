"use client";

import { useState } from "react";
import type { Animacao } from "@/lib/criancas";

export default function KidsAnimacaoCard({ animacao }: { animacao: Animacao }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-left group rounded-3xl overflow-hidden bg-white shadow-soft hover:shadow-glow transition"
      >
        <div className="relative aspect-video overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={animacao.thumb}
            alt={animacao.title}
            className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-yellow-300 text-pink-700 shadow-glow group-hover:scale-110 transition">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            </span>
          </span>
          <span className="absolute bottom-2 right-2 inline-flex rounded-full bg-black/70 text-white text-[11px] px-2 py-0.5 font-mono">
            {animacao.duration}
          </span>
        </div>
        <div className="p-4">
          <p className="font-bold text-pink-700">{animacao.title}</p>
        </div>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <div className="relative w-full max-w-3xl">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
              aria-label="Fechar"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <div className="aspect-video rounded-2xl overflow-hidden bg-black">
              <iframe
                title={animacao.title}
                src={`https://www.youtube.com/embed/${animacao.youtubeId}?autoplay=1`}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
            <p className="mt-3 text-white text-lg font-bold">{animacao.title}</p>
          </div>
        </div>
      )}
    </>
  );
}
