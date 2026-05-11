"use client";

import { usePlayer } from "@/lib/usePlayer";

export default function RadioQueue() {
  const { next } = usePlayer();
  return (
    <div className="rounded-3xl bg-white border border-kerigma-skyDark/60 p-6 shadow-soft">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
            A seguir
          </p>
          <h3 className="mt-1 text-xl font-semibold text-kerigma-ink">
            Próximas músicas
          </h3>
        </div>
        <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-kerigma-sky text-kerigma-blueDark text-xs font-semibold">
          {next.length}
        </span>
      </div>
      <ul className="mt-4 space-y-2">
        {next.map((t, i) => (
          <li
            key={`${t.title}-${i}`}
            className="flex items-center gap-3 rounded-2xl p-2 hover:bg-kerigma-soft transition"
          >
            <span className="shrink-0 inline-flex h-6 w-6 items-center justify-center rounded-full bg-kerigma-sky text-kerigma-blueDark text-[11px] font-semibold">
              {i + 1}
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={t.cover}
              alt={t.album ?? t.title}
              className="h-10 w-10 rounded-lg object-cover"
              loading="lazy"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-kerigma-ink truncate">
                {t.title}
              </p>
              <p className="text-xs text-kerigma-muted truncate">{t.artist}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
