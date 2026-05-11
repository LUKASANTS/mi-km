import Link from "next/link";
import type { Metadata } from "next";
import { COLECOES, HERO_FEATURED, getPeca, PECAS } from "@/lib/teatro";
import NetflixHero from "@/components/NetflixHero";
import NetflixRail from "@/components/NetflixRail";

export const metadata: Metadata = {
  title: "Kar't — Teatro Kerigma | MI-KM",
  description:
    "Catálogo de peças, esquetes e dramas do ministério Kar't.",
};

export default function KarthPage() {
  const heroItems = HERO_FEATURED.map((s) => {
    const p = getPeca(s)!;
    return {
      slug: p.slug,
      title: p.title,
      synopsis: p.longSynopsis,
      hero: p.hero,
      category: p.genres.join(" · "),
      duration: p.duration,
      year: p.year,
    };
  });

  return (
    <div className="bg-black text-white min-h-screen -mt-px">
      {/* Volta + brand */}
      <div className="absolute top-20 left-4 sm:left-6 lg:left-8 z-20">
        <Link
          href="/ministerios"
          className="inline-flex items-center gap-1 rounded-full bg-black/50 backdrop-blur text-white text-xs px-3 py-1.5 hover:bg-black/75 transition"
        >
          ← Ministérios
        </Link>
      </div>

      <NetflixHero items={heroItems} baseHref="/ministerios/karth" themeAccent="red" />

      {/* Coleções */}
      <div className="pt-2 pb-10">
        {COLECOES.map((col) => {
          const items = col.slugs
            .map((s) => getPeca(s))
            .filter((p): p is NonNullable<typeof p> => !!p)
            .map((p) => ({
              slug: p.slug,
              title: p.title,
              thumb: p.thumb,
              duration: p.duration,
              year: p.year,
              genres: p.genres.slice(0, 2),
            }));
          if (items.length === 0) return null;
          return (
            <NetflixRail
              key={col.id}
              title={col.label}
              items={items}
              baseHref="/ministerios/karth"
            />
          );
        })}
      </div>

      {/* Brand do Kar't */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 border-t border-white/10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-red-400 font-semibold">
              Kar&apos;t
            </p>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold">
              Teatro como evangelho
            </h2>
            <p className="mt-3 text-white/75">
              Cenas que tocam onde palavras nem sempre alcançam. Há mais de 10
              anos o Kar&apos;t usa o teatro como ferramenta de evangelismo, ensino e
              expressão criativa da fé. Mais de {PECAS.length} produções no
              catálogo.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/contato"
                className="inline-flex items-center gap-2 rounded-md bg-red-600 hover:bg-red-500 text-white text-sm font-bold px-5 py-2.5 transition"
              >
                Quero participar
              </Link>
              <a
                href="https://wa.me/5500000000000?text=Quero%20saber%20mais%20sobre%20o%20Kar%27t"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-white/10 hover:bg-white/20 text-white text-sm font-semibold px-5 py-2.5 transition"
              >
                Falar com a coordenação
              </a>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg bg-white/5 p-4 text-center">
              <p className="text-3xl font-bold tabular-nums">{PECAS.length}</p>
              <p className="text-xs text-white/55 uppercase tracking-wider mt-1">Produções</p>
            </div>
            <div className="rounded-lg bg-white/5 p-4 text-center">
              <p className="text-3xl font-bold tabular-nums">10+</p>
              <p className="text-xs text-white/55 uppercase tracking-wider mt-1">Anos no ar</p>
            </div>
            <div className="rounded-lg bg-white/5 p-4 text-center">
              <p className="text-3xl font-bold tabular-nums">25</p>
              <p className="text-xs text-white/55 uppercase tracking-wider mt-1">Atores ativos</p>
            </div>
          </div>
        </div>
      </section>

      <div className="h-24" />
    </div>
  );
}
