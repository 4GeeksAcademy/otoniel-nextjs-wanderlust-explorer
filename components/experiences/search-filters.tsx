"use client";

import { CATEGORIES } from "@/data/experiences";

interface SearchFiltersProps {
  search: string;
  category: string;
  destination: string;
  isPending: boolean;
  updateQuery: (next: {
    search?: string;
    category?: string;
    destination?: string;
  }) => void;
}

export function SearchFilters({
  search,
  category,
  destination,
  isPending,
  updateQuery,
}: SearchFiltersProps) {

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <label className="space-y-1.5">
          <span className="text-sm font-semibold text-slate-700">Buscar</span>
          <input
            type="text"
            value={search}
            onChange={(event) => {
              const value = event.target.value;
              updateQuery({ search: value });
            }}
            placeholder="Ej. vela"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none ring-0 transition focus:border-amber-400"
          />
        </label>

        <label className="space-y-1.5">
          <span className="text-sm font-semibold text-slate-700">Categoría</span>
          <select
            value={category}
            onChange={(event) => {
              const value = event.target.value;
              updateQuery({ category: value });
            }}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-amber-400"
          >
            <option value="">Todas</option>
            {CATEGORIES.map((currentCategory) => (
              <option key={currentCategory} value={currentCategory}>
                {currentCategory}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1.5">
          <span className="text-sm font-semibold text-slate-700">Destino</span>
          <input
            type="text"
            value={destination}
            onChange={(event) => {
              const value = event.target.value;
              updateQuery({ destination: value });
            }}
            placeholder="Ej. Croatia"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none ring-0 transition focus:border-amber-400"
          />
        </label>
      </div>

      <div className="mt-3 text-xs font-medium text-slate-500">
        {isPending ? "Actualizando filtros..." : "URL sincronizada para compartir resultados."}
      </div>
    </section>
  );
}
