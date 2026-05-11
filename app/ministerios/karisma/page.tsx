import Link from "next/link";
import type { Metadata } from "next";
import { MOVIMENTOS } from "@/lib/karisma";
import DonationBox from "@/components/DonationBox";
import LiveDonationFeed from "@/components/LiveDonationFeed";

export const metadata: Metadata = {
  title: "Karisma — Amor em ação | MI-KM",
  description:
    "O ministério social do MI-KM. Movimentos ativos, voluntariado e doações.",
};

export default function KarismaPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative h-[55vh] min-h-[400px] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1800&h=1000&fit=crop&q=80"
          alt="Karisma — amor em ação"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-orange-700/85 via-kerigma-red/70 to-orange-500/60" />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 text-white">
            <Link
              href="/ministerios"
              className="inline-flex items-center gap-1 text-sm text-white/85 hover:text-white"
            >
              ← Todos os ministérios
            </Link>
            <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur text-white text-[11px] font-semibold px-3 py-1 uppercase tracking-[0.18em]">
              <span className="text-base">♥</span>
              Karisma
            </span>
            <h1 className="mt-3 text-5xl md:text-7xl font-semibold leading-[1.05] max-w-3xl">
              Amor em ação
            </h1>
            <p className="mt-4 text-lg md:text-xl text-white/90 max-w-2xl">
              O braço social da Kerigma. Levamos comida, dignidade e o evangelho
              a quem mais precisa — porque amar o próximo é amar a Deus.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#doar"
                className="inline-flex items-center gap-2 rounded-full bg-white text-orange-700 text-sm font-semibold px-6 py-3 hover:scale-105 transition shadow-glow"
              >
                Quero doar
              </a>
              <a
                href="#movimentos"
                className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur border border-white/30 text-white text-sm font-semibold px-6 py-3 hover:bg-white/25 transition"
              >
                Quero servir
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* MOVIMENTOS */}
      <section
        id="movimentos"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16 scroll-mt-24"
      >
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.18em] text-orange-600 font-semibold">
            Movimentos ativos
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-kerigma-ink">
            Onde a Karisma está atuando
          </h2>
          <p className="mt-3 text-kerigma-muted">
            Escolha um movimento pra conhecer melhor — e descubra como
            participar.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {MOVIMENTOS.map((m) => (
            <Link
              key={m.slug}
              href={`/ministerios/karisma/${m.slug}`}
              className="group rounded-3xl bg-white border border-kerigma-skyDark/60 overflow-hidden shadow-soft hover:shadow-glow transition flex flex-col"
            >
              <div className="relative h-44 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={m.cover}
                  alt={m.name}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 inline-flex items-center rounded-full bg-white/95 text-orange-700 text-[10px] font-semibold px-2.5 py-1 uppercase tracking-wider">
                  {m.frequency}
                </span>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-lg font-semibold text-kerigma-ink">
                  {m.name}
                </h3>
                <p className="mt-2 text-sm text-kerigma-muted flex-1">
                  {m.shortDescription}
                </p>
                <p className="mt-3 text-xs text-orange-600 font-semibold">
                  {m.beneficiarios}
                </p>
                <span className="mt-3 inline-flex items-center text-sm font-semibold text-kerigma-blueDark group-hover:text-kerigma-blue transition">
                  Saber mais →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* DOAÇÃO */}
      <section
        id="doar"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20 scroll-mt-24"
      >
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.18em] text-orange-600 font-semibold">
            Quero ajudar
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-kerigma-ink">
            Sua doação vira história mudada
          </h2>
          <p className="mt-3 text-kerigma-muted">
            Cada real entra direto nos movimentos. Transparência total — relatório
            mensal disponível.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_360px]">
          <DonationBox />
          <LiveDonationFeed />
        </div>
      </section>

      {/* VOLUNTARIADO + CONTATO */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="rounded-3xl bg-gradient-to-br from-orange-600 to-kerigma-red text-white p-8 md:p-12 shadow-glow relative overflow-hidden">
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-yellow-400/30 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="relative grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-semibold leading-tight">
                Tempo também é doação.
              </h3>
              <p className="mt-3 text-white/90 max-w-md">
                Voluntariar muda quem é ajudado — e quem ajuda. Vem pra um
                mutirão e sente.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <a
                href="https://wa.me/5500000000000?text=Quero%20ser%20volunt%C3%A1rio%20no%20Karisma"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white text-orange-700 text-sm font-semibold px-6 py-3 hover:scale-105 transition"
              >
                Quero ser voluntário
              </a>
              <a
                href="mailto:karisma@kerigma.com.br"
                className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur border border-white/30 text-white text-sm font-semibold px-6 py-3 hover:bg-white/25 transition"
              >
                Falar com a coordenação
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TRANSPARÊNCIA */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 mt-12">
        <div className="rounded-2xl bg-card-blue border border-kerigma-skyDark/60 p-6 text-center">
          <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
            Transparência
          </p>
          <h3 className="mt-2 text-xl font-semibold text-kerigma-ink">
            Relatório financeiro mensal
          </h3>
          <p className="mt-2 text-sm text-kerigma-muted">
            Toda doação tem destino rastreável. Acesse o último balanço.
          </p>
          <button
            type="button"
            onClick={() => alert("Relatórios em PDF chegando em breve!")}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-kerigma-blueDark text-white text-sm font-semibold px-5 py-2.5 hover:bg-kerigma-ink transition"
          >
            📄 Baixar relatório (PDF)
          </button>
        </div>
      </section>

      <div className="h-24" />
    </>
  );
}
