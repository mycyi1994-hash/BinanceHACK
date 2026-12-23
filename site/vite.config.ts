import { fileURLToPath } from 'node:url';
import { type Plugin, defineConfig } from 'vite';
import { page } from './src/page';
import { SITE } from './src/texts';

/** Where the page is served. Link previews need full addresses. */
const HOME = 'https://mycyi1994-hash.github.io/BinanceHACK/';

// The page shares its address with the wallet in app/, so it is locked down as tightly: code only
// from itself, and questions only to the price source and to the public nodes it counts from.
const CSP = [
  "default-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  'connect-src https://api.dexscreener.com https://bsc.rpc.sentio.xyz https://bsc.api.pocket.network',
  "base-uri 'none'",
  "form-action 'none'",
  "object-src 'none'",
].join('; ');

/** Puts something in the place of a mark. Without that mark there is no build: a page must not come out with no text, or without its locks. */
const put = (html: string, mark: string, instead: string): string => {
  if (!html.includes(mark)) throw new Error(`index.html has no ${mark}`);
  return html.replace(mark, () => instead);
};
const FIRST = '<meta charset="utf-8" />';

/** Writes the English page and its description into the file. */
const write = (): Plugin => {
  let built = false;
  return {
    name: 'write-the-page',
    configResolved: (config) => void (built = config.command === 'build'),
    transformIndexHtml: {
      order: 'post',
      handler: (html) => {
        const { title, about } = SITE.en;
        const bot = /<meta name="bot" content="(yes|no)" data-link="([^"]+)"/.exec(html);
        if (!bot) throw new Error('index.html does not say whether the bot is there');
        const tag = (name: string, content: string, key = 'property') => `<meta ${key}="${name}" content="${content}" />`;
        const locks = built ? `\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />\n    <meta name="referrer" content="no-referrer" />` : '';
        const marks: Array<[mark: string, instead: string]> = [
          ['<!--about-->', [tag('description', about, 'name'), tag('og:type', 'website'), tag('og:url', HOME), tag('og:title', title), tag('og:description', about), tag('og:image', `${HOME}og.png`), tag('twitter:card', 'summary_large_image', 'name')].join('\n    ')],
          ['<!--forward-->', '<script src="./forward.js"></script>'],
          ['<!--page-->', page('en', { on: bot[1] === 'yes', link: bot[2] })],
          [FIRST, FIRST + locks],
        ];
        return marks.reduce((done, [mark, instead]) => put(done, mark, instead), html);
      },
    },
  };
};

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  base: './',
  // Not shared with the phone app's development server, which often runs at the same time.
  cacheDir: '../node_modules/.vite-site',
  plugins: [write()],
  build: { outDir: 'dist', emptyOutDir: true, target: 'es2022' },
  // The page uses the bot's own code from src/ and the design of the phone app from miniapp/.
  server: { fs: { allow: ['..'] } },
});
