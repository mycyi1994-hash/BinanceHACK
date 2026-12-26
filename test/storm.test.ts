// Whatever happens on the way, in the end everybody knows what has become of the money. A person
// trades, sends and puts money in for some hours, on the phone and from the chat, while everything
// around them fails now and then (see storm.ts). Then the storm is over, and all is looked at.
import { type Parameters, calculateLabelRef } from '@anomaorg/anoma-app-sdk';
import { writeFileSync } from 'node:fs';
import type { Hex } from 'viem';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import type { What } from '../miniapp/src/job.js';
import { units } from '../scripts/walk/anomapay.js';
import { fromWire, publicKey } from '../scripts/walk/judge.js';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { keyringFromSeed, newSeed, payAddressOf } from '../src/core/account.js';
import { recordId } from '../src/core/balance.js';
import { SNAPSHOT, chainOf, findToken, numberOf } from '../src/core/config.js';
import { textOf, uncover } from '../src/core/html.js';
import type { Destination } from '../src/core/transfer.js';
import { chanceOf, seeds } from './chance.js';
import { type App, ME, type Storm, type Yes, storm } from './storm.js';

const MINUTE = 60_000;
const COINS = ['PEPE', 'TSLAB', 'WBNB'] as const;
const chain = chainOf(SNAPSHOT);
let world: Storm;
beforeAll(() => initSdkNode());
afterEach(() => world.end());

/** Which records of the account a request has used up and made, and what that came to, coin by coin. Read from the request itself. */
function readRequest(request: Parameters, me: Uint8Array) {
  const coins = new Map(chain.tokens.map((t) => [Buffer.from(calculateLabelRef(chain.forwarderAddress as Hex, t.address as Hex).toBytes()).toString('base64'), t]));
  const mine = request.resources.flatMap((r) => {
    if ('consumed' in r) return r.consumed.resource.isEphemeral ? [] : [{ r: r.consumed.resource, sign: -1 }];
    const to = (r.created.witnessData as { TokenTransferPersistent?: { receiverEncryptionPublicKey: string } }).TokenTransferPersistent;
    return to && Buffer.from(publicKey(to.receiverEncryptionPublicKey)).equals(Buffer.from(me)) ? [{ r: r.created.resource, sign: 1 }] : [];
  });
  return mine.map(({ r, sign }) => ({ id: recordId(r), sign, symbol: coins.get(r.labelRef)!.symbol, amount: numberOf(BigInt(r.quantity), coins.get(r.labelRef)!) }));
}

