import { fileURLToPath } from 'node:url';
import { type Plugin, defineConfig } from 'vite';
import { licences } from '../scripts/licences';
import { fileServer } from '../src/bot/files';
import { PRICE_URL } from '../src/core/market';
import { ADDRESS_NODES, PAST_NODE, RECORD_NODES } from '../src/core/nodes';
import { HOME_PAGE } from '../src/core/places';
import { page } from './src/page';
import { SITE } from './src/texts';

// The page shares its address with the wallet in app/, so it is locked down as tightly: code only
// from itself, and questions only to the price source and to public nodes: some that it counts
// from, and others that are asked about an address somebody has put in.
const CSP = [
  "default-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  `connect-src ${[PRICE_URL, ...RECORD_NODES, PAST_NODE, ...ADDRESS_NODES].join(' ')}`,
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
      handler: (html, { bundle }) => {
        const { title, about } = SITE.en;
        const [, on, link] = /<meta name="bot" content="(yes|no)" data-link="([^"]+)"/.exec(html) ?? [];
        if (!on || !link) throw new Error('index.html does not say whether the bot is there');
        const tag = (name: string, content: string, key = 'property') => `<meta ${key}="${name}" content="${content}" />`;
        // The letters are named as well. Otherwise the browser would learn of them only from the finished page, and that would jump when they come.
        const letters = (name: string) => {
          const file = Object.keys(bundle!).find((x) => x.includes(`/${name}-`));
          if (!file) throw new Error(`The build has no letters called ${name}`);
          return `./${file}`;
        };
        const latin = built ? `<link rel="preload" as="font" type="font/woff2" crossorigin href="${letters('nata-sans')}">` : '';
        const more = built ? ` data-en="${letters('wanted-few')}" data-ko="${letters('wanted-sans')}"` : '';
        const locks = built ? `\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />\n    <meta name="referrer" content="no-referrer" />` : '';
        const marks: Array<[mark: string, instead: string]> = [
          // Link previews need full addresses.
          ['<!--about-->', [tag('description', about, 'name'), tag('og:type', 'website'), tag('og:url', HOME_PAGE), tag('og:title', title), tag('og:description', about), tag('og:image', `${HOME_PAGE}og.png`), tag('og:image:width', '1200'), tag('og:image:height', '630'), tag('og:image:alt', title), tag('twitter:card', 'summary_large_image', 'name'), `<link rel="canonical" href="${HOME_PAGE}" />`].join('\n    ')],
          ['<!--letters-->', latin],
          // Behind the names of all the other files, so that none of them waits for this one.
          ['</head>', `  <script src="./forward.js"${more}></script>\n  </head>`],
          ['<!--page-->', page('en', { on: on === 'yes', link })],
          [FIRST, FIRST + locks],
        ];
        return marks.reduce((done, [mark, instead]) => put(done, mark, instead), html);
      },
    },
  };
};

/** The page links to the app and to the film. While one works on the page, both come from the last build. */
const neighbours = (): Plugin => ({
  name: 'neighbours',
  configureServer: ({ middlewares }) => {
    const hand = fileServer(fileURLToPath(new URL('../docs', import.meta.url)));
    middlewares.use((req, res, next) => {
      const { pathname } = new URL(req.url!, 'http://here');
      if (!/^\/(app|film)\//.test(pathname)) return next();
      void hand(req, res, pathname.endsWith('/') ? `${pathname}index.html` : pathname);
    });
  },
});

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  base: './',
  // Not shared with the phone app's development server, which often runs at the same time.
  cacheDir: '../node_modules/.vite-site',
  plugins: [write(), neighbours(), licences()],
  // No file is written into another, however small: letters may come only from the page's own address.
  build: { outDir: 'dist', emptyOutDir: true, target: 'es2022', assetsInlineLimit: 0, chunkSizeWarningLimit: 700 },
  // The page uses the bot's own code from src/ and the design of the phone app from miniapp/.
  server: { fs: { allow: ['..'] } },
});
