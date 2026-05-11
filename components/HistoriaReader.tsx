"use client";

import { useEffect, useRef, useState } from "react";
import type { HistoriaBiblica } from "@/lib/criancas";

export default function HistoriaReader({ historia }: { historia: HistoriaBiblica }) {
  const [page, setPage] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    return () => {
      try {
        window.speechSynthesis?.cancel();
      } catch {
        // ignore
      }
    };
  }, []);

  // Para o TTS quando muda de página
  useEffect(() => {
    if (speaking) {
      try {
        window.speechSynthesis?.cancel();
      } catch {
        // ignore
      }
      setSpeaking(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const speak = () => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      alert("Seu navegador não suporta leitura por voz.");
      return;
    }
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const u = new SpeechSynthesisUtterance(historia.paginas[page].texto);
    u.lang = "pt-BR";
    u.rate = 0.85;
    u.pitch = 1.1; // mais agudo, fica mais "infantil"
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    utterRef.current = u;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    setSpeaking(true);
  };

  const cur = historia.paginas[page];
  const last = page === historia.paginas.length - 1;
  const first = page === 0;

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
      {/* Cabeçalho da história */}
      <div className="text-center">
        <p className="text-5xl">{historia.emoji}</p>
        <h1
          className="mt-2 text-3xl md:text-5xl font-bold text-amber-700"
          style={{ fontFamily: "'Comic Sans MS', system-ui, sans-serif" }}
        >
          {historia.title}
        </h1>
        <p className="mt-2 text-amber-900/70 font-semibold">
          Página {page + 1} de {historia.paginas.length}
        </p>
      </div>

      {/* Página atual */}
      <article className="mt-8 rounded-3xl bg-white shadow-glow overflow-hidden">
        <div className="relative aspect-[4/3] bg-amber-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cur.ilustracao}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="p-6 md:p-10">
          <p
            className="text-2xl md:text-3xl leading-relaxed text-amber-900"
            style={{ fontFamily: "Georgia, 'Comic Sans MS', system-ui, sans-serif" }}
          >
            {cur.texto}
          </p>

          <button
            type="button"
            onClick={speak}
            className={`mt-6 inline-flex items-center gap-2 rounded-full text-base font-bold px-5 py-3 transition ${
              speaking
                ? "bg-pink-500 text-white"
                : "bg-yellow-300 text-amber-900 hover:bg-yellow-400"
            }`}
          >
            {speaking ? (
              <>⏸ Pausar leitura</>
            ) : (
              <>▶ Ouvir essa página</>
            )}
          </button>
        </div>
      </article>

      {/* Navegação */}
      <nav className="mt-6 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          disabled={first}
          className={`rounded-2xl px-5 py-4 text-lg font-bold transition ${
            first
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : "bg-white border-2 border-amber-300 text-amber-700 hover:bg-amber-100"
          }`}
        >
          ← Anterior
        </button>
        <button
          type="button"
          onClick={() => setPage((p) => Math.min(historia.paginas.length - 1, p + 1))}
          disabled={last}
          className={`rounded-2xl px-5 py-4 text-lg font-bold transition ${
            last
              ? "bg-amber-300 text-amber-900 cursor-default"
              : "bg-amber-500 text-white hover:bg-amber-600 shadow-soft"
          }`}
        >
          {last ? "🎉 Fim!" : "Próxima →"}
        </button>
      </nav>
    </div>
  );
}