/** Some hours in the life of this person. Returns what there is to look at then. */
async function live(seed: number, steps: number) {
  const chance = chanceOf(seed);
  const wild = chance.some(0.5);
  const w = (world = await storm(chance, { wild }));
  const { anoma } = w;
  const did: string[] = [];
  const log = (what: string) => void did.push(`${new Date().toISOString().slice(11, 19)} ${what}`);
  const friend = payAddressOf(keyringFromSeed(newSeed()));
  const places: Destination[] = [{ kind: 'wallet', address: `0x${'1'.repeat(40)}` }, { kind: 'wallet', address: `0x${'2'.repeat(40)}` }, { kind: 'anomapay', payAddress: friend }];
  /** Waits for something that takes its time. */
  const through = async <T>(work: Promise<T>): Promise<T | undefined> => {
    let over = false;
    const done = work.finally(() => (over = true));
    done.catch(() => undefined);
    for (let t = 0; !over && t < 10 * MINUTE; t += 1_000) await w.pass(1_000);
    return over ? done : undefined;
  };

  // It begins on a quiet day: an account, a bot that watches it, and money that comes in.
  let apps: App[] = [await w.openApp()];
  const busy = new Set<App>();
  await w.pass(2_000);
  await through(apps[0]!.me.run(() => apps[0]!.link.linkBot()));
  w.arrives(200);
  await through(apps[0]!.deposit());
  await w.pass(3 * MINUTE);

  const hand = (app: App, what: string, work: Promise<unknown>) => {
    log(what);
    busy.add(app);
    work.catch((e) => log(`  ${what}: ${String(e)}`)).finally(() => busy.delete(app));
  };
  const orders = () => w.bot.store.pending(ME);
  const open = () => w.yeses.filter((y) => y.what.kind === 'send' && y.ends.at(-1)?.pending);
  const acts: Array<[often: number, act: (app: App | undefined) => unknown]> = [
    [9, (app) => {
      if (!app || busy.has(app)) return;
      const [symbol, side] = [chance.pick(COINS), chance.pick(['buy', 'buy', 'sell'] as const)];
      const n = chance.pick([5, 10, 3.5, 25]);
      hand(app, `${side} ${n} ${symbol}`, app.trade(side, symbol, side === 'buy' ? (chance.some(0.05) ? 'all' : units(n, 18)) : 'all'));
    }],
    [5, async (app) => {
      const text = chance.pick(['buy $10 pepe', 'buy 5 usdt of tesla', 'sell all pepe', 'sell half tesla', 'buy $4 bnb']);
      log(`chat: ${text}`);
      await w.inChat(() => w.bot.engine.onText(ME, text));
      const id = orders().at(-1)?.id;
      if (id && app && !busy.has(app) && chance.some(0.7)) hand(app, `approve ${text}`, app.trade('buy', '', 0n, id));
    }],
    [2, (app) => {
      const id = orders().at(chance.whole(-3, -1))?.id;
      if (id && app && !busy.has(app)) hand(app, `approve ${id}`, app.trade('buy', '', 0n, id));
    }],
    [1, () => {
      const id = orders().at(-1)?.id;
      if (!id) return;
      log(`cancel ${id}`);
      return w.inChat(() => w.bot.engine.onButton(ME, `no:${id}`));
    }],
    [3, (app) => {
      if (!app || busy.has(app)) return;
      const first = open().at(-1);
      const again = chance.some(0.7) ? (first?.what as Extract<What, { kind: 'send' }> | undefined) : undefined;
      const { sent: { symbol, amount }, to } = again ?? { sent: { symbol: chance.pick(['USDT', 'USDT', 'PEPE']), amount: chance.pick([3, 7]) }, to: chance.pick(places) };
      const { decimals } = findToken(chain, symbol)!;
      hand(app, `send ${amount} ${symbol}${again ? ' again' : first ? ' (one is open)' : ''}`, app.send(symbol, units(amount, decimals), to, amount, again && first!.id));
    }],
    [2, (app) => app && !busy.has(app) && anoma.deposit.token > 0n && hand(app, 'move money in', app.deposit())],
    [1, () => (w.arrives(chance.pick([10, 20])), log('money arrives at the deposit address'))],
    [1.5, (app) => {
      if (!app) return;
      log('the app is closed');
      app.close();
      busy.delete(app);
      apps = apps.filter((x) => x !== app);
    }],
    [3, async () => {
      if (apps.length > 1) return;
      log('the app is opened');
      apps.push(await w.openApp());
    }],
    [wild ? 1 : 0.3, () => (log('the bot is killed'), void w.killBot(chance.whole(1_000, 90_000)))],
    [2, () => {
      const share = chance.pick(wild ? [0, 0.1, 0.3, 0.6] : [0, 0, 0.05, 0.15]);
      log(`lines: ${share}`);
      w.weather(share);
    }],
    [1, () => {
      const what = chance.pick(['unwell', 'unread', 'crowded'] as const);
      log(`AnomaPay is ${what}`);
      anoma[what] = true;
      setTimeout(() => (anoma[what] = false), chance.whole(1, 8) * MINUTE);
    }],
    [1, () => (anoma.rate = chance.pick([1, 0.98, 1.02]))],
    [1, async () => {
      if (apps.length) return;
      const ms = chance.whole(10, 90) * MINUTE;
      log(`${ms / MINUTE} minutes go by`);
      await w.pass(ms);
    }],
  ];
  const all = acts.reduce((n, [often]) => n + often, 0);
  for (let i = 0; i < steps; i++) {
    let left = chance.next() * all;
    const [, act] = acts.find(([often]) => (left -= often) < 0) ?? acts[0]!;
    await act(apps.length ? chance.pick(apps) : undefined);
    await w.pass(chance.some(0.7) ? chance.whole(500, 20_000) : chance.whole(20_000, 3 * MINUTE));
  }

  // The storm is over. The app is opened once more, and stays open for as long as it takes.
  log('all is quiet');
  w.weather(0);
  Object.assign(anoma, { unwell: false, unread: false, crowded: false });
  for (const app of apps) app.close();
  await w.pass(3 * MINUTE);
  const app = await w.openApp();
  await w.pass(100 * MINUTE);
  return { w, app, did };
}

function lookAt({ w, app, did }: Awaited<ReturnType<typeof live>>) {
  const me = keyringFromSeed(w.seed).encryptionKeyPair.publicKey;
  const story = () => `\n${did.join('\n')}\n`;
  const requests = w.anoma.submitted.map((r) => ({ ...r, moves: readRequest(fromWire(r.body), me) }));
  const done = requests.filter((r) => r.end === 'completed');
  const truth = new Map<string, number>();
  for (const { moves } of done) for (const { symbol, amount, sign } of moves) truth.set(symbol, (truth.get(symbol) ?? 0) + sign * amount);
  return { w, app, story, requests, done, truth, of: (y: Yes) => requests.filter((r) => y.requests.some((x) => x.id === r.id)) };
}

/** All that has happened, for whoever wants to know why a walk has failed: STORY=/tmp/story FROM=246 SEEDS=1 npx vitest run test/storm.test.ts */
function tale({ w, truth, of, story }: Pick<ReturnType<typeof lookAt>, 'w' | 'truth' | 'of' | 'story'>): string {
  const steps = w.yeses.map((y) => [y.id, JSON.stringify(y.what), y.order ?? '', '->', of(y).map((r) => `${r.id} ${r.end}`).join() || 'not taken', JSON.stringify(y.ends), JSON.stringify(y.handed)].join(' '));
  const said = w.chat.map(({ at, reply }) => `${new Date(at).toISOString().slice(11, 19)} ${textOf(uncover(reply.text)).replace(/\s+/g, ' ').slice(0, 110)}`);
  return [story(), steps.join('\n'), [...truth].join('\n'), said.join('\n')].join('\n\n');
}

