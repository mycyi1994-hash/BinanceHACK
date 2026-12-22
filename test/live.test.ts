// Live mode, as far as it can be run without real money: the bot's bookkeeping from chain
// balances, the watcher with see-only keys, and the optional sentence helper.
import type { Hex } from 'viem';
import { privateKeyToAccount } from 'viem/accounts';
import { beforeAll, describe, expect, it } from 'vitest';
import { Engine, type Reply } from '../src/bot/engine.js';
import { Sealer, Store } from '../src/bot/store.js';
import { createUnderstand, intentFromAnswer } from '../src/bot/understand.js';
import { Watcher } from '../src/bot/watcher.js';
import { depositAccountFromSeed, keyringFromSeed, newSeed, payAddressOf, viewKeysOf } from '../src/core/account.js';
import { type AnomaPayIndexer, ApiError } from '../src/core/anomapay.js';
import type { DepositState } from '../src/core/chain.js';
import { SNAPSHOT, chainOf, exactUnits, findToken, toUnits } from '../src/core/config.js';
import { reconcile } from '../src/core/ledger.js';
import { PracticePrices } from '../src/core/prices.js';
import { initSdkNode } from '../src/core/sdk-node.js';

/** One round of the bot's timer, with every message delivered. */
const round = async (engine: Engine) => {
  const words = await engine.tick();
  for (const w of words) w.told();
  return words;
};

const chain = chainOf(SNAPSHOT);
const PEPE = findToken(chain, 'PEPE')!;
const text = (replies: Reply[]) => replies.map((r) => r.text).join('\n---\n');
const orderIn = (replies: Reply[]) => new URL(replies[0].buttons![0][0].webApp!).searchParams.get('order')!;

describe('bookkeeping from what the chain shows', () => {
  const price = (table: Record<string, number>) => (s: string) => table[s];

  it('a first deposit is cash that came in', () => {
    expect(reconcile({ cash: 0, positions: [] }, { USDT: 100 }, 'USDT', price({}))).toEqual({ cash: 100, positions: [], cashIn: 100 });
  });

  it('cash down and a token up is a buy at the cash that left, fee included', () => {
    const r = reconcile({ cash: 100, positions: [] }, { USDT: 69.95, PEPE: 3_000_000 }, 'USDT', price({ PEPE: 0.00001 }));
    expect(r.cash).toBe(69.95);
    expect(r.cashIn).toBe(0);
    expect(r.positions).toHaveLength(1);
    expect(r.positions[0]).toMatchObject({ symbol: 'PEPE', amount: 3_000_000, alerted: false });
    expect(r.positions[0].cost).toBeCloseTo(30.05, 9);
  });

  it('a token down and cash up is a sell: its share of the cost leaves, and no "deposit" is announced', () => {
    const before = { cash: 70, positions: [{ symbol: 'PEPE', amount: 3_000_000, cost: 30, alerted: true }] };
    const half = reconcile(before, { USDT: 86, PEPE: 1_500_000 }, 'USDT', price({}));
    expect(half).toMatchObject({ cash: 86, cashIn: 0, positions: [{ symbol: 'PEPE', amount: 1_500_000, cost: 15, alerted: true }] });
    const all = reconcile(before, { USDT: 101 }, 'USDT', price({}));
    expect(all).toEqual({ cash: 101, positions: [], cashIn: 0 });
  });

  it('a token that simply arrived is valued at the market, and unknown prices leave the cost open', () => {
    const gift = reconcile({ cash: 10, positions: [] }, { USDT: 10, PEPE: 1_000_000 }, 'USDT', price({ PEPE: 0.00001 }));
    expect(gift.positions[0].cost).toBeCloseTo(10, 9);
    const unknown = reconcile({ cash: 10, positions: [] }, { USDT: 10, PEPE: 1_000_000 }, 'USDT', price({}));
    expect(unknown.positions[0].cost).toBe(0);
  });

  it('does not book a withdrawal as the price of an unrelated arrival', () => {
    const r = reconcile({ cash: 500, positions: [] }, { USDT: 0, PEPE: 1_000_000 }, 'USDT', price({ PEPE: 0.00001 }));
    expect(r.positions[0].cost).toBeCloseTo(10, 9);
  });

  it('cash that shows up together with a bought token is change coming back, not a deposit', () => {
    // The indexer can show a spent record as gone before it shows what the trade gave back.
    const gap = reconcile({ cash: 50, positions: [] }, {}, 'USDT', price({}));
    expect(gap).toEqual({ cash: 0, positions: [], cashIn: 0 });
    const settled = reconcile(gap, { USDT: 46.95, PEPE: 300_000 }, 'USDT', price({ PEPE: 0.00001 }));
    expect(settled.cashIn).toBe(0);
    expect(settled.positions[0].cost).toBeCloseTo(3, 9);
  });

  it('nothing changed means nothing changes', () => {
    const before = { cash: 70, positions: [{ symbol: 'PEPE', amount: 3_000_000, cost: 30, alerted: true }] };
    expect(reconcile(before, { USDT: 70, PEPE: 3_000_000 }, 'USDT', price({}))).toEqual({ ...before, cashIn: 0 });
  });
});

