export type Album = {
  slug: string;
  title: string;
  year: number;
  cover: string;
  trackCount: number;
  tracks: { title: string; duration: string }[];
};

export type ZivVideo = {
  id: string;
  title: string;
  thumb: string;
  duration: string;
  youtubeId: string;
  views: string;
};

export const ZIV_INFO = {
  name: "Ziv",
  tagline: "A banda da Kerigma",
  monthlyListeners: 12847,
  followers: 4321,
  bio: "Ziv é a banda do Ministério Internacional Kerigma. Conduzimos a igreja em adoração nos cultos, eventos e conferências. Nossa música nasce do encontro entre a teologia profunda e a poesia que toca o coração.",
  membros: [
    { nome: "Lucas Almeida", instrumento: "Vocal e violão", foto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&q=80" },
    { nome: "Ana Beatriz", instrumento: "Vocal", foto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&q=80" },
    { nome: "Pedro Maciel", instrumento: "Guitarra", foto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&q=80" },
    { nome: "Marcus Lima", instrumento: "Baixo", foto: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop&q=80" },
    { nome: "Júlia Vieira", instrumento: "Teclados", foto: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&q=80" },
    { nome: "Rafael Souza", instrumento: "Bateria", foto: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&q=80" },
  ],
};

export const ALBUNS: Album[] = [
  {
    slug: "casa-do-pai",
    title: "Casa do Pai",
    year: 2025,
    cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=600&fit=crop&q=80",
    trackCount: 10,
    tracks: [
      { title: "Casa do Pai", duration: "4:12" },
      { title: "Aqui é Casa", duration: "3:48" },
      { title: "Ele Ouve", duration: "5:02" },
      { title: "Não Soltarei a Tua Mão", duration: "4:30" },
      { title: "Tua Presença", duration: "5:45" },
      { title: "Salmo da Manhã", duration: "3:22" },
      { title: "Feliz Aquele", duration: "4:08" },
      { title: "Quando o Filho Liberta", duration: "5:18" },
      { title: "Pai, Pai", duration: "3:55" },
      { title: "Te Adoramos", duration: "6:01" },
    ],
  },
  {
    slug: "kerigma-live",
    title: "Kerigma Live (ao vivo)",
    year: 2024,
    cover: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=600&h=600&fit=crop&q=80",
    trackCount: 12,
    tracks: [
      { title: "Abertura", duration: "2:15" },
      { title: "Onde Estiver Estarei", duration: "5:03" },
      { title: "Tu És Bom", duration: "4:42" },
      { title: "Aviva, Senhor", duration: "6:30" },
      { title: "Eu Te Encontrei", duration: "4:48" },
      { title: "Cura-me", duration: "5:55" },
      { title: "Ministração", duration: "8:20" },
      { title: "Restaura", duration: "4:33" },
      { title: "Eu Posso Crer", duration: "4:11" },
      { title: "Toda Honra, Toda Glória", duration: "5:48" },
      { title: "Reina", duration: "6:02" },
      { title: "Adoramos Teu Nome", duration: "7:15" },
    ],
  },
  {
    slug: "rio-corrente",
    title: "Rio que Corre",
    year: 2023,
    cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&h=600&fit=crop&q=80",
    trackCount: 8,
    tracks: [
      { title: "Rio que Corre", duration: "4:55" },
      { title: "Manso e Suave", duration: "5:12" },
      { title: "Em Cristo Há", duration: "4:38" },
      { title: "Sopro de Deus", duration: "3:48" },
      { title: "Fonte Viva", duration: "5:30" },
      { title: "Restaura Meu Coração", duration: "4:22" },
      { title: "Te Buscarei", duration: "4:55" },
      { title: "Amém", duration: "5:18" },
    ],
  },
  {
    slug: "primeiros-acordes",
    title: "Primeiros Acordes",
    year: 2022,
    cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&h=600&fit=crop&q=80",
    trackCount: 6,
    tracks: [
      { title: "Começo de Tudo", duration: "4:08" },
      { title: "Sob a Tua Sombra", duration: "5:25" },
      { title: "Pão da Vida", duration: "4:45" },
      { title: "Caminho", duration: "5:15" },
      { title: "Confiarei", duration: "4:30" },
      { title: "Eu Sei Quem É Deus", duration: "5:50" },
    ],
  },
];

export function getAlbum(slug: string) {
  return ALBUNS.find((a) => a.slug === slug);
}

// Top 5 mockado (com plays count)
export const TOP_TRACKS = [
  { rank: 1, title: "Casa do Pai", album: "Casa do Pai", duration: "4:12", plays: "428.917", cover: ALBUNS[0].cover },
  { rank: 2, title: "Tu És Bom (ao vivo)", album: "Kerigma Live", duration: "4:42", plays: "302.554", cover: ALBUNS[1].cover },
  { rank: 3, title: "Aqui é Casa", album: "Casa do Pai", duration: "3:48", plays: "287.103", cover: ALBUNS[0].cover },
  { rank: 4, title: "Rio que Corre", album: "Rio que Corre", duration: "4:55", plays: "215.890", cover: ALBUNS[2].cover },
  { rank: 5, title: "Aviva, Senhor (ao vivo)", album: "Kerigma Live", duration: "6:30", plays: "198.412", cover: ALBUNS[1].cover },
];

export const VIDEOS: ZivVideo[] = [
  { id: "v1", title: "Casa do Pai (clipe oficial)", thumb: ALBUNS[0].cover, duration: "4:12", youtubeId: "dQw4w9WgXcQ", views: "1.2M" },
  { id: "v2", title: "Tu És Bom — ao vivo na Conferência Movimento", thumb: ALBUNS[1].cover, duration: "5:48", youtubeId: "dQw4w9WgXcQ", views: "847k" },
  { id: "v3", title: "Bastidores — Casa do Pai", thumb: ALBUNS[0].cover, duration: "8:32", youtubeId: "dQw4w9WgXcQ", views: "234k" },
  { id: "v4", title: "Rio que Corre (acústico)", thumb: ALBUNS[2].cover, duration: "5:30", youtubeId: "dQw4w9WgXcQ", views: "421k" },
  { id: "v5", title: "Encontro com Deus 2024 — Ministração", thumb: ALBUNS[1].cover, duration: "12:18", youtubeId: "dQw4w9WgXcQ", views: "320k" },
];
