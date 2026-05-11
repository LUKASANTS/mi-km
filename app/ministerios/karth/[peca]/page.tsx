import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PECAS, getPeca } from "@/lib/teatro";

type Props = { params: { peca: string } };

export function generateStaticParams() {
  return PECAS.map((p) => ({ peca: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const p = getPeca(params.peca);
  if (!p) return { title: "Peça — Kar't | MI-KM" };
  return { title: `${p.title} — Kar't | MI-KM`, description: p.synopsis };
}

export default function PecaPage({ params }: Props) {
  const peca = getPeca(params.peca);
  if (!peca) notFound();

  // Relacionadas — mesma categoria, exceto a atual
  const related = PECAS.filter(
    (p) => p.slug !== peca.slug && p.genres.some((g) => peca.genres.includes(g))
  ).slice(0, 4);

  return (
    <div className="bg-black text-white min-h-screen -mt-px">
      {/* Player */}
      <section className="relative aspect-video bg-black">
        <iframe
          title={peca.title}
          src={`https://www.youtube.com/embed/${peca.youtubeId}`}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        />
        <Link
          href="/ministerios/karth"
          className="absolute top-4 left-4 inline-flex items-center gap-1 rounded-full bg-black/70 backdrop-blur text-white text-xs px-3 py-1.5 hover:bg-black/90 transition"
        >
          ← Catálogo
        </Link>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          <p className="text-xs uppercase tracking-[0.18em] text-red-400 font-semibold">
            {peca.genres.join(" · ")}
          </p>
          <h1 className="mt-2 text-4xl md:text-6xl font-bold leading-[1.05]">
            {peca.title}
          </h1>
          <p className="mt-3 text-white/85 max-w-2xl text-lg">{peca.synopsis}</p>

          <div className="mt-5 flex items-center gap-4 text-sm text-white/55">
            <span>{peca.year}</span>
            <span>•</span>
            <span>{peca.duration}</span>
            <span>•</span>
            <span>{peca.estreia}</span>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-md bg-white text-black text-sm font-bold px-5 py-2.5 hover:bg-white/85 transition"
            >
              ▶ Reproduzir
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-md bg-white/10 hover:bg-white/20 text-white text-sm font-semibold px-5 py-2.5 transition"
            >
              + Minha lista
            </button>
          </div>

          <div className="mt-8 prose prose-invert max-w-none">
            <h2 className="text-xl font-bold">Sobre a peça</h2>
            <p className="mt-3 text-white/85 leading-relaxed">{peca.longSynopsis}</p>
          </div>
        </div>

        <aside>
          <div className="rounded-xl bg-white/5 p-5">
            <p className="text-xs uppercase tracking-wider text-white/55 font-semibold">
              Elenco principal
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {peca.cast.map((c, i) => (
                <li key={i} className="text-white/85">{c}</li>
              ))}
            </ul>
          </div>

          <div className="mt-4 rounded-xl bg-white/5 p-5">
            <p className="text-xs uppercase tracking-wider text-white/55 font-semibold">
              Gêneros
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {peca.genres.map((g) => (
                <span
                  key={g}
                  className="inline-flex rounded-full bg-white/10 text-white text-xs px-3 py-1"
                >
                  {g}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 border-t border-white/10 pt-10">
          <h2 className="text-2xl font-bold">Você também pode gostar</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/ministerios/karth/${r.slug}`}
                className="group rounded-md overflow-hidden bg-white/5 hover:bg-white/10 transition"
              >
                <div className="relative aspect-[16/10]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={r.thumb}
                    alt={r.title}
                    className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-3">
                  <p className="font-semibold text-sm line-clamp-1">{r.title}</p>
                  <p className="text-[11px] text-white/55">{r.year} · {r.duration}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
