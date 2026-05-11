"use client";

import { useMemo, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { filterExperiences, parseCategory } from "@/lib/experience-utils";

interface QueryUpdate {
  search?: string;
  category?: string;
  destination?: string;
}

export function useExperienceFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const search = searchParams.get("search") ?? "";
  const category = searchParams.get("category") ?? "";
  const destination = searchParams.get("destination") ?? "";

  const results = useMemo(() => {
    return filterExperiences({
      search: search || undefined,
      category: parseCategory(category),
      destination: destination || undefined,
    });
  }, [search, category, destination]);

  function updateQuery(next: QueryUpdate) {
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

  return {
    search,
    category,
    destination,
    results,
    isPending,
    updateQuery,
  };
}
