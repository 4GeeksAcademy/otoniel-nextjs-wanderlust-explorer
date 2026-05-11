import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-start justify-center px-4 py-10 sm:px-6">
      <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-slate-500">
        404
      </p>
      <h1 className="text-3xl font-bold text-slate-900">Página no encontrada</h1>
      <p className="mt-3 text-slate-600">
        La ruta que intentaste abrir no existe o fue movida.
      </p>
      <Link
        href="/experiences"
        className="mt-6 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
      >
        Ir al explorador
      </Link>
    </main>
  );
}
