/// <reference types="vitest" />
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/timbergrid-studio/',
  publicDir: 'public',
  test: {
    include: ['tests/**/*.test.ts'],
    exclude: ['tests/e2e/**', 'node_modules/**', 'dist/**']
  },
  build: {
    rollupOptions: { input: ['index.html', 'Demo-1.html', 'Demo-2.html'] },
    outDir: 'dist',
    sourcemap: true
  }
});
