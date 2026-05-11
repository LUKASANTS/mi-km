import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DEVOCIONAIS, getDevocional } from "@/lib/devocionais";
import DevocionalReader from "@/components/DevocionalReader";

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

  const idx = DEVOCIONAIS.findIndex((d) => d.slug === params.slug);
  const prev = idx > 0 ? DEVOCIONAIS[idx - 1] : null;
  const next = idx < DEVOCIONAIS.length - 1 ? DEVOCIONAIS[idx + 1] : null;

  return (
    <DevocionalReader
      dev={dev}
      prev={prev ? { slug: prev.slug, title: prev.title } : null}
      next={next ? { slug: next.slug, title: next.title } : null}
    />
  );
}
