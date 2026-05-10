import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DEVOCIONAIS, getDevocional } from "@/lib/devocionais";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return DEVOCIONAIS.map((d) => ({ slug: d.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const dev = getDevocional(params.slug);
  if (!dev) return { title: "Devocional — MI-KM" };
  return {
    title: `${dev.title} — Devocional MI-KM`,
    description: dev.preview,
  };
}

export default function DevocionalSlugPage({ params }: Props) {
  const dev = getDevocional(params.slug);
  if (!dev) notFound();

  // Próximo e anterior pra navegação
  const idx = DEVOCIONAIS.findIndex((d) => d.slug === params.slug);
  const prev = idx > 0 ? DEVOCIONAIS[idx - 1] : null;
  const next = idx < DEVOCIONAIS.length - 1 ? DEVOCIONAIS[idx + 1] : null;

  return (
    <>
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-10 md:pt-16">
        <Link
          href="/devocional"
          className="inline-flex items-center gap-1 text-sm text-kerigma-blueDark hover:text-kerigma-blue font-semibold"
        >
          ← Todos os devocionais
        </Link>

        <header className="mt-6">
          <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
            {dev.date}
          </p>
          <h1 className="mt-2 text-3xl md:text-5xl font-semibold leading-[1.1] text-kerigma-ink">
            {dev.title}
          </h1>
        </header>

        {dev.cover && (
          <div className="mt-8 aspect-[16/8] rounded-3xl overflow-hidden shadow-soft">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={dev.cover}
              alt={dev.title}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <blockquote className="mt-8 rounded-2xl bg-kerigma-sky border-l-4 border-kerigma-blueDark p-6">
          <p className="italic text-kerigma-ink text-lg leading-relaxed">
            &ldquo;{dev.versiculo}&rdquo;
          </p>
          <footer className="mt-3 text-xs uppercase tracking-wider text-kerigma-blueDark font-semibold">
            {dev.versiculoRef}
          </footer>
        </blockquote>

        <div className="mt-8 space-y-5 text-kerigma-ink leading-relaxed text-lg">
          {dev.content.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="mt-10 rounded-3xl bg-card-blue border border-kerigma-skyDark/60 p-7">
          <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
            Oração
          </p>
          <p className="mt-3 text-kerigma-ink italic text-lg leading-relaxed">
            {dev.prayer}
          </p>
        </div>

        {/* Navegação anterior/próximo */}
        <nav className="mt-12 grid sm:grid-cols-2 gap-4">
          {prev ? (
            <Link
              href={`/devocional/${prev.slug}`}
              className="group rounded-2xl bg-white border border-kerigma-skyDark/60 p-5 hover:shadow-soft transition"
            >
              <p className="text-xs uppercase tracking-wider text-kerigma-muted">
                ← Mais recente
              </p>
              <p className="mt-1 font-semibold text-kerigma-ink group-hover:text-kerigma-blueDark transition">
                {prev.title}
              </p>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/devocional/${next.slug}`}
              className="group rounded-2xl bg-white border border-kerigma-skyDark/60 p-5 hover:shadow-soft transition sm:text-right"
            >
              <p className="text-xs uppercase tracking-wider text-kerigma-muted">
                Mais antigo →
              </p>
              <p className="mt-1 font-semibold text-kerigma-ink group-hover:text-kerigma-blueDark transition">
                {next.title}
              </p>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </article>
    </>
  );
}
