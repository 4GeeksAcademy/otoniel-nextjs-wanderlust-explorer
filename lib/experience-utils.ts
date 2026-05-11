import { experiences } from "@/data/experiences";
import type { Category, Experience, ExperienceFilters } from "@/types/experience";

function includesCaseInsensitive(source: string, query: string): boolean {
  return source.toLowerCase().includes(query.trim().toLowerCase());
}

export function filterExperiences(filters: ExperienceFilters): Experience[] {
  return experiences.filter((experience) => {
    if (filters.search && !includesCaseInsensitive(experience.title, filters.search)) {
      return false;
    }

    if (filters.category && experience.category !== filters.category) {
      return false;
    }

    if (
      filters.destination &&
      !includesCaseInsensitive(experience.destination, filters.destination)
    ) {
      return false;
    }

    return true;
  });
}

export function getExperienceById(id: string): Experience | undefined {
  return experiences.find((experience) => experience.id === id);
}

export function parseCategory(value: string | null | undefined): Category | undefined {
  if (!value) {
    return undefined;
  }

  const allowed = new Set(["Adventure", "Culture", "Food", "Wellness", "Nature"]);
  return allowed.has(value) ? (value as Category) : undefined;
}
