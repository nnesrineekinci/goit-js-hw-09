import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  root: 'src',
  define: {
    global: 'globalThis',
  },
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    sourcemap: true,
    rollupOptions: {
      input: {
        index: fileURLToPath(new URL('./src/index.html', import.meta.url)),
        gallery: fileURLToPath(new URL('./src/gallery.html', import.meta.url)),
        feedback: fileURLToPath(
          new URL('./src/feedback.html', import.meta.url)
        ),
      },
    },
  },
});