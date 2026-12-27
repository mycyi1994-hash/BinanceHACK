import { fileURLToPath } from 'node:url';
import { type Plugin, defineConfig } from 'vite';
import { licences } from '../scripts/licences';
import { BACKEND_URL, INDEXER_URL } from '../src/core/anomapay';
import { PRICE_URL } from '../src/core/market';
import { ADDRESS_NODES, RECORD_NODES } from '../src/core/nodes';
import { HOME_PAGE } from '../src/core/places';

// The built page holds the key that moves money, so it may load code only from itself (and
// Telegram's own script) and may talk only to the servers it needs: AnomaPay, public BNB Chain
// nodes, the public price source, and the bot server it was loaded from.
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'wasm-unsafe-eval' https://telegram.org",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  `connect-src 'self' ${[BACKEND_URL, INDEXER_URL, ...ADDRESS_NODES, ...RECORD_NODES, PRICE_URL].join(' ')}`,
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

/** What a chat shows of a link to the app. For that it needs full addresses. */
const preview = (): Plugin => ({
  name: 'link-preview',
  transformIndexHtml: () =>
    Object.entries({
      'og:title': 'AnomaEASY: the app', 'og:image': `${HOME_PAGE}og.png`, 'og:image:width': '1200', 'og:image:height': '630', 'twitter:card': 'summary_large_image',
      'og:description': 'Trade on BNB Chain, and your wallet address is not in the public record of the trade. Try it with pretend money first.',
    }).map(([property, content]) => ({ tag: 'meta', attrs: { [property.startsWith('og:') ? 'property' : 'name']: property, content }, injectTo: 'head' as const })),
});

/**
 * Names the app's own parts in the page. Without that the browser learns of each part only from the
 * one before it: the page names a first small program, that one loads Telegram's and only then the
 * app. On a mobile network every such step is a wait.
 */
const inOneGo = (): Plugin => ({
  name: 'in-one-go',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler: (html, { bundle }) => {
      const app = Object.values(bundle!).find((f) => f.type === 'chunk' && f.facadeModuleId?.endsWith('/miniapp/src/main.ts'));
      if (app?.type !== 'chunk') throw new Error('The build has no app to name in the page');
      const link = (rel: string, file: string, more = {}) => ({ tag: 'link', attrs: { rel, ...more, crossorigin: true, href: `./${file}` }, injectTo: 'head' as const });
      return [
        ...[app.fileName, ...app.imports].filter((file) => !html.includes(file)).map((file) => link('modulepreload', file)),
        ...[...app.viteMetadata!.importedCss].map((file) => link('preload', file, { as: 'style' })),
      ];
    },
  },
});

/**
 * What others have made lies in a file of its own: it changes only when a version of it does, and so whoever has been here before
 * does not fetch it again with every new version of the app. The two come at the same time, and both are there before the app
 * begins. No part is fetched later: once a new version is up, it would not be found any more, in the middle of somebody's trade.
 * What the small first program needs, start.ts, stays out of it, or that one would have to wait for all of it.
 */
const toolsApart = (id: string): string | undefined =>
  id.includes('vite/preload-helper') ? 'loading' : id.includes('/node_modules/') && !id.endsWith('?url') ? 'tools' : undefined;

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  // Relative paths, so the same build works at the bot server's root and under a sub-path on a static host.
  base: './',
  plugins: [lockDown(), preview(), inOneGo(), licences()],
  // No file is written into another, however small: letters may come only from the app's own address, see `font-src`.
  build: { outDir: 'dist', emptyOutDir: true, target: 'es2022', assetsInlineLimit: 0, chunkSizeWarningLimit: 700, rollupOptions: { output: { manualChunks: toolsApart } } },
  // The toolkit finds its WebAssembly file relative to its own module; pre-bundling would move it.
  // Its one old-style (CommonJS) dependency still has to be pre-bundled, or the dev server cannot load it.
  optimizeDeps: { exclude: ['@anomaorg/arm-bindings', '@anomaorg/anoma-app-sdk'], include: ['@anomaorg/anoma-app-sdk > crc-32'] },
  server: { proxy: { '/api': 'http://localhost:8787' } },
});
