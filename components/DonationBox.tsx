"use client";

import { useEffect, useState } from "react";
import { useLocalStorageState } from "@/lib/useLocalStorageState";

const SUGGESTED = [25, 50, 100, 250, 500];
const PIX_KEY = "doar@kerigma.com.br"; // placeholder
const PIX_QR_URL = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(
  "00020126360014BR.GOV.BCB.PIX0114" + PIX_KEY + "5204000053039865802BR5913MIKERIGMA6009SAO PAULO62070503***6304"
)}`;

export default function DonationBox() {
  const [amount, setAmount] = useState<number>(50);
  const [custom, setCustom] = useState<string>("");
  const [recurring, setRecurring] = useLocalStorageState<boolean>(
    "mikm:donation-recurring",
    false
  );
  const [method, setMethod] = useState<"pix" | "cartao" | "boleto">("pix");
  const [copied, setCopied] = useState(false);

  // Total arrecadado animado
  const [raised, setRaised] = useState(8420);
  useEffect(() => {
    const i = setInterval(() => {
      setRaised((r) => r + Math.round(Math.random() * 18));
    }, 11000);
    return () => clearInterval(i);
  }, []);

  const goal = 15000;
  const pct = Math.min(100, Math.round((raised / goal) * 100));

  const finalAmount = custom ? parseFloat(custom) || 0 : amount;

  const copyPix = async () => {
    try {
      await navigator.clipboard.writeText(PIX_KEY);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  return (
    <div className="rounded-3xl bg-white border border-kerigma-skyDark/60 shadow-soft overflow-hidden">
      {/* Meta do mês */}
      <div className="bg-gradient-to-br from-orange-500 to-kerigma-red text-white p-6">
        <div className="flex items-end justify-between flex-wrap gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-white/85 font-semibold">
              Meta de maio
            </p>
            <p className="mt-1 text-3xl md:text-4xl font-semibold tabular-nums">
              R$ {raised.toLocaleString("pt-BR")}
              <span className="text-base font-normal text-white/75">
                {" "}/ R$ {goal.toLocaleString("pt-BR")}
              </span>
            </p>
          </div>
          <span className="inline-flex items-center rounded-full bg-white/20 text-white text-xs font-semibold px-3 py-1">
            {pct}%
          </span>
        </div>
        <div className="mt-4 h-2 rounded-full bg-white/20 overflow-hidden">
          <div
            className="h-full bg-white transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="p-6 md:p-8">
        {/* Tipo: pontual / mensal */}
        <div className="inline-flex p-1 rounded-full bg-kerigma-sky">
          <button
            type="button"
            onClick={() => setRecurring(false)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${
              !recurring ? "bg-white shadow-soft text-kerigma-blueDark" : "text-kerigma-blueDark/70"
            }`}
          >
            Doação pontual
          </button>
          <button
            type="button"
            onClick={() => setRecurring(true)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${
              recurring ? "bg-white shadow-soft text-kerigma-blueDark" : "text-kerigma-blueDark/70"
            }`}
          >
            Mensal recorrente
          </button>
        </div>

        {/* Valores sugeridos */}
        <div className="mt-5 grid grid-cols-3 sm:grid-cols-5 gap-2">
          {SUGGESTED.map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => {
                setAmount(v);
                setCustom("");
              }}
              className={`rounded-xl border px-3 py-3 text-sm font-semibold transition ${
                amount === v && !custom
                  ? "bg-kerigma-blueDark text-white border-kerigma-blueDark"
                  : "bg-white border-kerigma-skyDark text-kerigma-ink hover:bg-kerigma-sky"
              }`}
            >
              R$ {v}
            </button>
          ))}
        </div>
        <input
          type="number"
          inputMode="decimal"
          value={custom}
          onChange={(e) => setCustom(e.target.value)}
          placeholder="Ou outro valor"
          className="mt-2 w-full rounded-xl bg-white border border-kerigma-skyDark px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-kerigma-blue"
        />

        {/* Método */}
        <div className="mt-5">
          <p className="text-xs uppercase tracking-wider font-semibold text-kerigma-blueDark">
            Método de pagamento
          </p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {(["pix", "cartao", "boleto"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMethod(m)}
                className={`rounded-xl border px-3 py-2.5 text-xs font-semibold uppercase tracking-wider transition ${
                  method === m
                    ? "bg-kerigma-red text-white border-kerigma-red"
                    : "bg-white border-kerigma-skyDark text-kerigma-blueDark hover:bg-kerigma-sky"
                }`}
              >
                {m === "pix" ? "PIX" : m === "cartao" ? "Cartão" : "Boleto"}
              </button>
            ))}
          </div>
        </div>

        {/* Resultado por método */}
        {method === "pix" && (
          <div className="mt-6 rounded-2xl bg-kerigma-sky p-5">
            <div className="grid sm:grid-cols-[180px_1fr] gap-4 items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PIX_QR_URL}
                alt="QR Code PIX"
                className="w-44 h-44 rounded-xl bg-white p-2 mx-auto sm:mx-0"
              />
              <div>
                <p className="text-xs uppercase tracking-wider text-kerigma-blueDark font-semibold">
                  PIX — chave de e-mail
                </p>
                <p className="mt-1 text-lg font-semibold text-kerigma-ink break-all">
                  {PIX_KEY}
                </p>
                <p className="mt-1 text-sm text-kerigma-muted">
                  Doe <strong className="text-kerigma-ink">R$ {finalAmount}</strong>
                  {recurring && " • mensal"}
                </p>
                <button
                  type="button"
                  onClick={copyPix}
                  className="mt-3 inline-flex items-center gap-2 rounded-full bg-kerigma-blueDark text-white text-sm font-semibold px-5 py-2.5 hover:bg-kerigma-ink transition"
                >
                  {copied ? "✓ Chave copiada" : "Copiar chave PIX"}
                </button>
              </div>
            </div>
          </div>
        )}

        {method === "cartao" && (
          <div className="mt-6 rounded-2xl bg-kerigma-sky p-5">
            <p className="text-sm text-kerigma-ink">
              Pagamento por cartão estará disponível em breve via gateway seguro.
            </p>
            <p className="mt-2 text-xs text-kerigma-muted">
              Por enquanto: PIX é o método mais rápido. Em até 1 dia útil entra
              em contato a equipe administrativa.
            </p>
          </div>
        )}

        {method === "boleto" && (
          <div className="mt-6 rounded-2xl bg-kerigma-sky p-5">
            <p className="text-sm text-kerigma-ink">
              Solicite o boleto por e-mail:{" "}
              <a
                href="mailto:doar@kerigma.com.br"
                className="font-semibold text-kerigma-blueDark hover:text-kerigma-blue"
              >
                doar@kerigma.com.br
              </a>
            </p>
            <p className="mt-2 text-xs text-kerigma-muted">
              A equipe envia em até 1 dia útil com o valor combinado.
            </p>
          </div>
        )}

        <p className="mt-5 text-[11px] text-kerigma-muted">
          Doações são aplicadas integralmente nos movimentos sociais do Karisma.
          Relatório mensal disponível pra qualquer doador que solicitar.
        </p>
      </div>
    </div>
  );
}
