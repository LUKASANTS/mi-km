import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PrayerWall from "@/components/PrayerWall";
import WhatsAppQuickActions from "@/components/WhatsAppQuickActions";
import ChatBubble from "@/components/ChatBubble";

export const metadata: Metadata = {
  title: "Contato — MI-KM",
  description:
    "Mural comunitário de oração + canais de contato do Ministério Internacional Kerigma.",
};

const CHANNELS = [
  {
    name: "E-mail",
    value: "contato@kerigma.com.br",
    href: "mailto:contato@kerigma.com.br",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
    ),
  },
  {
    name: "Telefone fixo",
    value: "(00) 0000-0000",
    href: "tel:+5500000000000",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
    ),
  },
  {
    name: "Instagram",
    value: "@minikerigma",
    href: "https://instagram.com/minikerigma",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
    ),
  },
  {
    name: "YouTube",
    value: "Kerigma TV",
    href: "https://youtube.com/@minikerigma",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
    ),
  },
];

export default function ContatoPage() {
  return (
    <>
      <PageHero
        eyebrow="Mural comunitário"
        title="Pedidos de oração"
        description="Coloque seu pedido. Veja os pedidos da comunidade. Ore por alguém hoje."
      />

      {/* Mural + envio */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10">
        <PrayerWall />
      </section>

      {/* WhatsApp ações rápidas */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 mt-20">
        <WhatsAppQuickActions />
      </section>

      {/* Outros canais */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
            Outros canais
          </p>
          <h2 className="mt-2 text-2xl md:text-3xl font-semibold text-kerigma-ink">
            E mais formas de chegar até a gente
          </h2>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CHANNELS.map((c, i) => (
            <a
              key={i}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group flex items-center gap-3 rounded-2xl bg-white border border-kerigma-skyDark/60 p-4 hover:shadow-soft transition"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-kerigma-sky text-kerigma-blueDark">
                {c.icon}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-kerigma-ink">{c.name}</p>
                <p className="text-xs text-kerigma-muted truncate group-hover:text-kerigma-blueDark transition">
                  {c.value}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Endereço + Mapa */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <div className="flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
              Onde estamos
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-kerigma-ink">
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
            </ul>
          </div>
          <div className="aspect-[4/3] md:aspect-auto md:min-h-[300px] rounded-2xl overflow-hidden border border-kerigma-skyDark/60 shadow-soft">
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

      <ChatBubble />

      {/* Espaço extra pro mini-player */}
      <div className="h-24" />
    </>
  );
}
