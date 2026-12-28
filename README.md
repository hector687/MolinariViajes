# Molinari Viajes

Web oficial de Molinari Viajes, agencia de viajes y turismo de Trelew, Chubut: https://www.molinariviajes.com.ar

Hecha con Astro, React (islas), Tailwind CSS v4 y JavaScript. Se publica en Vercel con cada push a `main`.

## Comandos

| Comando | Para qué |
| :-- | :-- |
| `npm install` | Instala las dependencias |
| `npm run dev` | Abre la web en `localhost:4321` |
| `npm run build` | Genera la web final en `dist/` |
| `npm run preview` | Muestra en tu compu la web generada |

## Dónde se cambia cada cosa

- `src/config/site.js`: teléfono, mail, horarios, redes, dueños, calificaciones y barra de anuncios.
- `src/data/packages.js`: viajes vigentes y realizados.
- `src/data/testimonials.js`: opiniones escritas.
- `src/components/home/Hero.astro`: placas del carrusel y su orden.
- `src/styles/global.css`: colores, tipografías y estilos generales.
