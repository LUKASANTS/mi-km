import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EVENTOS, getEvento, fmtDate, TIPO_LABELS } from "@/lib/eventos";
import Countdown from "@/components/Countdown";
import EventRegistration from "@/components/EventRegistration";
import EventGallery from "@/components/EventGallery";
import Accordion from "@/components/Accordion";
import ShareButton from "@/components/ShareButton";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return EVENTOS.map((e) => ({ slug: e.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const e = getEvento(params.slug);
  if (!e) return { title: "Evento — MI-KM" };
  return { title: `${e.name} — MI-KM`, description: e.shortDescription };
}

export default function EventoSlugPage({ params }: Props) {
  const ev = getEvento(params.slug);
  if (!ev) notFound();

  return (
    <>
      {/* HERO com cover */}
      <section className="relative h-[55vh] min-h-[380px] md:min-h-[460px] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={ev.cover}
          alt={ev.name}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/30" />
        <div className="relative h-full flex items-end">
          <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pb-8 md:pb-12 text-white">
            <Link
              href="/eventos"
              className="inline-flex items-center gap-1 text-sm text-white/85 hover:text-white"
            >
              ← Todos os eventos
            </Link>
            <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-kerigma-red text-white text-[11px] font-semibold px-3 py-1 uppercase tracking-[0.18em]">
              {TIPO_LABELS[ev.tipo]}
            </span>
            <h1 className="mt-3 text-4xl md:text-6xl font-semibold leading-[1.05] max-w-3xl">
              {ev.name}
            </h1>
            <p className="mt-3 text-white/85 max-w-2xl text-lg">
              {ev.shortDescription}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
              <span className="inline-flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/></svg>
                {fmtDate(ev.startsAt)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                {ev.local}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                {ev.durationLabel}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Countdown bar */}
      <section className="bg-kerigma-blueDark text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-[0.18em] text-white/70 font-semibold">
              Faltam
            </span>
            <Countdown targetIso={ev.startsAt} />
          </div>
          <ShareButton
            title={ev.name}
            text={ev.shortDescription}
            url={`/eventos/${ev.slug}`}
            label="Compartilhar"
            className="inline-flex items-center gap-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-sm font-semibold px-4 py-2 transition"
          />
        </div>
      </section>

      {/* Conteúdo principal */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10 grid lg:grid-cols-[1fr_400px] gap-10">
        {/* Coluna principal */}
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold text-kerigma-ink">
            Sobre o evento
          </h2>
          <p className="mt-3 text-kerigma-muted leading-relaxed">
            {ev.longDescription}
          </p>

          {ev.programacao && (
            <div className="mt-10">
              <h3 className="text-xl font-semibold text-kerigma-ink">
                Programação
              </h3>
              <ol className="mt-4 space-y-4 relative border-l-2 border-kerigma-sky pl-5">
                {ev.programacao.map((dia, i) => (
                  <li key={i} className="relative">
                    <span className="absolute -left-[27px] top-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-kerigma-blueDark border-2 border-white" />
                    <p className="text-xs uppercase tracking-wider text-kerigma-blueDark font-semibold">
                      {dia.dia}
                    </p>
                    <ul className="mt-2 space-y-1 text-sm text-kerigma-ink">
                      {dia.itens.map((it, j) => (
                        <li key={j}>• {it}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {ev.galeria && ev.galeria.length > 0 && (
            <div className="mt-12">
              <EventGallery images={ev.galeria} />
            </div>
          )}

          {ev.depoimentos && ev.depoimentos.length > 0 && (
            <div className="mt-12">
              <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
                Depoimentos
              </p>
              <h3 className="mt-1 text-xl font-semibold text-kerigma-ink">
                Quem já foi conta
              </h3>
              <div className="mt-4 grid sm:grid-cols-2 gap-4">
                {ev.depoimentos.map((d, i) => (
                  <blockquote
                    key={i}
                    className="rounded-2xl bg-kerigma-sky border-l-4 border-kerigma-red p-5"
                  >
                    <p className="italic text-kerigma-ink">&ldquo;{d.texto}&rdquo;</p>
                    <footer className="mt-2 text-xs font-semibold text-kerigma-blueDark">
                      — {d.autor}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          )}

          {ev.faq && ev.faq.length > 0 && (
            <div className="mt-12">
              <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
                Dúvidas frequentes
              </p>
              <h3 className="mt-1 text-xl font-semibold text-kerigma-ink mb-4">
                FAQ
              </h3>
              <Accordion items={ev.faq} />
            </div>
          )}
        </div>

        {/* Sidebar — registration */}
        <aside className="lg:sticky lg:top-20 self-start">
          <EventRegistration
            eventoSlug={ev.slug}
            eventoName={ev.name}
            vagasTotal={ev.vagas.total}
            vagasOcupadas={ev.vagas.ocupadas}
            preco={ev.preco}
          />
        </aside>
      </section>

      <div className="h-24" />
    </>
  );
}
