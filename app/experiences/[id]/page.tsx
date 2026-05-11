import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FavoriteToggle } from "@/components/experiences/favorite-toggle";
import { getExperienceById } from "@/lib/experience-utils";

interface ExperienceDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ExperienceDetailPageProps) {
  const { id } = await params;
  const experience = getExperienceById(id);

  return {
    title: experience
      ? `${experience.title} | Wanderlust Labs`
      : "Experiencia no encontrada | Wanderlust Labs",
  };
}

export default async function ExperienceDetailPage({
  params,
}: ExperienceDetailPageProps) {
  const { id } = await params;
  const experience = getExperienceById(id);

  if (!experience) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6">
      <Link
        href="/experiences"
        className="mb-5 inline-flex rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200 transition hover:bg-slate-50"
      >
        ← Volver al explorador
      </Link>

      <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="relative h-72 w-full sm:h-96">
          <Image
            src={experience.imageUrl}
            alt={experience.title}
            fill
            sizes="(max-width: 768px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <div className="space-y-4 p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-900">
              {experience.category}
            </span>
            <span className="text-sm font-semibold text-slate-600">★ {experience.rating}</span>
            <span className="text-sm text-slate-500">{experience.destination}</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            {experience.title}
          </h1>
          <p className="text-slate-700">{experience.description}</p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <p className="text-xl font-bold text-slate-900">EUR {experience.price}</p>
            <FavoriteToggle id={experience.id} />
          </div>
        </div>
      </article>
    </main>
  );
}
