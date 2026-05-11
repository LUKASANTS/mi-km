import Link from "next/link";
import type { Metadata } from "next";
import { SONGS_KIDS, ANIMACOES, HISTORIAS, ANIVERSARIANTES } from "@/lib/criancas";
import KidsMusicCard from "@/components/KidsMusicCard";
import KidsAnimacaoCard from "@/components/KidsAnimacaoCard";

export const metadata: Metadata = {
  title: "Cantinho das Crianças — MI-KM",
  description:
    "Música, histórias da Bíblia, animações e atividades pros pequenos da Kerigma.",
};

export default function CriancasPage() {
  return (
    <>
      {/* HERO lúdico */}
      <section className="relative overflow-hidden bg-gradient-to-br from-yellow-300 via-pink-400 to-sky-400">
        {/* Bolhas animadas */}
        <span className="absolute top-10 left-[10%] h-16 w-16 rounded-full bg-white/40 blur-sm animate-bounce" style={{ animationDuration: "4s" }} />
        <span className="absolute top-32 right-[15%] h-10 w-10 rounded-full bg-white/40 blur-sm animate-bounce" style={{ animationDuration: "5s", animationDelay: "0.6s" }} />
        <span className="absolute bottom-16 left-[20%] h-12 w-12 rounded-full bg-white/40 blur-sm animate-bounce" style={{ animationDuration: "6s", animationDelay: "1.2s" }} />
        <span className="absolute top-40 left-[60%] h-20 w-20 rounded-full bg-yellow-200/60 blur-md animate-pulse" />

        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
          <Link
            href="/ministerios"
            className="inline-flex items-center gap-1 text-sm text-white/90 hover:text-white drop-shadow"
          >
            ← Todos os ministérios
          </Link>
          <p className="mt-3 text-5xl">🎈🌈⭐</p>
          <h1
            className="mt-3 text-5xl md:text-7xl font-bold leading-[0.95] text-white drop-shadow-lg"
            style={{ fontFamily: "'Comic Sans MS', 'Marker Felt', system-ui, sans-serif" }}
          >
            Cantinho das Crianças
          </h1>
          <p className="mt-4 text-lg md:text-xl text-white/95 max-w-xl mx-auto font-semibold drop-shadow">
            Música, histórias, animações e brincadeiras —
            tudo num só lugar pra alegria dos pequenos.
          </p>
        </div>
      </section>

      {/* MÚSICAS */}
      <section className="bg-pink-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-3xl">🎵</p>
            <h2
              className="mt-2 text-3xl md:text-4xl font-bold text-pink-700"
              style={{ fontFamily: "'Comic Sans MS', system-ui, sans-serif" }}
            >
              Músicas pra cantar junto
            </h2>
            <p className="mt-2 text-pink-900/70 font-semibold">
              Aperta o play e canta com a gente!
            </p>
          </div>
          <div className="mt-10 grid gap-5 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {SONGS_KIDS.map((s) => (
              <KidsMusicCard key={s.id} song={s} />
            ))}
          </div>
        </div>
      </section>

      {/* HISTÓRIAS BÍBLICAS */}
      <section className="bg-yellow-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-3xl">📖</p>
            <h2
              className="mt-2 text-3xl md:text-4xl font-bold text-amber-700"
              style={{ fontFamily: "'Comic Sans MS', system-ui, sans-serif" }}
            >
              Histórias da Bíblia
            </h2>
            <p className="mt-2 text-amber-900/70 font-semibold">
              Toque na história pra começar a leitura interativa.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HISTORIAS.map((h) => (
              <Link
                key={h.slug}
                href={`/ministerios/criancas/historias/${h.slug}`}
                className="group rounded-3xl bg-white shadow-soft hover:shadow-glow transition overflow-hidden"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={h.cover}
                    alt={h.title}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-yellow-300 text-3xl shadow-glow">
                    {h.emoji}
                  </span>
                </div>
                <div className="p-5">
                  <h3
                    className="text-xl font-bold text-amber-700"
                    style={{ fontFamily: "'Comic Sans MS', system-ui, sans-serif" }}
                  >
                    {h.title}
                  </h3>
                  <p className="mt-1 text-sm text-amber-900/70 font-semibold">
                    {h.paginas.length} páginas • Toque pra começar →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ANIMAÇÕES */}
      <section className="bg-sky-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-3xl">🎬</p>
            <h2
              className="mt-2 text-3xl md:text-4xl font-bold text-sky-700"
              style={{ fontFamily: "'Comic Sans MS', system-ui, sans-serif" }}
            >
              Animações e desenhos
            </h2>
            <p className="mt-2 text-sky-900/70 font-semibold">
              Diversão com mensagem boa.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ANIMACOES.map((a) => (
              <KidsAnimacaoCard key={a.id} animacao={a} />
            ))}
          </div>
        </div>
      </section>

      {/* JOGOS / QUIZ — placeholder */}
      <section className="bg-green-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-3xl">🎮</p>
            <h2
              className="mt-2 text-3xl md:text-4xl font-bold text-green-700"
              style={{ fontFamily: "'Comic Sans MS', system-ui, sans-serif" }}
            >
              Jogos e Quiz Bíblico
            </h2>
            <p className="mt-2 text-green-900/70 font-semibold">
              Em breve! Pré-estreia das brincadeiras:
            </p>
          </div>
          <div className="mt-10 grid gap-4 grid-cols-2 md:grid-cols-4">
            {[
              { emoji: "👑", title: "Quem foi Davi?" },
              { emoji: "🌊", title: "A arca de Noé" },
              { emoji: "🦁", title: "Daniel e o leão" },
              { emoji: "🐟", title: "Os 5 pães e 2 peixes" },
            ].map((g, i) => (
              <button
                key={i}
                type="button"
                disabled
                className="rounded-2xl bg-white p-5 shadow-soft opacity-90 cursor-not-allowed text-center"
              >
                <p className="text-4xl">{g.emoji}</p>
                <p className="mt-2 font-bold text-green-700">{g.title}</p>
                <p className="mt-1 text-[11px] text-green-600/80 font-semibold uppercase tracking-wider">
                  em breve
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ANIVERSARIANTES */}
      <section className="bg-pink-100 py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-3xl">🎂🎉</p>
            <h2
              className="mt-2 text-3xl md:text-4xl font-bold text-pink-700"
              style={{ fontFamily: "'Comic Sans MS', system-ui, sans-serif" }}
            >
              Aniversariantes do mês
            </h2>
          </div>
          <div className="mt-10 grid gap-4 grid-cols-2 md:grid-cols-5">
            {ANIVERSARIANTES.map((a, i) => (
              <div
                key={i}
                className="rounded-3xl bg-white p-5 shadow-soft text-center"
              >
                <p className="text-4xl">🎈</p>
                <p className="mt-2 text-xl font-bold text-pink-700">{a.nome}</p>
                <p className="text-sm text-pink-600/80 font-semibold">
                  {a.idade} aninhos
                </p>
                <p className="mt-2 inline-flex rounded-full bg-pink-200 text-pink-700 text-[11px] font-bold px-2.5 py-0.5">
                  Dia {a.dia}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-pink-700 font-semibold">
            Que Deus abençoe vocês! 💝
          </p>
        </div>
      </section>

      {/* PARA OS PAIS */}
      <section className="bg-kerigma-soft py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-kerigma-skyDark/60 p-7">
            <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
              Para os pais
            </p>
            <h3 className="mt-1 text-xl font-semibold text-kerigma-ink">
              Tudo que vocês precisam saber
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-kerigma-ink">
              <li>• Aulas aos domingos das 9h às 11h, no Espaço Kids da igreja</li>
              <li>• Equipe treinada e com background check (todos os tios e tias)</li>
              <li>• Política de segurança: nunca uma criança fica sozinha com adulto</li>
              <li>• Devolução só pra quem buscou (com a senha do dia)</li>
              <li>• Cardápio sem alergênicos comuns nos lanchinhos</li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="/cultos"
                className="inline-flex items-center gap-2 rounded-full bg-kerigma-blueDark text-white text-sm font-semibold px-5 py-2.5 hover:bg-kerigma-ink transition"
              >
                Ver agenda dos cultos
              </a>
              <a
                href="https://wa.me/5500000000000?text=Quero%20saber%20mais%20sobre%20o%20minist%C3%A9rio%20infantil"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-kerigma-skyDark bg-white text-kerigma-blueDark text-sm font-semibold px-5 py-2.5 hover:bg-kerigma-sky transition"
              >
                Falar com a tia coordenadora
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="h-24" />
    </>
  );
}
