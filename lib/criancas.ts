export type SongKid = {
  id: string;
  title: string;
  duration: string;
  cover: string;
};

export const SONGS_KIDS: SongKid[] = [
  { id: "k1", title: "Eu sou um amigo de Jesus", duration: "2:34", cover: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=400&h=400&fit=crop&q=80" },
  { id: "k2", title: "Pequenino caracol", duration: "1:58", cover: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=400&h=400&fit=crop&q=80" },
  { id: "k3", title: "Davi e o gigante", duration: "2:12", cover: "https://images.unsplash.com/photo-1505934067-e0742fff8966?w=400&h=400&fit=crop&q=80" },
  { id: "k4", title: "Arca de Noé", duration: "2:48", cover: "https://images.unsplash.com/photo-1504700610630-ac6aba3536d3?w=400&h=400&fit=crop&q=80" },
  { id: "k5", title: "Jesus me ama", duration: "1:42", cover: "https://images.unsplash.com/photo-1490718720478-364a07a997cd?w=400&h=400&fit=crop&q=80" },
  { id: "k6", title: "O bom samaritano", duration: "2:55", cover: "https://images.unsplash.com/photo-1502136969935-8d8eef54d77b?w=400&h=400&fit=crop&q=80" },
];

export type Animacao = {
  id: string;
  title: string;
  duration: string;
  thumb: string;
  youtubeId: string;
};

export const ANIMACOES: Animacao[] = [
  { id: "a1", title: "Histórias da Bíblia — Daniel na cova", duration: "5:12", thumb: "https://images.unsplash.com/photo-1500964757637-c85e8a162699?w=600&h=400&fit=crop&q=80", youtubeId: "dQw4w9WgXcQ" },
  { id: "a2", title: "Aventuras do Davi", duration: "4:33", thumb: "https://images.unsplash.com/photo-1444664755791-eaccb59f5d4b?w=600&h=400&fit=crop&q=80", youtubeId: "dQw4w9WgXcQ" },
  { id: "a3", title: "Lições da floresta — A formiga sábia", duration: "3:48", thumb: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=600&h=400&fit=crop&q=80", youtubeId: "dQw4w9WgXcQ" },
  { id: "a4", title: "Jonas e a baleia", duration: "5:55", thumb: "https://images.unsplash.com/photo-1483004406427-6acb078d1f2d?w=600&h=400&fit=crop&q=80", youtubeId: "dQw4w9WgXcQ" },
  { id: "a5", title: "O bom pastor", duration: "4:21", thumb: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=600&h=400&fit=crop&q=80", youtubeId: "dQw4w9WgXcQ" },
  { id: "a6", title: "Os 10 mandamentos pra crianças", duration: "6:08", thumb: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600&h=400&fit=crop&q=80", youtubeId: "dQw4w9WgXcQ" },
];

export type HistoriaBiblica = {
  slug: string;
  title: string;
  emoji: string;
  cover: string;
  paginas: { texto: string; ilustracao: string }[];
};

export const HISTORIAS: HistoriaBiblica[] = [
  {
    slug: "davi-e-o-gigante",
    title: "Davi e o gigante",
    emoji: "🪨",
    cover: "https://images.unsplash.com/photo-1505934067-e0742fff8966?w=800&h=600&fit=crop&q=80",
    paginas: [
      {
        texto: "Davi era um menino pequenino. Cuidava das ovelhas do pai num campo verde, longe do barulho.",
        ilustracao: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=900&h=600&fit=crop&q=80",
      },
      {
        texto: "Um dia, um gigante chamado Golias começou a assustar o povo. Ele era enorme — três vezes maior que qualquer homem!",
        ilustracao: "https://images.unsplash.com/photo-1542596594-649edbc13630?w=900&h=600&fit=crop&q=80",
      },
      {
        texto: "Mas Davi não tinha medo. Ele sabia que Deus estava com ele. Pegou cinco pedrinhas e a sua funda — e disse: 'Eu vou enfrentar o gigante!'",
        ilustracao: "https://images.unsplash.com/photo-1505934067-e0742fff8966?w=900&h=600&fit=crop&q=80",
      },
      {
        texto: "Com uma única pedra, no nome do Senhor, Davi venceu o gigante! Toda a multidão comemorou — e aprendeu que com Deus, ninguém é pequeno demais.",
        ilustracao: "https://images.unsplash.com/photo-1444664755791-eaccb59f5d4b?w=900&h=600&fit=crop&q=80",
      },
    ],
  },
  {
    slug: "noe-e-a-arca",
    title: "Noé e a Arca",
    emoji: "🌈",
    cover: "https://images.unsplash.com/photo-1504700610630-ac6aba3536d3?w=800&h=600&fit=crop&q=80",
    paginas: [
      { texto: "Noé era um homem que amava muito a Deus. Mas o mundo ao redor dele tinha esquecido de fazer o bem.", ilustracao: "https://images.unsplash.com/photo-1471520201477-47a62a269a87?w=900&h=600&fit=crop&q=80" },
      { texto: "Deus pediu pra Noé construir uma arca enorme — um barco grande, grande, grande! E Noé obedeceu.", ilustracao: "https://images.unsplash.com/photo-1504700610630-ac6aba3536d3?w=900&h=600&fit=crop&q=80" },
      { texto: "Noé colocou animais de todo tipo: dois a dois, machos e fêmeas, do menorzinho ao maiorzão.", ilustracao: "https://images.unsplash.com/photo-1444930694458-01babe71870e?w=900&h=600&fit=crop&q=80" },
      { texto: "Choveu por 40 dias e 40 noites! Mas a arca de Noé flutuou e protegeu todo mundo. No fim, Deus pintou o primeiro arco-íris no céu.", ilustracao: "https://images.unsplash.com/photo-1525199206308-e3a07a8a6a09?w=900&h=600&fit=crop&q=80" },
    ],
  },
  {
    slug: "jesus-acolhe-as-criancas",
    title: "Jesus acolhe as crianças",
    emoji: "💛",
    cover: "https://images.unsplash.com/photo-1490718720478-364a07a997cd?w=800&h=600&fit=crop&q=80",
    paginas: [
      { texto: "Um dia, muitas mães levaram seus filhos pra Jesus poder abençoar.", ilustracao: "https://images.unsplash.com/photo-1490718720478-364a07a997cd?w=900&h=600&fit=crop&q=80" },
      { texto: "Os discípulos ficaram bravos: 'Não atrapalhem, ele tá ocupado!' Mas Jesus disse: 'Deixem as crianças virem a mim!'", ilustracao: "https://images.unsplash.com/photo-1444331224755-3aa4c5b06c0d?w=900&h=600&fit=crop&q=80" },
      { texto: "Jesus pegou cada criança no colo e as abençoou. Ele disse: 'O Reino do Céu é de quem tem coração de criança.'", ilustracao: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=900&h=600&fit=crop&q=80" },
    ],
  },
];

export function getHistoria(slug: string) {
  return HISTORIAS.find((h) => h.slug === slug);
}

export const ANIVERSARIANTES = [
  { nome: "Sofia", idade: 5, dia: "12" },
  { nome: "Théo", idade: 7, dia: "15" },
  { nome: "Manu", idade: 4, dia: "20" },
  { nome: "Davi", idade: 8, dia: "23" },
  { nome: "Helena", idade: 6, dia: "28" },
];
