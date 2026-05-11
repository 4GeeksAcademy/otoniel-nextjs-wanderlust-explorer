"use client";

import { useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CATEGORIES } from "@/data/experiences";

export function SearchFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const search = searchParams.get("search") ?? "";
  const category = searchParams.get("category") ?? "";
  const destination = searchParams.get("destination") ?? "";

  function updateQuery(next: {
    search?: string;
    category?: string;
    destination?: string;
  }) {
    const params = new URLSearchParams(searchParams.toString());

    const nextValues = {
      search,
      category,
      destination,
      ...next,
    };

    if (nextValues.search?.trim()) {
      params.set("search", nextValues.search.trim());
    } else {
      params.delete("search");
    }

    if (nextValues.category?.trim()) {
      params.set("category", nextValues.category.trim());
    } else {
      params.delete("category");
    }

    if (nextValues.destination?.trim()) {
      params.set("destination", nextValues.destination.trim());
    } else {
      params.delete("destination");
    }

    startTransition(() => {
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    });
  }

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
