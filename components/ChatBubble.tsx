"use client";

import { useState } from "react";

export default function ChatBubble() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Bolha */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Abrir chat com a equipe"
        className="fixed bottom-24 right-4 md:bottom-4 md:right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-kerigma-blueDark text-white shadow-glow hover:scale-110 transition"
      >
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        )}
      </button>

      {/* Painel */}
      {open && (
        <div className="fixed bottom-44 right-4 md:bottom-24 md:right-4 z-40 w-[calc(100vw-2rem)] max-w-sm rounded-2xl bg-white border border-kerigma-skyDark/60 shadow-glow overflow-hidden">
          <div className="bg-kerigma-blueDark text-white p-4">
            <p className="text-xs uppercase tracking-wider text-white/70 font-semibold">
              Equipe Kerigma
            </p>
            <p className="text-lg font-semibold mt-0.5">Como podemos ajudar?</p>
          </div>
          <div className="p-5 text-sm text-kerigma-ink">
            <p>
              O chat ao vivo está chegando — em breve nossa equipe vai responder
              por aqui em tempo real.
            </p>
            <p className="mt-3">
              Por enquanto, fale com a gente pelo{" "}
              <a
                href="https://wa.me/5500000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-kerigma-blueDark hover:text-kerigma-blue underline"
              >
                WhatsApp
              </a>{" "}
              ou pelos canais ali em cima — a gente responde rápido.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
