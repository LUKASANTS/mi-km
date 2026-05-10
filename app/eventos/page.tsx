import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Eventos — MI-KM",
  description:
    "Recriar, Encontro com Deus e os próximos eventos do MI-KM. Vem viver a Kerigma.",
};

const SMALL_EVENTS = [
  { date: "Sáb 30/05", time: "9h", name: "Café com a Família", description: "Manhã de comunhão no salão — café, pão e papo de coração com a igreja.", tag: "Encontro" },
  { date: "Sex 27/06", time: "20h", name: "Noite de Adoração", description: "Duas horas de louvor sem parar com a banda Ziv.", tag: "Adoração" },
  { date: "08–10/08", time: "—", name: "Conferência de Jovens", description: "Movimento Kerigma — três dias de imersão pra galera nova.", tag: "Jovens" },
  { date: "Jul/2026", time: "—", name: "Acampamento Infantil", description: "Férias com Deus pros pequenos — semana inteira de atividades.", tag: "Crianças" },
  { date: "Sáb 21/06", time: "19h", name: "Casais em Conexão", description: "Encontro mensal pra casais — palavra ministrada + jantar à luz de velas.", tag: "Casais" },
  { date: "Set/2026", time: "—", name: "Jornada de Discipulado", description: "Quadrimestre de formação intensiva pra novos membros.", tag: "Discipulado" },
];

// Mini calendário de Maio 2026 (mês atual no protótipo)
// Maio começa numa sexta-feira, tem 31 dias
const MAY_2026 = {
  monthLabel: "Maio 2026",
  // 0 = domingo, 1 = segunda...
  firstDayOfWeek: 5, // Sexta
  daysInMonth: 31,
  // Eventos a marcar (dia do mês)
  marked: {
    30: { name: "Café com a Família", accent: "blue" as const },
    27: { name: "Noite de Adoração", accent: "red" as const },
  } as Record<number, { name: string; accent: "blue" | "red" }>,
};

