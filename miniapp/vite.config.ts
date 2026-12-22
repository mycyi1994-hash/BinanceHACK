import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  build: { outDir: 'dist', emptyOutDir: true, target: 'es2022' },
  // The toolkit finds its WebAssembly file relative to its own module; pre-bundling would move it.
  optimizeDeps: { exclude: ['@anomaorg/arm-bindings', '@anomaorg/anoma-app-sdk'] },
  server: { proxy: { '/api': 'http://localhost:8787' } },
});
