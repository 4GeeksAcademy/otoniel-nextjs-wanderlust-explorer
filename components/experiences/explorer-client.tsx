"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { ExperienceCard } from "@/components/experiences/experience-card";
import { SearchFilters } from "@/components/experiences/search-filters";
import { filterExperiences, parseCategory } from "@/lib/experience-utils";

export function ExplorerClient() {
  const searchParams = useSearchParams();

  const results = useMemo(() => {
    return filterExperiences({
      search: searchParams.get("search") ?? undefined,
      category: parseCategory(searchParams.get("category")),
      destination: searchParams.get("destination") ?? undefined,
    });
  }, [searchParams]);

  return (
    <div className="space-y-6">
      <SearchFilters />

      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-600">
          {results.length} experiencia{results.length === 1 ? "" : "s"} encontrada
          {results.length === 1 ? "" : "s"}
        </p>
      </div>

      {results.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-600">
          No encontramos resultados con esos filtros.
        </div>
      ) : (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </section>
      )}
    </div>
  );
}
