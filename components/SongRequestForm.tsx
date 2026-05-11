"use client";

import { useState, type FormEvent } from "react";
import { useLocalStorageState } from "@/lib/useLocalStorageState";

type Request = {
  id: string;
  song: string;
  artist?: string;
  dedication?: string;
  createdAt: number;
};

const SEED: Request[] = [
  { id: "s1", song: "Tua Graça Me Basta", artist: "Davi Sacer", dedication: "Pra minha mãe que tá no hospital — Deus tá no controle", createdAt: Date.now() - 1000 * 60 * 17 },
  { id: "s2", song: "Lugar Secreto", artist: "Gabriela Rocha", dedication: "Pra minha família 💙", createdAt: Date.now() - 1000 * 60 * 42 },
  { id: "s3", song: "Oceanos", artist: "Hillsong", dedication: "", createdAt: Date.now() - 1000 * 60 * 78 },
];

function timeAgo(ts: number) {
  const diff = Date.now() - ts;
  const m = Math.floor(diff / 60000);
  if (m < 1) return "agora";
  if (m < 60) return `há ${m}min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `há ${h}h`;
  return `há ${Math.floor(h / 24)}d`;
}

export default function SongRequestForm() {
  const [requests, setRequests] = useLocalStorageState<Request[]>(
    "mikm:song-requests",
    SEED
  );
  const [song, setSong] = useState("");
  const [artist, setArtist] = useState("");
  const [dedication, setDedication] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const r: Request = {
      id: `u${Date.now()}`,
      song: song.trim(),
      artist: artist.trim() || undefined,
      dedication: dedication.trim() || undefined,
      createdAt: Date.now(),
    };
    setRequests((prev) => [r, ...prev].slice(0, 20));
    console.log("[Pedido de música]", { ...r, telefone: phone });
    setSong("");
    setArtist("");
    setDedication("");
    setPhone("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div>
      <form
        onSubmit={onSubmit}
        className="rounded-3xl bg-white border border-kerigma-skyDark/60 p-6 shadow-soft"
      >
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </svg>
          Pedir uma música
        </div>
        <h3 className="mt-2 text-xl font-semibold text-kerigma-ink">
          Mande sua dedicatória
        </h3>
        <p className="mt-1 text-sm text-kerigma-muted">
          A gente toca pra você ao longo do dia.
        </p>

        <div className="mt-5 grid sm:grid-cols-2 gap-3">
          <input
            type="text"
            required
            value={song}
            onChange={(e) => setSong(e.target.value)}
            placeholder="Nome da música *"
            className="rounded-xl bg-white border border-kerigma-skyDark px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-kerigma-blue"
          />
          <input
            type="text"
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
            placeholder="Artista (opcional)"
            className="rounded-xl bg-white border border-kerigma-skyDark px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-kerigma-blue"
          />
        </div>
        <textarea
          value={dedication}
          onChange={(e) => setDedication(e.target.value)}
          rows={2}
          placeholder="Dedicatória (opcional) — pra quem é essa música?"
          className="mt-3 w-full rounded-xl bg-white border border-kerigma-skyDark px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-kerigma-blue resize-none"
        />
        <input
          type="tel"
          inputMode="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="WhatsApp (opcional, pra avisar quando tocar)"
          className="mt-3 w-full rounded-xl bg-white border border-kerigma-skyDark px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-kerigma-blue"
        />
        <div className="mt-4 flex items-center justify-between gap-3 flex-wrap">
          <p className="text-xs text-kerigma-muted">
            * Aparece no mural ali embaixo na hora.
          </p>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-kerigma-red text-white text-sm font-semibold px-5 py-2.5 hover:bg-kerigma-redDark transition"
          >
            Enviar pedido
          </button>
        </div>
        {submitted && (
          <p className="mt-3 text-sm text-kerigma-blueDark font-semibold">
            ✓ Pedido enviado! Já tá no mural.
          </p>
        )}
      </form>

      {/* Mural */}
      <div className="mt-6">
        <h4 className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
          Pedidos da audiência
        </h4>
        <ul className="mt-3 space-y-2">
          {requests.slice(0, 6).map((r) => (
            <li
              key={r.id}
              className="flex items-start gap-3 rounded-2xl bg-white border border-kerigma-skyDark/60 p-3"
            >
              <span className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-full bg-kerigma-sky text-kerigma-blueDark">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-kerigma-ink">
                  <strong>{r.song}</strong>
                  {r.artist && <span className="text-kerigma-muted"> — {r.artist}</span>}
                </p>
                {r.dedication && (
                  <p className="text-xs italic text-kerigma-muted mt-0.5 truncate">
                    “{r.dedication}”
                  </p>
                )}
              </div>
              <span className="text-[10px] text-kerigma-muted shrink-0">
                {timeAgo(r.createdAt)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
