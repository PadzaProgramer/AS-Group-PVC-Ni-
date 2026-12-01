import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  // Relativne putanje do assets-a. Zahvaljujući ovome isti build radi i na
  // https://korisnik.github.io/ime-repoa/ (GitHub Pages servira sajt na podputu)
  // i kasnije na sopstvenom domenu u korenu, bez ponovnog build-a.
  base: './',

  plugins: [react(), tailwindcss()],

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('.', import.meta.url)),
    },
  },

  build: {
    // Slike se uvoze iz src/assets/img kroz images.ts, pa ih Vite sam
    // hashira i smešta u dist/assets. Nema potrebe ručno kopirati fajlove.
    assetsInlineLimit: 0,
    target: 'es2022',
  },

  server: {
    port: 3000,
    host: '0.0.0.0',
  },
});
