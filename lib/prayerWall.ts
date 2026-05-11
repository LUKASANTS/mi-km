export type PrayerCategory =
  | "saude"
  | "familia"
  | "trabalho"
  | "financeiro"
  | "espiritual"
  | "outros";

export const CATEGORIES: {
  id: PrayerCategory | "todos";
  label: string;
  emoji: string;
}[] = [
  { id: "todos", label: "Todos", emoji: "🙏" },
  { id: "saude", label: "Saúde", emoji: "💙" },
  { id: "familia", label: "Família", emoji: "🏠" },
  { id: "trabalho", label: "Trabalho", emoji: "💼" },
  { id: "financeiro", label: "Financeiro", emoji: "🌱" },
  { id: "espiritual", label: "Espiritual", emoji: "✨" },
  { id: "outros", label: "Outros", emoji: "🕊️" },
];

export type Prayer = {
  id: string;
  name: string | null; // null = anônimo
  age?: number;
  category: PrayerCategory;
  text: string;
  praying: number;
  createdAt: number; // ts
};

const min = 1000 * 60;

export const SEED_PRAYERS: Prayer[] = [
  {
    id: "p1",
    name: "Maria",
    age: 34,
    category: "saude",
    text: "Pelo meu pai que está internado. Que Deus toque o coração dele e dos médicos.",
    praying: 128,
    createdAt: Date.now() - 60 * min,
  },
  {
    id: "p2",
    name: null,
    category: "familia",
    text: "Pela restauração do meu casamento. Há anos sem diálogo. Só Deus pode.",
    praying: 247,
    createdAt: Date.now() - 25 * min,
  },
  {
    id: "p3",
    name: "Paulo",
    age: 27,
    category: "trabalho",
    text: "Estou desempregado há 7 meses. Tenho fé que essa semana vem boa notícia.",
    praying: 89,
    createdAt: Date.now() - 2 * 60 * min,
  },
  {
    id: "p4",
    name: null,
    category: "financeiro",
    text: "Por uma dívida que está me sufocando. Sabedoria pra gerenciar e milagre na provisão.",
    praying: 56,
    createdAt: Date.now() - 4 * 60 * min,
  },
  {
    id: "p5",
    name: "Ana Cláudia",
    age: 42,
    category: "espiritual",
    text: "Estou em um momento de muito vazio espiritual. Orem pra eu voltar a sentir Deus perto.",
    praying: 173,
    createdAt: Date.now() - 8 * 60 * min,
  },
  {
    id: "p6",
    name: "Lucas",
    age: 19,
    category: "espiritual",
    text: "Pra eu ter coragem de testemunhar Jesus pros meus amigos da faculdade.",
    praying: 94,
    createdAt: Date.now() - 1 * 24 * 60 * min,
  },
  {
    id: "p7",
    name: null,
    category: "saude",
    text: "Minha filha de 6 anos com pneumonia. Agradeço cada oração.",
    praying: 312,
    createdAt: Date.now() - 1 * 24 * 60 * min - 30 * min,
  },
  {
    id: "p8",
    name: "Sandra",
    age: 51,
    category: "familia",
    text: "Pelo meu filho que está se afastando da fé. Que o Senhor o atraia de volta.",
    praying: 201,
    createdAt: Date.now() - 1 * 24 * 60 * min - 2 * 60 * min,
  },
  {
    id: "p9",
    name: null,
    category: "trabalho",
    text: "Decisão difícil de mudar de profissão aos 45. Por sabedoria e direção.",
    praying: 67,
    createdAt: Date.now() - 2 * 24 * 60 * min,
  },
  {
    id: "p10",
    name: "Beatriz",
    age: 29,
    category: "outros",
    text: "Vamos engravidar há 3 anos sem sucesso. Por um milagre na nossa casa.",
    praying: 489,
    createdAt: Date.now() - 2 * 24 * 60 * min - 4 * 60 * min,
  },
  {
    id: "p11",
    name: null,
    category: "espiritual",
    text: "Por libertação de vícios. Sozinho não consigo. Só Deus pode quebrar isso em mim.",
    praying: 224,
    createdAt: Date.now() - 3 * 24 * 60 * min,
  },
  {
    id: "p12",
    name: "João",
    age: 38,
    category: "saude",
    text: "Minha mãe fez cirurgia ontem. Recuperação tranquila e cura completa.",
    praying: 142,
    createdAt: Date.now() - 3 * 24 * 60 * min - 6 * 60 * min,
  },
  {
    id: "p13",
    name: null,
    category: "financeiro",
    text: "Tenho boletos pra pagar amanhã e nada na conta. Crendo no impossível.",
    praying: 78,
    createdAt: Date.now() - 4 * 24 * 60 * min,
  },
  {
    id: "p14",
    name: "Eduardo",
    age: 33,
    category: "familia",
    text: "Meu pai não fala comigo há 5 anos. Que Deus restaure essa relação.",
    praying: 156,
    createdAt: Date.now() - 5 * 24 * 60 * min,
  },
  {
    id: "p15",
    name: null,
    category: "outros",
    text: "Pela igreja toda. Que sejamos sal e luz na nossa cidade.",
    praying: 401,
    createdAt: Date.now() - 6 * 24 * 60 * min,
  },
];

export function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const m = Math.floor(diff / min);
  if (m < 1) return "agora";
  if (m < 60) return `há ${m}min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `há ${h}h`;
  const d = Math.floor(h / 24);
  if (d < 7) return `há ${d}d`;
  return `há ${Math.floor(d / 7)}sem`;
}