function liveEngine(extra: Partial<ConstructorParameters<typeof Engine>[0]> = {}) {
  const store = new Store();
  const sealer = new Sealer();
  const prices = new PracticePrices();
  let now = Date.UTC(2026, 11, 22, 3);
  const engine = new Engine({ store, sealer, chain, prices, mode: 'live', miniAppUrl: 'https://example.test/', now: () => now, ...extra });
  const seed = newSeed();
  const keyring = keyringFromSeed(seed);
  const account = { payAddress: payAddressOf(keyring), depositAddress: depositAccountFromSeed(seed).address, viewKeys: viewKeysOf(keyring) };
  return { store, sealer, prices, engine, account, keyring, tick: (ms: number) => (now += ms) };
}

describe('the conversation in live mode', () => {
  beforeAll(() => initSdkNode());

  it('walks from deposit to stop alert on chain balances alone', async () => {
    const { store, prices, engine, account } = liveEngine();
    engine.onAccountCreated(7, account);

    // Nothing was read yet: the bot says so instead of showing zero as if it were a fact.
    expect(text(await engine.onText(7, 'balance'))).toContain('not been able to read your balance yet');

    // Deposit instructions: the address can be copied with one tap, and a button opens the phone screen.
    const dep = await engine.onText(7, 'deposit');
    expect(dep[0].text).toContain(`<code>${account.depositAddress}</code>`);
    expect(dep[0].buttons![0][0].copy).toBe(account.depositAddress);
    expect(dep[0].buttons![1][0].webApp).toBe('https://example.test/?screen=deposit');

    // Money waiting in the ordinary address: told once, with the button to move it.
    const waiting = engine.onDepositWaiting(7, 100);
    expect(text(waiting)).toContain('100 USDT has arrived at your deposit address');
    expect(waiting[0].buttons![0][0].webApp).toBe('https://example.test/?screen=deposit');
    expect(engine.onDepositWaiting(7, 100)).toEqual([]);

    // The chain shows it in the hidden account.
    expect(text(await engine.onBalances(7, { USDT: 100 }))).toMatch(/100 USDT is in your hidden account[^]*Step 3 of 3/);
    expect(store.user(7).trail).toMatchObject([{ kind: 'in', got: { symbol: 'USDT', amount: 100 } }]);
    expect(engine.onDepositWaiting(7, 0)).toEqual([]);
    expect(await engine.onBalances(7, { USDT: 100 })).toEqual([]);

    // An order: approval opens the phone. The phone's report is announced but moves no balance.
    const id = orderIn(await engine.onText(7, 'buy 30 pepe'));
    const hash = `0x${'ab'.repeat(32)}`;
    const report = engine.onOrderResult(7, id, { ok: true, received: 3_000_000, txHash: hash });
    expect(text(report)).toContain('You bought 3,000,000 PEPE');
    expect(text(report)).toMatch(/This is all everyone else sees:\n<blockquote>Paid {2}30 USDT\nGot {2}3,000,000 PEPE\nTrader {2}█+/);
    expect(report[0].buttons!.flat().find((b) => b.url)!.url).toBe(`https://bscscan.com/tx/${hash}`);
    expect(store.user(7)).toMatchObject({ cash: 100, positions: [] });

    // The chain shows the trade: now the balance and the cost (fee included) are booked.
    expect(await engine.onBalances(7, { USDT: 69.95, PEPE: 3_000_000 })).toEqual([]);
    expect(store.user(7).cash).toBe(69.95);
    expect(store.user(7).positions[0].cost).toBeCloseTo(30.05, 9);
    // It was known from the phone's report, so the chain showing it is not a second trade.
    expect(store.user(7).trail).toHaveLength(2);
    expect(text(await engine.onText(7, 'balance'))).toMatch(/PEPE {2}3,000,000 PEPE/);

    // The price falls past the stop line: the bot speaks first, once.
    prices.set('PEPE', 0.0000094 * 0.85);
    const alerts = await round(engine);
    expect(alerts).toHaveLength(1);
    expect(alerts[0].reply.text).toContain('Sell? Nothing is sold until you approve.');
    expect(await round(engine)).toEqual([]);

    // The person sells from the alert: its button opens the phone, which asks for an order at the price of now.
    const button = new URL(alerts[0].reply.buttons![0][0].webApp!).searchParams;
    expect(Object.fromEntries(button)).toEqual({ sell: 'PEPE', share: '100' });
    const { order } = await engine.offer(7, { sell: 'PEPE', share: 100 });
    engine.onOrderSent(7, order!.id);
    const sold = text(await engine.onBalances(7, { USDT: 93.9 }));
    expect(sold).toContain('You sold 3,000,000 PEPE');
    // Money that came back from a sale is not a "deposit".
    expect(sold).not.toContain('is in your hidden account');
    expect(store.user(7)).toMatchObject({ cash: 93.9, positions: [] });
  });

  it('tells of a trade made on the phone even if its screen was closed, and counts it against the daily limit', async () => {
    const { store, engine, account } = liveEngine();
    engine.onAccountCreated(7, account);
    await engine.onBalances(7, { USDT: 100 });
    // No order from the chat and no word from the phone: only the chain knows.
    const seen = text(await engine.onBalances(7, { USDT: 89.97, PEPE: 1_063_000 }));
    expect(seen).toContain('You bought 1,063,000 PEPE');
    expect(seen).toContain('for 10.03 USDT');
    expect(store.user(7).spent.amount).toBeCloseTo(10.03, 9);
    expect(store.user(7).trail).toMatchObject([{ kind: 'in' }, { kind: 'trade', seen: true }]);
    // The phone's word afterwards only adds which transaction it was.
    const hash = `0x${'cd'.repeat(32)}`;
    engine.onPhoneMoved(7, { trade: { paid: { symbol: 'USDT', amount: 10 }, got: { symbol: 'PEPE', amount: 1_063_000 }, hash } });
    expect(store.user(7).trail).toHaveLength(2);
    expect(store.user(7).trail![1].hash).toBe(hash);
    expect(store.user(7).spent.amount).toBeCloseTo(10.03, 9);
    expect(engine.totals().trades).toBe(1);
    // A gift that arrives while a payment leaves is not a trade: the sums do not match the market.
    expect(await engine.onBalances(7, { USDT: 88, PEPE: 90_000_000 })).toEqual([]);
    expect(store.user(7).trail).toHaveLength(2);
  });

  it('does not call sale proceeds a deposit, even when the chain shows them late', async () => {
    const { store, engine, account, tick } = liveEngine();
    engine.onAccountCreated(7, account);
    await engine.onBalances(7, { USDT: 10, PEPE: 1_000_000 });
    // The phone sold on its own trade screen and said so; the token is seen gone first, the cash later.
    engine.onPhoneMoved(7);
    expect(await engine.onBalances(7, { USDT: 10 })).toEqual([]);
    tick(40_000);
    expect(await engine.onBalances(7, { USDT: 19 })).toEqual([]);
    expect(store.user(7).cash).toBe(19);
    // Long after, new cash is a deposit again.
    tick(10 * 60_000);
    expect(text(await engine.onBalances(7, { USDT: 69 }))).toContain('50 USDT is in your hidden account');
  });

  it('an order whose outcome the phone could not learn is not called failed, and cannot be reported twice', async () => {
    const { store, engine, account } = liveEngine();
    engine.onAccountCreated(7, account);
    await engine.onBalances(7, { USDT: 100 });
    const id = orderIn(await engine.onText(7, 'buy 30 pepe'));
    const said = text(engine.onOrderResult(7, id, { ok: false, pending: true, error: 'timeout' }));
    expect(said).toContain('do not order it again now');
    expect(said).not.toContain('did not go through');
    expect(store.order(id)!.status).toBe('unknown');
    // It may well have gone through, so it already counts against today's limit.
    expect(store.user(7).spent.amount).toBe(30);
    expect(engine.onOrderResult(7, id, { ok: true, received: 1 })).toEqual([]);
    expect(store.user(7).spent.amount).toBe(30);
    // The chain decides: when the trade shows up, it is booked like any other, and the user is told.
    const seen = text(await engine.onBalances(7, { USDT: 69.95, PEPE: 3_000_000 }));
    expect(seen).toContain('You bought 3,000,000 PEPE');
    // The chain already showed the balance, so there is nothing more to wait for.
    expect(seen).not.toContain('Your balance follows');
    expect(store.order(id)!.status).toBe('filled');
    expect(store.user(7).positions[0].cost).toBeCloseTo(30.05, 9);
    expect(store.user(7).spent.amount).toBe(30);
    // Told once.
    expect(await engine.onBalances(7, { USDT: 69.95, PEPE: 3_000_000 })).toEqual([]);
  });

  /** A buy order as the chat offers it, and the amount of PEPE the preview promised. */
  const offerBuy = async (engine: Engine, store: Store) => {
    const offer = await engine.onText(7, 'buy 30 pepe');
    const id = orderIn(offer);
    return { offer, id, expected: Number(store.order(id)!.expected) };
  };

  it('says so the moment AnomaPay takes an order, and reports the fill from the chain even if the phone screen was closed', async () => {
    const { store, engine, account, tick } = liveEngine();
    engine.onAccountCreated(7, account);
    await engine.onBalances(7, { USDT: 100 });
    const { offer, id, expected } = await offerBuy(engine, store);

    const told = text(engine.onOrderSent(7, id));
    expect(told).toContain('is on its way');
    expect(told).toContain('about a minute');
    expect(told).toContain('You can close the phone screen');
    expect(store.order(id)).toMatchObject({ status: 'sent' });
    // On its way, so it counts against today's limit at once, and only once.
    expect(store.user(7).spent.amount).toBe(30);
    expect(engine.onOrderSent(7, id)).toEqual([]);
    expect(engine.onOrderSent(8, id)).toEqual([]);
    // It can no longer be cancelled or approved again from the chat.
    expect(text(await engine.onButton(7, offer[0].buttons![1][0].data!))).toContain('already closed');

    // Nothing on the chain yet: the bot says nothing more.
    tick(20_000);
    expect(await engine.onBalances(7, { USDT: 100 })).toEqual([]);
    expect(store.order(id)!.status).toBe('sent');

    // The phone never reports (its screen was closed). The chain shows the trade: the bot reports it,
    // with the amount the chain shows, not a number from the phone.
    tick(40_000);
    const got = expected * 0.97;
    const filled = text(await engine.onBalances(7, { USDT: 69.95, PEPE: got }));
    expect(filled).toContain('You bought');
    expect(filled).not.toContain('is in your hidden account');
    expect(store.order(id)!.status).toBe('filled');
    expect(store.user(7).spent.amount).toBe(30);
    expect(store.user(7).positions[0]).toMatchObject({ symbol: 'PEPE', amount: got });
    expect(store.user(7).positions[0].cost).toBeCloseTo(30.05, 9);

    // If the phone does report afterwards, only the public record link is new. Then nothing.
    const hash = `0x${'ab'.repeat(32)}`;
    const late = engine.onOrderResult(7, id, { ok: true, received: got, txHash: hash });
    expect(late[0].buttons![0][0].url).toBe(`https://bscscan.com/tx/${hash}`);
    expect(text(late)).not.toContain('You bought');
    expect(store.user(7).trail!.at(-1)!.hash).toBe(hash);
    expect(engine.onOrderResult(7, id, { ok: true, received: got, txHash: hash })).toEqual([]);
    expect(store.user(7).spent.amount).toBe(30);
  });

  it('a sent order the phone then reports is told once and counted once', async () => {
    const { store, engine, account } = liveEngine();
    engine.onAccountCreated(7, account);
    await engine.onBalances(7, { USDT: 100 });
    const { id, expected } = await offerBuy(engine, store);
    engine.onOrderSent(7, id);
    const hash = `0x${'cd'.repeat(32)}`;
    expect(text(engine.onOrderResult(7, id, { ok: true, received: expected, txHash: hash }))).toContain('You bought');
    expect(store.order(id)).toMatchObject({ status: 'filled', txHash: hash });
    expect(store.user(7).spent.amount).toBe(30);
    // The chain showing the same trade a moment later is not a second fill.
    expect(await engine.onBalances(7, { USDT: 69.95, PEPE: expected })).toEqual([]);
    expect(store.user(7).spent.amount).toBe(30);
  });

  it('gives the day\'s limit back when AnomaPay says a sent order failed, or when it never shows on the chain', async () => {
    const { store, engine, account, tick } = liveEngine();
    engine.onAccountCreated(7, account);
    await engine.onBalances(7, { USDT: 100 });
    const first = await offerBuy(engine, store);
    engine.onOrderSent(7, first.id);
    expect(store.user(7).spent.amount).toBe(30);
    expect(text(engine.onOrderResult(7, first.id, { ok: false, error: 'slippage too high' }))).toMatch(/did not go through[^]*slippage too high/);
    expect(store.order(first.id)!.status).toBe('failed');
    expect(store.user(7).spent.amount).toBe(0);

    const second = await offerBuy(engine, store);
    engine.onOrderSent(7, second.id);
    tick(9 * 60_000);
    expect(await engine.onBalances(7, { USDT: 100 })).toEqual([]);
    expect(store.order(second.id)!.status).toBe('sent');
    tick(2 * 60_000);
    const closed = text(await engine.onBalances(7, { USDT: 100 }));
    expect(closed).toContain('did not show up on the chain');
    expect(store.order(second.id)!.status).toBe('failed');
    expect(store.user(7).spent.amount).toBe(0);
    expect(await engine.onBalances(7, { USDT: 100 })).toEqual([]);
  });

  it('does not take an unrelated small arrival for the fill of a sent order', async () => {
    const { store, engine, account } = liveEngine();
    engine.onAccountCreated(7, account);
    await engine.onBalances(7, { USDT: 100 });
    const { id, expected } = await offerBuy(engine, store);
    engine.onOrderSent(7, id);
    // Someone sent a little PEPE to the account: far less than the order would bring.
    expect(await engine.onBalances(7, { USDT: 100, PEPE: expected * 0.01 })).toEqual([]);
    expect(store.order(id)!.status).toBe('sent');
  });

  it('reports a sent sell from the chain with the cash that came back', async () => {
    const { store, engine, account } = liveEngine();
    engine.onAccountCreated(7, account);
    await engine.onBalances(7, { USDT: 10, PEPE: 2_000_000 });
    const id = orderIn(await engine.onText(7, 'sell all pepe'));
    expect(text(engine.onOrderSent(7, id))).toContain('Your order to sell Pepe (PEPE) is on its way');
    expect(store.order(id)).toMatchObject({ status: 'sent' });
    // Selling does not count against the daily buying limit.
    expect(store.user(7).spent.amount).toBe(0);
    const sold = text(await engine.onBalances(7, { USDT: 29.5 }));
    expect(sold).toContain('You sold 2,000,000 PEPE</b> for 19.5 USDT');
    expect(sold).not.toContain('is in your hidden account');
    expect(store.order(id)!.status).toBe('filled');
    expect(store.user(7)).toMatchObject({ cash: 29.5, positions: [] });
  });

  it('counts a reported buy against the daily limit at once', async () => {
    const { store, engine, account } = liveEngine();
    engine.onAccountCreated(7, account);
    await engine.onBalances(7, { USDT: 1000 });
    for (let i = 0; i < 3; i++) {
      engine.onOrderResult(7, orderIn(await engine.onText(7, 'buy 100 pepe')), { ok: true, received: 1 });
    }
    expect(store.user(7).spent.amount).toBe(300);
    expect(text(await engine.onText(7, 'buy 100 pepe'))).toContain('limit of 300 USDT per day');
  });

  it('asks the chain again before showing the balance, and says how old the picture is if that fails', async () => {
    const asked: number[] = [];
    const { engine, account, tick } = liveEngine({
      refresh: async (userId) => {
        asked.push(userId);
        throw new Error('indexer down');
      },
    });
    engine.onAccountCreated(7, account);
    await engine.onBalances(7, { USDT: 12 });
    tick(5 * 60_000);
    const reply = text(await engine.onText(7, 'balance'));
    expect(asked).toEqual([7]);
    expect(reply).toContain('USDT  12\n');
    expect(reply).toContain('Read 5 minutes ago');
  });

  it('sends withdrawals to the phone, and offers the wallet screen', async () => {
    const { engine, account } = liveEngine();
    engine.onAccountCreated(7, account);
    const wd = await engine.onText(7, 'withdraw');
    expect(wd[0].buttons![0][0].webApp).toBe('https://example.test/?screen=withdraw');
    expect(wd[0].text).toContain('a stranger can see the amount and that address');
    expect(wd[0].text).toContain('do not send it back to the wallet you paid in from');
    const menu = await engine.onButton(7, 'menu');
    expect(menu[0].buttons!.flat().find((b) => b.webApp === 'https://example.test/')).toBeTruthy();
  });

  it('lets the sentence helper name an order, but not pass the limits or skip approval', async () => {
    const heard: string[] = [];
    const { store, engine, account } = liveEngine({
      understand: async (t) => {
        heard.push(t);
        return t.includes('fortune') ? { kind: 'buy', token: PEPE, spend: '500' } : { kind: 'buy', token: PEPE, spend: '30' };
      },
    });
    engine.onAccountCreated(7, account);
    await engine.onBalances(7, { USDT: 1000 });
    // A sentence the built-in reader understands never reaches the helper.
    await engine.onText(7, 'balance');
    expect(heard).toEqual([]);
    const offer = await engine.onText(7, 'put thirty bucks into the frog thing');
    expect(heard).toHaveLength(1);
    expect(offer[0].text).toContain('Buy Pepe (PEPE) with 30 USDT');
    expect(offer[0].buttons![0][0].webApp).toMatch(/\?order=/);
    expect(store.user(7).cash).toBe(1000);
    expect(text(await engine.onText(7, 'a fortune into the frog thing please'))).toContain('limit of 100 USDT per buy');
  });

  it('keeps practice and real money apart, and warns about the real account even while practising', async () => {
    const { store, prices, engine, account } = liveEngine();
    engine.onAccountCreated(7, account);
    await engine.onBalances(7, { USDT: 50, PEPE: 1_000_000 });
    await engine.onText(7, 'practice');
    const card = await engine.onText(7, 'buy 10 pepe');
    expect(card[0].text).toContain('Practice');
    // A practice order never counts as a real one, whatever a phone reports about it.
    const id = orderIn(card);
    expect(engine.onOrderSent(7, id)).toEqual([]);
    expect(engine.onOrderResult(7, id, { ok: true, received: 1 })).toEqual([]);
    expect((await engine.approvePractice(7, id)).ok).toBe(true);
    expect(store.user(7)).toMatchObject({ cash: 50, spent: { amount: 0 }, practice: { cash: 90, spent: { amount: 10 } } });
    // A deposit into the real account is told as usual.
    expect(text(await engine.onBalances(7, { USDT: 60, PEPE: 1_000_000 }))).toContain('10 USDT is in your hidden account');
    prices.set('PEPE', 0.0000094 * 0.8);
    const alerts = (await round(engine)).map((a) => a.reply);
    expect(alerts).toHaveLength(2);
    expect(alerts[0].text).not.toContain('Practice');
    expect(new URL(alerts[0].buttons![0][0].webApp!).searchParams.get('practice')).toBeNull();
    expect(alerts[1].text).toContain('Practice');
    expect(new URL(alerts[1].buttons![0][0].webApp!).searchParams.get('practice')).toBe('1');
    // The real alert's button makes a real order, although practice is on.
    const { order } = await engine.offer(7, { sell: 'PEPE', share: 50 });
    expect(order).toMatchObject({ sellAmount: '500000' });
    expect(order!.practice).toBeUndefined();
    // Back to the real money: the practice book stays for next time.
    expect(text(await engine.onButton(7, 'practice:off'))).toContain('Practice is off');
    expect(text(await engine.onText(7, 'balance'))).not.toContain('Practice');
    expect(store.user(7).practice!.cash).toBe(90);
  });

  it('tells someone who waits for it when enough others have used AnomaPay', async () => {
    let others = 3;
    const crowd = { read: async () => ({ total: 11_000, day: 18, week: 280, at: 0 }), between: async () => others + 1 };
    const { store, engine, account, tick } = liveEngine({ crowd });
    engine.onAccountCreated(7, account);
    const arrived = await engine.onBalances(7, { USDT: 100 });
    const wait = arrived[0].buttons!.flat().find((b) => b.data === 'wait')!;
    expect(text(await engine.onButton(7, wait.data!))).toContain('they added 18 hidden records, and I wait for 20');
    tick(3 * 3600_000);
    expect(await round(engine)).toEqual([]);
    others = 45;
    // Counted every ten minutes, not every half minute.
    tick(30_000);
    expect(await round(engine)).toEqual([]);
    tick(600_000);
    const told = await round(engine);
    expect(told).toHaveLength(1);
    expect(told[0].reply.text).toContain('45 hidden records');
    expect(store.user(7).waitForCrowd).toBeFalsy();
    tick(600_000);
    expect(await round(engine)).toEqual([]);
  });

  it('reads the last trade from a public node, searches it for the person’s own address, and asks only once', async () => {
    const asked: string[][] = [];
    const { engine, account, tick } = liveEngine({
      crowd: { read: async () => ({ total: 11_000, day: 18, week: 280, at: 0 }), between: async () => 5 },
      lookUp: async (hash, mine) => (asked.push([hash, ...mine]), { at: 1, sentBy: `0x${'9'.repeat(40)}`, mineFound: false }),
    });
    engine.onAccountCreated(7, account);
    await engine.onBalances(7, { USDT: 100 });
    tick(90_000);
    const hash = `0x${'ab'.repeat(32)}`;
    engine.onOrderResult(7, orderIn(await engine.onText(7, 'buy 10 pepe')), { ok: true, received: 1_063_000, txHash: hash });
    const eye = await engine.onText(7, 'stranger');
    expect(text(eye)).toContain('searched all of it for your deposit address. It is not there');
    expect(text(eye)).toContain('Easily. The trade came 2 minutes after the money went in, and almost nobody else');
    expect(eye[0].buttons!.flat().map((b) => b.url ?? b.webApp ?? b.data)).toEqual(['https://example.test/?screen=eye', 'wait', `https://bscscan.com/tx/${hash}`, 'menu']);
    await engine.onText(7, 'stranger');
    expect(asked).toEqual([[hash, account.depositAddress]]);
  });
});

