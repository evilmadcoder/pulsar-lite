// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://evilmadcoder.com',
  redirects: {
    '/evil-mad-coder-services': '/services/',
  },
  server: {
    host: true,
  },

  image: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '1338',
        pathname: '/uploads/**',
      },
      // Uncomment and update when building against your public Strapi Cloudflare Tunnel:
      {
         protocol: 'https',
         hostname: 'https://strapi-pulsar.evilmadcoder.com',
         pathname: '/uploads/**',
       },
    ],
  },

  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: ['pulsar.evilmadcoder.com','strapi-pulsar.evilmadcoder.com'],
    },
  },

  markdown: {
    shikiConfig: {
      // Single dark theme, matching the hero code panel
      // (see src/components/home/Hero.astro).
      theme: 'catppuccin-mocha',
    },
  },

  integrations: [sitemap()],
});
