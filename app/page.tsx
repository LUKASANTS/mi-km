import Image from "next/image";
import Link from "next/link";
import EventsCarousel from "@/components/EventsCarousel";

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero-gradient">
        <div className="absolute inset-0 kerigma-bg-grid opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-20 md:pt-20 md:pb-28">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-kerigma-skyDark bg-white/70 px-3 py-1 text-[11px] font-semibold text-kerigma-blueDark uppercase tracking-[0.18em]">
                <span className="h-1.5 w-1.5 rounded-full bg-kerigma-red" />
                Ministério Internacional Kerigma
              </span>
              <h1 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.05] text-kerigma-ink">
                Bem-vindo{" "}
                <span className="text-kerigma-blueDark">em casa.</span>
              </h1>
              <p className="mt-4 text-lg text-kerigma-muted max-w-md">
                Um lugar pra encontrar Deus, pertencer e crescer.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/ministerios"
                  className="inline-flex items-center gap-2 rounded-full bg-kerigma-blue text-white text-sm font-semibold px-6 py-3 shadow-glow hover:bg-kerigma-blueDark transition"
                >
                  Conheça os ministérios
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M13 5l7 7-7 7"/></svg>
                </Link>
                <Link
                  href="#proximo-culto"
                  className="inline-flex items-center gap-2 rounded-full border border-kerigma-blueDark/30 bg-white text-kerigma-blueDark text-sm font-semibold px-6 py-3 hover:bg-kerigma-sky transition"
                >
                  Próximo culto
                </Link>
              </div>
            </div>

            {/* Logo grande */}
            <div className="relative mx-auto md:mx-0 md:justify-self-end">
              <div className="relative h-56 w-56 md:h-72 md:w-72">
                <div className="absolute inset-0 rounded-full bg-white shadow-glow" />
                <div className="absolute inset-3 rounded-full bg-kerigma-sky/60" />
                <div className="absolute inset-6 rounded-full overflow-hidden ring-4 ring-white shadow-soft">
                  <Image
                    src="/logo.jpeg"
                    alt="Logo MI-KM"
                    fill
                    sizes="(min-width: 768px) 288px, 224px"
                    className="object-cover"
                    priority
                  />
                </div>
                <span className="absolute -bottom-2 -right-2 inline-flex items-center gap-1 rounded-full bg-kerigma-red text-white text-xs font-semibold px-3 py-1.5 shadow-soft">
                  MI-KM
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CARROSSEL DA SEMANA — sobe pra primeira dobra */}
      <EventsCarousel />

      {/* PRÓXIMO CULTO — banner em destaque */}
      <section
        id="proximo-culto"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16"
      >
        <article className="relative overflow-hidden rounded-3xl bg-card-blue border border-kerigma-skyDark/60 shadow-soft">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-kerigma-blueDark via-kerigma-blue to-kerigma-red" />
          <div className="grid md:grid-cols-[1.4fr_1fr] gap-6 p-7 md:p-9 items-center">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                Próximo culto
              </div>
              <h3 className="mt-3 text-3xl md:text-4xl font-semibold text-kerigma-ink leading-tight">
                Domingo,{" "}
                <span className="text-kerigma-blueDark">19h</span>
              </h3>
              <p className="mt-2 text-kerigma-muted max-w-lg">
                Culto de Celebração — adoração, palavra e comunhão. Toda a
                família é bem-vinda.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Link
                href="/cultos"
                className="inline-flex items-center gap-2 rounded-full bg-kerigma-blueDark text-white text-sm font-semibold px-5 py-2.5 hover:bg-kerigma-ink transition"
              >
                Como chegar
              </Link>
              <Link
                href="/cultos"
                className="inline-flex items-center gap-2 rounded-full border border-kerigma-blueDark/30 bg-white text-kerigma-blueDark text-sm font-semibold px-5 py-2.5 hover:bg-kerigma-sky transition"
              >
                Agenda completa →
              </Link>
            </div>
          </div>
        </article>
      </section>

      {/* DESTAQUES — devocional, rádio, oração */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-6">
        <div className="grid gap-5 md:grid-cols-3">
          {/* Devocional do dia */}
          <article className="rounded-2xl bg-white border border-kerigma-skyDark/60 p-6 shadow-soft flex flex-col">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-kerigma-blueDark font-semibold">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
              Devocional do dia
            </div>
            <h3 className="mt-3 text-lg font-semibold text-kerigma-ink">
              Esperança que renova
            </h3>
            <p className="mt-1 text-sm text-kerigma-muted flex-1">
              Há momentos em que a fé caminha em silêncio — mas é justamente ali
              que Deus opera. Confie: a esperança que vem do alto não decepciona.
            </p>
            <Link
              href="/devocional"
              className="mt-4 inline-flex items-center text-sm font-semibold text-kerigma-blueDark hover:text-kerigma-blue"
            >
              Ler devocional →
            </Link>
          </article>

          {/* Rádio ao vivo */}
          <article className="rounded-2xl bg-gradient-to-br from-kerigma-blueDark to-kerigma-blue text-white p-6 shadow-glow flex flex-col">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-white/80 font-semibold">
              <span className="relative inline-flex h-2.5 w-2.5">
                <span className="live-dot absolute inline-flex h-full w-full" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-kerigma-red" />
              </span>
              Ao vivo agora
            </div>
            <h3 className="mt-3 text-xl font-semibold">Rádio Kerigma</h3>
            <p className="mt-1 text-sm text-white/80 flex-1">
              A trilha sonora da sua fé, 24 horas por dia. Louvor, palavra e
              comunhão sem parar.
            </p>
            <Link
              href="/radio"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-white text-kerigma-blueDark text-sm font-semibold px-4 py-2 hover:bg-kerigma-sky transition"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
              Ouvir ao vivo
            </Link>
          </article>

          {/* Pedido de oração */}
          <article className="rounded-2xl bg-white border border-kerigma-red/30 p-6 shadow-soft flex flex-col">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-kerigma-red font-semibold">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              Pedido de oração
            </div>
            <h3 className="mt-3 text-lg font-semibold text-kerigma-ink">
              Estamos com você
            </h3>
            <p className="mt-1 text-sm text-kerigma-muted flex-1">
              Compartilhe seu motivo de oração. Nossa equipe pastoral vai
              interceder por você nesta semana.
            </p>
            <Link
              href="/contato"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-kerigma-red text-white text-sm font-semibold px-4 py-2 hover:bg-kerigma-redDark transition"
            >
              Enviar pedido
            </Link>
          </article>
        </div>
      </section>

      {/* EVENTOS DESTAQUE */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-24">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
              Próximos encontros
            </p>
            <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-kerigma-ink">
              Eventos que marcam vidas
            </h2>
          </div>
          <Link
            href="/eventos"
            className="text-sm font-semibold text-kerigma-blueDark hover:text-kerigma-blue"
          >
            Ver todos →
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <article className="group relative overflow-hidden rounded-3xl border border-kerigma-skyDark/70 bg-white shadow-soft">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-kerigma-blueDark via-kerigma-blue to-kerigma-red" />
            <div className="p-7">
              <span className="inline-flex items-center rounded-full bg-kerigma-sky text-kerigma-blueDark text-xs font-semibold px-3 py-1 uppercase tracking-wider">
                Carnaval
              </span>
              <h3 className="mt-4 text-2xl font-semibold text-kerigma-ink">
                Recriar
              </h3>
              <p className="mt-2 text-kerigma-muted">
                O retiro do Carnaval da Kerigma. Quatro dias de comunhão, palavra
                e renovação para começar o ano com o coração no lugar certo.
              </p>
              <p className="mt-4 text-sm text-kerigma-blueDark font-semibold">
                Inscrições em breve
              </p>
            </div>
          </article>

          <article className="group relative overflow-hidden rounded-3xl border border-kerigma-skyDark/70 bg-gradient-to-br from-white to-kerigma-sky shadow-soft">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-kerigma-red via-kerigma-blue to-kerigma-blueDark" />
            <div className="p-7">
              <span className="inline-flex items-center rounded-full bg-kerigma-red/10 text-kerigma-red text-xs font-semibold px-3 py-1 uppercase tracking-wider">
                Especial
              </span>
              <h3 className="mt-4 text-2xl font-semibold text-kerigma-ink">
                Encontro com Deus
              </h3>
              <p className="mt-2 text-kerigma-muted">
                Três dias para você se desconectar do mundo e se conectar com o
                Pai.{" "}
                <span className="italic text-kerigma-blueDark">
                  &ldquo;Eu vi Deus face a face — e minha vida foi mudada.&rdquo;
                </span>
              </p>
              <p className="mt-4 text-sm text-kerigma-red font-semibold">
                Próxima edição: a confirmar
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* CHAMADA FINAL */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-24">
        <div className="rounded-3xl bg-kerigma-blueDark text-white p-10 md:p-14 shadow-glow relative overflow-hidden">
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-kerigma-blue/40 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-kerigma-red/30 blur-3xl" />
          <div className="relative max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-semibold leading-tight">
              Sua primeira vez na Kerigma?
            </h2>
            <p className="mt-3 text-white/80 text-lg">
              A gente prepara um lugar pra você. Venha, traga quem você ama —
              será uma alegria receber você.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/cultos"
                className="inline-flex items-center gap-2 rounded-full bg-white text-kerigma-blueDark text-sm font-semibold px-6 py-3 hover:bg-kerigma-sky transition"
              >
                Como chegar
              </Link>
              <Link
                href="/contato"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 text-white text-sm font-semibold px-6 py-3 hover:bg-white/10 transition"
              >
                Fale com um pastor
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
