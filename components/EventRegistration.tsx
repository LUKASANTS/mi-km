"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useLocalStorageState } from "@/lib/useLocalStorageState";

type Inscricao = {
  eventoSlug: string;
  nome: string;
  telefone: string;
  email: string;
  acompanhantes: number;
  createdAt: number;
};

export default function EventRegistration({
  eventoSlug,
  eventoName,
  vagasTotal,
  vagasOcupadas,
  preco,
}: {
  eventoSlug: string;
  eventoName: string;
  vagasTotal: number;
  vagasOcupadas: number;
  preco?: { valor: number; condicoes?: string };
}) {
  const [open, setOpen] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [inscricoes, setInscricoes] = useLocalStorageState<Inscricao[]>(
    "mikm:event-registrations",
    []
  );
  const [extraOcupadas, setExtraOcupadas] = useLocalStorageState<Record<string, number>>(
    "mikm:event-extra",
    {}
  );

  // Form
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [acomp, setAcomp] = useState(0);

  const totalOcupadas = vagasOcupadas + (extraOcupadas[eventoSlug] ?? 0);
  const restantes = Math.max(0, vagasTotal - totalOcupadas);
  const pct = Math.min(100, Math.round((totalOcupadas / vagasTotal) * 100));

  const eraInscrito = inscricoes.some((i) => i.eventoSlug === eventoSlug);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const inscricao: Inscricao = {
      eventoSlug,
      nome: nome.trim(),
      telefone: telefone.trim(),
      email: email.trim(),
      acompanhantes: acomp,
      createdAt: Date.now(),
    };
    setInscricoes((prev) => [inscricao, ...prev.filter((i) => i.eventoSlug !== eventoSlug)]);
    setExtraOcupadas((prev) => ({
      ...prev,
      [eventoSlug]: (prev[eventoSlug] ?? 0) + 1 + acomp,
    }));
    console.log("[Inscrição evento]", inscricao);
    setConfirmed(true);
    setTimeout(() => {
      setOpen(false);
      setConfirmed(false);
      setNome("");
      setTelefone("");
      setEmail("");
      setAcomp(0);
    }, 4500);
  };

  return (
    <>
      <div className="rounded-3xl bg-white border border-kerigma-skyDark/60 p-6 shadow-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
              Inscrições abertas
            </p>
            <h3 className="mt-1 text-2xl font-semibold text-kerigma-ink">
              Restam <span className="text-kerigma-red">{restantes}</span> vagas
            </h3>
          </div>
          {preco && (
            <p className="text-right">
              <span className="text-2xl font-semibold text-kerigma-ink">
                R$ {preco.valor}
              </span>
              {preco.condicoes && (
                <span className="block text-xs text-kerigma-muted mt-1">
                  {preco.condicoes}
                </span>
              )}
            </p>
          )}
        </div>
        <div className="mt-4 h-2 rounded-full bg-kerigma-sky overflow-hidden">
          <div
            className={`h-full transition-all ${
              pct > 85
                ? "bg-gradient-to-r from-kerigma-red to-kerigma-redDark"
                : "bg-gradient-to-r from-kerigma-blue to-kerigma-blueDark"
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-kerigma-muted">
          {totalOcupadas} de {vagasTotal} vagas preenchidas
        </p>

        <button
          type="button"
          onClick={() => setOpen(true)}
          disabled={restantes === 0}
          className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-kerigma-red text-white text-sm font-semibold px-6 py-3 hover:bg-kerigma-redDark transition disabled:bg-kerigma-muted disabled:cursor-not-allowed"
        >
          {restantes === 0 ? "Vagas esgotadas" : eraInscrito ? "Editar minha inscrição" : "Quero participar"}
        </button>
        {eraInscrito && (
          <p className="mt-3 text-xs text-center text-kerigma-blueDark font-semibold">
            ✓ Você já está inscrito neste evento
          </p>
        )}
      </div>

      {/* Modal */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <div className="relative w-full max-w-lg rounded-3xl bg-white shadow-glow overflow-hidden">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar"
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-kerigma-muted hover:bg-kerigma-soft transition z-10"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>

            {confirmed ? (
              <div className="p-8 md:p-10 text-center">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-kerigma-red text-white">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </span>
                <h3 className="mt-4 text-2xl font-semibold text-kerigma-ink">
                  Inscrição confirmada!
                </h3>
                <p className="mt-2 text-kerigma-muted">
                  Em breve enviaremos os detalhes pelo WhatsApp.
                </p>
                <p className="mt-1 text-sm text-kerigma-muted">
                  Que alegria ter você no <strong>{eventoName}</strong>! 🙏
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="p-6 md:p-8">
                <p className="text-xs uppercase tracking-[0.18em] text-kerigma-blueDark font-semibold">
                  Inscrição
                </p>
                <h3 className="mt-1 text-xl font-semibold text-kerigma-ink">
                  {eventoName}
                </h3>
                <p className="mt-1 text-sm text-kerigma-muted">
                  Preencha pra garantir sua vaga.
                </p>

                <div className="mt-5 space-y-3">
                  <input
                    type="text"
                    required
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Seu nome completo *"
                    className="w-full rounded-xl bg-white border border-kerigma-skyDark px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-kerigma-blue"
                  />
                  <input
                    type="tel"
                    required
                    value={telefone}
                    onChange={(e) => setTelefone(e.target.value)}
                    placeholder="WhatsApp (com DDD) *"
                    className="w-full rounded-xl bg-white border border-kerigma-skyDark px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-kerigma-blue"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="E-mail (opcional)"
                    className="w-full rounded-xl bg-white border border-kerigma-skyDark px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-kerigma-blue"
                  />
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-kerigma-blueDark">
                      Acompanhantes
                    </label>
                    <div className="mt-1 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setAcomp((a) => Math.max(0, a - 1))}
                        className="h-10 w-10 rounded-full bg-kerigma-sky text-kerigma-blueDark font-semibold hover:bg-kerigma-skyDark"
                      >
                        −
                      </button>
                      <span className="text-xl font-semibold text-kerigma-ink min-w-[2rem] text-center">
                        {acomp}
                      </span>
                      <button
                        type="button"
                        onClick={() => setAcomp((a) => Math.min(10, a + 1))}
                        className="h-10 w-10 rounded-full bg-kerigma-sky text-kerigma-blueDark font-semibold hover:bg-kerigma-skyDark"
                      >
                        +
                      </button>
                      <span className="text-sm text-kerigma-muted">
                        {acomp === 0 ? "Só você" : `${acomp + 1} pessoas no total`}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-kerigma-red text-white text-sm font-semibold px-6 py-3 hover:bg-kerigma-redDark transition"
                >
                  Confirmar inscrição
                </button>
                <p className="mt-3 text-xs text-center text-kerigma-muted">
                  Tudo feito com sigilo. Detalhes do pagamento vão pelo WhatsApp.
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