describe('the watcher: see-only keys in, notices out', () => {
  beforeAll(() => initSdkNode());

  function setup(state: Partial<DepositState>, withFunder = true) {
    const { store, sealer, engine, account } = liveEngine();
    engine.onAccountCreated(7, account);
    const calls = { addKeys: [] as string[][], records: 0, gas: [] as Array<{ to: string; wei: bigint }>, read: [] as string[][] };
    // What the stand-in indexer says: whether it has caught up, and how many records it lists.
    const said = { synced: true, growing: false, statusDown: false };
    const indexer = {
      addKeys: async (pub: string, priv: string) => void calls.addKeys.push([pub, priv]),
      // Like the real one: a key it was never given gets 401.
      records: async () => {
        if (calls.addKeys.length === 0) throw new ApiError('GET /tags failed: 401', 401, null);
        return calls.records++, said.growing && calls.records % 2 === 0 ? [{ chainId: 1 }] : [];
      },
      syncStatus: async () => {
        if (said.statusDown) throw new ApiError('GET /sync-status failed: 503', 503, null);
        return [{ chain_id: 56, synced: said.synced, delay: 0 }];
      },
      spent: async () => [],
    } as unknown as AnomaPayIndexer;
    const sent: Reply[] = [];
    const full: DepositState = { tokenBalance: 0n, gasBalance: 0n, allowance: 0n, approvalCost: 6_000_000_000_000n, ...state };
    const watcher = new Watcher({
      store,
      sealer,
      engine,
      chain,
      indexer,
      send: async (_user, replies) => void sent.push(...replies),
      readDeposit: async (owner, token) => (calls.read.push([owner, token]), full),
      gasFunder: withFunder ? privateKeyToAccount(`0x${'11'.repeat(32)}`) : undefined,
      sendGas: async (_from, to, wei) => (calls.gas.push({ to, wei }), '0xgas' as Hex),
    });
    return { store, account, watcher, calls, sent, said };
  }

  it('hands the indexer a key it does not know, once, reads the account, and tells of a waiting deposit once', async () => {
    const { store, account, watcher, calls, sent } = setup({ tokenBalance: toUnits('5', 18) });
    expect(await watcher.tick()).toEqual({ read: 1, unread: 0 });
    await watcher.tick();
    expect(calls.addKeys).toHaveLength(1);
    expect(calls.addKeys[0][0]).toMatch(/^0x[0-9a-f]{66}$/);
    expect(calls.addKeys[0][1]).toBe(account.viewKeys.discoveryPrivateKey);
    // Each reading asks for the records twice: before and after, to see that nothing moved meanwhile.
    expect(calls.records).toBe(4);
    expect(store.user(7).syncedAt).toBeGreaterThan(0);
    expect(calls.read[0][0]).toBe(account.depositAddress);
    expect(calls.read[0][1]).toBe('0x55d398326f99059ff775485246999027b3197955');
    expect(sent.filter((r) => r.text.includes('5 USDT has arrived at your deposit address'))).toHaveLength(1);
  });

  it('pays the one-time approval gas once, and only to an address that really holds a deposit', async () => {
    const funded = setup({ tokenBalance: toUnits('5', 18) });
    expect(await funded.watcher.checkDeposit(7)).toEqual({ gasSent: true });
    expect(await funded.watcher.checkDeposit(7)).toEqual({ gasSent: false });
    expect(funded.calls.gas).toEqual([{ to: funded.account.depositAddress, wei: 12_000_000_000_000n }]);

    const empty = setup({ tokenBalance: toUnits('0.5', 18) });
    expect(await empty.watcher.checkDeposit(7)).toEqual({ gasSent: false });
    const approved = setup({ tokenBalance: toUnits('5', 18), allowance: 2n ** 255n });
    expect(await approved.watcher.checkDeposit(7)).toEqual({ gasSent: false });
    const hasGas = setup({ tokenBalance: toUnits('5', 18), gasBalance: 10n ** 15n });
    expect(await hasGas.watcher.checkDeposit(7)).toEqual({ gasSent: false });
    const noFunder = setup({ tokenBalance: toUnits('5', 18) }, false);
    expect(await noFunder.watcher.checkDeposit(7)).toEqual({ gasSent: false });
    expect([empty, approved, hasGas, noFunder].flatMap((x) => x.calls.gas)).toEqual([]);
  });

  it('pays gas again for a replaced account, but only for a few addresses per user', async () => {
    const { store, watcher, calls } = setup({ tokenBalance: toUnits('5', 18) });
    const paid: boolean[] = [];
    for (let i = 0; i < 5; i++) {
      store.update(7, (u) => (u.account!.depositAddress = `0x${String(i + 1).repeat(40)}`));
      paid.push((await watcher.checkDeposit(7)).gasSent);
    }
    expect(paid).toEqual([true, true, true, false, false]);
    expect(calls.gas).toHaveLength(3);
  });

  it('reads one account once even when asked twice at the same moment', async () => {
    const { watcher, calls } = setup({});
    await Promise.all([watcher.syncUser(7), watcher.syncUser(7)]);
    expect(calls.records).toBe(2);
  });

  it('leaves people alone who blocked the bot, and says how many accounts it could not read', async () => {
    const { store, watcher, calls, said } = setup({});
    said.statusDown = true;
    expect(await watcher.tick()).toEqual({ read: 0, unread: 1 });
    store.update(7, (u) => (u.blocked = true));
    calls.records = 0;
    expect(await watcher.tick()).toEqual({ read: 0, unread: 0 });
    expect(calls.records).toBe(0);
  });

  it('takes no reading while the indexer is catching up or records are still arriving', async () => {
    const { store, watcher, said } = setup({});
    said.synced = false;
    await watcher.syncUser(7);
    expect(store.user(7).syncedAt).toBeUndefined();
    Object.assign(said, { synced: true, growing: true });
    await watcher.syncUser(7);
    expect(store.user(7).syncedAt).toBeUndefined();
    // Not being told whether the indexer has caught up is not the same as being told that it has.
    Object.assign(said, { growing: false, statusDown: true });
    await watcher.syncUser(7);
    expect(store.user(7).syncedAt).toBeUndefined();
    said.statusDown = false;
    await watcher.syncUser(7);
    expect(store.user(7).syncedAt).toBeGreaterThan(0);
  });
});

