"use client";

import { ExperienceCard } from "@/components/experiences/experience-card";
import { SearchFilters } from "@/components/experiences/search-filters";
import { useFavorites } from "@/components/providers/favorites-provider";
import { useExperienceFilters } from "@/hooks/use-experience-filters";

export function ExplorerClient() {
  const { favoriteIds, toggleFavorite } = useFavorites();
  const { search, category, destination, results, isPending, updateQuery } =
    useExperienceFilters();

  return (
    <div className="space-y-6">
      <SearchFilters
        search={search}
        category={category}
        destination={destination}
        isPending={isPending}
        updateQuery={updateQuery}
      />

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
            <ExperienceCard
              key={experience.id}
              experience={experience}
              isFavorite={favoriteIds.has(experience.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </section>
      )}
    </div>
  );
}
