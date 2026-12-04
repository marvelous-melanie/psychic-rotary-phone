import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://elmcityphotography.com',
  output: 'static',
  trailingSlash: 'always',
  redirects: {
    '/pricing/': '/engagement-pricing/',
    // Graduation pages were retired on 2026-11-22; send any old links to the homepage.
    '/graduations/': '/',
    '/graduation-pricing/': '/',
    '/graduation-photos/': '/',
    '/graduation-photos/yale/': '/',
    '/graduation-photos/southern-connecticut-state/': '/',
    '/graduation-photos/southern-connecticut-state-university/': '/',
    '/graduation-photos/quinnipiac/': '/',
    '/graduation-photos/university-of-new-haven/': '/',
    // Old per-gallery pages.
    '/galleries/engagements-2026/': '/engagements/',
    '/galleries/graduations-2026/': '/',
  },
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes('/galleries/') })],
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    responsiveStyles: false,
  },
});
