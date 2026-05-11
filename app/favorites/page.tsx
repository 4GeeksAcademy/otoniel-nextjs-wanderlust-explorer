"use client";

import { ExperienceCard } from "@/components/experiences/experience-card";
import { useFavorites } from "@/components/providers/favorites-provider";
import { experiences } from "@/data/experiences";

export default function FavoritesPage() {
  const { favoriteIds, toggleFavorite } = useFavorites();
  const favoriteExperiences = experiences.filter((experience) =>
    favoriteIds.has(experience.id)
  );

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
      <header className="mb-6 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Favorites</h1>
        <p className="text-slate-600">
          Tus experiencias guardadas durante esta sesión: {favoriteExperiences.length}
        </p>
      </header>

      {favoriteExperiences.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">
          Aún no guardaste experiencias. Visita el explorador y marca algunas con el
          corazón.
        </div>
      ) : (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {favoriteExperiences.map((experience) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              isFavorite={favoriteIds.has(experience.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </section>
      )}
    </main>
  );
}
