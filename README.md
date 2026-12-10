# Miguetech · Portfolio

Portfolio personal de **Miguel Hernández (Miguetech)**, desarrollador Full Stack. Sitio estático bilingüe (Español / English) construido con Astro y Tailwind CSS, desplegado en Vercel.

## Stack

| Tecnología   | Versión            |
| ------------ | ------------------ |
| Astro        | 7.x                |
| Tailwind CSS | 4.x                |
| TypeScript   | 6.x                |
| Vite         | 8.x                |
| pnpm         | 11.x               |
| Node.js      | ≥ 22.23.4          |
| Adapter      | `@astrojs/vercel`  |
| Sitemap      | `@astrojs/sitemap` |

## Requisitos

- Node.js 22.23.4 o superior (`.nvmrc` apunta a 24).
- pnpm 11 o superior (`corepack enable` es la forma recomendada de instalarlo).

## Comandos

```sh
pnpm install      # instala dependencias
pnpm dev          # servidor de desarrollo en http://localhost:4321
pnpm build        # build de producción en ./dist
pnpm preview      # previsualiza el build
pnpm check        # type-check con astro check
pnpm format       # formatea el código con Prettier
pnpm format:check # verifica el formato sin escribir
```

## Estructura

```text
/
├── public/                 # assets estáticos (favicon, robots.txt)
├── src/
│   ├── assets/             # imágenes optimizadas por astro:assets
│   ├── components/         # Navbar, Hero, Projects, Contact, Footer...
│   ├── data/projects.ts    # proyectos de respaldo (fallback)
│   ├── i18n/               # textos y utilidades de internacionalización
│   ├── layouts/Layout.astro# <head>, SEO, fuentes y tema
│   ├── lib/github.ts       # carga de repos desde la API de GitHub
│   ├── pages/
│   │   ├── es/index.astro  # versión en español
│   │   ├── en/index.astro  # versión en inglés
│   │   └── 404.astro
│   ├── styles/global.css   # tokens de diseño y Tailwind
│   ├── config.ts           # datos personales y enlaces
│   └── env.d.ts
├── astro.config.mjs
└── vercel.json
```

## Rutas e idioma

- `/es/` → Español (idioma por defecto).
- `/en/` → English.
- `/` → redirección a `/es/`.
- Cada página incluye `hreflang`, canonical, Open Graph y JSON-LD.

## Configuración

- **Datos personales**: edita `src/config.ts` (nombre, email, GitHub, LinkedIn).
- **Textos**: `src/i18n/ui.ts`.
- **Proyectos**: la selección y los textos viven en `src/data/projects.ts`. En tiempo de build se consultan los metadatos de GitHub (estrellas y demo), pero esa llamada nunca cambia qué proyectos se muestran ni rompe el build.

### Variables de entorno

Crea un `.env` a partir de `.env.example`:

```sh
GITHUB_TOKEN=ghp_xxx
```

El token es opcional: solo se usa para enriquecer los metadatos de los proyectos y evitar el límite de 60 peticiones/hora de la API de GitHub en CI. Nunca se expone al cliente.

## Despliegue

El proyecto está preparado para Vercel mediante `@astrojs/vercel`. `vercel.json` fuerza el uso de pnpm y del comando de build de Astro. Cualquier push a `main` puede desplegarse automáticamente desde el panel de Vercel.

## Notas de rendimiento y accesibilidad

- Fuentes autohospedadas y precargadas con la API de Fonts de Astro (sin peticiones a Google Fonts en runtime).
- Imágenes optimizadas en build con Sharp y `astro:assets` (`srcset`, dimensiones explícitas).
- Tema claro/oscuro sin parpadeo (script inline en `<head>`) y respeto por `prefers-reduced-motion`.
- Enlaces con foco visible, navegación por teclado y etiquetas ARIA.
