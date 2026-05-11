"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Devocional } from "@/lib/devocionais";
import { useLocalStorageState } from "@/lib/useLocalStorageState";
import FavoriteButton from "@/components/FavoriteButton";
import ShareButton from "@/components/ShareButton";

type Comment = {
  id: string;
  author: string;
  text: string;
  createdAt: number;
};

const MOCK_COMMENTS_BY_SLUG: Record<string, Comment[]> = {
  "esperanca-que-renova": [
    { id: "c1", author: "Roseli", text: "Que palavra abençoada hoje, irmão. Tava precisando ler isso.", createdAt: Date.now() - 1000 * 60 * 23 },
    { id: "c2", author: "Cristina", text: "Amém! Espera no Senhor.", createdAt: Date.now() - 1000 * 60 * 60 * 2 },
    { id: "c3", author: "Anônimo", text: "Tô orando por todos que estão lendo isso. Que Deus te toque agora.", createdAt: Date.now() - 1000 * 60 * 60 * 6 },
  ],
};

export default function DevocionalReader({
  dev,
  prev,
  next,
}: {
  dev: Devocional;
  prev?: { slug: string; title: string } | null;
  next?: { slug: string; title: string } | null;
}) {
  const [readingMode, setReadingMode] = useLocalStorageState(
    "mikm:devo-reading-mode",
    false
  );
  const [fontSize, setFontSize] = useLocalStorageState<number>(
    "mikm:devo-font-size",
    18
  );
  const [tts, setTts] = useState<"idle" | "speaking" | "paused">("idle");
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Pause on unmount
  useEffect(() => {
    return () => {
      try {
        window.speechSynthesis?.cancel();
      } catch {
        // ignore
      }
    };
  }, []);

  // Comments
  const [comments, setComments] = useLocalStorageState<Comment[]>(
    `mikm:devo-comments-${dev.slug}`,
    MOCK_COMMENTS_BY_SLUG[dev.slug] ?? []
  );
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  const onComment = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!text.trim()) return;
    const c: Comment = {
      id: `mine-${Date.now()}`,
      author: name.trim() || "Anônimo",
      text: text.trim(),
      createdAt: Date.now(),
    };
    setComments((cs) => [c, ...cs]);
    setName("");
    setText("");
  };

  const speak = () => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      alert("Seu navegador não suporta leitura por voz.");
      return;
    }
    if (tts === "speaking") {
      window.speechSynthesis.pause();
      setTts("paused");
      return;
    }
    if (tts === "paused") {
      window.speechSynthesis.resume();
      setTts("speaking");
      return;
    }
    const fullText = `${dev.title}. ${dev.versiculoRef}: ${dev.versiculo}. ${dev.content.join(
      " "
    )} Oremos: ${dev.prayer}`;
    const u = new SpeechSynthesisUtterance(fullText);
    u.lang = "pt-BR";
    u.rate = 0.95;
    u.onend = () => setTts("idle");
    u.onerror = () => setTts("idle");
    utterRef.current = u;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    setTts("speaking");
  };

  const wrapClass = readingMode
    ? "bg-[#FBF6EE] text-[#3a2e1f] min-h-screen"
    : "bg-kerigma-paper text-kerigma-ink";

  return (
    <div className={`-mt-px ${wrapClass}`}>
      <article
        className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-10 md:pt-16"
        style={readingMode ? { fontFamily: "Georgia, 'Times New Roman', serif" } : undefined}
      >
        <Link
          href="/devocional"
          className={`inline-flex items-center gap-1 text-sm font-semibold ${
            readingMode ? "text-[#7c5e3d] hover:text-[#3a2e1f]" : "text-kerigma-blueDark hover:text-kerigma-blue"
          }`}
        >
          ← Todos os devocionais
        </Link>

        {/* Toolbar */}
        <div className={`mt-5 flex flex-wrap items-center gap-2 sticky top-16 z-30 ${readingMode ? "bg-[#FBF6EE]/95" : "bg-white/95"} backdrop-blur rounded-2xl p-2 border ${readingMode ? "border-[#e6dcc6]" : "border-kerigma-skyDark/60"} shadow-soft`}>
          <button
            type="button"
            onClick={() => setReadingMode(!readingMode)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              readingMode
                ? "bg-[#3a2e1f] text-[#FBF6EE]"
                : "bg-kerigma-sky text-kerigma-blueDark hover:bg-kerigma-skyDark"
            }`}
            title="Alternar modo leitura"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
            {readingMode ? "Padrão" : "Leitura"}
          </button>

          <div className={`inline-flex items-center gap-1 rounded-full p-1 ${readingMode ? "bg-[#e6dcc6]" : "bg-kerigma-sky"}`}>
            <button
              type="button"
              onClick={() => setFontSize(Math.max(14, fontSize - 2))}
              className={`h-7 w-7 rounded-full text-xs font-semibold ${readingMode ? "text-[#3a2e1f] hover:bg-[#FBF6EE]" : "text-kerigma-blueDark hover:bg-white"}`}
              aria-label="Diminuir fonte"
            >
              A−
            </button>
            <span className={`text-[10px] font-mono px-1 ${readingMode ? "text-[#7c5e3d]" : "text-kerigma-muted"}`}>
              {fontSize}
            </span>
            <button
              type="button"
              onClick={() => setFontSize(Math.min(28, fontSize + 2))}
              className={`h-7 w-7 rounded-full text-xs font-semibold ${readingMode ? "text-[#3a2e1f] hover:bg-[#FBF6EE]" : "text-kerigma-blueDark hover:bg-white"}`}
              aria-label="Aumentar fonte"
            >
              A+
            </button>
          </div>

          <button
            type="button"
            onClick={speak}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              tts === "speaking"
                ? "bg-kerigma-red text-white"
                : readingMode
                ? "bg-[#e6dcc6] text-[#3a2e1f] hover:bg-[#dcd0b7]"
                : "bg-kerigma-sky text-kerigma-blueDark hover:bg-kerigma-skyDark"
            }`}
          >
            {tts === "speaking" ? (
              <>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>
                Pausar
              </>
            ) : (
              <>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                Ouvir
              </>
            )}
          </button>

          <span className="ml-auto inline-flex items-center gap-2">
            <FavoriteButton slug={dev.slug} size="sm" />
            <ShareButton
              title={dev.title}
              text={`"${dev.versiculo}" — ${dev.versiculoRef}`}
              url={`/devocional/${dev.slug}`}
              label="Compartilhar"
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                readingMode
                  ? "bg-[#3a2e1f] text-[#FBF6EE]"
                  : "bg-kerigma-blueDark text-white hover:bg-kerigma-ink"
              }`}
            />
          </span>
        </div>

        <header className="mt-6">
          <p className={`text-xs uppercase tracking-[0.18em] font-semibold ${readingMode ? "text-[#7c5e3d]" : "text-kerigma-blueDark"}`}>
            {dev.date}
          </p>
          <h1 className="mt-2 text-3xl md:text-5xl font-semibold leading-[1.1]">
            {dev.title}
          </h1>
        </header>

        {dev.cover && (
          <div className="mt-8 aspect-[16/8] rounded-3xl overflow-hidden shadow-soft">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={dev.cover} alt={dev.title} className="h-full w-full object-cover" />
          </div>
        )}

        <blockquote
          className={`mt-8 rounded-2xl p-6 ${
            readingMode
              ? "bg-[#f0e6d0] border-l-4 border-[#7c5e3d]"
              : "bg-kerigma-sky border-l-4 border-kerigma-blueDark"
          }`}
        >
          <p className="italic text-lg leading-relaxed">&ldquo;{dev.versiculo}&rdquo;</p>
          <footer className={`mt-3 text-xs uppercase tracking-wider font-semibold ${readingMode ? "text-[#7c5e3d]" : "text-kerigma-blueDark"}`}>
            {dev.versiculoRef}
          </footer>
        </blockquote>

        <div
          className="mt-8 space-y-5 leading-relaxed"
          style={{ fontSize: `${fontSize}px` }}
        >
          {dev.content.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div
          className={`mt-10 rounded-3xl p-7 ${
            readingMode
              ? "bg-[#f0e6d0] border border-[#e6dcc6]"
              : "bg-card-blue border border-kerigma-skyDark/60"
          }`}
        >
          <p className={`text-xs uppercase tracking-[0.18em] font-semibold ${readingMode ? "text-[#7c5e3d]" : "text-kerigma-blueDark"}`}>
            Oração
          </p>
          <p className="mt-3 italic leading-relaxed text-lg">{dev.prayer}</p>
        </div>

        {/* Navegação */}
        <nav className="mt-12 grid sm:grid-cols-2 gap-4">
          {prev ? (
            <Link
              href={`/devocional/${prev.slug}`}
              className={`group rounded-2xl border p-5 transition ${
                readingMode
                  ? "bg-[#f0e6d0]/50 border-[#e6dcc6] hover:bg-[#f0e6d0]"
                  : "bg-white border-kerigma-skyDark/60 hover:shadow-soft"
              }`}
            >
              <p className={`text-xs uppercase tracking-wider ${readingMode ? "text-[#7c5e3d]" : "text-kerigma-muted"}`}>
                ← Mais recente
              </p>
              <p className="mt-1 font-semibold">{prev.title}</p>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/devocional/${next.slug}`}
              className={`group rounded-2xl border p-5 transition sm:text-right ${
                readingMode
                  ? "bg-[#f0e6d0]/50 border-[#e6dcc6] hover:bg-[#f0e6d0]"
                  : "bg-white border-kerigma-skyDark/60 hover:shadow-soft"
              }`}
            >
              <p className={`text-xs uppercase tracking-wider ${readingMode ? "text-[#7c5e3d]" : "text-kerigma-muted"}`}>
                Mais antigo →
              </p>
              <p className="mt-1 font-semibold">{next.title}</p>
            </Link>
          ) : (
            <span />
          )}
        </nav>

        {/* Comentários */}
        <section className="mt-16">
          <h2 className="text-xl font-semibold">Comentários da comunidade</h2>
          <p className={`mt-1 text-sm ${readingMode ? "text-[#7c5e3d]" : "text-kerigma-muted"}`}>
            Compartilhe o que essa palavra falou com você.
          </p>

          <form
            onSubmit={onComment}
            className={`mt-5 rounded-2xl border p-4 ${
              readingMode ? "bg-[#f0e6d0]/50 border-[#e6dcc6]" : "bg-white border-kerigma-skyDark/60"
            }`}
          >
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Seu nome (opcional)"
              className={`w-full rounded-lg px-3 py-2 text-sm border focus:outline-none focus:ring-2 ${
                readingMode
                  ? "bg-[#FBF6EE] border-[#e6dcc6] focus:ring-[#7c5e3d]"
                  : "bg-white border-kerigma-skyDark focus:ring-kerigma-blue"
              }`}
            />
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              required
              rows={3}
              placeholder="Deixe um comentário..."
              className={`mt-2 w-full rounded-lg px-3 py-2 text-sm border focus:outline-none focus:ring-2 resize-none ${
                readingMode
                  ? "bg-[#FBF6EE] border-[#e6dcc6] focus:ring-[#7c5e3d]"
                  : "bg-white border-kerigma-skyDark focus:ring-kerigma-blue"
              }`}
            />
            <button
              type="submit"
              className={`mt-2 inline-flex rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                readingMode
                  ? "bg-[#3a2e1f] text-[#FBF6EE] hover:bg-[#5a4e3f]"
                  : "bg-kerigma-blueDark text-white hover:bg-kerigma-ink"
              }`}
            >
              Comentar
            </button>
          </form>

          <ul className="mt-5 space-y-3">
            {comments.map((c) => (
              <li
                key={c.id}
                className={`rounded-2xl p-4 ${
                  readingMode
                    ? "bg-[#f0e6d0]/40 border border-[#e6dcc6]"
                    : "bg-white border border-kerigma-skyDark/60"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold">{c.author}</p>
                  <p className={`text-[11px] ${readingMode ? "text-[#7c5e3d]" : "text-kerigma-muted"}`}>
                    {new Date(c.createdAt).toLocaleDateString("pt-BR")}
                  </p>
                </div>
                <p className="mt-1 text-sm leading-relaxed">{c.text}</p>
              </li>
            ))}
            {comments.length === 0 && (
              <li className={`text-sm ${readingMode ? "text-[#7c5e3d]" : "text-kerigma-muted"}`}>
                Seja o primeiro a comentar.
              </li>
            )}
          </ul>
        </section>

        <div className="h-32" />
      </article>
    </div>
  );
}
