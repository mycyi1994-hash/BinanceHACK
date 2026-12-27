// Hands out the built phone screens: only files inside their folder, packed small on the way, and
// with the headers that keep other sites from putting the wallet inside a page of theirs. The web
// page's development server uses it as well.
import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';
import { pipeline } from 'node:stream';
import { promisify } from 'node:util';
import { brotliCompress, constants, gzip } from 'node:zlib';

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.json': 'application/json', '.woff2': 'font/woff2',
  '.mp4': 'video/mp4', '.vtt': 'text/vtt; charset=utf-8',
};
/** What gets a third of its size when packed. Pictures and fonts are packed already. */
const PACKABLE = new Set(['.html', '.txt', '.js', '.css', '.wasm', '.svg', '.json']);
/**
 * Telegram in a browser opens a mini app inside its own page, so Telegram may frame these screens
 * and nobody else: a foreign page could lay a harmless-looking button over "Approve".
 */
const HEADERS = {
  'content-security-policy': "frame-ancestors 'self' https://*.telegram.org",
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'no-referrer',
};

const brotli = (quality: number) => (b: Buffer) => promisify(brotliCompress)(b, { params: { [constants.BROTLI_PARAM_QUALITY]: quality, [constants.BROTLI_PARAM_SIZE_HINT]: b.length } });
const pack = { br: brotli(9), gzip: (b: Buffer) => promisify(gzip)(b) };
/** A tenth smaller still, and it takes ten times as long. */
const smallest = brotli(11);

export function fileServer(folder: string) {
  const root = resolve(folder);
  /** Packed files by name, moment of change and kind of packing: the work is done once. */
  const packed = new Map<string, Promise<Buffer>>();

  const small = (file: string, changed: number, how: keyof typeof pack): Promise<Buffer> => {
    const key = `${file}|${changed}|${how}`;
    let job = packed.get(key);
    if (!job) {
      const plain = readFile(file);
      const quick = (job = plain.then(pack[how]));
      job.catch(() => packed.delete(key));
      packed.set(key, job);
      // Whoever asks first does not wait for the smallest. It is made behind their back, for all who come after them.
      if (how === 'br') void quick.then(() => plain).then(smallest).then((done) => packed.get(key) === quick && packed.set(key, Promise.resolve(done)), () => undefined);
    }
    return job;
  };

  return async (req: IncomingMessage, res: ServerResponse, path: string): Promise<void> => {
    const no = (status: number, words: string) => void res.writeHead(status, { ...HEADERS, 'content-type': 'text/plain' }).end(words);
    if (req.method !== 'GET' && req.method !== 'HEAD') return no(405, 'Only GET');
    const file = join(root, path === '/' ? 'index.html' : path);
    const found = file.startsWith(root + sep) ? await stat(file).catch(() => undefined) : undefined;
    if (!found?.isFile()) return no(404, 'Not found');

    const kind = extname(file);
    const accepts = String(req.headers['accept-encoding'] ?? '');
    const how = !PACKABLE.has(kind) ? undefined : /\bbr\b/.test(accepts) ? 'br' : /\bgzip\b/.test(accepts) ? 'gzip' : undefined;
    const body = how ? await small(file, found.mtimeMs, how) : undefined;
    res.writeHead(200, {
      ...HEADERS,
      'content-type': TYPES[kind] ?? 'application/octet-stream',
      'content-length': body?.length ?? found.size,
      // Built files carry their content's fingerprint in the name, so a phone may keep them for good.
      'cache-control': /^\/assets\//.test(path) ? 'public, max-age=31536000, immutable' : 'no-cache',
      ...(PACKABLE.has(kind) ? { vary: 'accept-encoding' } : {}),
      ...(how ? { 'content-encoding': how } : {}),
    });
    if (req.method === 'HEAD') res.end();
    else if (body) res.end(body);
    // The person may leave half-way; the file is closed then, and nothing else happens.
    else pipeline(createReadStream(file), res, () => undefined);
  };
}
