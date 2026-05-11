import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { HISTORIAS, getHistoria } from "@/lib/criancas";
import HistoriaReader from "@/components/HistoriaReader";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return HISTORIAS.map((h) => ({ slug: h.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const h = getHistoria(params.slug);
  if (!h) return { title: "História — MI-KM" };
  return { title: `${h.title} — Histórias da Bíblia | MI-KM` };
}

export default function HistoriaPage({ params }: Props) {
  const h = getHistoria(params.slug);
  if (!h) notFound();

  return (
    <div className="bg-yellow-50 min-h-screen">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-8">
        <Link
          href="/ministerios/criancas"
          className="inline-flex items-center gap-1 text-sm font-semibold text-amber-700 hover:text-amber-900"
        >
          ← Voltar pras histórias
        </Link>
      </div>
      <HistoriaReader historia={h} />
    </div>
  );
}
