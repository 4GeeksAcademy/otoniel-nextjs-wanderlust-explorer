# Wanderlust Explorer

Aplicacion Next.js (App Router) para explorar experiencias de viaje con filtros, busqueda por regex y favoritos.

## Requisitos

- Node.js 20+
- npm 10+

## Ejecutar en local

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Funcionalidades principales

- Navegacion del lado del cliente entre paginas usando `next/link`.
- 5+ rutas de app:
	- `/`
	- `/experiences`
	- `/experiences/[id]`
	- `/favorites`
	- `/profile`
- Busqueda por titulo usando expresiones regulares (regex) y fallback seguro para patrones invalidos.
- Filtros por categoria y destino que se combinan con la busqueda.
- Sincronizacion de filtros en la URL por query params (`search`, `category`, `destination`).
- Carga inicial con query params preexistentes y UI prerrellenada.
- Favoritos gestionados con `useState`, persistidos en `localStorage` y compartidos entre componentes.

## Arquitectura breve

- `hooks/use-experience-filters.ts`: custom hook que encapsula lectura de query params, filtrado y actualizacion de URL.
- `components/providers/favorites-provider.tsx`: contexto de favoritos con `useState` y `useEffect` para persistencia.
- `lib/experience-utils.ts`: utilidades de filtrado y parseo de categoria.
- `types/experience.ts`: tipos de dominio (`Experience`, `Category`, `ExperienceFilters`).

## Referencias de diseno

El sistema visual de esta app se inspiro en:

1. [Vercel Design](https://vercel.com/design) para limpieza visual y jerarquia.
2. [Tailwind UI marketing examples](https://tailwindui.com/components/marketing) para composicion responsive.
3. [Refactoring UI](https://www.refactoringui.com/) para espaciado, contraste y escala tipografica.

Paleta y look implementado:

- Fondo claro calido (`--canvas`) con capas gradiente suaves.
- Tipografia combinada: Manrope (texto) + Playfair Display (titulares).
- Componentes con radios amplios, sombras sutiles y estados hover consistentes.

## Scripts

- `npm run dev`: servidor de desarrollo.
- `npm run build`: build de produccion.
- `npm run start`: correr build en produccion.
- `npm run lint`: validacion de ESLint.
