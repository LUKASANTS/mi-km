import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MOVIMENTOS, getMovimento } from "@/lib/karisma";
import DonationBox from "@/components/DonationBox";

type Props = { params: { acao: string } };

export function generateStaticParams() {
  return MOVIMENTOS.map((m) => ({ acao: m.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const m = getMovimento(params.acao);
  if (!m) return { title: "Karisma — MI-KM" };
  return { title: `${m.name} — Karisma | MI-KM`, description: m.shortDescription };
}

export default function MovimentoPage({ params }: Props) {
  const m = getMovimento(params.acao);
  if (!m) notFound();

  return (
    <>
      <section className="relative h-[50vh] min-h-[360px] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={m.cover}
          alt={m.name}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-orange-700/40 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pb-8 md:pb-12 text-white">
            <Link
              href="/ministerios/karisma"
              className="inline-flex items-center gap-1 text-sm text-white/85 hover:text-white"
            >
              ← Karisma
            </Link>
            <span className="mt-3 inline-flex items-center rounded-full bg-orange-600 text-white text-[11px] font-semibold px-3 py-1 uppercase tracking-[0.18em]">
              {m.frequency}
            </span>
            <h1 className="mt-3 text-4xl md:text-6xl font-semibold leading-[1.05]">
              {m.name}
            </h1>
            <p className="mt-3 text-white/90 max-w-2xl text-lg">
              {m.shortDescription}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10 grid lg:grid-cols-[1fr_400px] gap-10">
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold text-kerigma-ink">
            Sobre o movimento
          </h2>
          <p className="mt-3 text-kerigma-muted leading-relaxed">
            {m.longDescription}
          </p>

          <div className="mt-8 rounded-2xl bg-kerigma-sky border border-kerigma-skyDark/60 p-5">
            <p className="text-xs uppercase tracking-wider text-kerigma-blueDark font-semibold">
              Impacto atual
            </p>
            <p className="mt-1 text-2xl font-semibold text-kerigma-ink">
              {m.beneficiarios}
            </p>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-semibold text-kerigma-ink">
              Como participar
            </h3>
            <ul className="mt-4 space-y-3">
              {m.comoParticipar.map((p, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-2xl bg-white border border-kerigma-skyDark/60 p-4"
                >
                  <span className="shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-white font-semibold text-sm">
                    {i + 1}
                  </span>
                  <p className="text-sm text-kerigma-ink">{p}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/5500000000000?text=Quero%20participar%20do%20${encodeURIComponent(m.name)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-orange-600 text-white text-sm font-semibold px-6 py-3 hover:bg-orange-700 transition shadow-soft"
            >
              Quero servir
            </a>
            <a
              href="#doar"
              className="inline-flex items-center gap-2 rounded-full border border-kerigma-skyDark bg-white text-kerigma-blueDark text-sm font-semibold px-6 py-3 hover:bg-kerigma-sky transition"
            >
              Quero doar →
            </a>
          </div>
        </div>

        <aside id="doar" className="lg:sticky lg:top-20 self-start scroll-mt-24">
          <DonationBox />
        </aside>
      </section>

      <div className="h-24" />
    </>
  );
}
