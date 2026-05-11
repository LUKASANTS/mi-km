export type Apresentacao = {
  slug: string;
  title: string;
  year: number;
  duration: string;
  styles: string[]; // "Contemporâneo", "Ballet", "Jazz Sacro"
  category: string;
  synopsis: string;
  longSynopsis: string;
  coreografia: string;
  thumb: string;
  hero: string;
  youtubeId: string;
};

export const APRESENTACOES: Apresentacao[] = [
  {
    slug: "rendicao",
    title: "Rendição",
    year: 2025,
    duration: "5min",
    styles: ["Contemporâneo"],
    category: "adoracao",
    synopsis: "A jornada de quem entrega tudo aos pés do altar.",
    longSynopsis: "Coreografia contemporânea sobre o processo profundo de render-se a Deus. Movimentos lentos, intencionais, na vibe do louvor.",
    coreografia: "Júlia Vieira",
    thumb: "https://images.unsplash.com/photo-1547153760-18fc86324498?w=600&h=400&fit=crop&q=80",
    hero: "https://images.unsplash.com/photo-1535525153412-5a42439a210d?w=1800&h=900&fit=crop&q=80",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    slug: "ressurreicao",
    title: "Ressurreição",
    year: 2025,
    duration: "7min",
    styles: ["Contemporâneo", "Ballet"],
    category: "evento-especial",
    synopsis: "Apresentação especial de Páscoa — da cruz ao domingo.",
    longSynopsis: "Apresentação que abre o culto de Páscoa: três dançarinas conduzem a igreja da escuridão da sexta à luz do domingo de manhã.",
    coreografia: "Ana Beatriz",
    thumb: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=600&h=400&fit=crop&q=80",
    hero: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1800&h=900&fit=crop&q=80",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    slug: "novo-canto",
    title: "Novo Canto",
    year: 2024,
    duration: "4min",
    styles: ["Jazz Sacro"],
    category: "culto",
    synopsis: "Coreografia de abertura do Culto de Celebração.",
    longSynopsis: "Apresentação semanal — cada domingo, uma nova versão. Jazz sacro com fitas e movimento livre.",
    coreografia: "Equipe Dança",
    thumb: "https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?w=600&h=400&fit=crop&q=80",
    hero: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=1800&h=900&fit=crop&q=80",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    slug: "geracao",
    title: "Geração",
    year: 2024,
    duration: "6min",
    styles: ["Contemporâneo"],
    category: "conferencia",
    synopsis: "Apresentação na Conferência de Jovens.",
    longSynopsis: "Coreografia poderosa sobre o chamado da nova geração — abertura da conferência Movimento Kerigma 2024.",
    coreografia: "Júlia Vieira",
    thumb: "https://images.unsplash.com/photo-1490127252417-7c393f993ee4?w=600&h=400&fit=crop&q=80",
    hero: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1800&h=900&fit=crop&q=80",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    slug: "infantil-natal",
    title: "Mensagem do Anjo (infantil)",
    year: 2024,
    duration: "3min",
    styles: ["Infantil"],
    category: "culto",
    synopsis: "As crianças apresentam a mensagem dos anjos no Natal.",
    longSynopsis: "Equipe Mirim Dança — versão infantil cheia de doçura e fitas brilhantes.",
    coreografia: "Ana Beatriz",
    thumb: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=600&h=400&fit=crop&q=80",
    hero: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=1800&h=900&fit=crop&q=80",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    slug: "santo-es",
    title: "Santo És",
    year: 2024,
    duration: "5min",
    styles: ["Ballet"],
    category: "adoracao",
    synopsis: "Ballet sacro pra um momento profundo de adoração.",
    longSynopsis: "Coreografia clássica sobre a santidade de Deus, executada por trio em pontas. Pra ficar em silêncio só vendo.",
    coreografia: "Júlia Vieira",
    thumb: "https://images.unsplash.com/photo-1519682577862-22b62b24e493?w=600&h=400&fit=crop&q=80",
    hero: "https://images.unsplash.com/photo-1535525153412-5a42439a210d?w=1800&h=900&fit=crop&q=80",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    slug: "ensaio-tutorial",
    title: "Tutorial — Movimentos básicos de adoração",
    year: 2025,
    duration: "8min",
    styles: ["Aula"],
    category: "aula",
    synopsis: "Aula curta pra quem quer começar no ministério.",
    longSynopsis: "Vídeo-tutorial gravado no estúdio com 5 movimentos básicos pra quem quer entrar no ministério de dança. Sem pressão — todo mundo começa do zero.",
    coreografia: "Ana Beatriz",
    thumb: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&h=400&fit=crop&q=80",
    hero: "https://images.unsplash.com/photo-1547153760-18fc86324498?w=1800&h=900&fit=crop&q=80",
    youtubeId: "dQw4w9WgXcQ",
  },
];

export function getApresentacao(slug: string) {
  return APRESENTACOES.find((a) => a.slug === slug);
}

export const COLECOES_DANCA = [
  { id: "destaque", label: "Em destaque", slugs: ["rendicao", "ressurreicao", "geracao"] },
  { id: "adoracao", label: "Adoração", slugs: ["rendicao", "santo-es"] },
  { id: "evento-especial", label: "Eventos especiais", slugs: ["ressurreicao", "geracao"] },
  { id: "culto", label: "Apresentações de culto", slugs: ["novo-canto", "infantil-natal"] },
  { id: "aula", label: "Aulas e treinos", slugs: ["ensaio-tutorial"] },
];

export const HERO_DANCA = ["rendicao", "ressurreicao", "geracao"];
