// What the phone may ask of the bot's server, and what it may report. Everything here is about the
// one person whom Telegram's signature names. How a question arrives and is checked: server.ts.
import { isValidPayAddress } from '@anomaorg/anoma-app-sdk';
import type { Hex } from 'viem';
import { type ViewKeys, viewKeysFit } from '../core/account.js';
import { type Leg, comingAs, isCoinName } from '../core/config.js';
import { tailOf } from '../core/format.js';
import { textOf } from '../core/html.js';
import { isRule } from '../core/rules.js';
import { SAID } from '../core/stages.js';
import { Codes } from './codes.js';
import type { Engine } from './engine.js';
import type { StepWord } from './phone-news.js';
import { type Lying, MOST_OLDER, type Records, type UserRecord } from './records.js';
import type { Reply } from './reply.js';

type Answer = [status: number, data: unknown];

export interface PhoneRequest {
  userId: number;
  body: Record<string, unknown>;
  /** The order it is about, from the path. */
  id: string;
  /** The language of the person's Telegram, and their phone's time zone. */
  languageTag?: string;
  zone?: string;
  /** The page was opened in the phone's browser: then its address may have come from somebody else, see codes.ts. */
  byLogin?: boolean;
  /** How long ago Telegram signed who this is, in milliseconds. */
  signedAgo: number;
}

export interface PhoneApiOptions {
  engine: Engine;
  store: Records;
  mode: 'practice' | 'live';
  /** Writes into the person's chat. The phone does not wait for that: what it asked for is done by then. */
  tell: (userId: number, replies: Reply[]) => void;
  /** The same for something that the person is waiting for. Whether it stands in their chat now. */
  say?: (userId: number, reply: Reply) => Promise<boolean>;
  /** The bot's name in Telegram, for the way back to its chat. */
  botName?: () => string | undefined;
  /** Something changed in the hidden account or is about to, so read it from the chain again. */
  onChanged?: (userId: number) => void;
  /** What the last look at this person's own deposit addresses has shown, see `lyingAt` in watcher.ts. */
  arrived?: (userId: number, proof: string) => Lying | undefined;
  /** This person's own deposit addresses, for whoever shows that they hold the account. */
  addressesFor?: (userId: number, proof: string) => string[] | undefined;
  /** There is a gas helper: pays the one network fee of this deposit address. True: the BNB is on its way, or there already. */
  payGas?: (userId: number, depositAddress: Hex) => Promise<boolean>;
}

/**
 * To put an account behind a chat, or to take it away, needs a signature that is not older than
 * this. It is good for a day otherwise, and somebody could have copied it. Where an account is put
 * behind a chat from the phone's browser, the digits from the chat take its place.
 */
const FRESH_MS = 3600_000;
/** Not a no to the person, who stays signed in: the page only has to be opened once more. */
const NOT_FRESH: Answer = [401, { error: 'not-fresh' }];
/** A phone that was off for longer than this has nothing to report that the chain has not told by then. */
const OLDEST_STEP_MS = 7 * 86_400_000;

/** So many answers about pretend money are kept for a phone that did not get them and asks again. */
const ANSWERS_KEPT = 500;

const HEX = (bytes: number) => new RegExp(`^0x[0-9a-f]{${bytes * 2}}$`, 'i');
const HASH = HEX(32);
const ADDRESS = HEX(20);

/** No coin has more than 18 decimals, and nobody holds 10^20 of one. */
const amountOf = (v: unknown): number | undefined => (typeof v === 'number' && v >= 1e-18 && v < 1e20 ? v : undefined);
const stringOf = (v: unknown, most: number): string | undefined => (typeof v === 'string' && v !== '' ? v.slice(0, most) : undefined);
const objectOf = (v: unknown): Record<string, unknown> => (typeof v === 'object' && v !== null ? (v as Record<string, unknown>) : {});

/** The coin may be one that this server does not know yet: the phone has AnomaPay's list of now. */
function legOf(v: unknown): Leg | undefined {
  const { symbol } = objectOf(v);
  const amount = amountOf(objectOf(v).amount);
  return isCoinName(symbol) && amount ? { symbol, amount } : undefined;
}

/** The phone's own name for a step or a try. */
const nameOf = (b: Record<string, unknown>) => stringOf(b.id, 40);
const namesOf = (v: unknown): string[] => (Array.isArray(v) ? v.slice(0, 20).flatMap((x) => stringOf(x, 40) ?? []) : []);

