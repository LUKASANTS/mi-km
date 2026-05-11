"use client";

import { useEffect, useState } from "react";

export default function Countdown({
  targetIso,
  compact = false,
}: {
  targetIso: string;
  compact?: boolean;
}) {
  const [diff, setDiff] = useState<number | null>(null);

  useEffect(() => {
    const target = new Date(targetIso).getTime();
    const tick = () => setDiff(Math.max(0, target - Date.now()));
    tick();
    const i = setInterval(tick, 1000);
    return () => clearInterval(i);
  }, [targetIso]);

  if (diff === null) return null;
  if (diff === 0)
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-kerigma-red text-white text-xs font-semibold px-3 py-1">
        <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
        ACONTECE AGORA
      </span>
    );

  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);

  if (compact) {
    if (d > 0) return <span className="font-mono">{d}d {h}h {m}min</span>;
    return (
      <span className="font-mono">
        {h.toString().padStart(2, "0")}:{m.toString().padStart(2, "0")}:
        {s.toString().padStart(2, "0")}
      </span>
    );
  }

  return (
    <div className="flex items-center gap-2 md:gap-3">
      {d > 0 && <Block value={d} label={d === 1 ? "dia" : "dias"} />}
      <Block value={h} label="h" />
      <Block value={m} label="min" />
      <Block value={s} label="s" />
    </div>
  );
}

function Block({ value, label }: { value: number; label: string }) {
  return (
    <div className="text-center">
      <p className="text-2xl md:text-3xl font-bold tabular-nums leading-none">
        {value.toString().padStart(2, "0")}
      </p>
      <p className="text-[10px] uppercase tracking-wider opacity-70 mt-0.5">
        {label}
      </p>
    </div>
  );
}
