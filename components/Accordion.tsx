"use client";

import { useState } from "react";

export default function Accordion({
  items,
}: {
  items: { q: string; a: string }[];
}) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="space-y-2">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <li
            key={i}
            className="rounded-2xl bg-white border border-kerigma-skyDark/60 overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-3 p-4 text-left hover:bg-kerigma-soft transition"
            >
              <span className="font-semibold text-kerigma-ink">{it.q}</span>
              <span
                className={`shrink-0 inline-flex h-6 w-6 items-center justify-center rounded-full bg-kerigma-sky text-kerigma-blueDark transition ${
                  isOpen ? "rotate-180" : ""
                }`}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
              </span>
            </button>
            {isOpen && (
              <div className="px-4 pb-4 text-sm text-kerigma-muted leading-relaxed">
                {it.a}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
