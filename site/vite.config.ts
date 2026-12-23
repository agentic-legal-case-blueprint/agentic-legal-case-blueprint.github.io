import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { SITE_CONTENT } from './src/content';
import { renderPage } from './src/render';

export default defineConfig({
  base: './',
  plugins: [
    tailwindcss(),
    {
      name: 'static-ts-prerender',
      transformIndexHtml(html) {
        return html.replace('<!--APP_HTML-->', renderPage(SITE_CONTENT));
      },
    },
  ],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    modulePreload: false,
  },
});
