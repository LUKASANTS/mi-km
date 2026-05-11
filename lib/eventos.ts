export type EventoTipo =
  | "retiro"
  | "conferencia"
  | "treinamento"
  | "encontro"
  | "infantil";

export type Evento = {
  slug: string;
  name: string;
  tipo: EventoTipo;
  startsAt: string; // ISO
  endsAt?: string;
  durationLabel: string;
  shortDescription: string;
  longDescription: string;
  cover: string;
  vagas: { total: number; ocupadas: number };
  preco?: { valor: number; condicoes?: string };
  local: string;
  programacao?: { dia: string; itens: string[] }[];
  galeria?: string[];
  depoimentos?: { autor: string; texto: string }[];
  faq?: { q: string; a: string }[];
};

export const EVENTOS: Evento[] = [
  {
    slug: "recriar-2027",
    name: "Recriar 2027",
    tipo: "retiro",
    startsAt: "2027-02-12T18:00:00-03:00",
    endsAt: "2027-02-15T16:00:00-03:00",
    durationLabel: "4 dias",
    shortDescription:
      "O retiro do Carnaval da Kerigma. Quatro dias de comunhão, palavra e renovação.",
    longDescription:
      "Recriar é mais que um retiro — é uma pausa intencional pra recomeçar o ano com o coração no lugar certo. Quatro dias num lugar especial, com hospedagem inclusa, alimentação completa, momentos profundos de adoração com a banda Ziv, palavra ministrada por pastores convidados, oficinas práticas de vida cristã, comunhão e descanso.",
    cover:
      "https://images.unsplash.com/photo-1496545672447-f699b503d270?w=1600&h=900&fit=crop&q=80",
    vagas: { total: 150, ocupadas: 127 },
    preco: { valor: 690, condicoes: "À vista no PIX ou em até 3x no cartão" },
    local: "Sítio Recanto da Paz — Cidade/UF (a confirmar)",
    programacao: [
      { dia: "Quinta — chegada", itens: ["18h Recepção", "20h Jantar", "21h Culto de abertura"] },
      { dia: "Sexta", itens: ["7h Devocional", "9h Palavra 1", "12h Almoço", "15h Oficinas", "19h Jantar", "20h Culto de adoração"] },
      { dia: "Sábado", itens: ["7h Devocional", "9h Palavra 2", "12h Almoço", "15h Tempo livre / Lazer", "19h Jantar", "20h Noite de fogueira + ministração"] },
      { dia: "Domingo — encerramento", itens: ["8h Café", "9h Culto de envio", "12h Almoço", "16h Encerramento e retorno"] },
    ],
    galeria: [
      "https://images.unsplash.com/photo-1516997121675-4c2d1684aa3e?w=900&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1469571486292-b53601020a8b?w=900&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1530023367847-a683933f4172?w=900&h=600&fit=crop&q=80",
    ],
    depoimentos: [
      { autor: "Carla, 32", texto: "Saí do Recriar uma pessoa diferente. Encontrei propósito num momento que eu tava perdida." },
      { autor: "Marcelo, 28", texto: "Foi o primeiro retiro da minha vida. Não esperava, mas Deus me encontrou em cheio." },
      { autor: "Pra. Joana", texto: "Levo minha família todo ano. Não tem como não voltar transformado." },
    ],
    faq: [
      { q: "Posso levar criança?", a: "Sim — temos programação infantil paralela todos os dias." },
      { q: "Quanto custa?", a: "R$ 690 por pessoa — inclui hospedagem, todas as refeições e material." },
      { q: "Como faço o pagamento?", a: "PIX à vista ou cartão em até 3x. O link de pagamento vem no e-mail de confirmação." },
      { q: "E se eu desistir?", a: "Reembolso de 100% até 30 dias antes; 50% até 15 dias antes; sem reembolso depois." },
      { q: "Tem transporte?", a: "Sim — fretamos ônibus saindo da igreja por R$ 80 ida e volta. Marcar no momento da inscrição." },
    ],
  },
  {
    slug: "encontro-com-deus",
    name: "Encontro com Deus",
    tipo: "retiro",
    startsAt: "2026-08-22T18:00:00-03:00",
    endsAt: "2026-08-24T18:00:00-03:00",
    durationLabel: "3 dias",
    shortDescription:
      "Três dias que podem mudar sua história. Vivência espiritual intensa, libertação e cura interior.",
    longDescription:
      "Encontro com Deus é um divisor de águas. Três dias de imersão pra você se desconectar do mundo e se conectar com o Pai. Vivência espiritual intensa, ministração pessoal, libertação, cura interior — tudo num ambiente seguro, conduzido pela equipe pastoral. Vai pra Deus, volta diferente.",
    cover:
      "https://images.unsplash.com/photo-1519491050282-7ceaee2a4cee?w=1600&h=900&fit=crop&q=80",
    vagas: { total: 80, ocupadas: 71 },
    preco: { valor: 480, condicoes: "À vista no PIX ou em até 2x no cartão" },
    local: "Casa de Retiros Vale da Bênção — Cidade/UF",
    programacao: [
      { dia: "Sexta — chegada", itens: ["18h Recepção", "19h Jantar", "20h Culto de abertura — preparação"] },
      { dia: "Sábado", itens: ["7h Devocional", "9h Sessão 1: Identidade", "12h Almoço", "15h Sessão 2: Libertação", "19h Jantar", "20h30 Sessão 3: Encontro pessoal"] },
      { dia: "Domingo — envio", itens: ["7h Devocional", "9h Sessão 4: Cura interior", "12h Almoço", "14h Culto de selamento e envio", "18h Encerramento"] },
    ],
    galeria: [
      "https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=900&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=900&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=900&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=900&h=600&fit=crop&q=80",
    ],
    depoimentos: [
      { autor: "Maria, 34", texto: "Vi Deus face a face e minha vida foi mudada." },
      { autor: "Roberto, 45", texto: "Anos carregando coisas que eu nem sabia que tava carregando. Saí leve." },
      { autor: "Júlia, 22", texto: "Fui sem fé. Voltei com Cristo." },
    ],
    faq: [
      { q: "É só pra membros?", a: "Não — é aberto pra qualquer pessoa que queira ter um encontro pessoal com Deus." },
      { q: "Preciso levar algo específico?", a: "Bíblia, caderno de anotações, roupas confortáveis e abertura de coração." },
      { q: "Tem ministração de cura?", a: "Sim — momentos específicos pra ministração pessoal com a equipe pastoral." },
    ],
  },
  {
    slug: "conferencia-jovens",
    name: "Conferência de Jovens — Movimento Kerigma",
    tipo: "conferencia",
    startsAt: "2026-08-08T19:00:00-03:00",
    endsAt: "2026-08-10T22:00:00-03:00",
    durationLabel: "3 dias",
    shortDescription:
      "Três dias de imersão pra galera nova. Adoração ao vivo com bandas convidadas e palavra inspirada.",
    longDescription:
      "Movimento Kerigma é a conferência anual de jovens da igreja. Três noites de adoração intensa com bandas convidadas, mensagens diretas pra geração que vive entre a fé e o mundo, e momentos pra construir amizades reais.",
    cover:
      "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=1600&h=900&fit=crop&q=80",
    vagas: { total: 500, ocupadas: 312 },
    preco: { valor: 120 },
    local: "Templo principal MI-KM",
    galeria: [
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=900&h=600&fit=crop&q=80",
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=900&h=600&fit=crop&q=80",
    ],
    depoimentos: [
      { autor: "Pedro, 19", texto: "Conheci minha melhor amiga aqui. E voltei a orar todo dia." },
    ],
    faq: [
      { q: "Tem que ter idade?", a: "Foco é 15-30 anos, mas qualquer um é bem-vindo." },
      { q: "Inclui alimentação?", a: "Inclui lanche entre os blocos. Almoço/jantar é por conta." },
    ],
  },
  {
    slug: "acampamento-infantil",
    name: "Acampamento Infantil — Férias com Deus",
    tipo: "infantil",
    startsAt: "2026-07-21T08:00:00-03:00",
    endsAt: "2026-07-25T17:00:00-03:00",
    durationLabel: "5 dias",
    shortDescription:
      "Semana de férias inesquecível pros pequenos — atividades, histórias bíblicas, jogos.",
    longDescription:
      "Cinco dias incríveis pros nossos pequenos curtirem as férias com propósito. Atividades ao ar livre, histórias bíblicas dramatizadas, jogos cooperativos, oficinas, lanches e muito amor da nossa equipe treinada.",
    cover:
      "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=1600&h=900&fit=crop&q=80",
    vagas: { total: 60, ocupadas: 38 },
    preco: { valor: 280, condicoes: "Inclui lanches e material" },
    local: "Sede MI-KM (não tem pernoite — só durante o dia)",
    faq: [
      { q: "Idade?", a: "5 a 11 anos." },
      { q: "Tem pernoite?", a: "Não, só durante o dia (8h-17h). É no formato day camp." },
    ],
  },
  {
    slug: "casais-em-conexao",
    name: "Casais em Conexão",
    tipo: "encontro",
    startsAt: "2026-06-21T19:00:00-03:00",
    endsAt: "2026-06-21T23:00:00-03:00",
    durationLabel: "Uma noite",
    shortDescription:
      "Encontro mensal pra casais — palavra ministrada + jantar à luz de velas.",
    longDescription:
      "Uma noite por mês dedicada aos casais. Palavra ministrada com tema relevante pro casamento cristão, seguida de um jantar à luz de velas no salão. Ambiente intencional pra investir na sua relação.",
    cover:
      "https://images.unsplash.com/photo-1529636798458-92182e662485?w=1600&h=900&fit=crop&q=80",
    vagas: { total: 40, ocupadas: 24 },
    preco: { valor: 90, condicoes: "Por casal — inclui jantar completo" },
    local: "Salão MI-KM",
    faq: [
      { q: "Tem berçário?", a: "Sim — temos espaço infantil supervisionado durante o evento." },
    ],
  },
  {
    slug: "jornada-discipulado",
    name: "Jornada de Discipulado",
    tipo: "treinamento",
    startsAt: "2026-09-06T09:00:00-03:00",
    endsAt: "2027-01-24T12:00:00-03:00",
    durationLabel: "Quadrimestre",
    shortDescription:
      "Quadrimestre de formação intensiva pra novos membros e quem quer crescer.",
    longDescription:
      "Quatro meses de aulas semanais cobrindo os fundamentos da fé, a Bíblia, a vida cristã prática, ministério e propósito. Pra quem quer sair do leite e entrar no alimento sólido. Inclui material físico, encontros presenciais e mentoria com líderes.",
    cover:
      "https://images.unsplash.com/photo-1519452575417-564c1401ecc0?w=1600&h=900&fit=crop&q=80",
    vagas: { total: 30, ocupadas: 18 },
    preco: { valor: 240, condicoes: "Pode parcelar em 4x — R$ 60/mês" },
    local: "Sede MI-KM — sala de discipulado",
    faq: [
      { q: "Precisa estar há quanto tempo na igreja?", a: "Não tem requisito mínimo. Recém-convertidos são especialmente bem-vindos." },
    ],
  },
];

export function getEvento(slug: string) {
  return EVENTOS.find((e) => e.slug === slug);
}

export function fmtDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function fmtDateShort(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
}

export const TIPO_LABELS: Record<EventoTipo, string> = {
  retiro: "Retiro",
  conferencia: "Conferência",
  treinamento: "Treinamento",
  encontro: "Encontro",
  infantil: "Infantil",
};
