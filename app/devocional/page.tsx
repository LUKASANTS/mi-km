import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import StreakBanner from "@/components/StreakBanner";
import FavoriteButton from "@/components/FavoriteButton";
import { DEVOCIONAIS } from "@/lib/devocionais";

export const metadata: Metadata = {
  title: "Devocional — MI-KM",
  description:
    "Palavra pra hoje. Reflexões diárias do Ministério Internacional Kerigma.",
};

export default function DevocionalIndex() {
  const today = DEVOCIONAIS[0];
  const previous = DEVOCIONAIS.slice(1);

  return (
    <>
      <PageHero
        eyebrow="Palavra pra hoje"
        title="Devocional do dia"
        description="Pequenas pausas pra alimentar a fé no meio da rotina."
      />

      {/* Streak + atalho favoritos */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 mt-8 grid sm:grid-cols-[1fr_auto] gap-3 items-stretch">
        <StreakBanner />
        <Link
          href="/devocional/favoritos"
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white border border-kerigma-skyDark/60 text-kerigma-blueDark text-sm font-semibold px-5 py-3 hover:bg-kerigma-sky transition shadow-soft"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          Meus favoritos
        </Link>
      </section>

      {/* Devocional em destaque */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 mt-8">
        <article className="relative overflow-hidden rounded-3xl bg-white border border-kerigma-skyDark/60 shadow-soft">
          {today.cover && (
            <div className="relative h-48 md:h-64 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={today.cover}
                alt={today.title}
                className="absolute inset-0 h-full w-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-kerigma-red text-white text-[10px] font-semibold px-3 py-1 uppercase tracking-wider shadow">
                <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                Hoje
              </span>
              <div className="absolute top-4 right-4">
                <FavoriteButton slug={today.slug} />
              </div>
            </div>
          )}
          <div className="p-7 md:p-10">
            <p className="text-xs text-kerigma-muted">{today.date}</p>
            <h2 className="mt-1 text-3xl md:text-4xl font-semibold text-kerigma-ink">
              {today.title}
            </h2>

            <blockquote className="mt-6 rounded-xl bg-kerigma-sky border-l-4 border-kerigma-blueDark p-5">
              <p className="italic text-kerigma-ink">&ldquo;{today.versiculo}&rdquo;</p>
              <footer className="mt-2 text-xs uppercase tracking-wider text-kerigma-blueDark font-semibold">
                {today.versiculoRef}
              </footer>
            </blockquote>

            <div className="mt-6 space-y-4 text-kerigma-ink leading-relaxed">
              {today.content.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-8 rounded-2xl bg-card-blue border border-kerigma-skyDark/60 p-5">
              <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
                Oração
              </p>
              <p className="mt-2 text-kerigma-ink italic">{today.prayer}</p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 flex-wrap">
              <Link
                href={`/devocional/${today.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-kerigma-blueDark text-white text-sm font-semibold px-5 py-2.5 hover:bg-kerigma-ink transition"
              >
                Modo leitura completo →
              </Link>
            </div>
          </div>
        </article>
      </section>

      {/* Anteriores */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="flex items-end justify-between flex-wrap gap-2">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
              Arquivo
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-kerigma-ink">
              Devocionais anteriores
            </h2>
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {previous.map((d) => (
            <article
              key={d.slug}
              className="group rounded-2xl bg-white border border-kerigma-skyDark/60 p-5 shadow-soft hover:shadow-glow transition flex flex-col relative"
            >
              <div className="absolute top-3 right-3">
                <FavoriteButton slug={d.slug} size="sm" />
              </div>
              <Link href={`/devocional/${d.slug}`} className="flex-1 flex flex-col">
                <p className="text-xs uppercase tracking-wider text-kerigma-muted">
                  {d.date}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-kerigma-ink group-hover:text-kerigma-blueDark transition pr-8">
                  {d.title}
                </h3>
                <p className="mt-2 text-xs italic text-kerigma-blueDark">
                  {d.versiculoRef}
                </p>
                <p className="mt-3 text-sm text-kerigma-muted flex-1">
                  {d.preview}
                </p>
                <span className="mt-4 inline-flex items-center text-sm font-semibold text-kerigma-blueDark">
                  Ler completo →
                </span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* WhatsApp signup */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="rounded-3xl bg-kerigma-blueDark text-white p-8 md:p-10 relative overflow-hidden shadow-glow">
          <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-kerigma-red/30 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-kerigma-blue/40 blur-3xl" />
          <div className="relative">
            <p className="text-xs uppercase tracking-[0.18em] text-white/80 font-semibold">
              Devocional diário
            </p>
            <h3 className="mt-2 text-2xl md:text-3xl font-semibold">
              Receba todo dia no seu WhatsApp
            </h3>
            <p className="mt-3 text-white/80">
              Escolha o melhor horário e a gente entrega no seu celular.
            </p>
            <form className="mt-5 flex flex-col sm:flex-row gap-3" action="#">
              <input
                type="tel"
                inputMode="tel"
                placeholder="Seu WhatsApp (com DDD)"
                aria-label="Seu WhatsApp"
                className="flex-1 rounded-full bg-white/15 border border-white/30 placeholder-white/60 text-white px-5 py-3 text-sm focus:outline-none focus:bg-white focus:text-kerigma-ink"
              />
              <select
                aria-label="Horário preferido"
                defaultValue="manha"
                className="rounded-full bg-white/15 border border-white/30 text-white px-4 py-3 text-sm focus:outline-none"
              >
                <option value="manha" className="text-kerigma-ink">Manhã (6h)</option>
                <option value="tarde" className="text-kerigma-ink">Tarde (13h)</option>
                <option value="noite" className="text-kerigma-ink">Noite (20h)</option>
              </select>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-kerigma-red text-white text-sm font-semibold px-6 py-3 hover:bg-kerigma-redDark transition"
              >
                Quero receber
              </button>
            </form>
            <p className="mt-3 text-[11px] text-white/60">
              * Em breve. Por enquanto, deixe seu número e a gente entra em contato.
            </p>
          </div>
        </div>
      </section>

      <div className="h-24" />
    </>
  );
}
