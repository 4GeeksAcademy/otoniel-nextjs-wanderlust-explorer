import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import { MainNav } from "@/components/navigation/main-nav";
import { FavoritesProvider } from "@/components/providers/favorites-provider";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wanderlust Labs",
  description: "Experiences Explorer con búsqueda, filtros URL y favoritos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-canvas text-slate-900">
        <FavoritesProvider>
          <div className="flex min-h-screen flex-col">
            <MainNav />
            {children}
          </div>
        </FavoritesProvider>
      </body>
    </html>
  );
}
