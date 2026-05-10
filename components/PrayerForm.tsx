"use client";

import { useState, type FormEvent } from "react";

export default function PrayerForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [reason, setReason] = useState("");
  const [anon, setAnon] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: integrar com Supabase / endpoint quando o painel admin existir
    console.log("[Pedido de oração]", {
      nome: anon ? "(anônimo)" : name,
      telefone: anon ? "(anônimo)" : phone,
      motivo: reason,
      anonimo: anon,
    });
    setSubmitted(true);
    setName("");
    setPhone("");
    setReason("");
    setAnon(false);
    setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <div className="relative">
      <form
        onSubmit={onSubmit}
        className="rounded-3xl bg-white border border-kerigma-skyDark/60 p-7 md:p-9 shadow-soft space-y-5"
      >
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-kerigma-blueDark">
              Seu nome
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={anon}
              required={!anon}
              placeholder={anon ? "(será enviado anônimo)" : "Como podemos te chamar?"}
              className="mt-1 w-full rounded-xl bg-white border border-kerigma-skyDark px-4 py-2.5 text-sm text-kerigma-ink placeholder-kerigma-muted/70 focus:outline-none focus:ring-2 focus:ring-kerigma-blue focus:border-transparent disabled:bg-kerigma-soft disabled:text-kerigma-muted transition"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-kerigma-blueDark">
              Telefone <span className="text-kerigma-muted normal-case font-normal">(opcional)</span>
            </span>
            <input
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              disabled={anon}
              placeholder={anon ? "—" : "(00) 00000-0000"}
              className="mt-1 w-full rounded-xl bg-white border border-kerigma-skyDark px-4 py-2.5 text-sm text-kerigma-ink placeholder-kerigma-muted/70 focus:outline-none focus:ring-2 focus:ring-kerigma-blue focus:border-transparent disabled:bg-kerigma-soft disabled:text-kerigma-muted transition"
            />
          </label>
        </div>

        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wider text-kerigma-blueDark">
            Motivo da oração
          </span>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            required
            rows={5}
            placeholder="Conte com suas palavras. A gente vai interceder por você nesta semana."
            className="mt-1 w-full rounded-xl bg-white border border-kerigma-skyDark px-4 py-3 text-sm text-kerigma-ink placeholder-kerigma-muted/70 focus:outline-none focus:ring-2 focus:ring-kerigma-blue focus:border-transparent transition resize-none"
          />
        </label>

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={anon}
            onChange={(e) => setAnon(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-kerigma-blueDark"
          />
          <span className="text-sm text-kerigma-muted">
            Quero enviar de forma <strong className="text-kerigma-ink">anônima</strong> — só
            a equipe pastoral verá o motivo, sem nome ou telefone.
          </span>
        </label>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <p className="text-xs text-kerigma-muted">
            Tudo o que for compartilhado é tratado com sigilo pastoral.
          </p>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-kerigma-red text-white text-sm font-semibold px-6 py-3 shadow-soft hover:bg-kerigma-redDark transition"
          >
            Enviar pedido
          </button>
        </div>
      </form>

      {/* Toast de confirmação */}
      {submitted && (
        <div
          role="status"
          className="mt-5 rounded-2xl bg-kerigma-blueDark text-white p-5 shadow-glow flex items-start gap-3"
        >
          <span className="shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-kerigma-blueDark">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </span>
          <div>
            <p className="font-semibold">Pedido recebido</p>
            <p className="text-sm text-white/85 mt-0.5">
              Estaremos orando por você nesta semana. Que a paz de Cristo guarde
              o seu coração.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
