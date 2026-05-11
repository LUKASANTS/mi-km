import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import NextServiceHero from "@/components/NextServiceHero";
import SermonArchive from "@/components/SermonArchive";
import { SERVICOS, dayName, fmtHour } from "@/lib/cultos";

export const metadata: Metadata = {
  title: "Cultos — MI-KM",
  description:
    "Próximo culto, agenda semanal, transmissão ao vivo e arquivo de pregações.",
};

export default function CultosPage() {
  return (
    <>
      <PageHero
        eyebrow="Adoração e palavra"
        title="Cultos"
        description="Encontre seu lugar — toda semana, novas portas abertas."
      />

      {/* Próximo / Ao vivo */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
        <NextServiceHero />
      </section>

      {/* Agenda semanal */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
            Agenda da semana
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-kerigma-ink">
            Tem culto pra cada dia
          </h2>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICOS.map((s, i) => (
            <article
              key={i}
              className="relative rounded-2xl bg-white border border-kerigma-skyDark/60 p-5 shadow-soft hover:shadow-glow transition flex flex-col"
            >
              <div
                className={`absolute inset-x-0 top-0 h-1 rounded-t-2xl ${
                  s.accent === "red"
                    ? "bg-gradient-to-r from-kerigma-red to-kerigma-redDark"
                    : "bg-gradient-to-r from-kerigma-blue to-kerigma-blueDark"
                }`}
              />
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 ${
                    s.accent === "red"
                      ? "bg-kerigma-red/10 text-kerigma-red"
                      : "bg-kerigma-sky text-kerigma-blueDark"
                  }`}
                >
                  {dayName(s.day)}
                </span>
                <span className="text-kerigma-muted">{fmtHour(s.hour)}</span>
              </div>
              <h3 className="mt-3 text-lg font-semibold text-kerigma-ink">
                {s.name}
              </h3>
              <p className="mt-1 text-sm text-kerigma-muted flex-1">
                {s.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Arquivo de pregações */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <SermonArchive />
      </section>

      {/* Endereço + Mapa */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <div className="flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
              Como chegar
            </p>
            <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-kerigma-ink">
              Estamos te esperando
            </h2>
            <ul className="mt-6 space-y-3 text-sm text-kerigma-ink">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-kerigma-sky text-kerigma-blueDark">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                </span>
                <div>
                  <p className="font-semibold">Endereço</p>
                  <p className="text-kerigma-muted">Rua Exemplo, 123 — Centro — Cidade/UF</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-kerigma-sky text-kerigma-blueDark">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                </span>
                <div>
                  <p className="font-semibold">Estacionamento gratuito</p>
                  <p className="text-kerigma-muted">Vagas no local pra todos os cultos</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-kerigma-sky text-kerigma-blueDark">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                </span>
                <div>
                  <p className="font-semibold">Acessibilidade total</p>
                  <p className="text-kerigma-muted">Rampas, banheiros adaptados e equipe treinada</p>
                </div>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="https://waze.com/ul?q=igreja+kerigma"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-kerigma-blueDark text-white text-sm font-semibold px-5 py-2.5 hover:bg-kerigma-ink transition"
              >
                Abrir no Waze
              </a>
              <a
                href="https://maps.google.com/?q=igreja+kerigma"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-kerigma-skyDark bg-white text-kerigma-blueDark text-sm font-semibold px-5 py-2.5 hover:bg-kerigma-sky transition"
              >
                Abrir no Google Maps
              </a>
            </div>
          </div>
          <div className="aspect-[4/3] md:aspect-auto md:min-h-[360px] rounded-2xl overflow-hidden border border-kerigma-skyDark/60 shadow-soft">
            <iframe
              title="Localização da igreja"
              src="https://maps.google.com/maps?q=igreja+evangelica+brasil&t=&z=12&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, display: "block" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <div className="h-24" />
    </>
  );
}
