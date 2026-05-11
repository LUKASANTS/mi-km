"use client";

import { usePlayer } from "@/lib/usePlayer";

export default function RadioHistory() {
  const { history } = usePlayer();
  return (
    <div className="rounded-3xl bg-card-blue border border-kerigma-skyDark/60 p-6 shadow-soft">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
            Histórico
          </p>
          <h3 className="mt-1 text-xl font-semibold text-kerigma-ink">
            Tocou agora há pouco
          </h3>
        </div>
        <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-white text-kerigma-blueDark text-xs font-semibold border border-kerigma-skyDark">
          {history.length}
        </span>
      </div>
      {history.length === 0 ? (
        <p className="mt-4 text-sm text-kerigma-muted">
          Aperta play e o histórico vai aparecendo conforme as músicas tocam.
        </p>
      ) : (
        <ul className="mt-4 space-y-2">
          {history.map((t, i) => (
            <li
              key={`${t.title}-${i}`}
              className="flex items-center gap-3 rounded-2xl p-2 hover:bg-white/60 transition"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={t.cover}
                alt={t.album ?? t.title}
                className="h-10 w-10 rounded-lg object-cover opacity-90"
                loading="lazy"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-kerigma-ink truncate">
                  {t.title}
                </p>
                <p className="text-xs text-kerigma-muted truncate">
                  {t.artist}
                </p>
              </div>
              <span className="text-[10px] text-kerigma-muted shrink-0">
                {i === 0 ? "agora" : `há ${i + 1}`}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
