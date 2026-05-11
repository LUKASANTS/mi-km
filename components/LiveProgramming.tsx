"use client";

import { useEffect, useState } from "react";

type Program = {
  startHour: number;
  endHour: number;
  name: string;
  description: string;
};

const PROGRAMS: Program[] = [
  { startHour: 3, endHour: 5, name: "Madrugada de Oração", description: "Intercessão ao vivo pela igreja, pela cidade e pelo mundo." },
  { startHour: 5, endHour: 6, name: "Despertar", description: "Versículos e instrumentais suaves pra começar." },
  { startHour: 6, endHour: 9, name: "Acordando com Deus", description: "Louvor e Palavra pra começar o dia bem." },
  { startHour: 9, endHour: 12, name: "Manhã de Adoração", description: "O melhor da música cristã contemporânea." },
  { startHour: 12, endHour: 13, name: "Palavra Viva", description: "Pregação curta no horário do almoço." },
  { startHour: 13, endHour: 18, name: "Tarde Kerigma", description: "Mix de louvor, depoimentos e bate-papo com a igreja." },
  { startHour: 18, endHour: 19, name: "Hora da Família", description: "Música pra reunir todo mundo na sala." },
  { startHour: 19, endHour: 21, name: "Louvor & Adoração", description: "Duas horas de música ungida pra fechar o dia." },
  { startHour: 21, endHour: 23, name: "Estudo Bíblico no Ar", description: "Reprises das pregações dos cultos da semana." },
  { startHour: 23, endHour: 27, name: "Noites de Repouso", description: "Instrumentais cristãos pra quem fica acordado." },
];

function findCurrent(programs: Program[], hour: number): number {
  for (let i = 0; i < programs.length; i++) {
    const start = programs[i].startHour;
    const end = programs[i].endHour > 24 ? programs[i].endHour - 24 : programs[i].endHour;
    if (programs[i].endHour > 24) {
      if (hour >= start || hour < end) return i;
    } else {
      if (hour >= start && hour < end) return i;
    }
  }
  return 0;
}

function fmtRange(p: Program) {
  const startH = p.startHour.toString().padStart(2, "0");
  const endH = (p.endHour > 24 ? p.endHour - 24 : p.endHour).toString().padStart(2, "0");
  return `${startH}h — ${endH}h`;
}

export default function LiveProgramming() {
  const [hour, setHour] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setHour(new Date().getHours());
    update();
    const i = setInterval(update, 60000);
    return () => clearInterval(i);
  }, []);

  const currentIdx = hour !== null ? findCurrent(PROGRAMS, hour) : -1;

  return (
    <div>
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
          Programação
        </p>
        <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-kerigma-ink">
          O que toca quando
        </h2>
        <p className="mt-3 text-kerigma-muted">
          Sintoniza no horário que mais combina com você. O programa de agora tá
          em destaque.
        </p>
      </div>

      <ul className="mt-10 grid gap-3 md:grid-cols-2">
        {PROGRAMS.map((p, i) => {
          const isLive = i === currentIdx;
          return (
            <li
              key={i}
              className={`relative flex items-start gap-4 rounded-2xl p-5 transition ${
                isLive
                  ? "bg-gradient-to-br from-kerigma-blueDark to-kerigma-ink text-white shadow-glow"
                  : "bg-white border border-kerigma-skyDark/60 hover:shadow-soft"
              }`}
            >
              <span
                className={`shrink-0 inline-flex items-center justify-center rounded-xl font-semibold text-xs px-3 py-2 min-w-[88px] text-center ${
                  isLive
                    ? "bg-white/20 text-white"
                    : "bg-kerigma-sky text-kerigma-blueDark"
                }`}
              >
                {fmtRange(p)}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className={`font-semibold ${isLive ? "text-white" : "text-kerigma-ink"}`}>
                    {p.name}
                  </h3>
                  {isLive && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-kerigma-red text-white text-[10px] font-semibold px-2.5 py-0.5 uppercase tracking-wider">
                      <span className="relative inline-flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full rounded-full bg-white opacity-75 animate-ping" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" />
                      </span>
                      No ar agora
                    </span>
                  )}
                </div>
                <p className={`mt-1 text-sm ${isLive ? "text-white/85" : "text-kerigma-muted"}`}>
                  {p.description}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
