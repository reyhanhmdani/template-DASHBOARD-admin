import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: '.',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'Main.html'),
      },
    },
  },
  server: {
    open: '/Main.html', // Open Main.html automatically on dev
  },
});