/**
 * What a phone says of a step it has the yes for: its own name for it, how it stands, and what the
 * chain will show of it. By that the bot recognises it, so of what is paid it has to say as well
 * what leaves the account in all.
 */
function wordOf(b: Record<string, unknown>): StepWord | undefined {
  const state = SAID.find((s) => s === b.state);
  const id = nameOf(b);
  const [paid, got, leaves] = [legOf(b.paid), legOf(b.got), amountOf(b.leaves)];
  // A step that is understood only by half would be taken for another one.
  if ((b.paid && !paid) || (b.got && !got)) return undefined;
  if (!state || !id || !(paid ? leaves : got)) return undefined;
  const hash = typeof b.hash === 'string' && HASH.test(b.hash) ? b.hash.toLowerCase() : undefined;
  return { state, id, hash, ago: Math.min(amountOf(b.ago) ?? 0, OLDEST_STEP_MS), paid, got, leaves: paid && leaves, open: typeof b.open === 'boolean' ? b.open : undefined };
}

/**
 * The account a phone wants looked after: its addresses and the view-only keys. The signing key is
 * never asked for. Whoever brings an account has to hold its keys, so nobody can report somebody
 * else's with a deposit address of their own.
 */
function accountOf(b: Record<string, unknown>): { payAddress: string; depositAddress: string; older?: readonly string[]; viewKeys: ViewKeys } | undefined {
  const keys = objectOf(b.viewKeys);
  const key = (name: keyof ViewKeys, bytes: number): Hex => {
    const value = keys[name];
    return typeof value === 'string' && HEX(bytes).test(value) ? (value as Hex) : '0x';
  };
  const viewKeys: ViewKeys = { encryptionPrivateKey: key('encryptionPrivateKey', 32), nullifierKey: key('nullifierKey', 32), discoveryPrivateKey: key('discoveryPrivateKey', 32), discoveryPublicKey: key('discoveryPublicKey', 33) };
  const { payAddress, depositAddress, older = [] } = b;
  const isAddress = (x: unknown): x is string => typeof x === 'string' && ADDRESS.test(x);
  if (typeof payAddress !== 'string' || !isValidPayAddress(payAddress) || !isAddress(depositAddress)) return undefined;
  if (!Array.isArray(older) || older.length > MOST_OLDER || !older.every(isAddress)) return undefined;
  return viewKeysFit(payAddress, viewKeys) ? { payAddress, depositAddress, ...(older.length && { older }), viewKeys } : undefined;
}

