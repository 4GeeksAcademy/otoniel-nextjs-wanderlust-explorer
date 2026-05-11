# Wanderlust Labs – Experiences Explorer (MVP)

Aplicación multipágina construida con **React** y **Next.js** para explorar, buscar y guardar experiencias únicas alrededor del mundo. Incluye búsqueda, filtros compartibles por URL y sistema de favoritos.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Design References](#design-references)
- [Information Architecture](#information-architecture)
- [Routing & URL State](#routing--url-state)
- [Data Model](#data-model)
- [Pages](#pages)
  - [/ – Home](#--home)
  - [/experiences – Explorer](#experiences--explorer)
  - [/experiencesid – Detail](#experiencesid--detail)
  - [/favorites – Favorites](#favorites--favorites)
  - [/profile – Profile](#profile--profile)
- [Search & Filters Behavior](#search--filters-behavior)
- [Favorites State Management](#favorites-state-management)
- [Components](#components)
- [Future Improvements](#future-improvements)
- [Credits](#credits)

---

## Overview

Wanderlust Labs es una startup de travel-tech que permite descubrir y guardar experiencias únicas: desde tours gastronómicos hasta rutas de vela.  
Este MVP implementa un **explorador de experiencias** con:

- UI de descubrimiento basada en tarjetas
- Búsqueda y filtros sincronizados con la URL
- Navegación multipágina sin recarga
- Sistema de favoritos en memoria

---

## Tech Stack

- **Framework:** Next.js (App Router / Pages Router, según implementación)
- **Librería UI:** React
- **Lenguaje:** TypeScript
- **Estilos:** (Tailwind CSS / CSS Modules / Styled Components – especificar)
- **Iconos:** (ej. React Icons / Heroicons)
- **Imágenes:** Placeholders (ej. picsum.photos / dummyimage.com)

---

## Design References

UI de descubrimiento limpia con tarjetas, barra de búsqueda y filtros:

1. **Booking.com – Search & Results**
   - **Patrones tomados:**
     - Barra de búsqueda prominente en la parte superior
     - Filtros laterales / superiores (feeling de “refinar resultados”)
     - Tarjetas con imagen, título, ubicación, rating y precio
   - **Aplicación en el proyecto:**
     - Layout de listado de experiencias con tarjetas
     - Jerarquía visual: imagen → título → destino → precio/rating
     - Uso de badges para categoría y rating

2. **Airbnb – Stays Explorer (opcional)**
   - **Patrones tomados:**
     - Grid de tarjetas con imágenes grandes
     - Filtros horizontales por tipo de experiencia
     - Interacción de “favoritos” con icono de corazón
   - **Aplicación en el proyecto:**
     - Grid responsivo de experiencias
     - Icono de corazón en la esquina de la tarjeta
     - Hover states sutiles en tarjetas

3. **GetYourGuide / Viator (opcional)**
   - **Patrones tomados:**
     - Tarjetas con rating, número de reviews y precio
     - Etiquetas de categoría
   - **Aplicación en el proyecto:**
     - Mostrar rating y precio de forma consistente
     - Categorías como chips/badges

---

## Information Architecture

- **Home** (`/`)
- **Experiences Explorer** (`/experiences`)
- **Experience Detail** (`/experiences/[id]`)
- **Favorites** (`/favorites`)
- **Profile** (`/profile`)

---

## Routing & URL State

La búsqueda y los filtros viven en la URL para permitir vistas compartibles.

Ejemplo de URL:

`/experiences?search=vela&category=Adventure&destination=Croatia`

- **Query params soportados:**
  - `search`: término de búsqueda (aplicado sobre `title`)
  - `category`: una de `Adventure | Culture | Food | Wellness | Nature`
  - `destination`: string libre (ej. `Bangkok, Thailand`, `Croatia`)

- **Comportamiento:**
  - Al cargar `/experiences`, los inputs de búsqueda y filtros se prerrellenan desde la URL.
  - Al cambiar búsqueda o filtros, se actualiza la URL sin recargar la página (ej. `router.push` / `router.replace` con `shallow`).

---

## Data Model

Dataset local de 100 experiencias generado con IA.

```ts
// types/experience.ts
export type Category = 'Adventure' | 'Culture' | 'Food' | 'Wellness' | 'Nature';

export interface Experience {
  id: string;
  title: string;
  description: string;
  category: Category;
  destination: string; // "City, Country"
  price: number;       // en la moneda definida (ej. EUR)
  rating: number;      // 0–5
  imageUrl: string;    // placeholder
}
