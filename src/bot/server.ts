// The small web server behind the phone screens: it serves their files and passes on what the phone
// asks and reports (phone-api.ts). Every question must carry Telegram's signed start data, so the
// server knows which person is calling without any login of its own.
import { type IncomingMessage, type ServerResponse, createServer } from 'node:http';
import { verifyInitData } from '../core/telegram-auth.js';
import type { Reply } from './engine.js';
import { fileServer } from './files.js';
import { Limiter } from './limiter.js';
import { type PhoneApiOptions, phoneApi } from './phone-api.js';

export interface ServerOptions extends Omit<PhoneApiOptions, 'tell'> {
  botToken: string;
  /** Folder with the built phone screens. */
  staticDir: string;
  /** Sends the bot's replies into the person's chat. */
  send: (userId: number, replies: Reply[]) => Promise<void>;
  /** Requests one person may make at once, and how fast they come back. */
  limiter?: Limiter;
  /** Told whenever a person's phone asks for something. */
  onHere?: (userId: number) => void;
  /** Told when something went wrong that the phone cannot do anything about. */
  onTrouble?: (what: string, error: unknown) => void;
  /** For the host's "is it up" check: whether the rest of the bot still works. */
  healthy?: () => boolean;
}

/** The caller's fault: a body that is cut off, far too long or not what it should be. */
class BadRequest extends Error {}

async function bodyOf(req: IncomingMessage, limit = 16_384): Promise<Record<string, unknown>> {
  const chunks: Buffer[] = [];
  let size = 0;
  try {
    // The connection stays open if it is too much: the phone is to hear so.
    for await (const c of req.iterator({ destroyOnReturn: false })) {
      size += (c as Buffer).length;
      if (size > limit) break;
      chunks.push(c as Buffer);
    }
    const parsed: unknown = size > limit ? undefined : JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
    if (typeof parsed === 'object' && parsed !== null) return parsed as Record<string, unknown>;
  } catch {
    // Cut off on the way, or not JSON.
  }
  throw new BadRequest();
}

const ORDER_PATH = /^\/api\/order\/([A-Za-z0-9_-]{6,32})(\/take|\/back|\/result|\/approve)?$/;

export function createMiniAppServer(o: ServerOptions) {
  const file = fileServer(o.staticDir);
  const limiter = o.limiter ?? new Limiter(60, 60_000);
  const routes = phoneApi({
    ...o,
    // Whatever the phone asked for is done by now: a chat that cannot be reached must not make it
    // look as if that had failed.
    tell: (userId, replies) => {
      if (replies.length) void o.send(userId, replies).catch((e) => o.onTrouble?.('A message could not be delivered', e));
    },
  });

  const json = (res: ServerResponse, status: number, data: unknown): void => {
    res.writeHead(status, { 'content-type': 'application/json', 'cache-control': 'no-store' });
    res.end(JSON.stringify(data));
  };

  const api = async (req: IncomingMessage, res: ServerResponse, path: string): Promise<void> => {
    const auth = verifyInitData(String(req.headers['x-telegram-init-data'] ?? ''), o.botToken);
    if (!auth.ok) return json(res, 401, { error: auth.reason });
    const userId = auth.user.id;
    if (!limiter.take(userId)) return json(res, 429, { error: 'too-many-requests' });
    o.onHere?.(userId);
    const zone = req.headers['x-time-zone'];
    if (typeof zone === 'string' && zone) o.engine.setZone(userId, zone);

    const [, id = '', act = ''] = ORDER_PATH.exec(path) ?? [];
    const route = routes[`${req.method} ${id ? `/api/order/:id${act}` : path}`];
    if (!route) return json(res, 404, { error: 'not-found' });
    const body = req.method === 'POST' ? await bodyOf(req) : {};
    json(res, ...(await route({ userId, body, id, languageTag: auth.user.language_code, signedAgo: Date.now() - auth.authDate * 1000 })));
  };

  /** The path asked for, or nothing if the request line makes no sense (anyone can send anything). */
  const pathOf = (url = '/'): string | undefined => (URL.canParse(url, 'http://x') ? new URL(url, 'http://x').pathname : undefined);
  const say = (res: ServerResponse, status: number, text: string) => void res.writeHead(status, { 'content-type': 'text/plain' }).end(text);

  const answer = async (req: IncomingMessage, res: ServerResponse): Promise<void> => {
    const path = pathOf(req.url);
    if (path === undefined) return say(res, 400, 'Bad request');
    if (path === '/health') return o.healthy?.() === false ? say(res, 503, 'not working') : say(res, 200, 'ok');
    return path.startsWith('/api/') ? api(req, res, path) : file(req, res, path);
  };

  // Whatever a request brings, it ends in an answer to that request and never in the bot stopping.
  return createServer((req, res) => {
    answer(req, res).catch((e) => {
      const theirs = e instanceof BadRequest;
      if (!theirs) o.onTrouble?.('A phone got no answer', e);
      if (res.headersSent) res.destroy();
      else json(res, theirs ? 400 : 500, { error: theirs ? 'bad-request' : 'server' });
    });
  });
}