export default function EventosPage() {
  // Constrói grid de calendário com slots vazios no início
  const cells: (number | null)[] = [];
  for (let i = 0; i < MAY_2026.firstDayOfWeek; i++) cells.push(null);
  for (let d = 1; d <= MAY_2026.daysInMonth; d++) cells.push(d);

  return (
    <>
      <PageHero
        eyebrow="Programação especial"
        title="Eventos que transformam"
        description="Encontros que marcam vidas. Reserva sua agenda — Deus tá preparando coisa boa."
      />

      {/* DESTAQUES — Recriar e Encontro com Deus */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12 grid gap-6 md:grid-cols-2">
        {/* Recriar */}
        <article className="group relative overflow-hidden rounded-3xl border border-kerigma-skyDark/70 bg-white shadow-soft hover:shadow-glow transition">
          <div className="relative h-56 md:h-64 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1496545672447-f699b503d270?w=1200&h=600&fit=crop&q=80"
              alt="Retiro Recriar"
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <span className="absolute top-4 left-4 inline-flex items-center rounded-full bg-kerigma-blueDark text-white text-[10px] font-semibold px-3 py-1 uppercase tracking-wider shadow">
              Carnaval
            </span>
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <h3 className="text-2xl md:text-3xl font-semibold">Recriar</h3>
              <p className="mt-1 text-sm text-white/85">Próxima edição: Carnaval 2027</p>
            </div>
          </div>
          <div className="p-6 md:p-7">
            <p className="text-kerigma-muted">
              O retiro do Carnaval da Kerigma. Quatro dias num lugar especial,
              longe da correria, com momentos profundos de adoração, palavra,
              comunhão e descanso. É onde muita coisa muda.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs text-kerigma-muted">
              <span className="inline-flex items-center rounded-full bg-kerigma-sky text-kerigma-blueDark px-2.5 py-1 font-semibold">4 dias</span>
              <span className="inline-flex items-center rounded-full bg-kerigma-sky text-kerigma-blueDark px-2.5 py-1 font-semibold">Hospedagem inclusa</span>
              <span className="inline-flex items-center rounded-full bg-kerigma-sky text-kerigma-blueDark px-2.5 py-1 font-semibold">Pra todas as idades</span>
            </div>
            <Link
              href="/contato"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-kerigma-blueDark text-white text-sm font-semibold px-5 py-2.5 hover:bg-kerigma-ink transition"
            >
              Lista de espera
            </Link>
          </div>
        </article>

        {/* Encontro com Deus */}
        <article className="group relative overflow-hidden rounded-3xl border border-kerigma-skyDark/70 bg-white shadow-soft hover:shadow-glow transition">
          <div className="relative h-56 md:h-64 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1519491050282-7ceaee2a4cee?w=1200&h=600&fit=crop&q=80"
              alt="Encontro com Deus"
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
            <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-kerigma-red text-white text-[10px] font-semibold px-3 py-1 uppercase tracking-wider shadow">
              <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
              Especial
            </span>
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <h3 className="text-2xl md:text-3xl font-semibold">Encontro com Deus</h3>
              <p className="mt-1 text-sm text-white/85">Próxima edição: a confirmar</p>
            </div>
          </div>
          <div className="p-6 md:p-7">
            <p className="text-kerigma-muted">
              Três dias que podem mudar sua história. Vivência espiritual
              intensa, libertação, cura interior — e um novo começo. Vai pra
              Deus, volta diferente.
            </p>
            <blockquote className="mt-5 rounded-xl bg-kerigma-sky border-l-4 border-kerigma-red p-4 text-sm">
              <p className="italic text-kerigma-ink">
                &ldquo;Vi Deus face a face e minha vida foi mudada.&rdquo;
              </p>
              <footer className="mt-2 text-xs text-kerigma-muted font-semibold">
                — Maria, 34 anos
              </footer>
            </blockquote>
            <Link
              href="/contato"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-kerigma-red text-white text-sm font-semibold px-5 py-2.5 hover:bg-kerigma-redDark transition"
            >
              Quero participar
            </Link>
          </div>
        </article>
      </section>

      {/* PRÓXIMOS EVENTOS + Mini calendário */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Lista de eventos menores */}
          <div className="lg:col-span-2">
            <div className="flex items-end justify-between flex-wrap gap-2">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
                  Agenda do mês
                </p>
                <h2 className="mt-2 text-3xl font-semibold text-kerigma-ink">
                  Próximos eventos
                </h2>
              </div>
            </div>
            <ul className="mt-6 space-y-3">
              {SMALL_EVENTS.map((ev, i) => (
                <li
                  key={i}
                  className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 rounded-2xl bg-white border border-kerigma-skyDark/60 p-4 hover:shadow-soft transition"
                >
                  <div className="flex sm:flex-col items-center sm:items-start sm:min-w-[100px] gap-2 sm:gap-0">
                    <p className="text-sm font-semibold text-kerigma-blueDark">{ev.date}</p>
                    <p className="text-xs text-kerigma-muted">{ev.time}</p>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-kerigma-ink">{ev.name}</h3>
                      <span className="inline-flex items-center rounded-full bg-kerigma-sky text-kerigma-blueDark text-[10px] font-semibold px-2 py-0.5 uppercase tracking-wider">
                        {ev.tag}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-kerigma-muted">{ev.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Mini calendário */}
          <aside className="lg:sticky lg:top-20 self-start">
            <div className="rounded-3xl border border-kerigma-skyDark/60 bg-card-blue p-5 shadow-soft">
              <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
                Calendário
              </p>
              <h3 className="mt-1 text-lg font-semibold text-kerigma-ink">
                {MAY_2026.monthLabel}
              </h3>
              <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[10px] uppercase font-semibold text-kerigma-muted">
                {["D", "S", "T", "Q", "Q", "S", "S"].map((d, i) => (
                  <span key={i}>{d}</span>
                ))}
              </div>
              <div className="mt-2 grid grid-cols-7 gap-1">
                {cells.map((d, i) => {
                  if (d === null) return <span key={i} className="aspect-square" />;
                  const mark = MAY_2026.marked[d];
                  return (
                    <span
                      key={i}
                      className={`aspect-square flex items-center justify-center text-xs rounded-lg relative ${
                        mark
                          ? mark.accent === "red"
                            ? "bg-kerigma-red text-white font-semibold"
                            : "bg-kerigma-blueDark text-white font-semibold"
                          : "text-kerigma-ink hover:bg-white/60"
                      }`}
                      title={mark?.name}
                    >
                      {d}
                    </span>
                  );
                })}
              </div>
              <ul className="mt-5 space-y-2 text-xs">
                {Object.entries(MAY_2026.marked).map(([day, info]) => (
                  <li key={day} className="flex items-center gap-2">
                    <span
                      className={`inline-flex h-2 w-2 rounded-full ${
                        info.accent === "red" ? "bg-kerigma-red" : "bg-kerigma-blueDark"
                      }`}
                    />
                    <span className="text-kerigma-muted">
                      <span className="font-semibold text-kerigma-ink">{day}</span> — {info.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20">
        <div className="rounded-3xl bg-card-blue border border-kerigma-skyDark/60 p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-semibold text-kerigma-ink">
            Quer ficar por dentro?
          </h3>
          <p className="mt-3 text-kerigma-muted max-w-xl mx-auto">
            Receba o calendário no seu WhatsApp. Sem spam — só o que interessa.
          </p>
          <Link
            href="/contato"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-kerigma-blueDark text-white text-sm font-semibold px-6 py-3 hover:bg-kerigma-ink transition"
          >
            Quero receber
          </Link>
        </div>
      </section>
    </>
  );
}
