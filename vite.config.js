import { defineConfig } from 'vite';
import ejs from 'ejs';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';
const recipes = JSON.parse(readFileSync(new URL('./src/data/recipes.json', import.meta.url), 'utf8'));
export default defineConfig({
  base: './',
  css: { preprocessorOptions: { scss: { api: 'modern' } } },
  plugins: [{
    name: 'savorai-ejs',
    transformIndexHtml: {
      order: 'pre',
      handler(html, context) {
        return ejs.render(html, { recipes }, { filename: context.filename });
      }
    },
    handleHotUpdate({ file, server }) {
      if (file.endsWith('.ejs')) server.ws.send({ type: 'full-reload' });
    }
  }],
  server: { port: 5173 },
  preview: { port: 4173 },
  build: { rollupOptions: { input: Object.fromEntries(['index', 'recipes', 'collections', 'pantry'].map(name => [name, resolve(import.meta.dirname, `${name}.html`)])) } }
});
