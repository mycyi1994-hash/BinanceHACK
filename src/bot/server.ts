// The small web server behind the phone screens: it serves their files and takes what the phone
// reports. Every request must carry Telegram's signed start data, so the server knows which
// person is calling without any login of its own.
import { type IncomingMessage, type ServerResponse, createServer } from 'node:http';
import { isValidPayAddress } from '@anomaorg/anoma-app-sdk';
import type { Leg } from '../core/outside.js';
import type { Rules } from '../core/rules.js';
import { verifyInitData } from '../core/telegram-auth.js';
import type { Ask, Engine, Reply } from './engine.js';
import { fileServer } from './files.js';
import { Limiter } from './limiter.js';
import type { Records, UserRecord } from './records.js';

export interface ServerOptions {
  engine: Engine;
  store: Records;
  botToken: string;
  mode: 'practice' | 'live';
  /** Folder with the built phone screens. */
  staticDir: string;
  /** Sends the bot's replies into the person's chat. */
  send: (userId: number, replies: Reply[]) => Promise<void>;
  /**
   * The phone says the hidden balance changed, so read it from the chain again.
   * `awaiting`: an order is on its way, so the chain is read more often for a few minutes.
   */
  onChanged?: (userId: number, awaiting?: boolean) => void;
  /** The phone asks for the one-time approval gas. Resolves true if it was sent. */
  onGasAsked?: (userId: number) => Promise<boolean>;
  /** Requests one person may make at once, and how fast they come back. */
  limiter?: Limiter;
  /** Told whenever a person's phone asks for something. */
  onHere?: (userId: number) => void;
  /** Told when something went wrong that the phone cannot do anything about. */
  onTrouble?: (what: string, error: unknown) => void;
}

const HEX = (bytes: number) => new RegExp(`^0x[0-9a-f]{${bytes * 2}}$`);

async function body(req: IncomingMessage, limit = 16_384): Promise<Record<string, unknown>> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const c of req) {
    size += (c as Buffer).length;
    if (size > limit) throw new Error('too large');
    chunks.push(c as Buffer);
  }
  const parsed: unknown = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
  if (typeof parsed !== 'object' || parsed === null) throw new Error('not an object');
  return parsed as Record<string, unknown>;
}

function json(res: ServerResponse, status: number, data: unknown): void {
  res.writeHead(status, { 'content-type': 'application/json', 'cache-control': 'no-store' });
  res.end(JSON.stringify(data));
}

/** The bot's sentences are Telegram HTML; the phone shows plain text. */
const plain = (html: string): string => html.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

function legOf(v: unknown): Leg | undefined {
  const { symbol, amount } = (v ?? {}) as Partial<Leg>;
  return typeof symbol === 'string' && symbol.length <= 40 && typeof amount === 'number' && Number.isFinite(amount) && amount > 0 ? { symbol, amount } : undefined;
}

