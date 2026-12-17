// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://alareimi.com',
  trailingSlash: 'always',
  output: 'static',
  integrations: [sitemap({ customPages: ['https://alareimi.com/cv/Mohammed_Alareimi_CV.pdf'] })],
  build: {
    format: 'directory',
    // Keep all CSS in external files so the CSP can stay at style-src 'self'.
    inlineStylesheets: 'never',
  },
  markdown: {
    shikiConfig: { theme: 'github-dark-default', wrap: true },
  },
});
