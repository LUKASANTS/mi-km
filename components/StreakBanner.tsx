"use client";

import { useEffect } from "react";
import { useLocalStorageState } from "@/lib/useLocalStorageState";

type Streak = {
  count: number;
  lastDate: string; // YYYY-MM-DD
};

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, "0")}-${d.getDate().toString().padStart(2, "0")}`;
}

function yesterdayStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, "0")}-${d.getDate().toString().padStart(2, "0")}`;
}

export default function StreakBanner() {
  const [streak, setStreak] = useLocalStorageState<Streak>("mikm:devo-streak", {
    count: 0,
    lastDate: "",
  });

  useEffect(() => {
    const today = todayStr();
    const yesterday = yesterdayStr();
    if (streak.lastDate === today) return; // já contou hoje
    if (streak.lastDate === yesterday) {
      setStreak({ count: streak.count + 1, lastDate: today });
    } else if (streak.lastDate === "") {
      setStreak({ count: 1, lastDate: today });
    } else {
      // quebrou
      setStreak({ count: 1, lastDate: today });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (streak.count === 0) return null;

  const flame = streak.count >= 7 ? "🔥🔥" : "🔥";
  const msg =
    streak.count === 1
      ? "Primeira leitura — começa hoje sua sequência."
      : streak.count < 7
      ? "Volte amanhã pra manter a chama acesa."
      : "Sua disciplina está mudando você por dentro.";

  return (
    <div className="rounded-2xl bg-gradient-to-br from-kerigma-red to-kerigma-redDark text-white p-4 md:p-5 shadow-soft flex items-center gap-4">
      <span className="text-3xl md:text-4xl">{flame}</span>
      <div className="flex-1 min-w-0">
        <p className="text-xs uppercase tracking-wider text-white/80 font-semibold">
          Sua sequência
        </p>
        <p className="text-lg md:text-xl font-semibold mt-0.5">
          {streak.count} {streak.count === 1 ? "dia" : "dias"} seguidos
        </p>
        <p className="text-xs text-white/85 mt-0.5">{msg}</p>
      </div>
    </div>
  );
}
