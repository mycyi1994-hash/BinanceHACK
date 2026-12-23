// What the phone may ask of the bot's server, and what it may report. Everything here is about the
// one person whom Telegram's signature names. How a question arrives and is checked: server.ts.
import { isValidPayAddress } from '@anomaorg/anoma-app-sdk';
import { textOf } from '../core/html.js';
import type { Leg } from '../core/outside.js';
import type { Rules } from '../core/rules.js';
import type { Engine } from './engine.js';
import type { Records, UserRecord, ViewKeys } from './records.js';
import type { Reply } from './reply.js';
import type { Word } from './under-way.js';

export type Answer = [status: number, data: unknown];

export interface Question {
  userId: number;
  body: Record<string, unknown>;
  /** The order it is about, from the path. */
  id: string;
  /** The language of the person's Telegram. */
  languageTag?: string;
  /** How long ago Telegram signed who this is, in milliseconds. */
  signedAgo: number;
}

export interface PhoneApiOptions {
  engine: Engine;
  store: Records;
  mode: 'practice' | 'live';
  /** Writes into the person's chat. The phone does not wait for that. */
  tell: (userId: number, replies: Reply[]) => void;
  /** Something changed in the hidden account or is about to, so read it from the chain again. */
  onChanged?: (userId: number) => void;
  /** The phone asks for the one-time approval gas. Resolves true if it was sent. */
  onGasAsked?: (userId: number) => Promise<boolean>;
}

/** To put another account behind a chat takes a signature that is not older than this. The start data could have been copied. */
const SWAP_MS = 3600_000;
/** A phone that was off for longer than this has nothing to report that the chain has not told by then. */
const OLDEST_STEP_MS = 7 * 86_400_000;

const STATES = ['going', 'unknown', 'done', 'failed'] as const satisfies Array<Word['state']>;
const HEX = (bytes: number) => new RegExp(`^0x[0-9a-f]{${bytes * 2}}$`, 'i');
const HASH = HEX(32);
const ADDRESS = HEX(20);

const amountOf = (v: unknown): number | undefined => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? v : undefined);
const stringOf = (v: unknown, most: number): string | undefined => (typeof v === 'string' && v !== '' ? v.slice(0, most) : undefined);
const objectOf = (v: unknown): Record<string, unknown> => (typeof v === 'object' && v !== null ? (v as Record<string, unknown>) : {});

function legOf(v: unknown): Leg | undefined {
  const symbol = stringOf(objectOf(v).symbol, 40);
  const amount = amountOf(objectOf(v).amount);
  return symbol && amount ? { symbol, amount } : undefined;
}

/** What a phone says of a step it has signed. Whatever makes no sense in it is left out. */
function wordOf(b: Record<string, unknown>) {
  const state = STATES.find((s) => s === b.state);
  const hash = typeof b.hash === 'string' && HASH.test(b.hash) ? b.hash.toLowerCase() : undefined;
  return state && { state, hash, paid: legOf(b.paid), got: legOf(b.got), leaves: amountOf(b.leaves), open: typeof b.open === 'boolean' ? b.open : undefined };
}

/** The account a phone wants looked after: two addresses and the see-only keys. The signing key is never asked for. */
function accountOf(b: Record<string, unknown>): { payAddress: string; depositAddress: string; viewKeys: ViewKeys } | undefined {
  const keys = objectOf(b.viewKeys);
  const key = (name: keyof ViewKeys, bytes: number): string => {
    const value = keys[name];
    return typeof value === 'string' && HEX(bytes).test(value) ? value : '';
  };
  const viewKeys: ViewKeys = { encryptionPrivateKey: key('encryptionPrivateKey', 32), nullifierKey: key('nullifierKey', 32), discoveryPrivateKey: key('discoveryPrivateKey', 32), discoveryPublicKey: key('discoveryPublicKey', 33) };
  const { payAddress, depositAddress } = b;
  if (typeof payAddress !== 'string' || !isValidPayAddress(payAddress) || typeof depositAddress !== 'string' || !ADDRESS.test(depositAddress)) return undefined;
  return Object.values(viewKeys).every(Boolean) ? { payAddress, depositAddress, viewKeys } : undefined;
}

