"use client";

import { useState } from "react";
import { share } from "@/lib/share";

export default function ShareButton({
  title,
  text,
  url,
  className = "",
  label = "Compartilhar",
}: {
  title?: string;
  text?: string;
  url?: string;
  className?: string;
  label?: string;
}) {
  const [toast, setToast] = useState<string | null>(null);

  const onClick = async () => {
    const r = await share({ title, text, url });
    if (r.success) {
      setToast(r.method === "clipboard" ? "Link copiado" : "Compartilhado");
      setTimeout(() => setToast(null), 2200);
    }
  };

  return (
    <span className="relative inline-block">
      <button
        type="button"
        onClick={onClick}
        className={
          className ||
          "inline-flex items-center gap-2 rounded-full border border-kerigma-skyDark bg-white text-kerigma-blueDark text-sm font-semibold px-4 py-2 hover:bg-kerigma-sky transition"
        }
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
        </svg>
        {label}
      </button>
      {toast && (
        <span className="absolute left-1/2 -translate-x-1/2 -top-9 rounded-full bg-kerigma-blueDark text-white text-xs px-3 py-1 whitespace-nowrap shadow-soft">
          {toast}
        </span>
      )}
    </span>
  );
}
