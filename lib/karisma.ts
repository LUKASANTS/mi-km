export type Movimento = {
  slug: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  cover: string;
  frequency: string;
  beneficiarios: string;
  comoParticipar: string[];
};

export const MOVIMENTOS: Movimento[] = [
  {
    slug: "sopa-do-bem",
    name: "Sopa do Bem",
    shortDescription:
      "Distribuição mensal de sopa, pão e palavra pra quem dorme nas ruas.",
    longDescription:
      "Toda primeira sexta-feira do mês saímos em duplas pelas ruas do centro com sopa quente, pão fresco e oração. Mais que comida — atenção, escuta e dignidade.",
    cover:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1200&h=800&fit=crop&q=80",
    frequency: "Mensal — 1ª sexta",
    beneficiarios: "~80 pessoas em situação de rua / mês",
    comoParticipar: [
      "Doar ingredientes (legumes, pão, leite)",
      "Servir como voluntário na cozinha (5h)",
      "Sair em campo com a equipe",
    ],
  },
  {
    slug: "adote-uma-familia",
    name: "Adote uma Família",
    shortDescription:
      "Apadrinhamento mensal de famílias da comunidade carente próxima.",
    longDescription:
      "Cada padrinho contribui mensalmente com a cesta básica e o aluguel parcial de uma família cadastrada. Acompanhamento pastoral e visitas mensais incluídos. Não é caridade — é vínculo.",
    cover:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1200&h=800&fit=crop&q=80",
    frequency: "Mensal — contínuo",
    beneficiarios: "12 famílias apadrinhadas hoje",
    comoParticipar: [
      "Apadrinhar (R$ 250/mês)",
      "Doar roupas, calçados, eletrodomésticos",
      "Visitar uma família com a equipe",
    ],
  },
  {
    slug: "natal-feliz",
    name: "Natal Feliz",
    shortDescription:
      "Campanha anual de presentes pra crianças da comunidade carente.",
    longDescription:
      "Em dezembro montamos uma 'fábrica de Natal' onde cada criança ganha um presente personalizado, jantar e a chance de conhecer Jesus por trás do menino. Em 2025 alcançamos 320 crianças.",
    cover:
      "https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?w=1200&h=800&fit=crop&q=80",
    frequency: "Anual — dezembro",
    beneficiarios: "+300 crianças por edição",
    comoParticipar: [
      "Adotar uma carta de criança",
      "Doar brinquedos novos",
      "Servir como elfo no dia",
    ],
  },
  {
    slug: "maes-da-kerigma",
    name: "Mães da Kerigma",
    shortDescription:
      "Apoio prático e emocional pra mães solo da comunidade.",
    longDescription:
      "Encontros quinzenais com palestras de psicólogos, advogados e nutricionistas voluntários. Rodas de conversa, oração e uma rede de apoio pra mães que carregam o mundo sozinhas.",
    cover:
      "https://images.unsplash.com/photo-1518398046578-8cca57782e17?w=1200&h=800&fit=crop&q=80",
    frequency: "Quinzenal — sábados",
    beneficiarios: "~40 mães participantes",
    comoParticipar: [
      "Voluntariar como babá durante os encontros",
      "Compartilhar uma habilidade (palestra/oficina)",
      "Doar enxoval, fórmula infantil, fraldas",
    ],
  },
  {
    slug: "bibliotecas-comunitarias",
    name: "Bibliotecas Comunitárias",
    shortDescription:
      "Levamos livros e contação de histórias pra escolas e CRAS da região.",
    longDescription:
      "Uma vez por mês visitamos uma escola pública com kit de livros (doados ou próprios) e fazemos contação de histórias com as crianças. Já implantamos 4 mini-bibliotecas permanentes.",
    cover:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&h=800&fit=crop&q=80",
    frequency: "Mensal — sábado de manhã",
    beneficiarios: "4 escolas atendidas",
    comoParticipar: [
      "Doar livros infantis novos ou usados em bom estado",
      "Ser contador/contadora de histórias",
      "Construir prateleiras (precisa de marceneiro)",
    ],
  },
  {
    slug: "mutirao",
    name: "Mutirão",
    shortDescription:
      "Reforma e pintura de casas de famílias em vulnerabilidade.",
    longDescription:
      "Sábados de muita tinta, suor e amizade. Selecionamos casas em risco e reformamos em equipe — telhado, pintura, hidráulica básica. Em 2025 reformamos 11 casas.",
    cover:
      "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=1200&h=800&fit=crop&q=80",
    frequency: "Mensal — sábado",
    beneficiarios: "11 casas reformadas em 2025",
    comoParticipar: [
      "Servir como mão-de-obra voluntária",
      "Doar materiais (tinta, ferramentas, telhas)",
      "Patrocinar uma reforma específica",
    ],
  },
];

export function getMovimento(slug: string) {
  return MOVIMENTOS.find((m) => m.slug === slug);
}

export type DonationFeedItem = {
  id: string;
  amount: number;
  who: string;
  ago: string;
};

export const SEED_DONATIONS: DonationFeedItem[] = [
  { id: "d1", amount: 50, who: "Anônimo", ago: "há 12min" },
  { id: "d2", amount: 100, who: "Anônimo", ago: "há 28min" },
  { id: "d3", amount: 25, who: "Anônimo", ago: "há 41min" },
  { id: "d4", amount: 250, who: "Família anônima", ago: "há 1h" },
  { id: "d5", amount: 75, who: "Anônimo", ago: "há 1h12min" },
  { id: "d6", amount: 30, who: "Anônimo", ago: "há 2h" },
  { id: "d7", amount: 500, who: "Anônimo", ago: "há 2h45min" },
  { id: "d8", amount: 60, who: "Anônimo", ago: "há 3h" },
  { id: "d9", amount: 150, who: "Anônimo", ago: "há 4h" },
  { id: "d10", amount: 40, who: "Anônimo", ago: "há 5h" },
];
