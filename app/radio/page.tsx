import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import NowPlaying from "@/components/NowPlaying";
import RadioQueue from "@/components/RadioQueue";
import RadioHistory from "@/components/RadioHistory";
import LiveProgramming from "@/components/LiveProgramming";
import SongRequestForm from "@/components/SongRequestForm";

export const metadata: Metadata = {
  title: "Rádio Kerigma — MI-KM",
  description:
    "A trilha sonora da sua fé, 24h por dia. Louvor, palavra e comunhão sem parar.",
};

export default function RadioPage() {
  return (
    <>
      <PageHero
        variant="dark"
        eyebrow="Ao vivo"
        title="Rádio Kerigma"
        description="Onde quer que você esteja — adoração, palavra e comunhão 24h por dia."
      />

      {/* Player principal */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
        <NowPlaying />
      </section>

      {/* Queue + History lado a lado */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12 grid gap-6 lg:grid-cols-2">
        <RadioQueue />
        <RadioHistory />
      </section>

      {/* Programação ao vivo */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16">
        <LiveProgramming />
      </section>

      {/* Pedido de música */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 mt-16">
        <SongRequestForm />
      </section>

      {/* Espaço extra pro mini-player não cobrir conteúdo final */}
      <div className="h-24" />
    </>
  );
}
