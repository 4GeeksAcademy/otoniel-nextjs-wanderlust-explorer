"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useFavorites } from "@/components/providers/favorites-provider";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/experiences", label: "Experiences" },
  { href: "/favorites", label: "Favorites" },
  { href: "/profile", label: "Profile" },
];

export function MainNav() {
  const pathname = usePathname();
  const { favoriteIds } = useFavorites();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/85 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="text-lg font-bold tracking-tight text-slate-900">
          Wanderlust Labs
        </Link>

        <nav className="flex items-center gap-2 text-sm font-medium sm:gap-3">
          {LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3 py-1.5 transition ${
                  isActive
                    ? "bg-amber-300 text-slate-900"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {link.label}
                {link.href === "/favorites" ? ` (${favoriteIds.size})` : ""}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
