"use client";

import { useEffect, useMemo, useState } from "react";
import { SERVICOS, nextOccurrence, dayName, fmtHour } from "@/lib/cultos";
import { useLocalStorageState } from "@/lib/useLocalStorageState";
import Countdown from "@/components/Countdown";

const YOUTUBE_LIVE_URL = "https://www.youtube.com/@minikerigma/live";

export default function NextServiceHero() {
  const [now, setNow] = useState<Date | null>(null);
  const [rsvps, setRsvps] = useLocalStorageState<Record<string, boolean>>(
    "mikm:service-rsvps",
    {}
  );

  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const i = setInterval(update, 30000);
    return () => clearInterval(i);
  }, []);

  // Encontra o próximo serviço
  const { svc, date, isLive } = useMemo(() => {
    if (!now) return { svc: null, date: null, isLive: false };
    let best: { svc: typeof SERVICOS[number]; date: Date } | null = null;
    let liveOne: typeof SERVICOS[number] | null = null;
    for (const s of SERVICOS) {
      // está rolando agora?
      const startToday = new Date(now);
      startToday.setHours(Math.floor(s.hour), (s.hour % 1) * 60, 0, 0);
      const isToday = now.getDay() === s.day;
      const inWindow =
        isToday &&
        now.getTime() >= startToday.getTime() &&
        now.getTime() <= startToday.getTime() + s.durationMinutes * 60000;
      if (inWindow) {
        liveOne = s;
        continue;
      }
      const next = nextOccurrence(s, now);
      if (!best || next < best.date) best = { svc: s, date: next };
    }
    return {
      svc: liveOne ?? best?.svc ?? null,
      date: liveOne ? null : best?.date ?? null,
      isLive: !!liveOne,
    };
  }, [now]);

  if (!svc) return null;

  const rsvpKey = `${svc.day}-${svc.hour}-${date?.toISOString() ?? "live"}`;
  const isRsvped = !!rsvps[rsvpKey];
  const baseConfirmed = 112;
  const confirmedTotal =
    baseConfirmed + Object.values(rsvps).filter(Boolean).length;

  const toggleRsvp = () => {
    setRsvps((prev) => {
      const n = { ...prev };
      if (n[rsvpKey]) delete n[rsvpKey];
      else n[rsvpKey] = true;
      return n;
    });
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-kerigma-blueDark via-kerigma-ink to-black text-white shadow-glow">
      <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-kerigma-blue/40 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-kerigma-red/30 blur-3xl" />

      <div className="relative p-6 md:p-10">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold">
            {isLive ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-kerigma-red px-3 py-1 text-white">
                <span className="relative inline-flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-white opacity-75 animate-ping" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                </span>
                AO VIVO AGORA
              </span>
            ) : (
              <span className="text-white/85">Próximo culto</span>
            )}
          </div>
          <span className="text-xs text-white/70">
            <strong className="text-white tabular-nums">{confirmedTotal}</strong>{" "}
            pessoas confirmadas{isRsvped ? " (incluindo você)" : ""}
          </span>
        </div>

        <h2 className="mt-4 text-3xl md:text-5xl font-semibold leading-tight">
          {svc.name}
        </h2>
        <p className="mt-1 text-white/85">
          {dayName(svc.day)} às {fmtHour(svc.hour)}
        </p>
        <p className="mt-3 text-white/85 max-w-xl">{svc.description}</p>

        {!isLive && date && (
          <div className="mt-5 inline-flex flex-col gap-2">
            <span className="text-xs uppercase tracking-wider text-white/70 font-semibold">
              Faltam
            </span>
            <Countdown targetIso={date.toISOString()} />
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {isLive ? (
            <a
              href={YOUTUBE_LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-kerigma-red text-white text-sm font-semibold px-6 py-3 hover:bg-kerigma-redDark transition shadow-glow"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
              Assistir ao vivo
            </a>
          ) : (
            <button
              type="button"
              onClick={toggleRsvp}
              className={`inline-flex items-center gap-2 rounded-full text-sm font-semibold px-6 py-3 transition ${
                isRsvped
                  ? "bg-white text-kerigma-blueDark"
                  : "bg-kerigma-red text-white hover:bg-kerigma-redDark shadow-glow"
              }`}
            >
              {isRsvped ? "✓ Você confirmou — vai estar lá" : "Vou estar lá"}
            </button>
          )}
          <a
            href="https://maps.google.com/?q=igreja+kerigma"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-sm font-semibold px-5 py-3 transition"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            Como chegar
          </a>
        </div>
      </div>
    </div>
  );
}
