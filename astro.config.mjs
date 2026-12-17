// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { site } from './src/config/site.js';

// https://astro.build/config
export default defineConfig({
  site: site.url,
  // El viaje "Tras la huella de la Mimosa" (con Gales) se reemplazó por Escocia, Inglaterra e Irlanda.
  redirects: {
    '/paquetes/tras-la-huella-de-la-mimosa': '/paquetes/escocia-inglaterra-irlanda',
  },
  integrations: [
    react(),
    sitemap({
      filter: () => !site.isDemo,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
