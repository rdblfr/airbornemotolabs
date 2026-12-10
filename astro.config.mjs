import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://airbornemotolabs.ca',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
});
