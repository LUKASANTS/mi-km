"use client";

import { useLocalStorageState } from "@/lib/useLocalStorageState";

export default function FavoriteButton({
  slug,
  size = "md",
}: {
  slug: string;
  size?: "sm" | "md";
}) {
  const [favs, setFavs] = useLocalStorageState<Record<string, boolean>>(
    "mikm:devo-favs",
    {}
  );
  const isFav = !!favs[slug];

  const toggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setFavs((f) => {
      const n = { ...f };
      if (n[slug]) delete n[slug];
      else n[slug] = true;
      return n;
    });
  };

  const dim = size === "sm" ? "h-8 w-8" : "h-10 w-10";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isFav ? "Remover dos favoritos" : "Salvar como favorito"}
      title={isFav ? "Favorito" : "Favoritar"}
      className={`inline-flex items-center justify-center rounded-full transition ${dim} ${
        isFav
          ? "bg-kerigma-red text-white"
          : "bg-white border border-kerigma-skyDark text-kerigma-blueDark hover:bg-kerigma-sky"
      }`}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill={isFav ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </button>
  );
}
