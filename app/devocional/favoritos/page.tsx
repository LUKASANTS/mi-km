import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import FavoritosClient from "@/components/FavoritosClient";

export const metadata: Metadata = {
  title: "Meus favoritos — Devocional MI-KM",
};

export default function FavoritosPage() {
  return (
    <>
      <PageHero
        eyebrow="Favoritos"
        title="Devocionais salvos"
        description="As palavras que você guardou pra voltar."
      />
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10">
        <FavoritosClient />
      </section>
      <div className="h-24" />
    </>
  );
}
