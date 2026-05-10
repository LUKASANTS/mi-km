import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PrayerForm from "@/components/PrayerForm";

export const metadata: Metadata = {
  title: "Contato — MI-KM",
  description:
    "Pedido de oração, canais de contato e endereço do Ministério Internacional Kerigma.",
};

const CHANNELS = [
  {
    name: "WhatsApp",
    value: "(00) 00000-0000",
    description: "Atendimento de seg. a sex., 9h às 18h.",
    href: "https://wa.me/5500000000000",
    accent: "blue" as const,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
  {
    name: "E-mail",
    value: "contato@kerigma.com.br",
    description: "Pra assuntos administrativos e parcerias.",
    href: "mailto:contato@kerigma.com.br",
    accent: "blue" as const,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    name: "Telefone fixo",
    value: "(00) 0000-0000",
    description: "Secretaria — seg. a sex., 9h às 17h.",
    href: "tel:+5500000000000",
    accent: "blue" as const,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    value: "@minikerigma",
    description: "Bastidores, cortes de pregação, agenda.",
    href: "https://instagram.com/minikerigma",
    accent: "red" as const,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    value: "Kerigma TV",
    description: "Pregações na íntegra, cultos ao vivo, séries.",
    href: "https://youtube.com/@minikerigma",
    accent: "red" as const,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

export default function ContatoPage() {
  return (
    <>
      <PageHero
        eyebrow="Fale com a gente"
        title="Estamos por aqui"
        description="Pedido de oração, dúvida, parceria — escolhe o melhor canal e a gente responde."
      />

      {/* Pedido de oração */}
      <section
        id="pedido-de-oracao"
        className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 mt-12 scroll-mt-24"
      >
        <div className="text-center max-w-xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-kerigma-red/10 text-kerigma-red px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            Pedido de oração
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-semibold text-kerigma-ink">
            Estamos com você
          </h2>
          <p className="mt-3 text-kerigma-muted">
            Compartilhe seu motivo. Nossa equipe pastoral vai interceder por
            você nesta semana.
          </p>
        </div>

        <div className="mt-8">
          <PrayerForm />
        </div>
      </section>

      {/* Canais de contato */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
            Canais
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-kerigma-ink">
            Outras formas de chegar até a gente
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CHANNELS.map((c, i) => (
            <a
              key={i}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group rounded-2xl bg-white border border-kerigma-skyDark/60 p-6 shadow-soft hover:shadow-glow transition flex flex-col"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${
                    c.accent === "red"
                      ? "bg-kerigma-red/10 text-kerigma-red"
                      : "bg-kerigma-sky text-kerigma-blueDark"
                  }`}
                >
                  {c.icon}
                </span>
                <div>
                  <h3 className="font-semibold text-kerigma-ink">{c.name}</h3>
                  <p className="text-sm text-kerigma-blueDark">{c.value}</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-kerigma-muted flex-1">
                {c.description}
              </p>
              <span className="mt-4 inline-flex items-center text-xs font-semibold text-kerigma-blueDark group-hover:text-kerigma-blue uppercase tracking-wider">
                Abrir →
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Endereço + Mapa */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <div className="flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
              Onde estamos
            </p>
            <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-kerigma-ink">
              Nossa casa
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
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                </span>
                <div>
                  <p className="font-semibold">Secretaria</p>
                  <p className="text-kerigma-muted">Seg. a sex., 9h às 17h</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-kerigma-sky text-kerigma-blueDark">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                </span>
                <div>
                  <p className="font-semibold">Cultos</p>
                  <p className="text-kerigma-muted">Veja a agenda completa em /cultos</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="aspect-[4/3] md:aspect-auto md:min-h-[360px] rounded-2xl overflow-hidden border border-kerigma-skyDark/60 shadow-soft">
            {/* TODO: trocar URL do iframe quando endereço real for confirmado */}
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
    </>
  );
}
