import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ministérios — MI-KM",
  description:
    "Conheça os ministérios do MI-KM: Ziv, Dança, Kar't, Karisma e Crianças.",
};

type Ministry = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  accent: "blue" | "red" | "blueDark";
  Icon: () => JSX.Element;
};

const MINISTRIES: Ministry[] = [
  {
    slug: "ziv",
    name: "Ziv",
    tagline: "A banda da igreja",
    description:
      "Música como linguagem do céu. O Ziv conduz a igreja em adoração nos cultos, eventos e gravações — um time de músicos, vocalistas e técnicos comprometidos com excelência e espírito.",
    accent: "blue",
    Icon: () => (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    ),
  },
  {
    slug: "danca",
    name: "Ministério de Dança",
    tagline: "Adoração em movimento",
    description:
      "Corpos rendidos como expressão de louvor. Coreografias, ensaios e apresentações que pregam o evangelho através da arte do movimento.",
    accent: "blueDark",
    Icon: () => (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="4" r="2" />
        <path d="M15 22l-3-7-3 7" />
        <path d="M9 11l3-5 3 5" />
        <path d="M5 9l4 2" />
        <path d="M19 9l-4 2" />
      </svg>
    ),
  },
  {
    slug: "karth",
    name: "Kar't",
    tagline: "Teatro com propósito",
    description:
      "Cenas que tocam onde palavras nem sempre alcançam. O Kar't usa o teatro como ferramenta de evangelismo, ensino e expressão criativa da fé.",
    accent: "red",
    Icon: () => (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 7s2-2 5-2 5 2 5 2v6a4 4 0 0 1-8 0V7z" />
        <path d="M11 9s2-2 5-2 5 2 5 2v6a4 4 0 0 1-8 0" />
      </svg>
    ),
  },
  {
    slug: "karisma",
    name: "Karisma",
    tagline: "Mãos que servem",
    description:
      "O braço social da Kerigma. Levamos comida, agasalho, cuidado e a dignidade do evangelho a quem mais precisa — porque amar o próximo é amar a Deus.",
    accent: "red",
    Icon: () => (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    slug: "criancas",
    name: "Ministério de Crianças",
    tagline: "Para os pequeninos",
    description:
      "Plantando a semente da fé desde cedo. Aulas dinâmicas, histórias bíblicas, música e brincadeiras — um espaço seguro e alegre onde as crianças encontram Jesus.",
    accent: "blue",
    Icon: () => (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
      </svg>
    ),
  },
];

const accentMap = {
  blue: {
    badge: "bg-kerigma-sky text-kerigma-blueDark",
    icon: "bg-kerigma-sky text-kerigma-blueDark",
    border: "border-kerigma-skyDark/70",
    bar: "from-kerigma-blue to-kerigma-blueDark",
  },
  blueDark: {
    badge: "bg-kerigma-blueDark/10 text-kerigma-blueDark",
    icon: "bg-kerigma-blueDark text-white",
    border: "border-kerigma-blueDark/30",
    bar: "from-kerigma-blueDark to-kerigma-ink",
  },
  red: {
    badge: "bg-kerigma-red/10 text-kerigma-red",
    icon: "bg-kerigma-red text-white",
    border: "border-kerigma-red/30",
    bar: "from-kerigma-red to-kerigma-redDark",
  },
};

export default function MinisteriosPage() {
  return (
    <>
      {/* Header da página */}
      <section className="bg-hero-gradient">
        <div className="absolute inset-x-0 top-16 h-72 kerigma-bg-grid opacity-50 -z-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
            Quem faz acontecer
          </p>
          <h1 className="mt-3 text-4xl md:text-5xl font-semibold text-kerigma-ink max-w-3xl leading-tight">
            Nossos ministérios
          </h1>
          <p className="mt-4 text-lg text-kerigma-muted max-w-2xl">
            Cada ministério é uma porta de entrada para servir, crescer e fazer
            diferença. Encontre o seu lugar.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-10 md:-mt-14 relative z-10">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {MINISTRIES.map((m) => {
            const a = accentMap[m.accent];
            return (
              <article
                key={m.slug}
                className={`group relative overflow-hidden rounded-3xl bg-white border ${a.border} shadow-soft hover:shadow-glow transition`}
              >
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${a.bar}`} />
                <div className="p-7">
                  <div className="flex items-center gap-4">
                    <span className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${a.icon}`}>
                      <m.Icon />
                    </span>
                    <div>
                      <span className={`inline-flex items-center rounded-full ${a.badge} text-[10px] font-semibold px-2.5 py-1 uppercase tracking-wider`}>
                        {m.tagline}
                      </span>
                      <h2 className="mt-1 text-2xl font-semibold text-kerigma-ink">
                        {m.name}
                      </h2>
                    </div>
                  </div>
                  <p className="mt-5 text-kerigma-muted leading-relaxed">
                    {m.description}
                  </p>
                  <div className="mt-6 flex items-center justify-between">
                    <Link
                      href={`/ministerios/${m.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-kerigma-blueDark hover:text-kerigma-blue"
                    >
                      Conhecer →
                    </Link>
                    <Link
                      href="/contato"
                      className="inline-flex items-center gap-1 text-xs text-kerigma-muted hover:text-kerigma-blueDark"
                    >
                      Falar conosco
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="rounded-3xl border border-kerigma-skyDark/60 bg-card-blue p-10 md:p-14 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-kerigma-ink">
            Você foi feito para servir
          </h2>
          <p className="mt-3 text-kerigma-muted max-w-2xl mx-auto">
            Não importa sua idade, talento ou tempo disponível — há um lugar pra
            você. Venha conversar com a gente e descubra como começar.
          </p>
          <Link
            href="/contato"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-kerigma-red text-white text-sm font-semibold px-6 py-3 shadow-soft hover:bg-kerigma-redDark transition"
          >
            Quero servir
          </Link>
        </div>
      </section>
    </>
  );
}
