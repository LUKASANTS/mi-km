export type ServicoSemanal = {
  day: 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0=Domingo
  hour: number; // 19.5 = 19:30
  durationMinutes: number;
  name: string;
  description: string;
  accent: "blue" | "red";
};

// 0=Dom, 1=Seg, 2=Ter, 3=Qua, 4=Qui, 5=Sex, 6=Sáb
export const SERVICOS: ServicoSemanal[] = [
  { day: 0, hour: 10, durationMinutes: 90, name: "Culto de Família", description: "Manhã pra toda a casa — palavra, louvor e ministração infantil simultânea.", accent: "blue" },
  { day: 0, hour: 19, durationMinutes: 90, name: "Culto de Celebração", description: "O culto principal da semana. Adoração com a banda Ziv e palavra ministrada.", accent: "red" },
  { day: 2, hour: 19.5, durationMinutes: 75, name: "Estudo Bíblico", description: "Mergulho na Palavra — estudo sequencial verso a verso.", accent: "blue" },
  { day: 3, hour: 19.5, durationMinutes: 75, name: "Culto de Oração", description: "Noite dedicada à intercessão pela igreja, pela cidade e por cada vida.", accent: "blue" },
  { day: 5, hour: 20, durationMinutes: 90, name: "Encontro de Jovens", description: "Movimento Kerigma — louvor, mensagem e amizade pra galera nova.", accent: "red" },
  { day: 6, hour: 19, durationMinutes: 75, name: "Culto de Ensino", description: "Discipulado intencional com ministrações práticas pra vida cristã.", accent: "blue" },
];

const DAY_NAMES = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

export function dayName(day: number) {
  return DAY_NAMES[day];
}

export function fmtHour(h: number) {
  const hh = Math.floor(h);
  const mm = Math.round((h % 1) * 60);
  return mm === 0 ? `${hh}h` : `${hh}h${mm.toString().padStart(2, "0")}`;
}

/**
 * Próxima ocorrência de um serviço a partir de "now".
 */
export function nextOccurrence(svc: ServicoSemanal, now = new Date()): Date {
  const d = new Date(now);
  const daysAhead = (svc.day - now.getDay() + 7) % 7;
  d.setDate(now.getDate() + daysAhead);
  d.setHours(Math.floor(svc.hour), (svc.hour % 1) * 60, 0, 0);
  if (d <= now) d.setDate(d.getDate() + 7);
  return d;
}

export type Sermao = {
  slug: string;
  title: string;
  preacher: string;
  date: string;
  duration: string;
  thumb: string;
  youtubeId: string; // placeholder
  description: string;
  series?: string;
};

export const SERMOES: Sermao[] = [
  {
    slug: "esperanca-que-renova",
    title: "Esperança que renova — Salmos 27",
    preacher: "Pr. João Silva",
    date: "5 de maio de 2026",
    duration: "48min",
    thumb: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=800&h=450&fit=crop&q=80",
    youtubeId: "dQw4w9WgXcQ",
    description: "Como a esperança que vem de Deus renova nossa força nos dias difíceis.",
    series: "Cristão real",
  },
  {
    slug: "deus-no-deserto",
    title: "Deus no deserto — Êxodo 16",
    preacher: "Pra. Mariana Costa",
    date: "28 de abril de 2026",
    duration: "52min",
    thumb: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=450&fit=crop&q=80",
    youtubeId: "dQw4w9WgXcQ",
    description: "Por que Deus permite estações de seca — e o que Ele faz nelas.",
    series: "Cristão real",
  },
  {
    slug: "vocacao-e-trabalho",
    title: "Vocação e trabalho — Colossenses 3",
    preacher: "Pr. André Rocha",
    date: "21 de abril de 2026",
    duration: "44min",
    thumb: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&h=450&fit=crop&q=80",
    youtubeId: "dQw4w9WgXcQ",
    description: "Trabalhar pra Deus mesmo num emprego comum.",
  },
  {
    slug: "casamento-segundo-deus",
    title: "Casamento segundo Deus — Efésios 5",
    preacher: "Pr. João Silva",
    date: "14 de abril de 2026",
    duration: "55min",
    thumb: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=450&fit=crop&q=80",
    youtubeId: "dQw4w9WgXcQ",
    description: "Princípios bíblicos que sustentam um casamento que dura.",
    series: "Família que floresce",
  },
  {
    slug: "filhos-no-caminho",
    title: "Filhos no caminho — Provérbios 22:6",
    preacher: "Pra. Mariana Costa",
    date: "7 de abril de 2026",
    duration: "49min",
    thumb: "https://images.unsplash.com/photo-1602030638412-bb8dcc0bc8b0?w=800&h=450&fit=crop&q=80",
    youtubeId: "dQw4w9WgXcQ",
    description: "Como educar filhos pra fé sem cair na religiosidade vazia.",
    series: "Família que floresce",
  },
  {
    slug: "perdao-que-liberta",
    title: "O perdão que liberta — Mateus 18",
    preacher: "Pr. André Rocha",
    date: "31 de março de 2026",
    duration: "46min",
    thumb: "https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=800&h=450&fit=crop&q=80",
    youtubeId: "dQw4w9WgXcQ",
    description: "Por que perdoar é mais sobre você do que sobre quem te feriu.",
  },
  {
    slug: "oracao-que-move",
    title: "Oração que move montanhas — Tiago 5",
    preacher: "Pr. João Silva",
    date: "24 de março de 2026",
    duration: "51min",
    thumb: "https://images.unsplash.com/photo-1490127252417-7c393f993ee4?w=800&h=450&fit=crop&q=80",
    youtubeId: "dQw4w9WgXcQ",
    description: "O que a Bíblia ensina sobre oração persistente.",
  },
  {
    slug: "evangelho-radical",
    title: "O evangelho radical — Marcos 8:34",
    preacher: "Pr. Convidado",
    date: "17 de março de 2026",
    duration: "58min",
    thumb: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=800&h=450&fit=crop&q=80",
    youtubeId: "dQw4w9WgXcQ",
    description: "Não existe versão light do chamado de Jesus.",
  },
];
