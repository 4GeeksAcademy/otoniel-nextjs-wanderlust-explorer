"use client";

import Link from "next/link";
import Image from "next/image";
import type { Experience } from "@/types/experience";
import { useFavorites } from "@/components/providers/favorites-provider";

export function ExperienceCard({ experience }: { experience: Experience }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(experience.id);

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative h-52 w-full overflow-hidden">
        <Image
          src={experience.imageUrl}
          alt={experience.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <button
          type="button"
          onClick={() => toggleFavorite(experience.id)}
          className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-sm font-semibold text-slate-900 shadow hover:bg-white"
          aria-label={favorite ? "Quitar de favoritos" : "Agregar a favoritos"}
        >
          {favorite ? "♥" : "♡"}
        </button>
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-900">
            {experience.category}
          </span>
          <span className="text-sm font-semibold text-slate-600">★ {experience.rating}</span>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-slate-900">{experience.title}</h3>
          <p className="text-sm text-slate-600">{experience.destination}</p>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-base font-bold text-slate-900">EUR {experience.price}</p>
          <Link
            href={`/experiences/${experience.id}`}
            className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Ver detalle
          </Link>
        </div>
      </div>
    </article>
  );
}
