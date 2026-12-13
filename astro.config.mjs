import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://jawalens.github.io',
  output: 'static',
  build: {
    format: 'directory',
  },
});