export function createMiniAppServer(o: ServerOptions) {
  const file = fileServer(o.staticDir);
  const limiter = o.limiter ?? new Limiter(60, 60_000);

  /**
   * Writes into the person's chat without the phone waiting for it. What the phone asked for is
   * done by then: a chat that cannot be reached must not make it look as if it had failed.
   */
  const tell = (userId: number, replies: Reply[]): void => {
    if (replies.length) void o.send(userId, replies).catch((e) => o.onTrouble?.('A message could not be delivered', e));
  };

  const describe = (u: UserRecord) => ({
    mode: o.mode,
    lang: u.lang ?? 'en',
    practising: o.engine.practising(u),
    hasAccount: o.engine.hasAccount(u),
    payAddress: u.account?.payAddress || null,
    rules: u.rules,
    /** What each holding cost and the steps so far: the phone reads the balance itself, but not its past. */
    costs: Object.fromEntries(u.positions.map((p) => [p.symbol, p.cost])),
    trail: u.trail ?? [],
    practice: u.practice ? { cash: u.practice.cash, positions: u.practice.positions, trail: u.practice.trail ?? [] } : null,
  });

  const api = async (req: IncomingMessage, res: ServerResponse, path: string): Promise<void> => {
    const auth = verifyInitData(String(req.headers['x-telegram-init-data'] ?? ''), o.botToken);
    if (!auth.ok) return json(res, 401, { error: auth.reason });
    const userId = auth.user.id;
    if (!limiter.take(userId)) return json(res, 429, { error: 'too-many-requests' });
    o.onHere?.(userId);
    const zone = req.headers['x-time-zone'];
    if (typeof zone === 'string' && zone) o.engine.setZone(userId, zone);
    const route = `${req.method} ${path}`;

    switch (route) {
      case 'GET /api/me':
        o.engine.see(userId, auth.user.language_code);
        return json(res, 200, describe(o.store.user(userId)));

      case 'GET /api/eye':
        return json(res, 200, await o.engine.eyeData(userId));

      case 'POST /api/settings': {
        const b = await body(req);
        if (b.lang === 'en' || b.lang === 'ko') o.engine.setLang(userId, b.lang);
        for (const [rule, value] of Object.entries((b.rules ?? {}) as Partial<Rules>)) {
          if (!o.engine.setRule(o.store.user(userId), rule as keyof Rules, value === null ? null : Number(value))) return json(res, 400, { error: 'bad-rule' });
        }
        return json(res, 200, describe(o.store.user(userId)));
      }

      case 'POST /api/account': {
        const b = (await body(req)) as { payAddress?: string; depositAddress?: string; viewKeys?: Record<string, string>; replace?: boolean };
        const v = b.viewKeys ?? {};
        const valid =
          typeof b.payAddress === 'string' && isValidPayAddress(b.payAddress) &&
          typeof b.depositAddress === 'string' && /^0x[0-9a-fA-F]{40}$/.test(b.depositAddress) &&
          HEX(32).test(v.encryptionPrivateKey ?? '') && HEX(32).test(v.nullifierKey ?? '') &&
          HEX(32).test(v.discoveryPrivateKey ?? '') && HEX(33).test(v.discoveryPublicKey ?? '');
        if (!valid) return json(res, 400, { error: 'invalid-account' });
        // The phone reports its account every time it opens. The same account again changes nothing.
        // A different one is taken only when the person chose that on the phone, after a warning there:
        // the bot would stop watching the old account (its money stays where its own key is).
        const existing = o.store.user(userId).account?.payAddress;
        if (existing === b.payAddress) return json(res, 200, { ok: true, known: true });
        if (existing && b.replace !== true) return json(res, 409, { error: 'account-exists', payAddress: existing });
        const replies = o.engine.onAccountCreated(userId, {
          payAddress: b.payAddress!,
          depositAddress: b.depositAddress!,
          viewKeys: { encryptionPrivateKey: v.encryptionPrivateKey, nullifierKey: v.nullifierKey, discoveryPrivateKey: v.discoveryPrivateKey, discoveryPublicKey: v.discoveryPublicKey },
        });
        tell(userId, replies);
        o.onChanged?.(userId);
        return json(res, 200, { ok: true });
      }

      case 'POST /api/unwatch':
        tell(userId, o.engine.stopWatching(userId));
        return json(res, 200, describe(o.store.user(userId)));

      case 'POST /api/sync': {
        // `moved`: the phone traded or sent money out (not a deposit), see Engine.onPhoneMoved.
        // `out` and `trade` say what a stranger can find of it.
        const b = (await body(req)) as { moved?: boolean; out?: unknown; trade?: { paid?: unknown; got?: unknown; hash?: unknown } };
        if (b.moved === true) {
          const paid = legOf(b.trade?.paid);
          const got = legOf(b.trade?.got);
          o.engine.onPhoneMoved(userId, { out: legOf(b.out), trade: paid && got ? { paid, got, hash: typeof b.trade?.hash === 'string' ? b.trade.hash : undefined } : undefined });
        }
        o.onChanged?.(userId);
        return json(res, 200, { ok: true });
      }

      case 'POST /api/gas':
        return json(res, 200, { ok: o.onGasAsked ? await o.onGasAsked(userId).catch(() => false) : false });

      case 'POST /api/offer': {
        const b = (await body(req)) as Ask;
        const { order, reply } = await o.engine.offer(userId, {
          plan: typeof b.plan === 'string' ? b.plan : undefined,
          sell: typeof b.sell === 'string' ? b.sell : undefined,
          share: typeof b.share === 'number' ? b.share : undefined,
          practice: b.practice === true,
        });
        return order ? json(res, 200, { id: order.id }) : json(res, 409, { error: 'refused', text: plain(reply.text) });
      }

      case 'POST /api/practice': {
        const b = (await body(req)) as { do?: string; side?: string; symbol?: string; amount?: number; fee?: number; open?: boolean };
        const plainNumber = (n: unknown) => (typeof n === 'number' && Number.isFinite(n) ? n : 0);
        const units = plainNumber(b.amount);
        const symbol = String(b.symbol ?? '');
        if (b.do === 'on' || b.do === 'off' || b.do === 'top') o.engine.practice(userId, b.do);
        else if (b.do === 'trade' && (b.side === 'buy' || b.side === 'sell')) {
          const result = await o.engine.practiceTrade(userId, b.side, symbol, units);
          if ('error' in result) return json(res, 409, result);
          return json(res, 200, { ...describe(o.store.user(userId)), received: result.received });
        } else if (b.do === 'send') {
          if (!o.engine.practiceSend(userId, symbol, units, b.open === true, plainNumber(b.fee))) return json(res, 409, { error: 'not-enough' });
        } else return json(res, 400, { error: 'bad-request' });
        return json(res, 200, describe(o.store.user(userId)));
      }
      default:
    }

    const m = /^\/api\/order\/([A-Za-z0-9_-]{6,32})(\/result|\/approve)?$/.exec(path);
    if (m) {
      const order = o.store.order(m[1]);
      if (!order || order.userId !== userId) return json(res, 404, { error: 'no-order' });
      if (req.method === 'GET' && !m[2]) {
        const opened = o.engine.openOrder(userId, order.id)!;
        if ('refused' in opened) return json(res, 409, { error: 'refused', text: plain(opened.refused.text) });
        const { id, side, symbol, sellAmount, expected, status, practice } = opened.order;
        // How long is left, not until when: the phone's clock may be wrong.
        return json(res, 200, { id, side, symbol, sellAmount, expected, status, left: opened.left, practice: practice === true });
      }
      if (req.method === 'POST' && m[2] === '/approve') {
        // Pretend money only. A real order is signed on the phone; this server could not do it.
        if (!order.practice) return json(res, 409, { error: 'signed-on-the-phone' });
        const { ok, received, reply } = await o.engine.approvePractice(userId, order.id);
        if (!ok) return json(res, 409, { error: 'refused', text: plain(reply.text) });
        tell(userId, [{ ...reply, replaces: order.id }]);
        return json(res, 200, { ok: true, received });
      }
      if (req.method === 'POST' && m[2] === '/result') {
        if (order.practice) return json(res, 409, { error: 'practice-order' });
        const b = (await body(req)) as { ok?: boolean; received?: number; txHash?: string; error?: string; pending?: boolean; sent?: boolean };
        if (b.sent === true) {
          // AnomaPay has taken the order. From here the bot watches the chain for it.
          tell(userId, o.engine.onOrderSent(userId, order.id));
          o.onChanged?.(userId, true);
          return json(res, 200, { ok: true });
        }
        // The phone's word is used for the chat message only. The balance the bot shows is read
        // from the chain with the see-only keys right after this.
        const result =
          b.ok === true && typeof b.received === 'number' && b.received > 0
            ? { ok: true as const, received: b.received, txHash: typeof b.txHash === 'string' ? b.txHash.slice(0, 80) : undefined }
            : { ok: false as const, error: String(b.error ?? 'unknown').slice(0, 200), pending: b.pending === true };
        tell(userId, o.engine.onOrderResult(userId, order.id, result));
        o.onChanged?.(userId);
        return json(res, 200, { ok: true });
      }
    }
    return json(res, 404, { error: 'not-found' });
  };

  /** The path asked for, or nothing if the request line makes no sense (anyone can send anything). */
  const pathOf = (url = '/'): string | undefined => (URL.canParse(url, 'http://x') ? new URL(url, 'http://x').pathname : undefined);

  const answer = async (req: IncomingMessage, res: ServerResponse): Promise<void> => {
    const path = pathOf(req.url);
    if (path === undefined) return void res.writeHead(400, { 'content-type': 'text/plain' }).end('Bad request');
    // For the host's "is it up" check.
    if (path === '/health') return void res.writeHead(200, { 'content-type': 'text/plain' }).end('ok');
    return path.startsWith('/api/') ? api(req, res, path) : file(req, res, path);
  };

  // Whatever a request brings, it ends in an answer to that request and never in the bot stopping.
  return createServer((req, res) => {
    answer(req, res).catch(() => (res.headersSent ? res.destroy() : json(res, 400, { error: 'bad-request' })));
  });
}