describe('the optional sentence helper', () => {
  const answer = (a: Partial<Parameters<typeof intentFromAnswer>[1]>) => intentFromAnswer(chain, { action: 'none', symbol: null, spend_usdt: null, sell_percent: null, ...a });

  it('accepts only answers that check out against the real token list', () => {
    expect(answer({ action: 'buy', symbol: 'PEPE', spend_usdt: 30 })).toMatchObject({ kind: 'buy', spend: '30', token: { symbol: 'PEPE' } });
    expect(answer({ action: 'sell', symbol: 'PEPE', sell_percent: 50 })).toMatchObject({ kind: 'sell', fraction: 0.5 });
    expect(answer({ action: 'balance' })).toEqual({ kind: 'balance' });
    expect(answer({ action: 'eye' })).toEqual({ kind: 'eye' });
    expect(answer({ action: 'none' })).toBeNull();
    expect(answer({ action: 'buy', symbol: 'DOGE', spend_usdt: 30 })).toBeNull();
    expect(answer({ action: 'buy', symbol: 'pepe', spend_usdt: 30 })).toBeNull();
    expect(answer({ action: 'buy', symbol: 'USDT', spend_usdt: 30 })).toBeNull();
    expect(answer({ action: 'buy', symbol: 'PEPE', spend_usdt: null })).toBeNull();
    expect(answer({ action: 'buy', symbol: 'PEPE', spend_usdt: -5 })).toBeNull();
    expect(answer({ action: 'buy', symbol: 'PEPE', spend_usdt: Number.POSITIVE_INFINITY })).toBeNull();
    expect(answer({ action: 'sell', symbol: 'PEPE', sell_percent: 150 })).toBeNull();
    expect(answer({ action: 'transfer_everything' as never, symbol: 'PEPE' })).toBeNull();
  });

  it('sends only the sentence and the public token list, and gives up quietly on anything unusual', async () => {
    const requests: any[] = [];
    let reply: any = { stop_reason: 'end_turn', parsed_output: { action: 'buy', symbol: 'PEPE', spend_usdt: 30, sell_percent: null } };
    const client = { beta: { messages: { parse: async (params: any, options: any) => (requests.push({ params, options }), typeof reply === 'function' ? reply() : reply) } } };
    const understand = createUnderstand(chain, client as never);

    expect(await understand('개구리 코인 삼십 불만 담아줘')).toMatchObject({ kind: 'buy', spend: '30', token: { symbol: 'PEPE' } });
    const { params, options } = requests[0];
    expect(params.messages).toEqual([{ role: 'user', content: '개구리 코인 삼십 불만 담아줘' }]);
    expect(params.system).toContain('PEPE');
    expect(params.system).not.toMatch(/0x[0-9a-fA-F]{40}/);
    expect(params.output_config.format.type).toBe('json_schema');
    expect(options.timeout).toBeLessThanOrEqual(10_000);

    reply = { stop_reason: 'refusal', parsed_output: null };
    expect(await understand('뭐든 사')).toBeNull();
    reply = { stop_reason: 'schema_enforcement_failed', parsed_output: { action: 'buy', symbol: 'PEPE', spend_usdt: 30, sell_percent: null } };
    expect(await understand('뭐든 사')).toBeNull();
    reply = () => {
      throw new Error('network');
    };
    expect(await understand('뭐든 사')).toBeNull();
    const before = requests.length;
    expect(await understand('가'.repeat(301))).toBeNull();
    expect(requests.length).toBe(before);
  });
});

it('writes exact amounts without rounding', () => {
  expect(exactUnits(toUnits('69.95', 18), 18)).toBe('69.95');
  expect(exactUnits(1n, 18)).toBe('0.000000000000000001');
  expect(exactUnits(3_000_000n * 10n ** 18n, 18)).toBe('3000000');
  expect(exactUnits(0n, 9)).toBe('0');
});
