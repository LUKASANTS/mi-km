import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import RadioPlayer from "@/components/RadioPlayer";

export const metadata: Metadata = {
  title: "Rádio Kerigma — MI-KM",
  description:
    "A trilha sonora da sua fé, 24h por dia. Louvor, palavra e comunhão sem parar.",
};

const PROGRAMACAO = [
  {
    time: "06h — 09h",
    name: "Acordando com Deus",
    description: "Comece o dia com louvor suave e versículos pra meditar.",
  },
  {
    time: "09h — 12h",
    name: "Manhã de Adoração",
    description: "O melhor da música cristã contemporânea brasileira.",
  },
  {
    time: "12h — 13h",
    name: "Palavra Viva",
    description: "Pregação curta pro almoço — mensagem direta e prática.",
  },
  {
    time: "13h — 18h",
    name: "Tarde Kerigma",
    description: "Mix de louvor, depoimentos e bate-papo com a igreja.",
  },
  {
    time: "19h — 21h",
    name: "Louvor & Adoração",
    description: "Duas horas de música ungida pra fechar o dia.",
  },
  {
    time: "21h — 23h",
    name: "Estudo Bíblico no Ar",
    description: "Reprises das pregações dos cultos da semana.",
  },
  {
    time: "03h — 05h",
    name: "Madrugada de Oração",
    description: "Intercessores ao vivo pela igreja, pela cidade e pelo mundo.",
  },
];

export default function RadioPage() {
  return (
    <>
      <PageHero
        variant="dark"
        eyebrow="Ao vivo"
        title="Rádio Kerigma"
        description="Onde quer que você esteja — adoração, palavra e comunhão 24 horas por dia."
      />

      {/* Player */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
        <RadioPlayer />
      </section>

      {/* Programação */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
            Programação
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-kerigma-ink">
            O que toca quando
          </h2>
          <p className="mt-3 text-kerigma-muted">
            Sintoniza no horário que mais combina com você.
          </p>
        </div>

        <ul className="mt-10 grid gap-3 md:grid-cols-2">
          {PROGRAMACAO.map((p, i) => (
            <li
              key={i}
              className="flex items-start gap-4 rounded-2xl bg-white border border-kerigma-skyDark/60 p-5 hover:shadow-soft transition"
            >
              <span className="shrink-0 inline-flex items-center justify-center rounded-xl bg-kerigma-sky text-kerigma-blueDark font-semibold text-xs px-3 py-2 min-w-[88px] text-center">
                {p.time}
              </span>
              <div>
                <h3 className="font-semibold text-kerigma-ink">{p.name}</h3>
                <p className="mt-1 text-sm text-kerigma-muted">{p.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Sobre a Rádio */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
              Sobre a Rádio
            </p>
            <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-kerigma-ink">
              Uma rádio que pastoreia
            </h2>
            <p className="mt-4 text-kerigma-muted">
              A Rádio Kerigma é o braço de comunicação do Ministério Internacional
              Kerigma. Mais que um streaming de música, é um pastor digital — pra
              quem dirige cedo, pra quem trabalha ouvindo, pra quem perdeu o sono.
            </p>
            <p className="mt-3 text-kerigma-muted">
              Tudo o que você ouve foi escolhido com carinho pra te conectar com
              Deus em qualquer momento do dia.
            </p>
          </div>
          <div className="relative h-64 md:h-80 rounded-3xl overflow-hidden shadow-soft">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1485579149621-3123dd979885?w=1200&h=800&fit=crop&q=80"
              alt="Estúdio de rádio"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* Ações */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="rounded-3xl border border-kerigma-skyDark/60 bg-card-blue p-7 text-center">
          <h3 className="text-2xl font-semibold text-kerigma-ink">
            Leve a Kerigma com você
          </h3>
          <p className="mt-2 text-kerigma-muted text-sm">
            Em breve disponível também nas plataformas de streaming.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 justify-center">
            <button
              type="button"
              disabled
              className="inline-flex items-center gap-2 rounded-full bg-white border border-kerigma-skyDark text-kerigma-blueDark text-sm font-semibold px-5 py-2.5 opacity-70 cursor-not-allowed"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
              Spotify (em breve)
            </button>
            <button
              type="button"
              disabled
              className="inline-flex items-center gap-2 rounded-full bg-white border border-kerigma-skyDark text-kerigma-blueDark text-sm font-semibold px-5 py-2.5 opacity-70 cursor-not-allowed"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
              Compartilhar
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
