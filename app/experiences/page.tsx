import { Suspense } from "react";
import { ExplorerClient } from "@/components/experiences/explorer-client";

export const metadata = {
  title: "Explorar experiencias | Wanderlust Labs",
};

function ExplorerFallback() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
      Cargando explorador...
    </div>
  );
}

export default function ExperiencesPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
      <header className="mb-6 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Experiences Explorer
        </h1>
        <p className="max-w-2xl text-slate-600">
          Filtra por búsqueda, categoría y destino. Cada cambio actualiza la URL para
          compartir resultados al instante.
        </p>
      </header>

      <Suspense fallback={<ExplorerFallback />}>
        <ExplorerClient />
      </Suspense>
    </main>
  );
}
