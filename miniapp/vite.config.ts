import { fileURLToPath } from 'node:url';
import { type Plugin, defineConfig } from 'vite';
import { licences } from '../scripts/licences';
import { BACKEND_URL, INDEXER_URL } from '../src/core/anomapay';
import { ADDRESS_NODES, RECORD_NODES } from '../src/core/nodes';

// The built page holds the key that moves money, so it may load code only from itself (and
// Telegram's own script) and may talk only to the servers it needs: AnomaPay, public BNB Chain
// nodes, the public price source, and the bot server it was loaded from.
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'wasm-unsafe-eval' https://telegram.org",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  `connect-src 'self' ${[BACKEND_URL, INDEXER_URL, ...ADDRESS_NODES, ...RECORD_NODES].join(' ')} https://api.dexscreener.com`,
  "base-uri 'none'",
  "form-action 'none'",
  "object-src 'none'",
].join('; ');

const FIRST = '<meta charset="utf-8" />';
const lockDown = (): Plugin => ({
  name: 'content-security-policy',
  apply: 'build',
  transformIndexHtml: (html) => {
    // A build without its locks must not come out as if nothing were wrong.
    if (!html.includes(FIRST)) throw new Error(`index.html has no ${FIRST} to put the locks behind`);
    return html.replace(FIRST, `${FIRST}\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />\n    <meta name="referrer" content="no-referrer" />`);
  },
});

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  // Relative paths, so the same build works at the bot server's root and under a sub-path on a static host.
  base: './',
  plugins: [lockDown(), licences()],
  build: { outDir: 'dist', emptyOutDir: true, target: 'es2022' },
  // The toolkit finds its WebAssembly file relative to its own module; pre-bundling would move it.
  // Its one old-style (CommonJS) dependency still has to be pre-bundled, or the dev server cannot load it.
  optimizeDeps: { exclude: ['@anomaorg/arm-bindings', '@anomaorg/anoma-app-sdk'], include: ['@anomaorg/anoma-app-sdk > crc-32'] },
  server: { proxy: { '/api': 'http://localhost:8787' } },
});
