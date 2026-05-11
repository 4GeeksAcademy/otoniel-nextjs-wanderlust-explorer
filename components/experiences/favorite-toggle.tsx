"use client";

import { useFavorites } from "@/components/providers/favorites-provider";

export function FavoriteToggle({ id }: { id: string }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(id);

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(id)}
      className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
        favorite
          ? "bg-rose-100 text-rose-800 hover:bg-rose-200"
          : "bg-slate-900 text-white hover:bg-slate-700"
      }`}
    >
      {favorite ? "Quitar de favoritos" : "Guardar en favoritos"}
    </button>
  );
}
