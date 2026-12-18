import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves the app from /what2watch/ (see "homepage" in package.json).
export default defineConfig({
  base: '/what2watch/',
  plugins: [react()],
  build: {
    // Keep CRA's output folder so the existing gh-pages deploy script still works.
    outDir: 'build',
  },
});