export function phoneApi({ engine, store, mode, tell, say, botName, onChanged, arrived, addressesFor, payGas }: PhoneApiOptions): Record<string, (q: PhoneRequest) => Answer | Promise<Answer>> {
  const codes = new Codes();
  store.whenLeaving((userId) => codes.drop(userId));
  const refused = (reply: Reply): Answer => [409, { error: 'refused', text: textOf(reply.why ?? reply.text) }];
  /** An order was closed just now, because of a limit. Its card in the chat must not go on asking for a yes. */
  const closed = (userId: number, id: string, reply: Reply): Answer => {
    tell(userId, [{ ...reply, replaces: id }]);
    return refused(reply);
  };

  const describe = (u: UserRecord) => ({
    mode,
    bot: botName?.(),
    lang: u.lang ?? null,
    practising: engine.practising(u),
    practisingFor: engine.practising(u) ? engine.practisingFor(u) : undefined,
    hasAccount: engine.hasAccount(u),
    payAddress: engine.hasAccount(u) ? u.account!.payAddress : null,
    rules: u.rules,
    covered: !u.openly,
    waiting: !!u.waitForCrowd,
    waitingFor: engine.waitsFor(u),
    plans: (u.plans ?? []).map(({ late: _, askedAt: __, order: ___, ...plan }) => plan),
    alerts: (u.alerts ?? []).map(({ id, symbol, when, price, then, practice }) => ({ id, symbol, when, price, then, practice })),
    wanted: (u.wanted ?? []).map(({ id, word }) => ({ id, word })),
    hearsOfCoins: engine.hearsOfCoins(),
    paysGas: !!payGas,
    coins: engine.coins(),
    practice: u.practice ? { cash: u.practice.cash, positions: u.practice.positions, trail: u.practice.trail ?? [], guests: u.practice.guests ?? [] } : null,
  });
  const me = (userId: number): Answer => [200, describe(store.user(userId))];

  /**
   * What a person decides here is kept, so the bot knows them from then on. Merely looking leaves
   * nothing behind: an app that is still open after they asked to be forgotten looks by itself.
   */
  const meet = ({ userId, languageTag, zone }: PhoneRequest) => engine.see(userId, languageTag, zone);

  /** The same questions about an order, for the person it was made for. To anybody else it does not exist. */
  const aboutOrder = (answer: (q: PhoneRequest, practice: boolean) => Answer | Promise<Answer>) => (q: PhoneRequest) => {
    const order = store.order(q.id);
    return order?.userId === q.userId ? answer(q, order.practice === true) : ([404, { error: 'no-order' }] satisfies Answer);
  };

  const given = new Map<string, Promise<Answer>>();
  store.whenLeaving((userId) => {
    for (const name of given.keys()) if (name.startsWith(`${userId}:`)) given.delete(name);
  });
  /**
   * For what must not be carried out twice: a phone that got no answer asks again under the same
   * name, and hears what became of it the first time.
   */
  const once = (answer: (q: PhoneRequest) => Answer | Promise<Answer>) => (q: PhoneRequest): Answer | Promise<Answer> => {
    const id = nameOf(q.body);
    if (!id) return answer(q);
    const name = `${q.userId}:${id}`;
    const known = given.get(name);
    if (known) return known;
    const first = Promise.resolve(answer(q));
    given.set(name, first);
    first.catch(() => given.delete(name));
    if (given.size > ANSWERS_KEPT) given.delete(given.keys().next().value!);
    return first;
  };

  /** The phone may hold another account by now than the one that is looked after here, or this chat may. */
  const elsewhere = (q: PhoneRequest): Answer | undefined => (engine.isWatched(q.userId, stringOf(q.body.of, 12)) ? undefined : [409, { error: 'other-account' }]);

  return {
    'GET /api/me': (q) => {
      if (store.has(q.userId)) meet(q);
      return me(q.userId);
    },

    // Somebody has tapped something in the app, in a browser that may delete the key of whoever does not. Nothing of the account comes along.
    'POST /api/here': ({ userId }) => {
      engine.tapped(userId);
      return [200, {}];
    },

    'GET /api/crowd': () => [200, { marks: engine.marks() }],

    // Practice is booked at these prices. A phone asks for them when none of its own come: many a blocker keeps their source away.
    'GET /api/prices': async () => [200, { prices: await engine.prices() }],

    // Whether money has come to one of the own deposit addresses. Nothing in it: the phone has to look for itself.
    'POST /api/arrived': ({ userId, body }) => [200, arrived?.(userId, stringOf(body.proof, 80) ?? '') ?? {}],

    // "Tell me when it is a better moment", pressed on the phone. `order`: the one that was open there. `sum`: what a trade is worth that was put together there. `stop`: they no longer want to hear of it.
    'POST /api/wait': ({ userId, body }) => {
      if (body.stop === true) {
        engine.stopWaiting(userId);
        return me(userId);
      }
      if (!engine.hasAccount(store.user(userId))) return [409, { error: 'no-account' }];
      const asked = store.order(stringOf(body.order, 40) ?? '');
      const order = asked?.userId === userId && asked.status === 'pending' ? asked.id : undefined;
      tell(userId, [{ ...engine.waitForCrowd(userId, order, amountOf(body.sum)), replaces: order }]);
      return me(userId);
    },

    'POST /api/record': async ({ userId }) => {
      const found = await engine.search(userId);
      return found ? [200, found] : [404, { error: 'no-record' }];
    },

    'POST /api/settings': (q) => {
      const { userId, body } = q;
      const rules = Object.entries(objectOf(body.rules));
      // All of them or none.
      if (!rules.every(([rule, value]) => isRule(rule, value))) return [400, { error: 'bad-rule' }];
      meet(q);
      if (body.lang === 'en' || body.lang === 'ko') engine.setLang(userId, body.lang);
      for (const [rule, value] of rules) engine.setRule(userId, rule, value as number | null);
      if (typeof body.covered === 'boolean') engine.setCover(userId, body.covered);
      return me(userId);
    },

    // A scheduled buy, a price alert or the wait for a coin is no longer wanted.
    'POST /api/planned': ({ userId, body }) => {
      engine.dropPlanned(userId, stringOf(body.drop, 40) ?? '');
      return me(userId);
    },

    // They searched for a coin that AnomaPay does not trade, and want to hear of it once it does.
    'POST /api/want': (q) => {
      const word = stringOf(q.body.word, 60) ?? '';
      if (comingAs(word) === undefined) return [400, { error: 'bad-coin' }];
      meet(q);
      const no = engine.want(q.userId, word);
      return no ? refused(no) : me(q.userId);
    },

    // In front of the next one, where the page is open in the phone's browser.
    'POST /api/code': async (q) => {
      if (!q.byLogin) return [409, { error: 'not-needed' }];
      meet(q);
      const digits = codes.make(q.userId);
      if (!digits) return [429, { error: 'too-many-requests' }];
      // Whoever is told that they were sent, and finds none, must think that somebody else has sent them the link to this page.
      return (await say?.(q.userId, engine.codeFor(q.userId, digits))) ? [200, { ok: true }] : [503, { error: 'not-told' }];
    },

    // The phone brings the account that the person wants looked after. A different one than so far is
    // taken only when they chose that on the phone, after a warning there: the bot stops watching the
    // old account then (its money stays where its own key is).
    'POST /api/account': (q) => {
      const { userId, body, byLogin, signedAgo } = q;
      if (mode === 'practice') return [409, { error: 'practice-only' }];
      const account = accountOf(body);
      if (!account) return [400, { error: 'invalid-account' }];
      const isNew = !engine.isWatched(userId, tailOf(account.payAddress));
      const code = isNew && byLogin ? codes.check(userId, stringOf(body.code, 10)) : 'right';
      if (code !== 'right') return [401, { error: code === 'wrong' ? 'wrong-code' : 'no-code' }];
      if (isNew && !byLogin && signedAgo > FRESH_MS) return NOT_FRESH;
      meet(q);
      const taken = engine.onAccount(userId, account, { swap: body.replace === true, backedUp: body.backedUp === true });
      if ('known' in taken) return [200, { ok: true, known: true }];
      if ('other' in taken) return [409, { error: 'account-exists', payAddress: taken.other }];
      codes.drop(userId);
      tell(userId, taken.say);
      store.settle();
      onChanged?.(userId);
      return [200, { ok: true }];
    },

    'POST /api/unwatch': ({ userId, signedAgo }) => {
      if (signedAgo > FRESH_MS) return NOT_FRESH;
      tell(userId, engine.stopWatching(userId));
      return me(userId);
    },

    // "Do not watch it", said on the phone of an account that was never given to the bot. Nothing of that account comes along,
    // and of somebody who is not known here it is not kept.
    'POST /api/apart': ({ userId }) => {
      if (mode === 'practice') return [409, { error: 'practice-only' }];
      engine.stayApart(userId);
      return me(userId);
    },

    // A trade, a payment or a deposit made on the phone's own screens: it is on its way, or it has
    // ended. Without a word it only means: look at the account again.
    'POST /api/sync': (q) => {
      const word = wordOf(q.body);
      const other = word && elsewhere(q);
      if (other) return other;
      if (word) engine.onStep(q.userId, word);
      // Without this word the chat would ask of the person's own trade whether it was them.
      if (word?.state === 'handed') store.settle();
      onChanged?.(q.userId);
      return [200, { ok: true }];
    },

    // The person's own limits, before a buy made on the phone's own screens. The phone asks once more
    // then; it is their money, and their limit.
    'POST /api/limit': ({ userId, body }) => {
      const over = engine.overLimit(userId, amountOf(body.spend) ?? 0, body.practice === true);
      return [200, over ? { over: textOf(over) } : {}];
    },

    // Pressed under the words that this payment stands in public. The bot never makes one by itself. It goes to the address that the money lies
    // at, if that is one of theirs. Whoever has only their sign-in could find out by this which one is, so it takes the proof as well.
    'POST /api/gas': async ({ userId, body }) => {
      const to = payGas && addressesFor?.(userId, stringOf(body.proof, 80) ?? '')?.find((x) => x === body.address);
      return [200, { ok: !!to && (await payGas(userId, to as Hex)) }];
    },

    'POST /api/offer': async ({ userId, body }) => {
      const less = stringOf(body.less, 40);
      const [plan, buy, sell] = [body.plan, body.buy, body.sell].map((x) => stringOf(x, 40));
      const { order, reply } = await engine.offer(userId, { plan, less, buy, amount: amountOf(body.amount), sell, share: typeof body.share === 'number' ? body.share : undefined, practice: body.practice === true });
      if (!order) return refused(reply);
      // The card of the order that this one takes the place of shows the new one from now on.
      if (less) tell(userId, [{ ...reply, replaces: less }]);
      return [200, { id: order.id }];
    },

    'POST /api/practice': once(async (q) => {
      const { userId, body } = q;
      const units = amountOf(body.amount) ?? 0;
      const symbol = stringOf(body.symbol, 40) ?? '';
      const { do: what, side } = body;
      if (what === 'on' || what === 'off' || what === 'top') {
        if (what !== 'off') meet(q);
        engine.practice(userId, what);
        return me(userId);
      }
      if (what === 'join' && units > 0) {
        engine.practice(userId, { join: units });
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
    }),

    'GET /api/order/:id': aboutOrder(({ userId, id }) => {
      const opened = engine.openOrder(userId, id);
      if (!opened) return [404, { error: 'no-order' }];
      if ('refused' in opened) return closed(userId, id, opened.refused);
      const { side, symbol, sellAmount, expected, status, practice } = opened.order;
      // How long is left, not until when: the phone's clock may be wrong.
      return [200, { id, side, symbol, sellAmount, expected, status, left: opened.left, practice: practice === true }];
    }),

    // Pretend money only. A real order is signed on the phone; this server could not do it.
    'POST /api/order/:id/approve': aboutOrder(
      once(async ({ userId, id }) => {
        if (!store.order(id)!.practice) return [409, { error: 'signed-on-the-phone' }];
        const waited = store.order(id)!.status === 'pending';
        const { ok, received, reply } = await engine.approvePractice(userId, id);
        // Its person may have asked to be forgotten while the price was on its way.
        if (!ok) return waited && store.order(id)?.status === 'cancelled' ? closed(userId, id, reply) : refused(reply);
        tell(userId, [{ ...reply, replaces: id }]);
        return [200, { ok: true, received }];
      }),
    ),

    // The person has said yes on the phone, and the order is signed. Before the phone hands it over
    // to AnomaPay it asks here, and without a yes it does not. `instead`: earlier tries of the same
    // page that did not hand it over.
    'POST /api/order/:id/take': aboutOrder((q, practice) => {
      if (practice) return [409, { error: 'practice-order' }];
      const word = wordOf({ ...q.body, state: 'handed' });
      if (!word) return [400, { error: 'bad-request' }];
      const other = elsewhere(q);
      if (other) return other;
      for (const id of namesOf(q.body.instead)) engine.giveBack(q.userId, q.id, id);
      const no = engine.takeOrder(q.userId, q.id, word);
      if (typeof no === 'string') return [409, { error: no }];
      if (no) return closed(q.userId, q.id, no.refused);
      // From this yes on the money is on its way. A bot that is killed now must still know that it gave the order away.
      store.settle();
      onChanged?.(q.userId);
      return [200, { ok: true }];
    }),

    // It was not handed over after all.
    'POST /api/order/:id/back': aboutOrder(({ userId, id, body }) => {
      engine.giveBack(userId, id, nameOf(body) ?? '');
      return [200, { ok: true }];
    }),

    // How an order of the chat is going. The phone's word is used for the message in the chat only:
    // the balance the bot shows is read from the chain with the view-only keys.
    'POST /api/order/:id/result': aboutOrder((q, practice) => {
      if (practice) return [409, { error: 'practice-order' }];
      const word = wordOf(q.body);
      // The receipt says what was given and what came of it.
      if (!word || word.state === 'handed' || (word.state === 'done' && !(word.paid && word.got))) return [400, { error: 'bad-request' }];
      const other = elsewhere(q);
      if (other) return other;
      tell(q.userId, engine.onOrder(q.userId, q.id, { ...word, reason: stringOf(q.body.reason, 400), arrived: q.body.arrived !== false }));
      onChanged?.(q.userId);
      return [200, { ok: true }];
    }),
  };
}
