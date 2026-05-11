"use client";

import { useEffect, useState } from "react";
import { SEED_DONATIONS, type DonationFeedItem } from "@/lib/karisma";

const VALUES_RANDOM = [25, 30, 50, 60, 75, 100, 150, 200, 250, 500];

function genId() {
  return `f${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

export default function LiveDonationFeed() {
  const [feed, setFeed] = useState<DonationFeedItem[]>(SEED_DONATIONS);

  useEffect(() => {
    const i = setInterval(() => {
      const value = VALUES_RANDOM[Math.floor(Math.random() * VALUES_RANDOM.length)];
      const novo: DonationFeedItem = {
        id: genId(),
        amount: value,
        who: Math.random() > 0.7 ? "Família anônima" : "Anônimo",
        ago: "agora",
      };
      setFeed((prev) => [novo, ...prev].slice(0, 10));
    }, 12000);
    return () => clearInterval(i);
  }, []);

  return (
    <div className="rounded-3xl bg-white border border-kerigma-skyDark/60 p-6 shadow-soft">
      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
        <span className="relative inline-flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75 animate-ping" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" />
        </span>
        Doações em tempo real
      </div>
      <ul className="mt-4 space-y-2 max-h-72 overflow-y-auto">
        {feed.map((d, i) => (
          <li
            key={d.id}
            className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2 transition ${
              i === 0 ? "bg-kerigma-sky animate-pulse" : "bg-kerigma-soft"
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-white text-sm">
                ♥
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-kerigma-ink truncate">
                  {d.who} doou{" "}
                  <span className="text-orange-600">R$ {d.amount}</span>
                </p>
                <p className="text-[11px] text-kerigma-muted">{d.ago}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
