import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import EventosListing from "@/components/EventosListing";

export const metadata: Metadata = {
  title: "Eventos — MI-KM",
  description:
    "Recriar, Encontro com Deus e todos os próximos eventos do MI-KM.",
};

export default function EventosPage() {
  return (
    <>
      <PageHero
        eyebrow="Programação"
        title="Eventos da Kerigma"
        description="Encontros que marcam vidas. Reserva sua agenda — Deus tá preparando coisa boa."
      />
      <EventosListing />
      <div className="h-24" />
    </>
  );
}