export function phoneApi({ engine, store, mode, tell, onChanged, onGasAsked }: PhoneApiOptions): Record<string, (q: Question) => Answer | Promise<Answer>> {
  const refused = (reply: Reply): Answer => [409, { error: 'refused', text: textOf(reply.text) }];

  const describe = (u: UserRecord) => ({
    mode,
    lang: u.lang ?? 'en',
    practising: engine.practising(u),
    hasAccount: engine.hasAccount(u),
    payAddress: engine.hasAccount(u) ? u.account!.payAddress : null,
    rules: u.rules,
    waiting: !!u.waitForCrowd,
    practice: u.practice ? { cash: u.practice.cash, positions: u.practice.positions, trail: u.practice.trail ?? [] } : null,
  });
  const me = (userId: number): Answer => [200, describe(store.user(userId))];

  /** The same questions about an order, for the person it was made for. To anybody else it does not exist. */
  const aboutOrder = (answer: (q: Question, practice: boolean) => Answer | Promise<Answer>) => (q: Question) => {
    const order = store.order(q.id);
    return order?.userId === q.userId ? answer(q, order.practice === true) : ([404, { error: 'no-order' }] satisfies Answer);
  };

  return {
    'GET /api/me': ({ userId, languageTag }) => {
      engine.see(userId, languageTag);
      return me(userId);
    },

    'GET /api/crowd': () => [200, { marks: engine.marks() }],

    // "Tell me when it is a better moment", pressed on the phone. `order`: the one that was open there.
    'POST /api/wait': ({ userId, body }) => {
      if (!engine.hasAccount(store.user(userId))) return [409, { error: 'no-account' }];
      const asked = store.order(stringOf(body.order, 40) ?? '');
      const order = asked?.userId === userId && asked.status === 'pending' ? asked.id : undefined;
      tell(userId, [{ ...engine.waitForCrowd(userId, order), replaces: order }]);
      return me(userId);
    },

    'POST /api/record': async ({ userId }) => {
      const found = await engine.search(userId);
      return found ? [200, found] : [404, { error: 'no-record' }];
    },

    'POST /api/settings': ({ userId, body }) => {
      if (body.lang === 'en' || body.lang === 'ko') engine.setLang(userId, body.lang);
      for (const [rule, value] of Object.entries(objectOf(body.rules))) {
        if (!engine.setRule(store.user(userId), rule as keyof Rules, value === null ? null : Number(value))) return [400, { error: 'bad-rule' }];
      }
      return me(userId);
    },

    // The phone reports its account every time it opens. A different one than before is taken only
    // when the person chose that on the phone, after a warning there: the bot stops watching the old
    // account then (its money stays where its own key is).
    'POST /api/account': ({ userId, body, signedAgo }) => {
      if (mode === 'practice') return [409, { error: 'practice-only' }];
      const account = accountOf(body);
      if (!account) return [400, { error: 'invalid-account' }];
      const swap = body.replace === true;
      if (swap && signedAgo > SWAP_MS) return [401, { error: 'expired' }];
      const taken = engine.onAccount(userId, account, swap);
      if ('known' in taken) return [200, { ok: true, known: true }];
      if ('other' in taken) return [409, { error: 'account-exists', payAddress: taken.other }];
      tell(userId, taken.say);
      onChanged?.(userId);
      return [200, { ok: true }];
    },

    'POST /api/unwatch': ({ userId }) => {
      tell(userId, engine.stopWatching(userId));
      return me(userId);
    },

    // A trade, a payment or a deposit made on the phone's own screens: it is on its way, or it has
    // ended. Without a word it only means: look at the account again.
    'POST /api/sync': ({ userId, body }) => {
      const word = wordOf(body);
      const id = stringOf(body.id, 40);
      if (word && id) engine.onStep(userId, { ...word, id, ago: Math.min(amountOf(body.ago) ?? 0, OLDEST_STEP_MS) });
      onChanged?.(userId);
      return [200, { ok: true }];
    },

    // The person's own limits, before a buy made on the phone's own screens. The phone asks once more
    // then; it is their money, and their limit.
    'POST /api/limit': ({ userId, body }) => {
      const over = engine.overLimit(userId, amountOf(body.spend) ?? 0, body.practice === true);
      return [200, over ? { over: textOf(over) } : {}];
    },

    'POST /api/gas': async ({ userId }) => [200, { ok: (await onGasAsked?.(userId)) ?? false }],

    'POST /api/offer': async ({ userId, body }) => {
      const share = typeof body.share === 'number' ? body.share : undefined;
      const less = stringOf(body.less, 40);
      const { order, reply } = await engine.offer(userId, { plan: stringOf(body.plan, 40), less, sell: stringOf(body.sell, 40), share, practice: body.practice === true });
      if (!order) return refused(reply);
      // The card of the order that this one takes the place of shows the new one from now on.
      if (less) tell(userId, [{ ...reply, replaces: less }]);
      return [200, { id: order.id }];
    },

    'POST /api/practice': async ({ userId, body }) => {
      const units = amountOf(body.amount) ?? 0;
      const symbol = stringOf(body.symbol, 40) ?? '';
      const { do: what, side } = body;
      if (what === 'on' || what === 'off' || what === 'top') {
        engine.practice(userId, what);
        return me(userId);
      }
      if (what === 'trade' && (side === 'buy' || side === 'sell')) {
        const result = await engine.practiceTrade(userId, side, symbol, units);
        return 'error' in result ? [409, result] : [200, { ...describe(store.user(userId)), received: result.received }];
      }
      if (what === 'send') {
        const result = await engine.practiceSend(userId, symbol, units, body.open === true);
        return 'error' in result ? [409, result] : me(userId);
      }
      return [400, { error: 'bad-request' }];
    },

    'GET /api/order/:id': aboutOrder(({ userId, id }) => {
      const opened = engine.openOrder(userId, id);
      if (!opened) return [404, { error: 'no-order' }];
      if ('refused' in opened) return refused(opened.refused);
      const { side, symbol, sellAmount, expected, status, practice } = opened.order;
      // How long is left, not until when: the phone's clock may be wrong.
      return [200, { id, side, symbol, sellAmount, expected, status, left: opened.left, practice: practice === true }];
    }),

    // Pretend money only. A real order is signed on the phone; this server could not do it.
    'POST /api/order/:id/approve': aboutOrder(async ({ userId, id }, practice) => {
      if (!practice) return [409, { error: 'signed-on-the-phone' }];
      const { ok, received, reply } = await engine.approvePractice(userId, id);
      if (!ok) return refused(reply);
      tell(userId, [{ ...reply, replaces: id }]);
      return [200, { ok: true, received }];
    }),

    // How an order of the chat is going. The phone's word is used for the message in the chat only:
    // the balance the bot shows is read from the chain with the see-only keys.
    'POST /api/order/:id/result': aboutOrder(({ userId, id, body }, practice) => {
      if (practice) return [409, { error: 'practice-order' }];
      const word = wordOf(body);
      if (!word) return [400, { error: 'bad-request' }];
      tell(userId, engine.onOrder(userId, id, { ...word, reason: stringOf(body.reason, 200) }));
      onChanged?.(userId);
      return [200, { ok: true }];
    }),
  };
}
