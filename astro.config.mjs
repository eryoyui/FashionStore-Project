import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';
import node from '@astrojs/node';

// Astro 5: configuración híbrida (SSG + SSR)
export default defineConfig({
  output: 'static',
  integrations: [
    tailwind({ applyBaseStyles: true }),
    react()
  ],
  adapter: node({
    mode: 'standalone'
  }),
  server: {
    host: true,
    port: 3301
  }
});
