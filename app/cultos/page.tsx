import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Cultos — MI-KM",
  description:
    "Agenda semanal de cultos do Ministério Internacional Kerigma. Encontre seu lugar.",
};

const SCHEDULE = [
  {
    day: "Domingo",
    time: "10h",
    name: "Culto de Família",
    description:
      "Manhã pra toda a casa — palavra, louvor e ministração infantil simultânea.",
    accent: "blue" as const,
  },
  {
    day: "Domingo",
    time: "19h",
    name: "Culto de Celebração",
    description:
      "O culto principal da semana. Adoração com a banda Ziv e palavra ministrada.",
    accent: "red" as const,
  },
  {
    day: "Terça",
    time: "19h30",
    name: "Estudo Bíblico",
    description:
      "Mergulho na Palavra — estudo sequencial verso a verso, num clima de sala de aula.",
    accent: "blue" as const,
  },
  {
    day: "Quarta",
    time: "19h30",
    name: "Culto de Oração",
    description:
      "Noite dedicada à intercessão pela igreja, pela cidade e por cada vida.",
    accent: "blue" as const,
  },
  {
    day: "Sexta",
    time: "20h",
    name: "Encontro de Jovens",
    description:
      "Movimento Kerigma — louvor, mensagem e amizade pra galera nova.",
    accent: "red" as const,
  },
  {
    day: "Sábado",
    time: "19h",
    name: "Culto de Ensino",
    description:
      "Discipulado intencional com ministrações práticas pra vida cristã.",
    accent: "blue" as const,
  },
];

const EXPECT = [
  {
    title: "Recepção acolhedora",
    desc: "Nossa equipe vai te receber com sorriso, café e uma cadeira reservada.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    title: "Louvor com a banda Ziv",
    desc: "Tempo de adoração genuína, conduzido pela nossa banda.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    ),
  },
  {
    title: "Palavra inspirada",
    desc: "Mensagem bíblica clara e relevante pra sua semana.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
  {
    title: "Tempo de oração",
    desc: "Espaço pra ministração pessoal — vai pra casa carregado.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
];

export default function CultosPage() {
  return (
    <>
      <PageHero
        eyebrow="Agenda da semana"
        title="Encontre seu lugar no culto"
        description="Toda semana abrimos as portas pra quem quer adorar, aprender e se conectar."
      />

      {/* Agenda */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SCHEDULE.map((s, i) => (
            <article
              key={i}
              className="group relative rounded-2xl bg-white border border-kerigma-skyDark/60 p-5 shadow-soft hover:shadow-glow transition flex flex-col"
            >
              <div
                className={`absolute inset-x-0 top-0 h-1 rounded-t-2xl ${
                  s.accent === "red"
                    ? "bg-gradient-to-r from-kerigma-red to-kerigma-redDark"
                    : "bg-gradient-to-r from-kerigma-blue to-kerigma-blueDark"
                }`}
              />
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 ${
                    s.accent === "red"
                      ? "bg-kerigma-red/10 text-kerigma-red"
                      : "bg-kerigma-sky text-kerigma-blueDark"
                  }`}
                >
                  {s.day}
                </span>
                <span className="text-kerigma-muted">{s.time}</span>
              </div>
              <h3 className="mt-3 text-lg font-semibold text-kerigma-ink">
                {s.name}
              </h3>
              <p className="mt-1 text-sm text-kerigma-muted flex-1">
                {s.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Endereço + Mapa */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <div className="flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
              Como chegar
            </p>
            <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-kerigma-ink">
              Estamos te esperando
            </h2>
            <p className="mt-4 text-kerigma-muted">
              Nossa casa tá pronta pra te receber. Vem do jeito que você é.
            </p>
            {/* TODO: trocar por endereço real quando o usuário confirmar */}
            <ul className="mt-6 space-y-3 text-sm text-kerigma-ink">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-kerigma-sky text-kerigma-blueDark">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                </span>
                <div>
                  <p className="font-semibold">Endereço</p>
                  <p className="text-kerigma-muted">Rua Exemplo, 123 — Centro — Cidade/UF</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-kerigma-sky text-kerigma-blueDark">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                </span>
                <div>
                  <p className="font-semibold">Estacionamento gratuito</p>
                  <p className="text-kerigma-muted">Vagas no local pra todos os cultos</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-kerigma-sky text-kerigma-blueDark">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                </span>
                <div>
                  <p className="font-semibold">Acessibilidade total</p>
                  <p className="text-kerigma-muted">Rampas, banheiros adaptados e equipe treinada</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="aspect-[4/3] md:aspect-auto md:min-h-[360px] rounded-2xl overflow-hidden border border-kerigma-skyDark/60 shadow-soft">
            {/* TODO: trocar URL do iframe quando endereço real for confirmado */}
            <iframe
              title="Localização da igreja"
              src="https://maps.google.com/maps?q=igreja+evangelica+brasil&t=&z=12&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, display: "block" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* O que esperar */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
            Sua primeira vez
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-kerigma-ink">
            O que esperar
          </h2>
          <p className="mt-3 text-kerigma-muted">
            Sem mistério. Aqui é casa.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EXPECT.map((e, i) => (
            <article
              key={i}
              className="rounded-2xl bg-card-blue border border-kerigma-skyDark/60 p-6 text-center"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-kerigma-sky text-kerigma-blueDark">
                {e.icon}
              </div>
              <h3 className="mt-4 font-semibold text-kerigma-ink">{e.title}</h3>
              <p className="mt-2 text-sm text-kerigma-muted">{e.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="rounded-3xl bg-kerigma-blueDark text-white p-8 md:p-12 text-center relative overflow-hidden shadow-glow">
          <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-kerigma-blue/40 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-kerigma-red/30 blur-3xl" />
          <div className="relative">
            <h3 className="text-2xl md:text-3xl font-semibold">Primeira vez aqui?</h3>
            <p className="mt-3 text-white/85 max-w-xl mx-auto">
              Avise nossa equipe de recepção que você tá vindo — vamos te
              receber com tudo preparado.
            </p>
            <Link
              href="/contato"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-kerigma-red text-white px-6 py-3 text-sm font-semibold hover:bg-kerigma-redDark transition"
            >
              Avisar a equipe
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
