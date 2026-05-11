import Link from "next/link";

export default function Home() {
  return (
    <main className="relative flex flex-1 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,#fde68a_0,#fde68a00_35%),radial-gradient(circle_at_85%_10%,#bae6fd_0,#bae6fd00_30%),linear-gradient(180deg,#fff8e7_0%,#f8fafc_40%,#ffffff_100%)]" />

      <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-16 sm:px-6">
        <p className="mb-3 w-fit rounded-full border border-amber-200 bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-900">
          Wanderlust Labs MVP
        </p>

        <h1 className="max-w-3xl font-display text-4xl leading-tight text-slate-900 sm:text-6xl">
          Descubre experiencias inolvidables alrededor del mundo.
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-7 text-slate-700 sm:text-lg">
          Explora 100 experiencias con búsqueda por texto, filtros por categoría y
          destino, detalle por ruta dinámica y favoritos en memoria.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/experiences"
            className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Empezar a explorar
          </Link>
          <Link
            href="/favorites"
            className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
          >
            Ver favoritos
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["/", "Home"],
            ["/experiences", "Explorer"],
            ["/favorites", "Favorites"],
            ["/profile", "Profile"],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur transition hover:border-slate-300 hover:bg-white"
            >
              {label}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
