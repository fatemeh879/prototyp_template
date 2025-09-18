/// <reference types="vitest" />
import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';
import path from 'path';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  test: {
    environment: 'happy-dom', // Lightweight DOM simulation
    globals: true, // Enable global test functions (describe, it, expect)
    setupFiles: ['./tests/unit/setup.ts'], // Load test setup
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'tests/',
        'src/types/',
        '**/*.d.ts',
        'src/assets/data/',
        'vite.config.ts',
        'vitest.config.ts',
      ],
    },
    // Enable TypeScript support
    typecheck: {
      checker: 'vue-tsc',
    },
  },
});
