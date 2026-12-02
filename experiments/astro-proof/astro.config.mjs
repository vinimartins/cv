import { fileURLToPath } from 'node:url';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

const portfolioRoot = fileURLToPath(new URL('../..', import.meta.url));
const site = 'https://resume.vinimanara.workers.dev';

export default defineConfig({
  output: 'static',
  site,
  trailingSlash: 'always',
  integrations: [
    react(),
    sitemap({
      filter: (page) => ['/en/', '/pt/'].includes(new URL(page).pathname),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        'lucide-react': fileURLToPath(
          new URL('./node_modules/lucide-react/dist/esm/lucide-react.js', import.meta.url),
        ),
        tailwindcss: fileURLToPath(
          new URL('./node_modules/tailwindcss/index.css', import.meta.url),
        ),
      },
    },
    server: {
      fs: {
        allow: [portfolioRoot],
      },
    },
  },
});
