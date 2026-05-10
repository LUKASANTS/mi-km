export type Devocional = {
  slug: string;
  date: string;
  title: string;
  versiculo: string;
  versiculoRef: string;
  preview: string;
  content: string[];
  prayer: string;
  cover?: string;
};

export const DEVOCIONAIS: Devocional[] = [
  {
    slug: "esperanca-que-renova",
    date: "10 de maio de 2026",
    title: "Esperança que renova",
    versiculo:
      "Espera no Senhor, anima-te, e ele fortalecerá o teu coração; espera, pois, no Senhor.",
    versiculoRef: "Salmos 27:14",
    preview:
      "Há momentos em que a fé caminha em silêncio — mas é justamente ali que Deus opera.",
    content: [
      "Há momentos em que a fé caminha em silêncio. Você ora, espera, e parece que nada acontece. O céu fica calado, a circunstância não muda, e o coração começa a se cansar. Mas é exatamente nesse silêncio que algo profundo está sendo construído.",
      "Esperar em Deus não é ficar parado — é confiar enquanto se caminha. É continuar trabalhando, amando, servindo, mesmo sem ver o resultado. Porque a esperança que vem do alto não decepciona; ela molda o caráter, fortalece a fé e prepara o coração pra receber o que está por vir.",
      "Hoje, se você sente que o cansaço bateu, lembre-se: Deus está atento. Ele vê cada lágrima, cada oração, cada passo de fé. Sua resposta vem no tempo certo — e quando vem, vale cada espera.",
    ],
    prayer:
      "Senhor, renova hoje minha esperança. Quando tudo parecer demorar, lembra-me de que Tu estás trabalhando nos bastidores. Em nome de Jesus, amém.",
    cover:
      "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=1200&h=600&fit=crop&q=80",
  },
  {
    slug: "gratidao-muda-tudo",
    date: "9 de maio de 2026",
    title: "Gratidão muda tudo",
    versiculo: "Em tudo dai graças, porque esta é a vontade de Deus em Cristo Jesus para convosco.",
    versiculoRef: "1 Tessalonicenses 5:18",
    preview:
      "Não é a circunstância que muda primeiro — é o coração que aprende a agradecer.",
    content: [
      "A gente costuma esperar a vida melhorar pra começar a agradecer. Mas a Bíblia inverte essa ordem: agradeça primeiro, e veja a vida ganhar outra cor.",
      "Gratidão não é negar o que tá difícil. É reconhecer que, mesmo no meio do caos, ainda existe pão na mesa, ar nos pulmões e amor por perto. É lembrar que Deus não largou da sua mão.",
      "Comece o dia listando três coisas pelas quais você é grato. Pequenas coisas. Vai ver como o coração fica mais leve — e como Deus parece mais perto.",
    ],
    prayer:
      "Pai, perdoa minha tendência de reclamar antes de agradecer. Hoje quero começar diferente — obrigado por tudo o que Tu já fizeste e ainda fará. Amém.",
    cover:
      "https://images.unsplash.com/photo-1490127252417-7c393f993ee4?w=1200&h=600&fit=crop&q=80",
  },
  {
    slug: "sua-historia-tem-proposito",
    date: "8 de maio de 2026",
    title: "Sua história tem propósito",
    versiculo:
      "Porque sou eu que conheço os planos que tenho para vocês, planos de fazê-los prosperar e não de causar dano, planos de dar a vocês esperança e um futuro.",
    versiculoRef: "Jeremias 29:11",
    preview:
      "Nada na sua história foi por acaso. Tudo foi conhecido por Deus antes de existir.",
    content: [
      "Tem dias que a gente olha pra trás e não entende metade do que viveu. As escolhas, as perdas, as portas fechadas. Mas Deus enxerga o tecido inteiro — e não desperdiça nem um fio.",
      "Cada cicatriz tem uso. Cada espera tem sentido. Cada porta que fechou foi pra você não bater a cabeça onde Ele já sabia que doeria.",
      "Hoje, levanta a cabeça. O Deus que escreveu o começo da sua história também escreve o final. E o final é bom — porque quem segura a caneta é Ele.",
    ],
    prayer:
      "Senhor, te entrego cada parte da minha história — o que eu entendo e o que ainda dói. Confio que Tu sabes o que fazes. Em Jesus, amém.",
    cover:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&h=600&fit=crop&q=80",
  },
  {
    slug: "perdoar-liberta",
    date: "7 de maio de 2026",
    title: "Perdoar liberta",
    versiculo:
      "Pois, se perdoardes aos homens as suas ofensas, também vosso Pai celestial vos perdoará.",
    versiculoRef: "Mateus 6:14",
    preview:
      "O perdão não é pra quem te feriu — é pra você não carregar mais aquele peso.",
    content: [
      "Perdoar é uma das ordens mais difíceis de Jesus. Não porque o outro mereça — muitas vezes não merece — mas porque o coração resiste a soltar.",
      "Mas guardar mágoa é como beber veneno esperando o outro morrer. O único que adoece é você. O perdão, na verdade, é um presente que você dá pra si mesmo: liberdade.",
      "Não significa fingir que não doeu. Não significa voltar a confiar como antes. Significa entregar a Deus o que você não consegue resolver — e seguir leve.",
    ],
    prayer:
      "Pai, me ajuda a perdoar. Não com força minha, mas com a Tua. Cura o que dói e me liberta. Em nome de Jesus, amém.",
    cover:
      "https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=1200&h=600&fit=crop&q=80",
  },
  {
    slug: "quando-a-fe-e-silenciosa",
    date: "6 de maio de 2026",
    title: "Quando a fé é silenciosa",
    versiculo:
      "Ora, a fé é a certeza daquilo que esperamos e a prova das coisas que não vemos.",
    versiculoRef: "Hebreus 11:1",
    preview:
      "Fé não é sentir Deus o tempo todo — é confiar Nele mesmo quando você não sente nada.",
    content: [
      "Tem épocas em que a oração parece bater no teto. Em que você lê a Bíblia e nada acende. Em que o louvor não emociona. E você se pergunta: cadê Deus?",
      "Ele não foi embora. A fé tem estações — e nas estações silenciosas, Ele está te ensinando a confiar não no sentimento, mas Nele mesmo. É ali que a fé amadurece de verdade.",
      "Continue. Continue orando, continue lendo, continue indo aos cultos. Não pelo que você sente, mas por quem Ele é. O calor volta. A presença se manifesta. E quando voltar, sua fé vai estar mais forte do que antes.",
    ],
    prayer:
      "Senhor, mesmo quando eu não sentir, eu creio. Mesmo quando não enxergar, eu confio. Tu és fiel. Em Jesus, amém.",
    cover:
      "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=1200&h=600&fit=crop&q=80",
  },
  {
    slug: "coragem-do-senhor",
    date: "5 de maio de 2026",
    title: "A coragem que vem do Senhor",
    versiculo:
      "Não fui eu que ordenei a você? Seja forte e corajoso! Não se apavore nem desanime, pois o Senhor, o seu Deus, estará com você por onde você andar.",
    versiculoRef: "Josué 1:9",
    preview:
      "Coragem não é ausência de medo. É continuar mesmo com o medo presente — sabendo Quem te acompanha.",
    content: [
      "Josué tinha motivos pra ter medo. Ia substituir Moisés, atravessar um rio, conquistar terras hostis. E Deus, em vez de tirar o medo, deu a ele uma promessa: 'Eu estarei contigo.'",
      "É essa a coragem cristã. Não a que ignora o perigo, mas a que olha pro perigo e diz: 'Deus está comigo.' Você não precisa ser corajoso sozinho — você precisa lembrar Quem caminha do seu lado.",
      "Hoje, encare o que precisa encarar. A conversa difícil, a decisão pendente, o passo de fé. Vai com Deus — e Ele vai com você.",
    ],
    prayer:
      "Senhor, me dá coragem do alto. Quando o medo bater, lembra-me que Tu estás comigo. Em nome de Jesus, amém.",
  },
  {
    slug: "descanso-pra-alma-cansada",
    date: "4 de maio de 2026",
    title: "Descanso pra alma cansada",
    versiculo:
      "Venham a mim, todos os que estão cansados e sobrecarregados, e eu lhes darei descanso.",
    versiculoRef: "Mateus 11:28",
    preview:
      "Existe um cansaço que sono não cura. Esse só Jesus dá descanso.",
    content: [
      "Tem cansaço que dorme e passa. E tem cansaço que mora na alma — o de carregar coisas que não eram pra você carregar.",
      "Jesus chama justamente esse cansado. Não te exige nada antes — só te chama. Pra perto. Pra entregar o peso. Pra respirar.",
      "Hoje, se você tá com a alma pesada, pare. Vai pra perto Dele. Conta tudo. Ele não tá com pressa, e tem ombro de sobra.",
    ],
    prayer:
      "Jesus, eu venho. Tô cansado. Tira de mim o que não é meu pra carregar. Me dá Teu descanso. Amém.",
  },
  {
    slug: "amor-que-cobre-tudo",
    date: "3 de maio de 2026",
    title: "O amor que cobre tudo",
    versiculo:
      "O amor tudo sofre, tudo crê, tudo espera, tudo suporta.",
    versiculoRef: "1 Coríntios 13:7",
    preview:
      "Amar do jeito de Deus é decisão antes de ser sentimento — e é a coisa mais transformadora do mundo.",
    content: [
      "O amor que Paulo descreve em Coríntios não é o amor das músicas. É um amor de escolha. Um amor que continua mesmo quando o outro não merece, mesmo quando dá trabalho, mesmo quando seria mais fácil desistir.",
      "É esse amor que Deus tem por você. E é esse amor que Ele te chama a viver — com seu cônjuge, seus filhos, seus colegas, com quem te machucou.",
      "Não dá pra amar assim sozinho. Mas dá pra amar assim com Ele. Peça hoje pra Deus encher seu coração desse amor — e veja o que muda na sua casa, no seu trabalho, nas suas relações.",
    ],
    prayer:
      "Pai, me ensina a amar como Tu amas. Quando faltar paciência, me dá a Tua. Quando faltar perdão, me dá o Teu. Em Jesus, amém.",
  },
];

export function getDevocional(slug: string): Devocional | undefined {
  return DEVOCIONAIS.find((d) => d.slug === slug);
}
