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
  /** Live mode: the phone says the hidden balance changed, so read it from the chain again. */
  /** `awaiting`: an order is on its way, so the chain is read more often for a few minutes. */
  onChanged?: (userId: number, awaiting?: boolean) => void;
  /** Live mode: the phone asks for the one-time approval gas. Resolves true if it was sent. */
  onGasAsked?: (userId: number) => Promise<boolean>;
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
      // The phone reports its account every time it opens. The same account again changes nothing.
      // A different one is taken only when the user chose that on the phone, after a warning there:
      // the bot would stop watching the old account (its money stays where its own key is).
      const existing = o.store.user(userId).account?.payAddress;
      if (existing === b.payAddress) return json(res, 200, { ok: true, known: true });
      if (existing && (b as { replace?: boolean }).replace !== true) return json(res, 409, { error: 'account-exists', payAddress: existing });
      const replies = o.engine.onAccountCreated(userId, {
        payAddress: b.payAddress!,
        depositAddress: b.depositAddress!,
        viewKeys: { encryptionPrivateKey: v.encryptionPrivateKey, nullifierKey: v.nullifierKey, discoveryPrivateKey: v.discoveryPrivateKey, discoveryPublicKey: v.discoveryPublicKey },
      });
      await o.send(userId, replies);
      o.onChanged?.(userId);
      return json(res, 200, { ok: true });
    }

    if (req.method === 'POST' && path === '/api/sync') {
      // `moved`: the phone traded or sent money out (not a deposit), see Engine.onPhoneMoved.
      if (((await body(req)) as { moved?: boolean }).moved === true) o.engine.onPhoneMoved(userId);
      o.onChanged?.(userId);
      return json(res, 200, { ok: true });
    }

    if (req.method === 'POST' && path === '/api/gas') {
      return json(res, 200, { ok: o.onGasAsked ? await o.onGasAsked(userId).catch(() => false) : false });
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
        const b = (await body(req)) as { ok?: boolean; received?: number; txHash?: string; error?: string; pending?: boolean; sent?: boolean };
        if (b.sent === true) {
          // AnomaPay has taken the order. From here the bot watches the chain for it.
          await o.send(userId, o.engine.onOrderSent(userId, order.id));
          o.onChanged?.(userId, true);
          return json(res, 200, { ok: true });
        }
        // The phone's word is used for the chat message only. The balance the bot shows is read
        // from the chain with the see-only keys right after this.
        const result =
          b.ok === true && typeof b.received === 'number' && b.received > 0
            ? { ok: true as const, received: b.received, txHash: typeof b.txHash === 'string' ? b.txHash.slice(0, 80) : undefined }
            : { ok: false as const, error: String(b.error ?? 'unknown').slice(0, 200), pending: b.pending === true };
        await o.send(userId, o.engine.onOrderResult(userId, order.id, result));
        o.onChanged?.(userId);
        return json(res, 200, { ok: true });
      }
    }
    return json(res, 404, { error: 'not-found' });
  };

  return createServer((req, res) => {
    const path = new URL(req.url ?? '/', 'http://x').pathname;
    // For the host's "is it up" check.
    if (path === '/health') {
      res.writeHead(200, { 'content-type': 'text/plain' }).end('ok');
      return;
    }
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
