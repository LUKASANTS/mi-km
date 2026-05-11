export type Peca = {
  slug: string;
  title: string;
  year: number;
  duration: string;
  genres: string[]; // "Drama", "Comédia", "Infantil", "Páscoa", "Natal"
  category: string;
  synopsis: string;
  longSynopsis: string;
  cast: string[];
  estreia: string;
  thumb: string;
  hero: string;
  youtubeId: string;
};

export const PECAS: Peca[] = [
  {
    slug: "o-preco-do-perdao",
    title: "O Preço do Perdão",
    year: 2025,
    duration: "1h 12min",
    genres: ["Drama", "Páscoa"],
    category: "drama-pascoa",
    synopsis: "A jornada de Pedro do nascer do galo à restauração na praia.",
    longSynopsis: "Uma releitura intensa da última semana de Pedro com Jesus — desde a negação até a restauração à beira do mar. Pra rir, chorar e voltar pra casa pensando.",
    cast: ["Lucas Almeida (Pedro)", "Rafael Souza (Jesus)", "Ana Beatriz (Maria)"],
    estreia: "Páscoa 2025",
    thumb: "https://images.unsplash.com/photo-1522776851755-3914ea73a47a?w=600&h=400&fit=crop&q=80",
    hero: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1800&h=900&fit=crop&q=80",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    slug: "o-presente-perfeito",
    title: "O Presente Perfeito",
    year: 2024,
    duration: "55min",
    genres: ["Drama", "Natal"],
    category: "drama-natal",
    synopsis: "Uma família dividida descobre o verdadeiro sentido do Natal.",
    longSynopsis: "Em meio a brigas, presentes errados e a correria da véspera de Natal, três gerações de uma família se encontram com o menino que mudou a história — de um jeito inesperado.",
    cast: ["Pedro Maciel", "Júlia Vieira", "Marcus Lima"],
    estreia: "Natal 2024",
    thumb: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=600&h=400&fit=crop&q=80",
    hero: "https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?w=1800&h=900&fit=crop&q=80",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    slug: "filho-prodigo",
    title: "Filho Pródigo (releitura)",
    year: 2024,
    duration: "48min",
    genres: ["Drama"],
    category: "drama",
    synopsis: "A parábola mais conhecida de Jesus, agora ambientada nos dias de hoje.",
    longSynopsis: "Um filho que sai de casa atrás de promessas vazias e descobre, no chiqueiro da vida, que o pai sempre o esperou de braços abertos. Versão urbana, sem perder a profundidade do original.",
    cast: ["Lucas Almeida", "Pedro Maciel", "Ana Beatriz"],
    estreia: "Setembro 2024",
    thumb: "https://images.unsplash.com/photo-1579965342575-16428a7c8881?w=600&h=400&fit=crop&q=80",
    hero: "https://images.unsplash.com/photo-1535985739048-3fb5e2c7a5d2?w=1800&h=900&fit=crop&q=80",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    slug: "a-festa-do-rei",
    title: "A Festa do Rei",
    year: 2024,
    duration: "32min",
    genres: ["Comédia", "Infantil"],
    category: "infantil",
    synopsis: "O reino se prepara pra uma festa — mas alguém esqueceu de convidar o convidado de honra.",
    longSynopsis: "Comédia musical infantil sobre a parábola das bodas. Risadas, fantasias coloridas e uma mensagem que fica.",
    cast: ["Equipe Kids do Kar't"],
    estreia: "Junho 2024",
    thumb: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&h=400&fit=crop&q=80",
    hero: "https://images.unsplash.com/photo-1530023367847-a683933f4172?w=1800&h=900&fit=crop&q=80",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    slug: "esquete-recepcionista-do-ceu",
    title: "Esquete: Recepcionista do Céu",
    year: 2025,
    duration: "8min",
    genres: ["Comédia", "Esquete"],
    category: "esquete",
    synopsis: "E se a entrada do céu funcionasse como uma recepção bem-humorada?",
    longSynopsis: "Esquete curto de domingo: um recepcionista bem-humorado lida com 'currículos espirituais' que tentam entrar no céu. Você vai rir e refletir.",
    cast: ["Pedro Maciel", "Ana Beatriz"],
    estreia: "Abril 2025",
    thumb: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=600&h=400&fit=crop&q=80",
    hero: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=1800&h=900&fit=crop&q=80",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    slug: "esquete-celular",
    title: "Esquete: O Celular",
    year: 2025,
    duration: "6min",
    genres: ["Comédia", "Esquete"],
    category: "esquete",
    synopsis: "Quando a tela rouba mais que tempo.",
    longSynopsis: "Esquete crítico-humorístico sobre como o celular tem moldado a fé e os relacionamentos. Curto, direto, marcante.",
    cast: ["Lucas Almeida", "Júlia Vieira"],
    estreia: "Março 2025",
    thumb: "https://images.unsplash.com/photo-1552084117-56a987666449?w=600&h=400&fit=crop&q=80",
    hero: "https://images.unsplash.com/photo-1510172951991-856a654063f9?w=1800&h=900&fit=crop&q=80",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    slug: "estrela-de-belem",
    title: "A Estrela de Belém",
    year: 2023,
    duration: "1h 5min",
    genres: ["Drama", "Natal"],
    category: "drama-natal",
    synopsis: "Os bastidores divinos do nascimento de Jesus, contados pela perspectiva dos magos.",
    longSynopsis: "Os três magos do oriente saem numa jornada de fé e ciência atrás de uma estrela diferente. O que encontram vai mudar suas histórias — e o mundo.",
    cast: ["Marcus Lima", "Rafael Souza", "Pedro Maciel"],
    estreia: "Natal 2023",
    thumb: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=600&h=400&fit=crop&q=80",
    hero: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1800&h=900&fit=crop&q=80",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    slug: "o-grande-encontro",
    title: "O Grande Encontro",
    year: 2023,
    duration: "1h 28min",
    genres: ["Drama", "Páscoa"],
    category: "drama-pascoa",
    synopsis: "A semana santa vista pelos olhos de quem perdeu tudo no domingo de páscoa.",
    longSynopsis: "Maria Madalena conta sua versão da história — do sepulcro vazio ao encontro com o Mestre. Drama denso e profundamente comovente.",
    cast: ["Ana Beatriz", "Júlia Vieira", "Lucas Almeida"],
    estreia: "Páscoa 2023",
    thumb: "https://images.unsplash.com/photo-1535985739048-3fb5e2c7a5d2?w=600&h=400&fit=crop&q=80",
    hero: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=1800&h=900&fit=crop&q=80",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    slug: "noe-musical",
    title: "Noé — o Musical Infantil",
    year: 2023,
    duration: "45min",
    genres: ["Infantil", "Musical"],
    category: "infantil",
    synopsis: "A história da arca como você nunca viu — com músicas grudentas e bichinhos fofos.",
    longSynopsis: "Versão musical da história de Noé pra crianças, com 8 músicas originais, fantasias incríveis e muito carinho.",
    cast: ["Equipe Kids do Kar't"],
    estreia: "Julho 2023",
    thumb: "https://images.unsplash.com/photo-1444930694458-01babe71870e?w=600&h=400&fit=crop&q=80",
    hero: "https://images.unsplash.com/photo-1504700610630-ac6aba3536d3?w=1800&h=900&fit=crop&q=80",
    youtubeId: "dQw4w9WgXcQ",
  },
];

export function getPeca(slug: string) {
  return PECAS.find((p) => p.slug === slug);
}

// Categorias / coleções
export const COLECOES = [
  { id: "destaque", label: "Em destaque", slugs: ["o-preco-do-perdao", "o-presente-perfeito", "filho-prodigo", "a-festa-do-rei", "estrela-de-belem"] },
  { id: "novas", label: "Novas estreias", slugs: ["o-preco-do-perdao", "esquete-recepcionista-do-ceu", "esquete-celular"] },
  { id: "drama-pascoa", label: "Drama de Páscoa", slugs: ["o-preco-do-perdao", "o-grande-encontro"] },
  { id: "drama-natal", label: "Especiais de Natal", slugs: ["o-presente-perfeito", "estrela-de-belem"] },
  { id: "infantil", label: "Pras crianças", slugs: ["a-festa-do-rei", "noe-musical"] },
  { id: "esquete", label: "Esquetes de domingo", slugs: ["esquete-recepcionista-do-ceu", "esquete-celular"] },
  { id: "drama", label: "Drama", slugs: ["filho-prodigo", "o-preco-do-perdao", "o-grande-encontro"] },
];

export const HERO_FEATURED = ["o-preco-do-perdao", "o-presente-perfeito", "filho-prodigo"];
