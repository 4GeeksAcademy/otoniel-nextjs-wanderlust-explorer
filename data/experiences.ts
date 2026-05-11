import type { Category, Experience } from "@/types/experience";

export const CATEGORIES: Category[] = [
  "Adventure",
  "Culture",
  "Food",
  "Wellness",
  "Nature",
];

const DESTINATIONS = [
  "Bangkok, Thailand",
  "Kyoto, Japan",
  "Marrakech, Morocco",
  "Reykjavik, Iceland",
  "Cusco, Peru",
  "Lisbon, Portugal",
  "Dubrovnik, Croatia",
  "Cape Town, South Africa",
  "Medellin, Colombia",
  "Queenstown, New Zealand",
  "Athens, Greece",
  "Istanbul, Turkey",
  "Bali, Indonesia",
  "Seville, Spain",
  "Naples, Italy",
  "Cartagena, Colombia",
  "Vancouver, Canada",
  "Valletta, Malta",
  "Tallinn, Estonia",
  "Hanoi, Vietnam",
];

const PREFIXES = [
  "Sunrise",
  "Hidden",
  "Urban",
  "Golden",
  "Secret",
  "Blue",
  "Wild",
  "Sacred",
  "Silk",
  "Nomad",
];

const SUFFIX_BY_CATEGORY: Record<Category, string[]> = {
  Adventure: ["Trail", "Expedition", "Sailing Route", "Summit Escape"],
  Culture: ["Heritage Walk", "Museum Pass", "Storyline Tour", "Old Town Journey"],
  Food: ["Street Feast", "Market Crawl", "Chef Session", "Tasting Route"],
  Wellness: ["Spa Ritual", "Mindful Escape", "Thermal Retreat", "Forest Recharge"],
  Nature: ["Coastal Loop", "Canyon Day", "Lake Discovery", "Eco Trek"],
};

function createExperience(index: number): Experience {
  const idNumber = index + 1;
  const category = CATEGORIES[index % CATEGORIES.length];
  const destination = DESTINATIONS[(index * 7) % DESTINATIONS.length];
  const prefix = PREFIXES[index % PREFIXES.length];
  const suffixOptions = SUFFIX_BY_CATEGORY[category];
  const suffix = suffixOptions[index % suffixOptions.length];
  const rating = Number((3.8 + ((index * 3) % 13) / 10).toFixed(1));
  const price = 55 + ((index * 17) % 245);

  return {
    id: `exp-${String(idNumber).padStart(3, "0")}`,
    title: `${prefix} ${suffix}`,
    description:
      "Experiencia curada para viajeros que quieren descubrir rincones locales, con guía experto, grupos pequeños y momentos memorables.",
    category,
    destination,
    price,
    rating: Math.min(rating, 5),
    imageUrl: `https://picsum.photos/seed/wanderlust-${idNumber}/800/600`,
  };
}

export const experiences: Experience[] = Array.from({ length: 100 }, (_, index) =>
  createExperience(index)
);
