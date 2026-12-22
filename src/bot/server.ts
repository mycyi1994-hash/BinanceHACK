// The small web server behind the mini app: it serves the mini app's files and takes what the
// phone reports. Every request must carry Telegram's signed start data, so the server knows
// which user is calling without any login of its own.
import { createReadStream, existsSync, statSync } from 'node:fs';
import { type IncomingMessage, type ServerResponse, createServer } from 'node:http';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { isValidPayAddress } from '@anomaorg/anoma-app-sdk';
import { verifyInitData } from '../core/telegram-auth.js';
import type { Engine, Reply } from './engine.js';
import type { Store } from './store.js';

export interface ServerOptions {
  engine: Engine;
  store: Store;
  botToken: string;
  mode: 'practice' | 'live';
  /** Folder with the built mini app. */
  staticDir: string;
  /** Sends the bot's replies into the user's chat. */
  send: (userId: number, replies: Reply[]) => Promise<void>;
}

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.ico': 'image/x-icon',
};
const HEX = (bytes: number) => new RegExp(`^0x[0-9a-f]{${bytes * 2}}$`);

async function body(req: IncomingMessage, limit = 16_384): Promise<unknown> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const c of req) {
    size += (c as Buffer).length;
    if (size > limit) throw new Error('too large');
    chunks.push(c as Buffer);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
}

function json(res: ServerResponse, status: number, data: unknown): void {
  res.writeHead(status, { 'content-type': 'application/json', 'cache-control': 'no-store' });
  res.end(JSON.stringify(data));
}

export function createMiniAppServer(o: ServerOptions) {
  const root = resolve(o.staticDir);

  const api = async (req: IncomingMessage, res: ServerResponse, path: string): Promise<void> => {
    const auth = verifyInitData(String(req.headers['x-telegram-init-data'] ?? ''), o.botToken);
    if (!auth.ok) return json(res, 401, { error: auth.reason });
    const userId = auth.user.id;

    if (req.method === 'GET' && path === '/api/me') {
      const u = o.store.user(userId);
      return json(res, 200, { mode: o.mode, hasAccount: Boolean(u.account?.payAddress), payAddress: u.account?.payAddress || null });
    }

    if (req.method === 'POST' && path === '/api/account') {
      const b = (await body(req)) as { payAddress?: string; depositAddress?: string; viewKeys?: Record<string, string> };
      const v = b.viewKeys ?? {};
      const valid =
        typeof b.payAddress === 'string' && isValidPayAddress(b.payAddress) &&
        typeof b.depositAddress === 'string' && /^0x[0-9a-fA-F]{40}$/.test(b.depositAddress) &&
        HEX(32).test(v.encryptionPrivateKey ?? '') && HEX(32).test(v.nullifierKey ?? '') &&
        HEX(32).test(v.discoveryPrivateKey ?? '') && HEX(33).test(v.discoveryPublicKey ?? '');
      if (!valid) return json(res, 400, { error: 'invalid-account' });
      // An account with keys is never replaced: its money would become unreachable from the chat.
      if (o.store.user(userId).account?.payAddress) return json(res, 409, { error: 'account-exists' });
      const replies = o.engine.onAccountCreated(userId, {
        payAddress: b.payAddress!,
        depositAddress: b.depositAddress!,
        viewKeys: { encryptionPrivateKey: v.encryptionPrivateKey, nullifierKey: v.nullifierKey, discoveryPrivateKey: v.discoveryPrivateKey, discoveryPublicKey: v.discoveryPublicKey },
      });
      await o.send(userId, replies);
      return json(res, 200, { ok: true });
    }

    const m = /^\/api\/order\/([A-Za-z0-9_-]{6,32})(\/result)?$/.exec(path);
    if (m) {
      const order = o.store.order(m[1]);
      if (!order || order.userId !== userId) return json(res, 404, { error: 'no-order' });
      if (req.method === 'GET' && !m[2]) {
        const { id, side, symbol, sellAmount, expected, status, expiresAt } = order;
        return json(res, 200, { id, side, symbol, sellAmount, expected, status, expiresAt });
      }
      if (req.method === 'POST' && m[2]) {
        if (o.mode !== 'live') return json(res, 409, { error: 'practice-mode' });
        const b = (await body(req)) as { ok?: boolean; received?: number; txHash?: string; error?: string };
        // The phone's word is taken for now. Next step: confirm the fill from the chain with the see-only keys.
        const result =
          b.ok === true && typeof b.received === 'number' && b.received > 0
            ? { ok: true as const, received: b.received, txHash: typeof b.txHash === 'string' ? b.txHash.slice(0, 80) : undefined }
            : { ok: false as const, error: String(b.error ?? 'unknown').slice(0, 200) };
        await o.send(userId, o.engine.onOrderResult(userId, order.id, result));
        return json(res, 200, { ok: true });
      }
    }
    return json(res, 404, { error: 'not-found' });
  };

  return createServer((req, res) => {
    const path = new URL(req.url ?? '/', 'http://x').pathname;
    if (path.startsWith('/api/')) {
      api(req, res, path).catch(() => json(res, 400, { error: 'bad-request' }));
      return;
    }
    const file = normalize(join(root, path === '/' ? 'index.html' : path));
    if (!file.startsWith(root + sep) || !existsSync(file) || !statSync(file).isFile()) {
      res.writeHead(404).end('Not found');
      return;
    }
    res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' });
    createReadStream(file).pipe(res);
  });
}
