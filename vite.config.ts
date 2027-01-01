import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  // Göreli yol: site bir alt klasörde yayınlansa da (ör. GitHub Pages) çalışır.
  base: './',
  test: { setupFiles: './src/testler/hazirlik.ts', testTimeout: 30_000 },
});
