"use client";

import Link from "next/link";
import { useMemo } from "react";
import { DEVOCIONAIS } from "@/lib/devocionais";
import { useLocalStorageState } from "@/lib/useLocalStorageState";
import FavoriteButton from "@/components/FavoriteButton";

export default function FavoritosClient() {
  const [favs, , isHydrated] = useLocalStorageState<Record<string, boolean>>(
    "mikm:devo-favs",
    {}
  );

  const list = useMemo(() => {
    return DEVOCIONAIS.filter((d) => favs[d.slug]);
  }, [favs]);

  if (!isHydrated) {
    return (
      <p className="text-center text-kerigma-muted py-12">Carregando...</p>
    );
  }

  if (list.length === 0) {
    return (
      <div className="text-center max-w-md mx-auto py-12">
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-kerigma-sky text-kerigma-blueDark">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </span>
        <h2 className="mt-4 text-xl font-semibold text-kerigma-ink">
          Sua coleção está vazia
        </h2>
        <p className="mt-2 text-sm text-kerigma-muted">
          Toque no coração em qualquer devocional pra salvar aqui.
        </p>
        <Link
          href="/devocional"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-kerigma-blueDark text-white text-sm font-semibold px-5 py-2.5 hover:bg-kerigma-ink transition"
        >
          Explorar devocionais
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((d) => (
        <article
          key={d.slug}
          className="group rounded-2xl bg-white border border-kerigma-skyDark/60 p-5 shadow-soft hover:shadow-glow transition flex flex-col relative"
        >
          <div className="absolute top-3 right-3">
            <FavoriteButton slug={d.slug} size="sm" />
          </div>
          <Link href={`/devocional/${d.slug}`} className="flex-1 flex flex-col">
            <p className="text-xs uppercase tracking-wider text-kerigma-muted">
              {d.date}
            </p>
            <h3 className="mt-2 text-lg font-semibold text-kerigma-ink group-hover:text-kerigma-blueDark transition pr-8">
              {d.title}
            </h3>
            <p className="mt-2 text-xs italic text-kerigma-blueDark">
              {d.versiculoRef}
            </p>
            <p className="mt-3 text-sm text-kerigma-muted flex-1">
              {d.preview}
            </p>
            <span className="mt-4 inline-flex items-center text-sm font-semibold text-kerigma-blueDark">
              Ler completo →
            </span>
          </Link>
        </article>
      ))}
    </div>
  );
}
