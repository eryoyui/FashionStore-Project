import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import node from '@astrojs/node';

// Astro 5: configuración híbrida (SSG + SSR)
export default defineConfig({
  output: 'hybrid',
  integrations: [
    tailwind({ applyBaseStyles: true })
  ],
  adapter: node({
    mode: 'standalone'
  }),
  server: {
    host: true,
    port: 4321
  }
});
