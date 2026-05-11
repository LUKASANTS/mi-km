"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  CATEGORIES,
  type Prayer,
  type PrayerCategory,
  SEED_PRAYERS,
  timeAgo,
} from "@/lib/prayerWall";
import { useLocalStorageState } from "@/lib/useLocalStorageState";

export default function PrayerWall() {
  // Pedidos enviados pelo próprio usuário (persistidos)
  const [mine, setMine] = useLocalStorageState<Prayer[]>("mikm:my-prayers", []);
  // Quantos eu já cliquei "estou orando" (mapa id -> bool)
  const [prayed, setPrayed] = useLocalStorageState<Record<string, boolean>>(
    "mikm:prayed",
    {}
  );
  // Contador local que somamos por cima do seed
  const [extraCount, setExtraCount] = useLocalStorageState<Record<string, number>>(
    "mikm:prayer-counts",
    {}
  );

  const [filter, setFilter] = useState<PrayerCategory | "todos">("todos");

  // Form
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [category, setCategory] = useState<PrayerCategory>("outros");
  const [anon, setAnon] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Stats animados
  const [stats, setStats] = useState({ pedidos: 1247, oracoes: 8421 });
  useEffect(() => {
    const t = setInterval(() => {
      setStats((s) => ({
        pedidos: s.pedidos + Math.round(Math.random() * 1.6),
        oracoes: s.oracoes + Math.round(Math.random() * 6),
      }));
    }, 8000);
    return () => clearInterval(t);
  }, []);

  const all = useMemo<Prayer[]>(() => {
    return [...mine, ...SEED_PRAYERS];
  }, [mine]);

  const filtered = useMemo(() => {
    if (filter === "todos") return all;
    return all.filter((p) => p.category === filter);
  }, [all, filter]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const p: Prayer = {
      id: `mine-${Date.now()}`,
      name: anon ? null : name.trim() || null,
      category,
      text: text.trim(),
      praying: 1,
      createdAt: Date.now(),
    };
    setMine((m) => [p, ...m]);
    setName("");
    setText("");
    setCategory("outros");
    setAnon(false);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const togglePray = (id: string) => {
    if (prayed[id]) {
      setPrayed((p) => {
        const n = { ...p };
        delete n[id];
        return n;
      });
      setExtraCount((c) => ({ ...c, [id]: (c[id] ?? 0) - 1 }));
    } else {
      setPrayed((p) => ({ ...p, [id]: true }));
      setExtraCount((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
    }
  };

  return (
    <div>
      {/* Stats banner */}
      <div className="rounded-3xl bg-kerigma-blueDark text-white p-6 md:p-8 shadow-glow relative overflow-hidden">
        <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-kerigma-red/30 blur-3xl" />
        <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-kerigma-blue/40 blur-3xl" />
        <div className="relative grid sm:grid-cols-2 gap-4 text-center">
          <div>
            <p className="text-3xl md:text-4xl font-semibold tabular-nums">
              {stats.pedidos.toLocaleString("pt-BR")}
            </p>
            <p className="text-xs uppercase tracking-wider text-white/70 mt-1">
              Pedidos atendidos este mês
            </p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-semibold tabular-nums">
              {stats.oracoes.toLocaleString("pt-BR")}
            </p>
            <p className="text-xs uppercase tracking-wider text-white/70 mt-1">
              Orações registradas pela comunidade
            </p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form
        id="enviar-pedido"
        onSubmit={onSubmit}
        className="mt-8 rounded-3xl bg-white border border-kerigma-skyDark/60 p-6 md:p-8 shadow-soft scroll-mt-24"
      >
        <h3 className="text-xl font-semibold text-kerigma-ink">
          Compartilhe seu pedido
        </h3>
        <p className="mt-1 text-sm text-kerigma-muted">
          Aparece no mural na hora. A comunidade ora junto.
        </p>

        <div className="mt-5 grid sm:grid-cols-2 gap-3">
          <input
            type="text"
            value={name}
            disabled={anon}
            onChange={(e) => setName(e.target.value)}
            placeholder={anon ? "(será enviado anônimo)" : "Seu nome (opcional)"}
            className="rounded-xl bg-white border border-kerigma-skyDark px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-kerigma-blue disabled:bg-kerigma-soft"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as PrayerCategory)}
            className="rounded-xl bg-white border border-kerigma-skyDark px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-kerigma-blue"
          >
            {CATEGORIES.filter((c) => c.id !== "todos").map((c) => (
              <option key={c.id} value={c.id}>
                {c.emoji} {c.label}
              </option>
            ))}
          </select>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
          rows={4}
          placeholder="Compartilhe seu motivo de oração..."
          className="mt-3 w-full rounded-xl bg-white border border-kerigma-skyDark px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-kerigma-blue resize-none"
        />

        <div className="mt-3 flex items-center justify-between gap-3 flex-wrap">
          <label className="flex items-center gap-2 text-sm text-kerigma-muted cursor-pointer">
            <input
              type="checkbox"
              checked={anon}
              onChange={(e) => setAnon(e.target.checked)}
              className="h-4 w-4 accent-kerigma-blueDark"
            />
            Enviar anônimo
          </label>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-kerigma-red text-white text-sm font-semibold px-6 py-2.5 hover:bg-kerigma-redDark transition"
          >
            Enviar pedido 🙏
          </button>
        </div>

        {submitted && (
          <div className="mt-4 rounded-xl bg-kerigma-sky border-l-4 border-kerigma-blueDark p-3">
            <p className="text-sm text-kerigma-blueDark font-semibold">
              ✓ Pedido recebido — está no topo do mural agora.
            </p>
            <p className="text-xs text-kerigma-muted mt-1">
              A comunidade já pode orar com você.
            </p>
          </div>
        )}
      </form>

      {/* Filtros */}
      <div className="mt-10 flex items-center gap-2 overflow-x-auto pb-2 -mx-1 px-1">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setFilter(c.id as PrayerCategory | "todos")}
            className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition ${
              filter === c.id
                ? "bg-kerigma-blueDark text-white shadow-soft"
                : "bg-white border border-kerigma-skyDark text-kerigma-blueDark hover:bg-kerigma-sky"
            }`}
          >
            <span>{c.emoji}</span>
            {c.label}
          </button>
        ))}
      </div>

      {/* Mural */}
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {filtered.map((p) => {
          const cat = CATEGORIES.find((c) => c.id === p.category)!;
          const isMine = p.id.startsWith("mine-");
          const count = p.praying + (extraCount[p.id] ?? 0);
          const iAmPraying = !!prayed[p.id];
          return (
            <article
              key={p.id}
              className={`rounded-2xl bg-white border p-5 shadow-soft transition ${
                isMine ? "border-kerigma-red/40" : "border-kerigma-skyDark/60"
              }`}
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-kerigma-sky text-kerigma-blueDark text-[10px] font-semibold px-2.5 py-0.5 uppercase tracking-wider">
                    {cat.emoji} {cat.label}
                  </span>
                  {isMine && (
                    <span className="inline-flex items-center rounded-full bg-kerigma-red text-white text-[10px] font-semibold px-2.5 py-0.5 uppercase tracking-wider">
                      Acabou de enviar
                    </span>
                  )}
                </div>
                <span className="text-[11px] text-kerigma-muted">
                  {timeAgo(p.createdAt)}
                </span>
              </div>

              <p className="mt-3 text-kerigma-ink leading-relaxed">{p.text}</p>

              <div className="mt-4 flex items-center justify-between gap-3 flex-wrap">
                <p className="text-xs text-kerigma-muted">
                  {p.name ? (
                    <>
                      <strong className="text-kerigma-ink">{p.name}</strong>
                      {p.age && <span>, {p.age}</span>}
                    </>
                  ) : (
                    <em>Anônimo</em>
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => togglePray(p.id)}
                  className={`inline-flex items-center gap-2 rounded-full text-sm font-semibold px-4 py-2 transition ${
                    iAmPraying
                      ? "bg-kerigma-red text-white"
                      : "bg-kerigma-sky text-kerigma-blueDark hover:bg-kerigma-skyDark"
                  }`}
                >
                  🙏 {iAmPraying ? "Você está orando" : "Estou orando por você"}
                  <span
                    className={`inline-flex items-center justify-center min-w-[1.5rem] h-5 rounded-full text-[11px] font-semibold tabular-nums ${
                      iAmPraying
                        ? "bg-white text-kerigma-red"
                        : "bg-white text-kerigma-blueDark"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              </div>
            </article>
          );
        })}

        {filtered.length === 0 && (
          <p className="md:col-span-2 text-center text-kerigma-muted py-12">
            Nenhum pedido nesta categoria ainda.
          </p>
        )}
      </div>
    </div>
  );
}
