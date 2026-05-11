"use client";

const PHONE = "5500000000000"; // TODO: trocar pelo real

const ACTIONS = [
  {
    label: "Quero conhecer a igreja",
    msg: "Olá! Vi o site da Kerigma e gostaria de conhecer a igreja. Como funciona pra primeira visita?",
    icon: "👋",
  },
  {
    label: "Tenho uma dúvida",
    msg: "Olá! Tenho uma dúvida sobre a Kerigma — vocês podem me ajudar?",
    icon: "❓",
  },
  {
    label: "Quero falar com um pastor",
    msg: "Olá! Gostaria de marcar um aconselhamento pastoral. Quando seria possível?",
    icon: "🤝",
  },
  {
    label: "Quero servir / participar",
    msg: "Olá! Vi os ministérios no site e gostaria de saber como começar a servir.",
    icon: "💪",
  },
];

export default function WhatsAppQuickActions() {
  const open = (text: string) => {
    const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
    if (typeof window !== "undefined") window.open(url, "_blank");
  };

  return (
    <div className="rounded-3xl bg-card-blue border border-kerigma-skyDark/60 p-6 md:p-8 shadow-soft">
      <div className="text-center max-w-xl mx-auto">
        <span className="inline-flex items-center gap-2 rounded-full bg-kerigma-blueDark text-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]">
          WhatsApp
        </span>
        <h3 className="mt-3 text-2xl font-semibold text-kerigma-ink">
          Fala com a gente direto
        </h3>
        <p className="mt-2 text-kerigma-muted text-sm">
          Escolha o motivo — abre o WhatsApp com a mensagem pronta.
        </p>
      </div>

      <div className="mt-6 grid sm:grid-cols-2 gap-3">
        {ACTIONS.map((a, i) => (
          <button
            key={i}
            type="button"
            onClick={() => open(a.msg)}
            className="group flex items-center gap-3 rounded-2xl bg-white border border-kerigma-skyDark/60 p-4 text-left hover:shadow-soft hover:border-kerigma-blueDark/40 transition"
          >
            <span className="shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-kerigma-sky text-xl">
              {a.icon}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-kerigma-ink">{a.label}</p>
              <p className="text-xs text-kerigma-muted truncate group-hover:text-kerigma-blueDark transition">
                Abrir WhatsApp →
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