describe('a person, a phone, a bot, and lines that break', () => {
  it.each(seeds(6))('walk %i: in the end everybody knows what has become of the money', { timeout: 120_000 }, async (seed) => {
    const { w, app, story, requests, done, truth, of } = lookAt(await live(seed, Number(process.env.STEPS) || 60));
    const say = (what: string) => `${what}${story()}`;
    if (process.env.STORY) writeFileSync(`${process.env.STORY}.${seed}`, tale({ w, truth, of, story }));
    expect(requests.every((r) => r.end), say('every request has come to an end')).toBe(true);
    // Nothing that this app has handed over was refused for a fault of its own.
    expect(w.anoma.errors, story()).toEqual([]);
    expect(w.troubles, story()).toEqual([]);

    // One yes, one request.
    for (const y of w.yeses) expect(of(y).length, say(`${JSON.stringify(y)}: one request for one yes`)).toBeLessThanOrEqual(1);
    // The same payment, tried again and again because nobody knew how the ones before had ended, goes out once.
    for (const y of w.yeses.filter((x) => x.repeats)) {
      const all = w.yeses.filter((x) => x.id === y.id || y.repeats!.includes(x.id));
      expect(all.flatMap(of).filter((r) => r.end === 'completed').length, say(`${JSON.stringify(all)}: one of them goes out`)).toBeLessThanOrEqual(1);
    }
    for (const y of w.yeses) {
      const [mine] = of(y);
      const others = requests.filter((r) => r !== mine && r.moves.some((m) => m.sign < 0 && mine?.moves.some((x) => x.sign < 0 && x.id === m.id)));
      if (mine?.end === 'completed') expect(others.filter((r) => r.end === 'completed'), say('a record is used up once')).toEqual([]);
    }

    // What the phone has said last of each of them is so.
    for (const y of w.yeses) {
      const [mine] = of(y);
      const last = y.ends.at(-1);
      const what = say(`${JSON.stringify(y)} is ${mine?.end ?? 'never handed over'}`);
      if (last?.ok) expect(mine?.end, what).toBe('completed');
      if (last && !last.ok && !last.pending && !['vanished', 'lateMaybe', 'oneOfTwo', 'thisOneNot'].includes(last.code!)) expect(mine?.end, what).not.toBe('completed');
      // Nor does it say in between that one has come to nothing that has gone through.
      expect(y.ends.filter((e) => !e.ok && !e.pending && e.code === 'failed').length && mine?.end === 'completed', what).toBeFalsy();
    }
    expect(app.me.run(() => app.job.isOpen()), say('nothing is open any more on the phone')).toBe(false);

    // Phone and bot have the same picture of the account, and it is the true one.
    const bal = await (async () => {
      let found: Awaited<ReturnType<typeof app.wallet.balances>> | undefined;
      void app.me.run(() => app.wallet.balances()).then((b) => (found = b));
      await w.pass(10_000);
      return found!;
    })();
    const u = w.bot.store.user(ME);
    const shown = (symbol: string) => numberOf(bal.bySymbol.get(symbol) ?? 0n, findToken(chain, symbol)!);
    for (const symbol of ['USDT', ...COINS]) {
      const is = truth.get(symbol) ?? 0;
      expect(shown(symbol), say(`${symbol} on the phone`)).toBeCloseTo(is, 6);
      expect(symbol === 'USDT' ? u.cash : (u.positions.find((p) => p.symbol === symbol)?.amount ?? 0), say(`${symbol} at the bot`)).toBeCloseTo(is, 6);
    }
    expect(bal.past.map((s) => s.hash).sort(), say('the past on the phone')).toEqual(done.map((r) => r.hash).sort());
    expect((u.trail ?? []).map((s) => s.hash).filter((h) => !done.some((r) => r.hash === h)), say('the past at the bot')).toEqual([]);
    expect((u.going ?? []).filter((g) => ['handed', 'going', 'unknown'].includes(g.state)), say('nothing is open any more at the bot')).toEqual([]);

    // Every order of the chat stands there as it has ended, and the person has read it.
    for (const order of new Set(w.yeses.flatMap((y) => y.order ?? []))) {
      const tries = w.yeses.filter((y) => y.order === order).flatMap(of);
      expect(tries.filter((r) => r.end === 'completed').length, say(`order ${order} is traded once`)).toBeLessThanOrEqual(1);
      expect(w.bot.store.order(order)?.status === 'filled', say(`order ${order}: ${JSON.stringify(w.bot.store.order(order))}`)).toBe(tries.some((r) => r.end === 'completed'));
    }
    const trades = done.filter((r) => new Set(r.moves.map((m) => m.symbol)).size > 1);
    expect(w.bot.store.counted('trades'), say('the trades that were counted')).toBe(trades.length);
  });
});
