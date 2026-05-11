import Link from "next/link";
import type { Metadata } from "next";
import { COLECOES_DANCA, HERO_DANCA, getApresentacao, APRESENTACOES } from "@/lib/danca";
import NetflixHero from "@/components/NetflixHero";
import NetflixRail from "@/components/NetflixRail";

export const metadata: Metadata = {
  title: "Ministério de Dança — MI-KM",
  description:
    "Catálogo de apresentações, coreografias e aulas do Ministério de Dança.",
};

export default function DancaPage() {
  const heroItems = HERO_DANCA.map((s) => {
    const a = getApresentacao(s)!;
    return {
      slug: a.slug,
      title: a.title,
      synopsis: a.longSynopsis,
      hero: a.hero,
      category: a.styles.join(" · "),
      duration: a.duration,
      year: a.year,
    };
  });

  return (
    <div className="bg-[#1a0d1f] text-white min-h-screen -mt-px">
      <div className="absolute top-20 left-4 sm:left-6 lg:left-8 z-20">
        <Link
          href="/ministerios"
          className="inline-flex items-center gap-1 rounded-full bg-black/50 backdrop-blur text-white text-xs px-3 py-1.5 hover:bg-black/75 transition"
        >
          ← Ministérios
        </Link>
      </div>

      <NetflixHero items={heroItems} baseHref="/ministerios/danca" themeAccent="rose" />

      <div className="pt-2 pb-10">
        {COLECOES_DANCA.map((col) => {
          const items = col.slugs
            .map((s) => getApresentacao(s))
            .filter((a): a is NonNullable<typeof a> => !!a)
            .map((a) => ({
              slug: a.slug,
              title: a.title,
              thumb: a.thumb,
              duration: a.duration,
              year: a.year,
              genres: a.styles.slice(0, 2),
            }));
          if (items.length === 0) return null;
          return (
            <NetflixRail
              key={col.id}
              title={col.label}
              items={items}
              baseHref="/ministerios/danca"
            />
          );
        })}
      </div>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 border-t border-white/10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-rose-300 font-semibold">
              Ministério de Dança
            </p>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold">
              Adoração em movimento
            </h2>
            <p className="mt-3 text-white/75">
              Corpos rendidos como expressão de louvor. Coreografias, ensaios e
              apresentações que pregam o evangelho através da arte do
              movimento — do ballet clássico ao contemporâneo, do jazz sacro ao
              infantil.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/contato"
                className="inline-flex items-center gap-2 rounded-md bg-rose-500 hover:bg-rose-400 text-white text-sm font-bold px-5 py-2.5 transition"
              >
                Quero participar
              </Link>
              <Link
                href="/ministerios/danca/ensaio-tutorial"
                className="inline-flex items-center gap-2 rounded-md bg-white/10 hover:bg-white/20 text-white text-sm font-semibold px-5 py-2.5 transition"
              >
                Ver aula introdutória
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg bg-white/5 p-4 text-center">
              <p className="text-3xl font-bold tabular-nums">
                {APRESENTACOES.length}
              </p>
              <p className="text-xs text-white/55 uppercase tracking-wider mt-1">Apresentações</p>
            </div>
            <div className="rounded-lg bg-white/5 p-4 text-center">
              <p className="text-3xl font-bold tabular-nums">4</p>
              <p className="text-xs text-white/55 uppercase tracking-wider mt-1">Estilos</p>
            </div>
            <div className="rounded-lg bg-white/5 p-4 text-center">
              <p className="text-3xl font-bold tabular-nums">18</p>
              <p className="text-xs text-white/55 uppercase tracking-wider mt-1">Dançarinas</p>
            </div>
          </div>
        </div>
      </section>

      <div className="h-24" />
    </div>
  );
}
