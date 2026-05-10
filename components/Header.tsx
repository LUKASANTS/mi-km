"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const NAV = [
  { href: "/", label: "Início", live: true },
  { href: "/ministerios", label: "Ministérios", live: true },
  { href: "/cultos", label: "Cultos", live: true },
  { href: "/eventos", label: "Eventos", live: true },
  { href: "/devocional", label: "Devocional", live: true },
  { href: "/radio", label: "Rádio", live: true },
  { href: "/contato", label: "Contato", live: true },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur border-b border-kerigma-skyDark/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo + nome */}
          <Link href="/" className="flex items-center gap-3 group">
            <span className="relative inline-block h-10 w-10 rounded-full overflow-hidden ring-2 ring-kerigma-sky group-hover:ring-kerigma-blue/50 transition">
              <Image
                src="/logo.jpeg"
                alt="MI-KM"
                fill
                sizes="40px"
                className="object-cover"
                priority
              />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[11px] uppercase tracking-[0.18em] text-kerigma-muted">
                Ministério Internacional
              </span>
              <span className="text-base font-semibold text-kerigma-blueDark">
                Kerigma
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 text-sm rounded-md transition ${
                  item.live
                    ? "text-kerigma-ink hover:bg-kerigma-sky"
                    : "text-kerigma-muted hover:text-kerigma-blueDark"
                }`}
              >
                {item.label}
                {!item.live && (
                  <span className="ml-1 text-[10px] uppercase tracking-wider text-kerigma-red/80">
                    em breve
                  </span>
                )}
              </Link>
            ))}
          </nav>

          {/* CTA desktop */}
          <Link
            href="/contato#pedido-de-oracao"
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-kerigma-red text-white text-sm font-medium px-4 py-2 shadow-soft hover:bg-kerigma-redDark transition"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            Pedido de oração
          </Link>

          {/* Mobile burger */}
          <button
            type="button"
            aria-label="Abrir menu"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-kerigma-blueDark hover:bg-kerigma-sky"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {open ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>

        {/* Mobile nav drawer */}
        {open && (
          <div className="md:hidden pb-4 pt-2 border-t border-kerigma-skyDark/50">
            <nav className="flex flex-col gap-1">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`px-3 py-2 rounded-md text-sm ${
                    item.live
                      ? "text-kerigma-ink hover:bg-kerigma-sky"
                      : "text-kerigma-muted"
                  }`}
                >
                  {item.label}
                  {!item.live && (
                    <span className="ml-2 text-[10px] uppercase tracking-wider text-kerigma-red/80">
                      em breve
                    </span>
                  )}
                </Link>
              ))}
              <Link
                href="/contato#pedido-de-oracao"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-kerigma-red text-white text-sm font-medium px-4 py-2"
              >
                Pedido de oração
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
