// Live mode, as far as it can be run without real money: what the bot makes of the phone's words
// and of the chain, the watcher with view-only keys, and the optional sentence helper.
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { Engine, type Reply } from '../src/bot/engine.js';
import { phoneApi } from '../src/bot/phone-api.js';
import type { Going } from '../src/bot/records.js';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { Sealer, Store } from '../src/bot/store.js';
import { createUnderstand, intentFromAnswer } from '../src/bot/understand.js';
import { Watcher } from '../src/bot/watcher.js';
import { depositAccountFromSeed, keyringFromSeed, newSeed, payAddressOf, proofOf, viewKeysOf } from '../src/core/account.js';
import { type AnomaPayIndexer, ApiError } from '../src/core/anomapay.js';
import { SNAPSHOT, chainOf, exactUnits, findToken, toUnits } from '../src/core/config.js';
import { holdingsOf } from '../src/core/ledger.js';
import { MADE_UP_PRICES, MadeUpPrices } from '../src/core/prices.js';
import { TOPICS } from '../src/core/questions.js';
import { bought } from './bought.js';
import { counter } from './counted.js';
import { PlayedAccount } from './played-account.js';
import { phoneOf } from './played-phone.js';
import { elsewhere, receipt, told } from './told.js';

/** One round of the bot's timers, with every message delivered. */
const round = async (engine: Engine) => {
  const words = [...(await engine.tick()), ...engine.moments()];
  for (const w of words) w.told();
  return words;
};

const chain = chainOf(SNAPSHOT);
const PEPE = findToken(chain, 'PEPE')!;
const text = told;
/** The message about money at the deposit address, and how much of it there is. */
const ARRIVED = /Your deposit has arrived<\/b>\n\n([\d.]+) USDT is still at your deposit address/;
const orderIn = (replies: Reply[]) => new URL(replies[0].buttons![0][0].webApp!).searchParams.get('order')!;

describe('what each holding cost, from what the chain shows', () => {
  const price = (table: Record<string, number>) => (s: string) => table[s];

  it('a buy costs what left the account, fee included', () => {
    const his = new PlayedAccount();
    his.receive('USDT', 100);
    his.trade(['USDT', 30], ['PEPE', 3_000_000], 0.05);
    const [seen, steps] = his.look();
    expect(seen.USDT).toBeCloseTo(69.95, 9);
    const [pepe, ...more] = holdingsOf([], seen, steps, price({}));
    expect(more).toEqual([]);
    expect(pepe).toMatchObject({ symbol: 'PEPE', amount: 3_000_000, alerted: false, cheered: false });
    expect(pepe.cost).toBeCloseTo(30.05, 9);
  });

  it('a sale takes its share of the cost along, and does not arm a line again that was told already', () => {
    let at = Date.UTC(2026, 11, 22);
    const her = new PlayedAccount(() => (at += 60_000));
    her.receive('USDT', 100);
    her.trade(['USDT', 30], ['PEPE', 3_000_000]);
    const before = holdingsOf([], ...her.look(), price({})).map((p) => ({ ...p, alerted: true }));
    her.trade(['PEPE', 1_500_000], ['USDT', 16]);
    expect(holdingsOf(before, ...her.look(), price({}))).toEqual([{ symbol: 'PEPE', amount: 1_500_000, cost: 15, alerted: true, cheered: false }]);
    // Bought more: whoever sets a line wants to hear of the larger holding too.
    her.trade(['USDT', 10], ['PEPE', 1_000_000]);
    expect(holdingsOf(before, ...her.look(), price({}))[0]).toMatchObject({ cost: 25, alerted: true });
    expect(holdingsOf(holdingsOf(before, { PEPE: 1_500_000 }, [], price({})), ...her.look(), price({}))[0]).toMatchObject({ amount: 2_500_000, alerted: false });
    her.trade(['PEPE', 2_500_000], ['USDT', 30]);
    expect(holdingsOf(before, ...her.look(), price({}))).toEqual([]);
  });

  it('stays told of until more is bought, or the bot would say at every reading that it has risen or fallen', () => {
    const before = [{ symbol: 'PEPE', amount: 1_000_000, cost: 10, alerted: true, cheered: true }];
    const read = (amount: number, worth: Record<string, number> = {}) => holdingsOf(before, { PEPE: amount }, [], price(worth))[0];
    for (const amount of [1_000_000, 400_000]) expect(read(amount)).toMatchObject({ alerted: true, cheered: true });
    expect(read(1_500_000)).toMatchObject({ alerted: false, cheered: false });
    // What came on top counts with what that part was worth: half a million at 0.00002 are 10 USDT.
    expect(read(1_500_000, { PEPE: 0.00002 }).cost).toBeCloseTo(20, 9);
  });

  it('a coin somebody sent counts with what it was worth when it came, and with 0 where nobody can say', () => {
    const his = new PlayedAccount();
    his.receive('PEPE', 1_000_000);
    const worth = holdingsOf([], ...his.look(), price({ PEPE: 0.00001 }));
    expect(worth[0].cost).toBeCloseTo(10, 9);
    // The price of a later moment does not change that.
    expect(holdingsOf(worth, ...his.look(), price({ PEPE: 0.00005 }))).toEqual(worth);
    expect(holdingsOf([], ...his.look(), price({}))[0].cost).toBe(0);
  });

  it('never makes up a cost: what is not known of a part is not known of the whole, until all of it is gone', () => {
    let at = Date.UTC(2026, 11, 22);
    const her = new PlayedAccount(() => (at += 60_000));
    her.receive('USDT', 100);
    her.receive('PEPE', 1_000_000);
    let held = holdingsOf([], ...her.look(), price({}));
    expect(held).toMatchObject([{ amount: 1_000_000, cost: 0 }]);
    // More of it comes, and now there is a price. That says nothing about the first million.
    her.receive('PEPE', 500_000);
    held = holdingsOf(held, ...her.look(), price({ PEPE: 0.00001 }));
    expect(held).toMatchObject([{ amount: 1_500_000, cost: 0 }]);
    // Nor does selling a part of it, or buying some.
    her.trade(['PEPE', 750_000], ['USDT', 8]);
    held = holdingsOf(held, ...her.look(), price({ PEPE: 0.00001 }));
    expect(held).toMatchObject([{ amount: 750_000, cost: 0 }]);
    her.trade(['USDT', 5], ['PEPE', 500_000]);
    held = holdingsOf(held, ...her.look(), price({ PEPE: 0.00001 }));
    expect(held).toMatchObject([{ amount: 1_250_000, cost: 0 }]);
    // No price for what comes on top of something known: the sum is not known either.
    expect(holdingsOf([{ symbol: 'PEPE', amount: 1_000_000, cost: 10, alerted: false, cheered: false }], { PEPE: 2_000_000 }, [], price({}))).toMatchObject([{ cost: 0 }]);
    her.trade(['PEPE', 1_250_000], ['USDT', 13]);
    expect((held = holdingsOf(held, ...her.look(), price({})))).toEqual([]);
    her.trade(['USDT', 20], ['PEPE', 2_000_000]);
    expect(holdingsOf(held, ...her.look(), price({}))).toMatchObject([{ amount: 2_000_000, cost: 20 }]);
  });

  it('knows the cost of an account that was opened again elsewhere, without having seen it before', () => {
    const DAY = 86_400_000;
    const her = new PlayedAccount();
    her.receive('USDT', 200, Date.now() - 9 * DAY);
    her.trade(['USDT', 50], ['PEPE', 5_000_000], 0.05, Date.now() - 8 * DAY);
    her.trade(['PEPE', 2_500_000], ['USDT', 40], 0, Date.now() - 2 * DAY);
    expect(holdingsOf([], ...her.look(), price({ PEPE: 1 }))[0].cost).toBeCloseTo(25.025, 9);
  });
});

/** A new account, and what the bot is told of it. */
const accountFor = () => {
  const seed = newSeed();
  const keyring = keyringFromSeed(seed);
  return { keyring, account: { payAddress: payAddressOf(keyring), depositAddress: depositAccountFromSeed(seed).address, viewKeys: viewKeysOf(keyring) } };
};

function liveEngine(extra: Partial<ConstructorParameters<typeof Engine>[0]> = {}) {
  const store = new Store();
  const sealer = new Sealer();
  const prices = new MadeUpPrices();
  let now = Date.UTC(2026, 11, 22, 3);
  const engine = new Engine({ store, sealer, chain, prices, mode: 'live', appUrl: 'https://example.test/', now: () => now, ...extra });
  const { keyring, account } = accountFor();
  /** The account as the chain has it, and one reading of it by the bot. */
  const played = new PlayedAccount(() => now);
  const look = () => engine.onBalances(7, ...played.look());
  /** Opens the account in the chat of person 7 and puts money in. */
  const open = async (...holds: Array<[symbol: string, amount: number]>) => {
    engine.onAccount(7, account);
    for (const [symbol, amount] of holds) played.receive(symbol, amount);
    return look();
  };
  return { store, sealer, prices, engine, phone: phoneOf(engine, store, 7), account, keyring, played, look, open, tick: (ms: number) => (now += ms), at: () => now };
}

/** A buy order as the chat offers it, and the amount of PEPE the preview promised. */
const offerBuy = async (engine: Engine, store: Store) => {
  const offer = await engine.onText(7, 'buy 30 pepe');
  const id = orderIn(offer);
  return { offer, id, expected: Number(store.order(id)!.expected) };
};

describe('the conversation in live mode', () => {
  beforeAll(() => initSdkNode());

  it('walks from deposit to stop alert on what the chain shows', async () => {
    const { store, prices, engine, phone, account, played, look, tick } = liveEngine();
    expect(engine.onAccount(7, account)).toMatchObject({ say: [{ text: expect.stringMatching(/step 1 of 3[^]*<b>Next:<\/b> write down your 24 words/) }] });

    // Nothing was read yet: the bot says so instead of showing zero as if it were a fact.
    expect(text(await engine.onText(7, 'balance'))).toContain('not been able to read your balance yet');

    // The deposit address stands on the phone alone, which works it out from its own key.
    const dep = await engine.onText(7, 'deposit');
    expect(dep[0].text).toContain('Your deposit address stands only there.');
    expect(dep[0].buttons![0][0].webApp).toBe('https://example.test/?screen=deposit');

    // Money waiting in the ordinary address: told once, with the button to move it.
    const [waiting] = engine.onDepositWaiting(7, 100);
    expect(text([waiting.reply])).toContain('Your deposit has arrived</b>\n\n100 USDT is still at your deposit address');
    expect(waiting.reply.buttons![0][0].webApp).toBe('https://example.test/?screen=deposit');
    waiting.told();
    expect(engine.onDepositWaiting(7, 100)).toEqual([]);
    // Said of an account that has been replaced meanwhile, it does not count for the new one.
    const [more] = engine.onDepositWaiting(7, 120);
    const before = store.user(7).account!;
    store.update(7, (u) => (u.account = { ...before, depositAddress: `0x${'9'.repeat(40)}` }));
    more.told();
    expect(engine.onDepositWaiting(7, 120)).toHaveLength(1);
    store.update(7, (u) => (u.account = before));
    // Nobody is called for less than a cent, but for a cent.
    for (const sum of [0, 0.0099]) expect(engine.onDepositWaiting(7, sum)).toEqual([]);
    expect(engine.onDepositWaiting(7, 0.01)).toHaveLength(1);

    // The chain shows it in the hidden account.
    played.receive('USDT', 100);
    expect(text(await look())).toMatch(/Now in your hidden account<\/b>\n100 USDT\n\n[^]*Last of 3 steps/);
    expect(store.user(7).trail).toMatchObject([{ kind: 'in', got: { symbol: 'USDT', amount: 100 } }]);
    expect(engine.onDepositWaiting(7, 0)).toEqual([]);
    expect(await look()).toEqual([]);

    // An order: approval opens the phone. The phone's report is announced but moves no balance.
    tick(60_000);
    const id = orderIn(await engine.onText(7, 'buy 30 pepe'));
    expect(phone.take(id, { brings: 3_000_000 })).toBeUndefined();
    const hash = played.trade(...phone.trade(id));
    const report = phone.say(id, { state: 'done', hash });
    // What was traded, in the shape of the record that everybody can read.
    expect(text(report)).toContain(receipt('purchase', '30 USDT', '3,000,000 PEPE'));
    expect(text(report)).toMatch(/What others see\n<blockquote>Coin, amount, time: public\nTrader: █+ \(hidden\)\nAn ordinary bot: your address<\/blockquote>/);
    // Said once, with the first trade.
    expect(report[0].buttons!.flat().find((b) => b.url)!.url).toBe(`https://bscscan.com/tx/${hash}`);
    expect(text(report)).toContain('BscScan sees your IP address and which trade you look at');
    expect(report[0].replaces).toBe(id);
    expect(store.user(7)).toMatchObject({ cash: 100, positions: [] });

    // The chain shows the trade: now the balance and the cost (fee included) are booked.
    expect(await look()).toEqual([]);
    expect(store.user(7).cash).toBeCloseTo(69.95, 9);
    expect(store.user(7).positions[0].cost).toBeCloseTo(30.05, 9);
    // It was known from the phone's report, so the chain showing it is not a second trade.
    expect(store.user(7).trail).toHaveLength(2);
    expect(engine.totals().trades).toBe(1);
    expect(text(await engine.onText(7, 'balance'))).toContain('🐸 PEPE: 28.20 USDT, −6.2%');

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
    expect(order).toMatchObject({ side: 'sell', sellAmount: '3000000' });
    // Everything is sold, so AnomaPay's fee comes out of the amount itself, and the phone says so.
    expect(text(phone.send(order!.id, { gives: 2_994_000, fee: 6_000, brings: 23.9 }))).toContain('is on its way');
    tick(60_000);
    played.trade(...phone.trade(order!.id));
    const sold = text(await look());
    expect(sold).toContain(receipt('sale', '2,994,000 PEPE', '23.90 USDT'));
    expect(sold).not.toContain('An ordinary bot');
    // Money that came back from a sale is not a "deposit".
    expect(sold).not.toContain('in the hidden account');
    expect(store.user(7).cash).toBeCloseTo(93.85, 9);
    expect(store.user(7).positions).toEqual([]);
  });

  it('an order whose outcome the phone could not learn is not called failed, and the chain has the last word', async () => {
    const { store, engine, phone, played, look, open } = liveEngine();
    await open(['USDT', 100]);
    const { id } = await offerBuy(engine, store);
    phone.take(id, { brings: 3_000_000 });
    const said = phone.say(id, { state: 'unknown', reason: 'timeout' });
    expect(text(said)).toContain('Please do not order it again.');
    expect(text(said)).not.toContain('did not go through');
    expect(said[0].replaces).toBe(id);
    expect(store.order(id)!.status).toBe('unknown');
    // It may well have gone through, so it already counts against today's limit.
    expect(bought(store.user(7))).toBe(30);
    expect(phone.say(id, { state: 'unknown' })).toEqual([]);
    expect(phone.say(id, { state: 'going' })).toEqual([]);
    // The chain decides: when the trade shows up, it is booked like any other, and the person is told.
    played.trade(...phone.trade(id));
    const seen = text(await look());
    expect(seen).toContain(receipt('purchase', '30 USDT', '3,000,000 PEPE'));
    expect(store.order(id)!.status).toBe('filled');
    expect(store.user(7).positions[0].cost).toBeCloseTo(30.05, 9);
    expect(bought(store.user(7))).toBe(30);
    // Told once, and the phone's word is too late now.
    expect(await look()).toEqual([]);
    expect(phone.say(id, { state: 'done' })).toEqual([]);
    expect(phone.say(id, { state: 'failed' })).toEqual([]);
    expect(store.order(id)!.status).toBe('filled');
    expect(engine.totals().trades).toBe(1);
  });

  it('says so the moment AnomaPay takes an order, and reports the fill from the chain even if the phone screen was closed', async () => {
    const { store, engine, phone, played, look, open, tick } = liveEngine();
    await open(['USDT', 100]);
    const { id, expected } = await offerBuy(engine, store);

    // The price has moved a little since the card was written.
    const got = Math.round(expected * 0.97);
    const told = phone.send(id, { brings: got });
    expect(text(told)).toContain('is on its way');
    expect(text(told)).toContain('about a minute');
    expect(text(told)).toContain('You can close the app');
    expect(told[0].replaces).toBe(id);
    expect(store.order(id)).toMatchObject({ status: 'sent' });
    expect(store.awaits(7)).toBe(true);
    // On its way, so it counts against today's limit at once, and only once.
    expect(bought(store.user(7))).toBe(30);
    expect(phone.say(id, { state: 'going' })).toEqual([]);
    expect(phoneOf(engine, store, 8).say(id, { state: 'going' })).toEqual([]);
    expect(bought(store.user(7))).toBe(30);
    // It can no longer be cancelled or approved again from the chat.
    for (const button of [`no:${id}`, `ok:${id}`, `less:${id}`]) expect(text(await engine.onButton(7, button)), button).toContain('already on its way and cannot be stopped');

    // Nothing on the chain yet: the bot says nothing more.
    tick(20_000);
    expect(await look()).toEqual([]);
    expect(store.order(id)!.status).toBe('sent');

    // The phone never reports (its screen was closed). The chain shows the trade: the bot reports it.
    tick(40_000);
    const hash = played.trade(...phone.trade(id));
    const filled = await look();
    expect(text(filled)).toContain(receipt('purchase', '30 USDT', `${got.toLocaleString('en-US')} PEPE`));
    expect(text(filled)).not.toContain('in the hidden account');
    expect(filled[0].buttons!.flat().find((b) => b.url)!.url).toBe(`https://bscscan.com/tx/${hash}`);
    // The message that it is on its way took the card's place long ago.
    expect(filled[0].replaces).toBeUndefined();
    expect(store.order(id)).toMatchObject({ status: 'filled', txHash: hash });
    expect(store.awaits(7)).toBe(false);
    expect(bought(store.user(7))).toBe(30);
    expect(store.user(7).positions[0]).toMatchObject({ symbol: 'PEPE', amount: got });
    // The phone reports after all: everything it says is known.
    expect(phone.say(id, { state: 'done', hash })).toEqual([]);
    expect(bought(store.user(7))).toBe(30);
    expect(store.user(7).trail).toHaveLength(2);
  });

  it('reports an order even if the phone was switched off right after it had handed it over', async () => {
    const { store, engine, phone, played, look, open, tick } = liveEngine();
    await open(['USDT', 100]);
    const { id } = await offerBuy(engine, store);
    phone.take(id);
    expect(store.awaits(7)).toBe(true);
    tick(70_000);
    played.trade(...phone.trade(id));
    const said = await look();
    expect(text(said)).toMatch(/Your purchase is done<\/b>\n30 USDT → [\d,]+ PEPE\n/);
    // The card with the approve button is still in the chat.
    expect(said[0].replaces).toBe(id);
    expect(store.order(id)!.status).toBe('filled');
    expect(bought(store.user(7))).toBe(30);
  });

  it('gives the day\'s limit back when AnomaPay says a sent order failed, or when it never shows on the chain', async () => {
    const { store, engine, phone, look, open, tick } = liveEngine();
    await open(['USDT', 100]);
    const first = await offerBuy(engine, store);
    phone.send(first.id);
    expect(bought(store.user(7))).toBe(30);
    const failed = phone.say(first.id, { state: 'failed', reason: 'slippage too high' });
    expect(text(failed)).toMatch(/did not go through[^]*slippage too high/);
    // The next step is one tap away: the same order again, or a look at what is really there.
    expect(failed[0].buttons!.flat().map((b) => b.data)).toEqual(['buy:a:PEPE:30:r', '+bal', '+menu']);
    expect(store.order(first.id)!.status).toBe('failed');
    expect(bought(store.user(7))).toBe(0);

    const second = await offerBuy(engine, store);
    phone.send(second.id);
    tick(9 * 60_000);
    expect(await look()).toEqual([]);
    expect(store.order(second.id)!.status).toBe('sent');
    tick(2 * 60_000);
    const gone = await look();
    expect(text(gone)).toContain('No sign of it after 10 minutes</b>\nBuying Pepe (PEPE)\n');
    // It speaks of the balance, so that is one tap away.
    expect(gone[0].buttons!.flat().map((b) => b.data)).toEqual(['+bal', '+menu']);
    expect(store.order(second.id)!.status).toBe('failed');
    expect(store.awaits(7)).toBe(false);
    expect(bought(store.user(7))).toBe(0);
    expect(await look()).toEqual([]);
  });

  it('takes "lost" back when the trade shows up after all', async () => {
    const { store, engine, phone, played, look, open, tick } = liveEngine();
    await open(['USDT', 100]);
    const { id } = await offerBuy(engine, store);
    phone.send(id);
    tick(11 * 60_000);
    expect(text(await look())).toContain('No sign of it after 10 minutes');
    tick(60_000);
    played.trade(...phone.trade(id));
    expect(text(await look())).toContain('Your purchase is done');
    expect(store.order(id)!.status).toBe('filled');
    expect(bought(store.user(7))).toBe(30);
    expect(engine.totals().trades).toBe(1);
  });

  it('does not take a coin that somebody sends for the fill of an order that is on its way', async () => {
    const { store, engine, phone, played, look, open, tick } = liveEngine();
    await open(['USDT', 100]);
    const { id, expected } = await offerBuy(engine, store);
    phone.send(id);
    tick(10_000);
    // Even exactly the amount the order would bring.
    played.receive('PEPE', expected);
    // While a trade is on its way it might be half of that, so the bot waits before it speaks.
    expect(await look()).toEqual([]);
    expect(store.order(id)!.status).toBe('sent');
    tick(3 * 60_000);
    expect(text(await look())).toMatch(/A coin has arrived<\/b>\n[\d,]+ PEPE\n/);
    expect(store.order(id)!.status).toBe('sent');
  });

  it('counts a reported buy against the daily limit at once', async () => {
    const { store, engine, phone, open } = liveEngine();
    await open(['USDT', 1000]);
    const said: string[] = [];
    for (let i = 0; i < 3; i++) {
      const id = orderIn(await engine.onText(7, 'buy 100 pepe'));
      phone.take(id);
      said.push(text(phone.say(id, { state: 'done' })));
    }
    // What an ordinary bot would have shown is worth a line the first time only.
    expect(said.map((s) => s.includes('An ordinary bot: your address'))).toEqual([true, false, false]);
    expect(bought(store.user(7))).toBe(300);
    expect(text(await engine.onText(7, 'buy 100 pepe'))).toContain('Your limit is 300 USDT per day. You have spent 300 USDT today, and this buy would make it 400 USDT.');
  });

  it('asks the chain again before showing the balance, and says how old the picture is if that fails', async () => {
    const asked: number[] = [];
    const { engine, open, tick } = liveEngine({
      refresh: async (userId) => {
        asked.push(userId);
        throw new Error('indexer down');
      },
    });
    await open(['USDT', 12]);
    tick(5 * 60_000);
    const reply = text(await engine.onText(7, 'balance'));
    expect(asked).toEqual([7]);
    expect(reply).toContain('Cash: 12 USDT\n');
    expect(reply).toContain('Read 5 minutes ago');
  });

  it('sends withdrawals to the phone, and offers the wallet screen', async () => {
    const { engine, open } = liveEngine();
    await open();
    const wd = await engine.onText(7, 'withdraw');
    expect(wd[0].buttons![0][0].webApp).toBe('https://example.test/?screen=withdraw');
    expect(wd[0].text).toContain('I cannot move money. Once you have put in the address, that screen says what others will see.');
    const menu = await engine.onButton(7, 'menu');
    expect(menu[0].buttons!.flat().find((b) => b.webApp === 'https://example.test/')).toBeTruthy();
  });

  it('lets the sentence helper name an order, but not pass the limits or skip approval', async () => {
    const heard: string[] = [];
    const { store, engine, open } = liveEngine({
      understand: async (t) => {
        heard.push(t);
        return t.includes('fortune') ? { kind: 'buy', token: PEPE, spend: '500' } : { kind: 'buy', token: PEPE, spend: '30' };
      },
    });
    await open(['USDT', 1000]);
    await engine.onButton(7, 'claude:on');
    // A sentence the built-in reader understands never reaches the helper.
    await engine.onText(7, 'balance');
    expect(heard).toEqual([]);
    const read = await engine.onText(7, 'put thirty bucks into the frog thing');
    expect(heard).toHaveLength(1);
    // Read by somebody else, so the person says yes to it before there is an order at all.
    expect(read[0].text).toContain('Did I read that right?');
    const offer = await engine.onButton(7, read[0].buttons![0][0].data!);
    expect(offer[0].text).toContain('Buy Pepe (PEPE) with 30 USDT');
    expect(offer[0].buttons![0][0].webApp).toMatch(/\?order=/);
    expect(store.user(7).cash).toBe(1000);
    const [fortune] = await engine.onText(7, 'a fortune into the frog thing please');
    expect(text(await engine.onButton(7, fortune.buttons![0][0].data!))).toContain('Your limit is 100 USDT per buy, and this one is 500 USDT.');
  });

  it('keeps practice and real money apart, and warns about the real account even while practising', async () => {
    const { store, prices, engine, phone, played, look, open } = liveEngine();
    await open(['USDT', 50], ['PEPE', 1_000_000]);
    /** Where the menu leads whoever wants to add or send money. */
    const ways = async () => (await engine.onText(7, 'menu'))[0].buttons!.flat().filter((b) => /^(Deposit|Send)$/.test(b.text)).map((b) => b.webApp ?? b.data);
    expect(await ways()).toEqual(['https://example.test/?screen=deposit', 'https://example.test/?screen=withdraw']);
    await engine.onText(7, 'practice');
    // Pretend money comes from the chat. The deposit screen of the real account is no place for it.
    expect(await ways()).toEqual(['dep', 'wd']);
    const card = await engine.onText(7, 'buy 10 pepe');
    expect(card[0].text).toContain('Practice');
    // A practice order never counts as a real one, whatever a phone reports about it.
    const id = orderIn(card);
    expect(phone.take(id)).toBe('order-closed');
    expect(phone.say(id, { state: 'going' })).toEqual([]);
    expect(phone.say(id, { state: 'done' })).toEqual([]);
    expect((await engine.approvePractice(7, id)).ok).toBe(true);
    expect(store.user(7)).toMatchObject({ cash: 50, spent: [], practice: { spent: [{ amount: 10 }] } });
    expect(store.user(7).practice!.cash).toBeCloseTo(89.974, 9);
    // A deposit into the real account is told as usual.
    played.receive('USDT', 10);
    expect(text(await look())).toContain('Now in your hidden account</b>\n10 USDT. You have 60 USDT to spend.\n');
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
    expect(store.user(7).practice!.cash).toBeCloseTo(89.974, 9);
    // A real order cannot be approved in the chat, whatever is pressed there: only the phone can pay.
    const paid = orderIn(await engine.onText(7, 'buy 10 pepe'));
    const [status, book] = [store.order(paid)!.status, structuredClone(store.user(7).practice)];
    expect(await engine.approvePractice(7, paid)).toMatchObject({ ok: false, reply: { text: expect.stringContaining('approved in the app') } });
    expect([store.order(paid)!.status, store.user(7).practice]).toEqual([status, book]);
  });

  it('is about real money from the moment on that somebody who practises opens an account', async () => {
    const { store, engine, open } = liveEngine();
    engine.see(7, 'en');
    await engine.onButton(7, 'practice');
    expect(store.user(7).practising).toBe(true);
    await open(['USDT', 5]);
    expect(store.user(7).practising).toBe(false);
    expect(text(await engine.onText(7, 'balance'))).not.toMatch(/practice/i);
    // The pretend money is still there to go back to.
    expect(store.user(7).practice!.cash).toBe(100);
  });

  it('books nothing of an account that was changed for another one while the prices were on their way', async () => {
    const { store, engine, prices, open, played, look } = liveEngine();
    await open(['USDT', 100]);
    played.trade(['USDT', 30], ['PEPE', 3_000_000]);
    const now = prices.prices.bind(prices);
    let through = () => undefined as void;
    const asked = vi.spyOn(prices, 'prices').mockImplementationOnce(async (symbols) => (await new Promise<void>((ok) => (through = ok)), now(symbols)));
    const reading = look();
    await vi.waitFor(() => expect(asked).toHaveBeenCalled());
    engine.onAccount(7, accountFor().account, { swap: true });
    through();
    expect(await reading).toEqual([]);
    expect(store.user(7)).toMatchObject({ cash: 0, positions: [] });
  });

  it('knows what a coin was worth also when less than one of it came', async () => {
    const { store, open } = liveEngine();
    await open(['WBNB', 0.01]);
    expect(store.user(7).positions[0].cost).toBeCloseTo(0.01 * MADE_UP_PRICES.WBNB, 9);
  });

  it('keeps each button to the money it was made for, whatever was switched to since', async () => {
    const { engine, store, open } = liveEngine();
    await open(['USDT', 100], ['PEPE', 5_000_000]);
    const buttons = (r: Reply[]) => r.flatMap((x) => x.buttons ?? []).flat();
    /** Which money the order is about that this press has made. */
    const press = async (data: string) => {
      const [card] = await engine.onButton(7, data);
      const order = card.card && store.order(card.card);
      return order ? (order.practice ? 'pretend' : 'real') : card.text;
    };
    // An amount leads straight to its last look on the phone, and the link says which money it means.
    const opens = (r: Reply[], start: string) => new URL(buttons(r).find((b) => b.webApp?.includes(start))!.webApp!).search;
    expect([opens(await engine.onText(7, 'buy pepe'), 'buy='), opens(await engine.onText(7, 'sell pepe'), 'sell=')]).toEqual(['?buy=PEPE&amount=5', '?sell=PEPE&share=25']);
    const real = ['buy:a:PEPE:10:r', 'sell:f:PEPE:50:r'];
    // From before this person asked to be forgotten: there is no pretend money now.
    expect(await press('buy:a:PEPE:10:p')).toContain('no longer');

    await engine.onButton(7, 'practice');
    expect(opens(await engine.onText(7, 'buy pepe'), 'buy=')).toBe('?buy=PEPE&amount=5&practice=1');
    const pretend = 'buy:a:PEPE:10:p';
    for (const data of real) expect(await press(data), data).toBe('real');
    await engine.onButton(7, 'practice:off');
    expect(await press(pretend)).toBe('pretend');

    // A button from before buttons said which money they mean, or one for money that is gone, makes no order at all.
    for (const data of ['buy:a:PEPE:10', 'sell:f:PEPE:50', 'plan:s:PEPE:10:day', 'buy:a:PEPE:10:x']) expect(await press(data), data).toContain('no longer');
    engine.stopWatching(7);
    for (const data of real) expect(await press(data), data).toMatch(/no longer|no account/);
  });

  it('calls everything it has to say at the same moment by a name of its own, or one would keep the other from being said', async () => {
    const { store, engine, prices, open, at } = liveEngine();
    await open(['USDT', 100]);
    const held = (symbol: string) => ({ symbol, amount: 1e7, cost: 1e7 * MADE_UP_PRICES[symbol] });
    const plan = { symbol: 'WBNB', amount: 10, every: 'day', hour: 9, minute: 0, nextAt: at() - 1 } as const;
    const alert = { symbol: 'PEPE', when: 'below', from: 1 } as const;
    store.update(7, (u) => Object.assign(u, {
      practising: true,
      positions: [held('PEPE'), held('FLOKI')],
      practice: { ...u.practice, cash: 0, positions: [held('PEPE')] },
      alerts: [{ ...alert, id: 'a', price: 0.9 }, { ...alert, id: 'b', price: 0.8 }],
      plans: [{ ...plan, id: 'a' }, { ...plan, id: 'b' }],
    }));
    for (const symbol of ['PEPE', 'FLOKI']) prices.set(symbol, MADE_UP_PRICES[symbol] * 0.5);
    const words = await engine.tick();
    expect(words).toHaveLength(7);
    expect(new Set(words.map((w) => w.about)).size).toBe(7);
  });

  it('tells someone who waits for it when enough others have put in as much', async () => {
    const others = counter(() => at(), Date.UTC(2026, 11, 22, 3), 0.5);
    let chance = 0.5;
    const { store, engine, played, look, open, tick, at } = liveEngine({ crowd: others, random: () => chance });
    const arrived = await open(['USDT', 100]);
    // Right after the deposit the first button is to wait, not to buy.
    expect(arrived[0].buttons!.flat().map((b) => [b.data, b.style])).toEqual([['+wait', 'primary'], ['+buy', undefined]]);
    tick(3 * 3600_000);
    expect(text(await engine.onButton(7, '+wait'))).toMatch(/I will tell you when you are better hidden<\/b>\n\nI wait until enough other users have put in 1 USDT or more\. At this pace, that takes more than a month\./);
    expect(await round(engine)).toEqual([]);
    // Every two hours somebody else puts in so much. After five hours that was twice, and three are needed.
    tick(2 * 3600_000);
    expect(await round(engine)).toEqual([]);
    expect(store.user(7).waitForCrowd).toBe(true);
    // Now there are enough. Everybody can count that, so the bot lets a while pass that nobody can work out.
    tick(3600_000);
    expect(await round(engine)).toEqual([]);
    expect(store.user(7).waitForCrowd).toBe(at() + 6 * 3600_000);
    tick(6 * 3600_000 - 1);
    expect(await round(engine)).toEqual([]);
    // More money comes in at the last moment: with that, a trade would be easy to connect again.
    played.receive('USDT', 50);
    await look();
    tick(1);
    expect(await round(engine)).toEqual([]);
    expect(store.user(7).waitForCrowd).toBe(true);
    chance = 0;
    tick(6 * 3600_000);
    const told = await round(engine);
    expect(told).toHaveLength(1);
    // It is better, and not yet good: what it says now is what the card of an order would say.
    expect(told[0].reply.text).toMatch(/You are better hidden now<\/b>\n\nSince your money came in, [34] other users have put in 1 USDT or more\. If you trade that much now, a stranger could still narrow it down to a few people\. It should be hard to tell in about \d days?\.$/);
    expect(text(await engine.onText(7, 'buy 30 pepe'))).toContain('It can be narrowed down to a few people.');
    expect(store.user(7).waitForCrowd).toBeFalsy();
    expect(await round(engine)).toEqual([]);

    // Whoever asks once more is not told the same again at once, but when it is hard.
    const [again] = told[0].reply.buttons!.at(-1)!;
    expect(again).toEqual({ text: 'Tell me again then', data: 'wait:on' });
    expect(text(await engine.onButton(7, again.data!))).toMatch(/At a guess, that takes about (a day|\d days)\./);
    for (let hour = 0; hour < 12; hour++) {
      tick(3600_000);
      expect(await round(engine)).toEqual([]);
    }
    tick(12 * 3600_000);
    const [well, ...none] = await round(engine);
    expect([none, well.reply.text]).toEqual([[], expect.stringMatching(/You are well hidden now<\/b>\n\nSince your money came in, 1\d other users have put in 1 USDT or more\. A trade of that size is hard to link to you now\.$/)]);
    expect(well.reply.buttons!.flat().map((b) => b.data)).toEqual(['buy', 'eye']);
    expect(text(await engine.onText(7, 'buy 30 pepe'))).toContain('Hard to link to you.');
  });

  it('reminds whoever has money to tap something in the app, before the browser there deletes the key', async () => {
    // So rarely does anybody put money in that the waiting has no end in sight.
    const { store, engine, open, tick, at } = liveEngine({ crowd: counter(() => at(), Date.UTC(2026, 11, 22, 3), 1 / 1000) });
    const HOUR = 3600_000, DAY = 24 * HOUR;
    const reminded = async (after: number) => {
      tick(after);
      return (await round(engine)).filter((w) => w.about === 'tap').map((w) => w.reply);
    };
    // Nothing lies there yet, so there is nothing to lose.
    await open();
    engine.tapped(7);
    expect(await reminded(10 * DAY)).toEqual([]);

    await open(['USDT', 100]);
    engine.tapped(7);
    expect(await reminded(5 * DAY)).toEqual([]);
    const [once, ...more] = await reminded(1);
    expect(more).toEqual([]);
    // That looking is not enough is what matters in it. And whoever opens the app from a bookmark is not told off for what the bot cannot know.
    expect(once!.text).toMatch(/^🔑 <b>Please open the app and tap something in it<\/b>\n\nAs far as I know, nobody has tapped anything there for five days\. After a week, the browser on your phone may delete [^]* Opening it and looking is not enough\.\n\nIf you have used it without this chat, for example from a bookmark, all is well: I cannot hear of that\./);
    expect(once!.buttons![0]).toEqual([{ text: 'Open the app', webApp: 'https://example.test/', style: 'primary' }]);
    // Once, until they have been there.
    expect(await reminded(9 * DAY)).toEqual([]);
    engine.tapped(7);
    const back = at();
    expect(store.user(7)).toMatchObject({ tappedAt: back, tapAsked: undefined });
    // Whoever uses the app all the time does not make the bot write that down each time, but once an hour.
    tick(HOUR);
    engine.tapped(7);
    expect(store.user(7).tappedAt).toBe(back);
    expect(await reminded(5 * DAY - HOUR)).toEqual([]);
    expect(await reminded(1)).toHaveLength(1);
    // Money at the deposit address needs that key as much.
    store.update(7, (u) => Object.assign(u, { cash: 0, positions: [], waitingTold: '30' }));
    engine.tapped(7);
    expect(await reminded(5 * DAY + 1)).toHaveLength(1);
    // Whoever puts a trade off for long hears of it at once.
    expect(text(await engine.onButton(7, '+wait'))).toContain('Until then, please tap something in the app once a week.');

    // No phone has told of a tap: its browser keeps what it has stored. Then nobody needs to be bothered.
    store.update(7, (u) => Object.assign(u, { cash: 100, tappedAt: undefined, tapAsked: undefined }));
    expect(await reminded(30 * DAY)).toEqual([]);
    expect(text(await engine.onButton(7, '+wait'))).not.toContain('once a week');
  });

  it('reminds of an account, too, that it does not look into', async () => {
    const { store, engine, tick } = liveEngine();
    store.meet(7);
    engine.stayApart(7);
    engine.tapped(7);
    tick(5 * 86_400_000 + 1);
    expect((await round(engine)).map((w) => w.about)).toEqual(['tap']);
  });

  it('brings an order back that was put off until one is better hidden', async () => {
    const others = counter(() => at(), Date.UTC(2026, 11, 22, 3), 4);
    const { store, engine, open, tick, at } = liveEngine({ crowd: others, random: () => 0 });
    await open(['USDT', 100]);
    tick(4 * 60_000);
    const card = await engine.onText(7, 'buy 30 pepe');
    const put = await engine.onButton(7, card[0].buttons![1][0].data!);
    expect(text(put)).toContain('I will bring your order back then.');
    expect([store.order(orderIn(card))!.status, store.user(7).putOff]).toEqual(['cancelled', { side: 'buy', amount: 30, symbol: 'PEPE' }]);
    tick(2 * 3600_000);
    const [back] = await round(engine);
    // The coin and the amount are covered, as in everything that the bot says by itself.
    expect(back.reply.text).toMatch(/The order you put off: <tg-spoiler>buy PEPE for 30 USDT<\/tg-spoiler>$/);
    expect(back.reply.buttons![0]).toEqual([{ text: 'Open the order I put off', webApp: expect.stringMatching(/\?buy=PEPE&amount=30$/), style: 'success' }]);
    // It stays put off for whoever would rather wait on.
    const [on] = back.reply.buttons!.at(-1)!;
    expect(text(await engine.onButton(7, on.data!))).toContain('I will bring your order back then.');
    // It is gone with the waiting, and an order that is on its way cannot be put off.
    await engine.onButton(7, 'unwait');
    expect(store.user(7).putOff).toBeUndefined();
    const sold = await engine.onText(7, 'buy 20 pepe');
    store.updateOrder(orderIn(sold), (o) => (o.status = 'sent'));
    await engine.onButton(7, `wait:${orderIn(sold)}`);
    expect(store.user(7).putOff).toBeUndefined();
  });

  it('that somebody waits to be better hidden stands among their alerts, and can be ended there and on the phone', async () => {
    const others = counter(() => at(), Date.UTC(2026, 11, 22, 3), 4);
    const { store, engine, open, tick, at } = liveEngine({ crowd: others });
    const told: string[] = [];
    const api = phoneApi({ engine, store, mode: 'live', tell: (_, replies) => void told.push(...replies.map((r) => r.text)) });
    const ask = async (body: Record<string, unknown>) => ((await api['POST /api/wait']!({ userId: 7, body, id: '', languageTag: 'en', zone: '', signedAgo: 0 }))[1] as { waiting: boolean; waitingFor?: object });
    await open(['USDT', 100]);
    tick(4 * 60_000);
    const alerts = async () => (await engine.onText(7, 'alerts'))[0]!;
    expect((await alerts()).text).toContain('None yet.');
    // Asked for on the phone, without an amount: the first one that is not hidden yet.
    expect(await ask({})).toMatchObject({ waiting: true, waitingFor: { sum: 1 } });
    expect(told).toEqual([expect.stringContaining('I will tell you when you are better hidden')]);
    // A trade that was put together there is worth so much, and that is what they wait for.
    expect(await ask({ sum: 12.5 })).toMatchObject({ waitingFor: { sum: 12.5 } });
    expect(told.at(-1)).toContain('put in 12.50 USDT or more');
    for (const sum of ['5', -5, 0, Number.NaN]) expect(await ask({ sum }), String(sum)).toMatchObject({ waitingFor: { sum: 1 } });
    const list = await alerts();
    expect(list.text).toContain('<b>Once you are better hidden</b>\nA trade of 1 USDT\n\nTap one below to delete it.');
    expect(list.buttons!.flat()[0]).toEqual({ text: '✕ Better hidden', data: 'unwait' });
    expect(text(await engine.onButton(7, 'unwait'))).toBe('All right. I am not waiting any more.');
    expect((await alerts()).text).toContain('None yet.');
    // An order that was put off for it is named with it, and goes with it.
    const card = await engine.onText(7, 'buy 30 pepe');
    await engine.onButton(7, `wait:${orderIn(card)}`);
    expect((await alerts()).text).toContain('A trade of 30 USDT\nThe order you put off: buy PEPE for 30 USDT');
    engine.setLang(7, 'ko');
    expect((await alerts()).text).toContain('<b>더 잘 숨을 때 알림</b>\n30 USDT 거래\n미뤄 둔 주문: PEPE 30 USDT어치 구매');
    told.length = 0;
    expect(await ask({ stop: true })).toMatchObject({ waiting: false, waitingFor: undefined });
    expect([store.user(7).putOff, store.user(7).waitSum, told]).toEqual([undefined, undefined, []]);
  });

  it('of a sale that was put off it keeps what share it was, and it brings back nothing that is not traded any more', async () => {
    const others = counter(() => at(), Date.UTC(2026, 11, 22, 3), 4);
    const { store, engine, open, tick, at } = liveEngine({ crowd: others, random: () => 0 });
    await open(['USDT', 100], ['PEPE', 1_000_000]);
    tick(4 * 60_000);
    await engine.onButton(7, `wait:${orderIn(await engine.onText(7, 'sell 25% of my pepe'))}`);
    expect(store.user(7).putOff).toEqual({ side: 'sell', share: 25, symbol: 'PEPE' });
    const list = async (lang: 'en' | 'ko', share?: number) => (store.update(7, (u) => (u.putOff!.share = share)), engine.setLang(7, lang), (await engine.onText(7, lang === 'en' ? 'alerts' : '알림'))[0]!.text.match(/(?:put off|미뤄 둔 주문): (.*)/)![1]);
    expect([await list('en', 25), await list('en', 50), await list('en', 100), await list('en')]).toEqual(['sell 25% of your PEPE', 'sell half of your PEPE', 'sell all of your PEPE', 'sell PEPE']);
    expect([await list('ko', 25), await list('ko', 50), await list('ko', 100), await list('ko')]).toEqual(['PEPE 25% 판매', 'PEPE 절반 판매', 'PEPE 전부 판매', 'PEPE 판매']);
    engine.setLang(7, 'en');
    store.update(7, (u) => (u.putOff!.symbol = 'GONE'));
    tick(2 * 3600_000);
    const [back] = await round(engine);
    expect(back.reply.text).toContain('You are better hidden now');
    expect(back.reply.text).not.toContain('put off');
    expect(back.reply.buttons!.flat().map((b) => b.text)).not.toContain('Open the order I put off');
    // With pretend money nothing is put off: there a week goes by at one press.
    await engine.onButton(7, 'unwait');
    await engine.onText(7, 'practice');
    const [{ card }] = await engine.onText(7, 'buy 10 pepe');
    await engine.onButton(7, `wait:${card}`);
    expect([store.user(7).putOff, store.order(card!)!.practice, store.order(card!)!.status === 'cancelled']).toEqual([undefined, true, false]);
  });

  it('says on the card of an order how easily a stranger could tie it to the person, and what would be better', async () => {
    const others = counter(() => at(), Date.UTC(2026, 11, 21, 3), 4);
    const { store, engine, phone, played, look, open, tick, at } = liveEngine({ crowd: others });
    await open(['USDT', 100]);
    tick(4 * 60_000);
    const soon = await engine.onText(7, 'buy 30 pepe');
    expect(text(soon)).toMatch(/👁️ <b>Easy to link to you\.<\/b> Only if your money came from an ordinary address\. The money went in only 4 minutes ago\.$/);
    expect(soon[0].buttons!.flat().map((b) => b.text)).toEqual(['Approve in the app', 'Alert me when better hidden', 'Cancel']);
    // Waiting takes the place of the order.
    const wait = await engine.onButton(7, soon[0].buttons![1][0].data!);
    expect([text(wait), wait[0].edit]).toEqual([expect.stringContaining('I will tell you'), true]);
    expect(store.order(orderIn(soon))!.status).toBe('cancelled');
    expect(store.user(7).waitForCrowd).toBe(true);
    // Who has asked for that already is not offered it again.
    const now = await engine.onText(7, 'buy 30 pepe');
    expect(now[0].buttons!.flat().map((b) => b.text)).toEqual(['Approve in the app', 'Cancel']);
    phone.send(orderIn(now), { brings: 3_123_456 });

    // Many hours and many others later it is hidden. Who has put something in within the same two minutes may have been oneself.
    played.trade(...phone.trade(orderIn(now)));
    await look();
    tick(20 * 3600_000);
    expect(text(await engine.onText(7, 'buy 30 pepe'))).toMatch(/👁️ <b>Hard to link to you\.<\/b> Since the money went in, 79 other users have put in this much\.$/);
    // Not for a sale of all of it: that number stands in the record of a purchase that is easy to tie to the deposit.
    const all = await engine.onText(7, 'sell all my pepe');
    expect(text(all)).toMatch(/👁️ <b>Easy to link to you\.<\/b> Only if your money came from an ordinary address\. Exactly as much as you bought\.$/);
    expect(all[0].buttons!.flat().map((b) => b.text)).toEqual(['Approve in the app', 'Sell nearly all instead', 'Cancel']);
    const [most] = await engine.onButton(7, all[0].buttons![1][0].data!);
    expect(most.text).toContain('Sell 96% of your Pepe (PEPE)</b>\n\n🐸 3,000,000 PEPE (rounded)\n');
    expect(most.text).toMatch(/👁️ <b>It can be narrowed down to a few people\.<\/b> .*About as much as you bought\.$/);
    expect(store.order(orderIn(all))!.status).toBe('cancelled');
    expect(store.order(most.card!)).toMatchObject({ status: 'pending', sellAmount: '3000000' });
    for (const share of ['half', '25%', '75%', '97%']) expect(text(await engine.onText(7, `sell ${share} pepe`)), share).toContain('👁️ <b>It can be narrowed down to a few people.</b>');
  });

  it('knows on that card what is the person’s own of all that lies in AnomaPay, also of a step the chain has not shown yet', async () => {
    let lies = 1840 + 3000;
    // Somebody puts 1,000 USDT in, and somebody takes 1,000 out, one after the other.
    const others = counter(() => at(), Date.UTC(2026, 11, 21, 3), 4);
    const { store, engine, phone, open, tick, at } = liveEngine({ crowd: { get marks() { return others.marks.map((m, i, all) => ({ ...m, there: { USDT: lies - 1000 * ((all.length - 1 - i) % 2), PEPE: 0 } })); } } });
    await open(['USDT', 3000]);
    for (const rule of ['maxPerTrade', 'maxPerDay'] as const) engine.setRule(7, rule, null);
    tick(5 * 86_400_000);
    // A list that has forgotten where most of the money came from does not matter: the bot goes by the balance.
    store.update(7, (u) => (u.trail![0].got!.amount = 50));
    const last = async (words: string) => text(await engine.onText(7, words)).split('👁️ ')[1];
    expect(await last('buy 2000 pepe')).toBe('<b>Easy to link to you.</b> Only if your money came from an ordinary address. No other user has put in this much since the money went in.');
    store.update(7, (u) => (u.trail![0].got!.amount = 3000));
    expect(await last('buy 2000 pepe')).toBe('<b>Easy to link to you.</b> Only if your money came from an ordinary address. All other users together have less USDT than this in AnomaPay.');
    expect(await last('buy 100 pepe')).toMatch(/^<b>Hard to link to you\.<\/b> Since the money went in, \d+ other users have put in this much\.$/);
    // 1,000 of it are gone, says the phone. The count knows that already, and the last reading of the account does not.
    const order = orderIn(await engine.onText(7, 'buy 1000 pepe'));
    phone.send(order, { fee: 0 });
    lies -= 1000;
    phone.say(order, { state: 'done' });
    expect(store.user(7).cash).toBe(3000);
    expect(text(await engine.onText(7, 'eye'))).toContain('At most 1 other person can have had that much USDT in AnomaPay.');
  });

  it('waits on while nobody can count', async () => {
    const { store, engine, open, tick } = liveEngine({ crowd: { marks: undefined } });
    await open(['USDT', 100]);
    expect(text(await engine.onButton(7, 'wait'))).not.toMatch(/24 hours/);
    for (let day = 0; day < 10; day++) {
      tick(86_400_000);
      expect(await round(engine)).toEqual([]);
    }
    expect(store.user(7).waitForCrowd).toBe(true);
  });

  it('tells whoever waits, however much came in and however much is to be traded, and says where waiting is not enough', async () => {
    // Twice a day somebody else puts in 100 USDT.
    for (const [put, wanted] of [[100, 30], [100, 90], [100, 95], [50, 47], [5, undefined], [8, undefined], [10, undefined], [10.5, undefined], [11, undefined], [200, 100]] as const) {
      const others = counter(() => at(), Date.UTC(2026, 11, 1, 3), 1 / 12, 100);
      const { store, engine, open, tick, at } = liveEngine({ crowd: others, random: () => 0 });
      await open(['USDT', put]);
      tick(4 * 60_000);
      if (wanted) await engine.onButton(7, `wait:${orderIn(await engine.onText(7, `buy ${wanted} pepe`))}`);
      else await engine.onButton(7, 'wait');
      const what = `${wanted ?? 'the smallest'} of ${put} USDT`;
      expect(store.user(7).waitForCrowd, what).toBe(true);
      let told: Awaited<ReturnType<typeof round>> = [];
      for (let half = 0; half < 6 && !told.length; half++) {
        tick(12 * 3600_000);
        told = await round(engine);
      }
      // About as much as came in: that stays a hint, so there is no point in waiting any longer.
      const hint = wanted !== undefined && wanted / put >= 0.9;
      expect([told.length, told[0]?.reply.text.includes('and that stays a hint however long you wait. A smaller amount hides better.'), told[0]?.reply.buttons!.flat().some((b) => b.data === 'wait:on')], what).toEqual([1, hint, !hint]);
      if (!hint) expect(told[0]!.reply.text, what).toMatch(/It should be hard to tell in about \d days?\./);
    }
  });

  it('reads the last trade from a public node only when asked to, and searches it for the person’s own address', async () => {
    const asked: string[][] = [];
    let answer: 'clean' | 'found' | 'silent' = 'clean';
    const { engine, phone, account, open, tick } = liveEngine({
      lookUp: async (hash, mine) => {
        asked.push([hash, ...mine]);
        if (answer === 'silent') throw new Error('no node answered');
        return answer === 'found';
      },
    });
    await open(['USDT', 100]);
    const buttons = (r: Reply[]) => r[0].buttons!.flat().map((b) => b.url ?? b.webApp ?? b.data);
    // Nothing was traded yet, so there is no record to look at.
    expect(buttons(await engine.onText(7, 'stranger'))).toEqual(['wait', 'https://example.test/?screen=eye', 'menu']);
    expect(await engine.search(7)).toBeUndefined();
    tick(90_000);
    const hash = `0x${'ab'.repeat(32)}`;
    const id = orderIn(await engine.onText(7, 'buy 10 pepe'));
    phone.take(id);
    phone.say(id, { state: 'done', hash });
    const eye = await engine.onText(7, 'stranger');
    expect(text(eye)).toContain('<b>A stranger could easily link your last trade to you.</b>\nIt came only 2 minutes after the money went in.');
    expect(buttons(eye)).toEqual(['wait', 'search', 'https://example.test/?screen=eye', 'menu']);
    expect(asked).toEqual([]);

    const clean = await engine.onButton(7, 'search');
    expect(text(clean)).toContain('Your address is not in this record</b>');
    expect(buttons(clean)).toEqual([`https://bscscan.com/tx/${hash}`, 'eye']);
    expect(asked).toEqual([[hash, account.depositAddress]]);
    expect(await engine.search(7)).toEqual({ hash, found: false });
    answer = 'found';
    // That must never happen, so it does not only say what it found, but what to do now.
    expect(text(await engine.onButton(7, 'search'))).toMatch(/Your address is in this record<\/b>\n\nThat should never happen: [^\n]* Please stop trading here and tell us:\ngithub\.com\/[^\n]*\/SECURITY\.md\n/);
    answer = 'silent';
    const silent = await engine.onButton(7, 'search');
    expect(text(silent)).toContain('No public server has answered.');
    expect(buttons(silent)).toEqual(['search', 'eye']);
  });
});

describe('steps that the phone makes on its own screens', () => {
  beforeAll(() => initSdkNode());
  const buy = { id: '1', ago: 0, paid: { symbol: 'USDT', amount: 10 }, got: { symbol: 'PEPE', amount: 1_063_000 }, leaves: 10.05 };

  it('are told once the chain shows them if the screen was closed, and count against the daily limit', async () => {
    const { store, engine, played, look, open, tick } = liveEngine();
    await open(['USDT', 100]);
    engine.onStep(7, { ...buy, state: 'going' });
    expect(bought(store.user(7))).toBe(10);
    tick(50_000);
    const hash = played.trade(['USDT', 10], ['PEPE', 1_063_000], 0.05);
    // The phone is about to say itself how it ended.
    tick(5_000);
    expect(await look()).toEqual([]);
    tick(11_000);
    const said = text(await look());
    expect(said).toContain(receipt('purchase', '10 USDT', '1,063,000 PEPE'));
    expect(said).not.toContain('not through me');
    // The phone's word comes after all. There is nothing new in it.
    engine.onStep(7, { ...buy, state: 'done', hash });
    expect(await look()).toEqual([]);
    expect(store.user(7).trail).toHaveLength(2);
    expect(store.user(7).trail![1]).toMatchObject({ kind: 'trade', hash, paid: { amount: 10 } });
    expect(bought(store.user(7))).toBe(10);
    expect(engine.totals().trades).toBe(1);
  });

  it('are not told in the chat when the phone has shown how they ended', async () => {
    const { store, engine, played, look, open, tick } = liveEngine();
    await open(['USDT', 100]);
    engine.onStep(7, { ...buy, state: 'going' });
    tick(50_000);
    const hash = played.trade(['USDT', 10], ['PEPE', 1_063_000], 0.05);
    engine.onStep(7, { ...buy, state: 'done', hash });
    // Known at once, even before the account is read again.
    expect(text(await engine.onText(7, 'stranger'))).toContain('10 USDT');
    tick(30_000);
    expect(await look()).toEqual([]);
    expect(store.user(7).trail).toHaveLength(2);
  });

  it('say what a stranger sees of a payment: the address it went to, or nothing', async () => {
    const { engine, played, look, open, tick } = liveEngine();
    await open(['USDT', 100]);
    engine.onStep(7, { id: '1', ago: 0, state: 'going', paid: { symbol: 'USDT', amount: 5 }, leaves: 5.05, open: true });
    engine.onStep(7, { id: '2', ago: 0, state: 'going', paid: { symbol: 'USDT', amount: 7 }, leaves: 7.05, open: false });
    tick(60_000);
    played.pay('USDT', 5, 0.05);
    played.pay('USDT', 7, 0.05);
    tick(20_000);
    const [first, second] = await look();
    expect(text([first])).toMatch(/Your payment went through<\/b>\n5 USDT\n[^]*the amount and the address it went to\. No record says that it came from you, but if the amount matches a deposit or a sale of yours, they can guess\./);
    expect(text([second])).toMatch(/Your payment went through<\/b>\n7 USDT\n[^]*cannot see who paid whom/);
  });

  it('are still known after many payments that have come in at once', async () => {
    const { store, engine, played, look, open, tick } = liveEngine();
    await open(['USDT', 100]);
    engine.onStep(7, { id: '2', ago: 0, state: 'going', paid: { symbol: 'USDT', amount: 5 }, leaves: 5.05, open: true });
    engine.onStep(7, { ...buy, state: 'going' });
    tick(30_000);
    for (let i = 0; i < 25; i++) played.receive('USDT', 1);
    played.pay('USDT', 5, 0.05);
    tick(3 * 60_000);
    const said = text(await look());
    expect(said).toContain('Your payment went through');
    expect(said).not.toContain('Did you send this money?');
    expect(store.user(7).going).toHaveLength(20);
    // The purchase comes to nothing. What it had taken of today’s limit is free again.
    expect(bought(store.user(7))).toBe(10);
    engine.onStep(7, { ...buy, state: 'failed' });
    expect(bought(store.user(7))).toBe(0);
  });

  it('name what is missing when a payment or a deposit never shows up', async () => {
    const { engine, look, open, tick } = liveEngine();
    await open(['USDT', 100]);
    engine.onStep(7, { id: '1', ago: 0, state: 'going', paid: { symbol: 'USDT', amount: 5 }, open: true });
    engine.onStep(7, { id: '2', ago: 0, state: 'going', got: { symbol: 'USDT', amount: 20 } });
    tick(11 * 60_000);
    const said = text(await look());
    expect(said).toMatch(/No sign of it after 10 minutes<\/b>\nSending 5 USDT\n[^]*No sign of it after 10 minutes<\/b>\nMoving 20 USDT into your hidden account\n/);
    // Only a payment has no time limit: whoever took it for not done, as they may a deposit, would perhaps pay twice.
    const [payment, deposit] = said.split('Moving 20 USDT');
    expect([/can still go out late/, /I treat it as not done/].map((one) => [one.test(payment), one.test(deposit)])).toEqual([[true, false], [false, true]]);
    expect(await look()).toEqual([]);
  });

  it('are left alone when they are nonsense', async () => {
    const { store, engine, open } = liveEngine();
    await open(['USDT', 100]);
    engine.onStep(7, { id: '1', ago: 0, state: 'going' });
    // And from somebody without an account.
    engine.onStep(8, { ...buy, state: 'going' });
    expect(store.user(7).going?.length ?? 0).toBe(1);
    expect(store.user(8).going).toBeUndefined();
  });
});

describe('steps that nobody has announced', () => {
  beforeAll(() => initSdkNode());

  it('a trade made with the account elsewhere is told as such after a moment, and counted', async () => {
    const { store, engine, played, look, open, tick } = liveEngine();
    await open(['USDT', 100]);
    played.trade(['USDT', 10], ['PEPE', 1_063_000], 0.05);
    // The phone may only be late with its word.
    expect(await look()).toEqual([]);
    tick(60_000);
    expect(await look()).toEqual([]);
    tick(61_000);
    const said = text(await look());
    expect(said).toContain(elsewhere('purchase', '10.05 USDT', '1,063,000 PEPE'));
    expect(said).toContain('not through me');
    expect(said).not.toMatch(/What others see|█/);
    expect(bought(store.user(7))).toBeCloseTo(10.05, 9);
    expect(engine.totals().trades).toBe(1);
    // The phone claims it afterwards: then what was paid is known without the fee.
    engine.onStep(7, { id: '1', ago: 121_000, state: 'done', paid: { symbol: 'USDT', amount: 10 }, got: { symbol: 'PEPE', amount: 1_063_000 }, leaves: 10.05 });
    expect(store.user(7).trail).toHaveLength(2);
    expect(store.user(7).trail![1].paid!.amount).toBe(10);
    expect(engine.totals().trades).toBe(1);
    expect(await look()).toEqual([]);
  });

  it('money that leaves without a word from the phone is a warning', async () => {
    const { played, look, open, tick } = liveEngine();
    await open(['USDT', 100]);
    played.pay('USDT', 40);
    tick(121_000);
    const [said, ...more] = await look();
    expect(more).toEqual([]);
    expect(text([said])).toContain('Did you send this money?</b>\n\n40 USDT left your hidden account');
    expect(said.text).toContain('If not, somebody else knows your 24 words.');
    expect(said.buttons![0][0].webApp).toBe('https://example.test/');
  });

  it('what was done while the bot was off is asked about as well, but it says that it could not know, and raises no alarm', async () => {
    const { store, played, look, open, tick, at } = liveEngine();
    await open(['USDT', 100], ['FLOKI', 90_000]);
    const from = at();
    const off = vi.spyOn(store, 'wasOff').mockImplementation((t) => t >= from && t < from + 3600_000);
    played.trade(['USDT', 10], ['PEPE', 1_063_000], 0.05);
    tick(121_000);
    const [bought] = await look();
    expect(text([bought])).toContain('A purchase was made while I was off. Was that you?</b>\n10.05 USDT → 1,063,000 PEPE (fee included)\n\nI was not running at that time, so the app could not tell me about it.');
    played.trade(['PEPE', 1_063_000], ['FLOKI', 5_000]);
    tick(121_000);
    expect(text(await look())).toContain('Coins were swapped while I was off. Was that you?</b>');
    played.pay('USDT', 40);
    tick(121_000);
    const [sent] = await look();
    expect(text([sent])).toMatch(/^❓ <b>Money was sent while I was off\. Was that you\?<\/b>\n\n40 USDT left your hidden account, and the app could not tell me about it\./);
    // Whoever it was not still reads what to do, and can say so.
    expect(sent.text).toContain('If not, somebody else knows your 24 words.');
    for (const r of [bought, sent]) expect([r.quiet, r.buttons!.flat().length > 1]).toEqual([false, true]);
    for (const t of [bought.text, sent.text]) expect(t).not.toContain('did not tell me');
    // After that it is there again, and what it does not know is an alarm.
    tick(3600_000);
    played.pay('USDT', 5);
    tick(121_000);
    expect(text(await look())).toMatch(/^⚠️ <b>Did you send this money\?/);
    expect(off).toHaveBeenCalled();
  });

  it('a coin that somebody sends is told at once, and one coin turned into another too', async () => {
    const { played, look, open, tick } = liveEngine();
    await open(['USDT', 100]);
    played.receive('PEPE', 1_000_000);
    expect(text(await look())).toContain('A coin has arrived</b>\n1,000,000 PEPE\n');
    played.trade(['PEPE', 1_000_000], ['FLOKI', 90_000]);
    tick(121_000);
    expect(text(await look())).toContain('Coins were swapped. Was that you?</b>\n1,000,000 PEPE → 90,000 FLOKI (fee included)\n');
  });

  it('a trade that is only half to be read yet is not taken for a payment', async () => {
    const { engine, look, open, played, tick } = liveEngine();
    await open(['USDT', 100]);
    const hash = played.trade(['USDT', 10], ['PEPE', 1_063_000], 0.05);
    const [seen, steps] = played.look();
    // The indexer shows the spent record as gone before it lists what the trade gave.
    const { PEPE: _, ...cashOnly } = seen;
    const half = steps.map((s) => (s.hash === hash ? { ...s, kind: 'out' as const, got: undefined } : s));
    expect(await engine.onBalances(7, cashOnly, half)).toEqual([]);
    tick(121_000);
    const said = text(await look());
    expect(said).toContain('A purchase was made. Was that you?');
    expect(said).not.toContain('left your hidden account');
  });

  it('that nobody could read yet is not called empty, and nothing is said of what others see', async () => {
    const { store, engine, played, look, account } = liveEngine();
    engine.onAccount(7, account);
    played.receive('USDT', 50);
    const unread = async () => [
      ...(await Promise.all(['buy:c:PEPE', 'sell', 'sell:c:PEPE', 'eye', 'bal'].map((data) => engine.onButton(7, data)))),
      ...(await Promise.all(['buy 10 pepe', 'sell half pepe'].map((typed) => engine.onText(7, typed)))),
    ];
    for (const said of await unread()) expect(text(said)).toBe('I have not been able to read your balance yet. Please try again in a moment.');
    const again = (r: Reply[]) => r[0].buttons![0][0].data;
    expect(again(await engine.onText(7, 'sell half pepe'))).toBe('sell:f:PEPE:50:r');
    expect(again(await engine.onText(7, 'buy 10 pepe'))).toBe('buy:a:PEPE:10:r');
    await look();
    expect(store.user(7).syncedAt).toBeGreaterThan(0);
    for (const said of await unread()) expect(text(said)).not.toContain('I have not been able to read');
    // Whoever has no account has nothing that could be read.
    engine.see(8, 'en');
    for (const data of ['eye', 'bal', 'buy:c:PEPE', 'sell']) expect(text(await engine.onButton(8, data)), data).not.toContain('I have not been able to read');
  });

  it('whatever was done before the bot looked after the account is taken over without a word', async () => {
    const { store, played, look, open, tick } = liveEngine();
    played.receive('USDT', 100);
    tick(60_000);
    played.trade(['USDT', 30], ['PEPE', 3_000_000], 0.05);
    tick(3600_000);
    expect(await open()).toEqual([]);
    expect(store.user(7).trail).toHaveLength(2);
    expect(bought(store.user(7))).toBe(0);
    expect(store.user(7).positions[0].cost).toBeCloseTo(30.05, 9);
    expect(await look()).toEqual([]);
  });
});

describe('the watcher: view-only keys in, notices out', () => {
  beforeAll(() => initSdkNode());

  /** `lies`: what lies at the ordinary deposit address. */
  function setup(lies = 0n) {
    const { store, sealer, engine, account, at, tick } = liveEngine();
    engine.onAccount(7, account);
    const calls = { addKeys: [] as string[][], records: 0, deposits: [] as Array<{ owners: string[]; token: string }> };
    /** What the node says of the deposit addresses, and as of when. */
    const node = { lies: (_owner: string) => lies, at: 1_000_000, down: false };
    // What the stand-in indexer says: whether it has caught up, and how many records it lists.
    const said = { synced: true, growing: false, statusDown: false, refuses: 401 };
    const indexer = {
      addKeys: async (pub: string, priv: string) => void calls.addKeys.push([pub, priv]),
      // Like the real one: a key it was never given gets 401.
      records: async () => {
        if (calls.addKeys.length === 0) throw new ApiError(`GET /tags failed: ${said.refuses}`, said.refuses, null);
        return calls.records++, said.growing && calls.records % 2 === 0 ? [{ chainId: 1 }] : [];
      },
      syncStatus: async () => {
        if (said.statusDown) throw new ApiError('GET /sync-status failed: 503', 503, null);
        return [{ chain_id: 56, synced: said.synced, delay: 0 }];
      },
      spent: async () => [],
    } as unknown as AnomaPayIndexer;
    const sent: Reply[] = [];
    const log: string[] = [];
    const trouble: string[] = [];
    const watcher = new Watcher({
      store,
      sealer,
      engine,
      chain,
      indexer,
      // A chat that takes everything at once.
      post: { tell: (_user, replies) => void sent.push(...replies), say: (words) => words.forEach((w) => (sent.push(w.reply), w.told())) },
      readDeposits: async (owners, token, isNews) => {
        calls.deposits.push({ owners, token });
        if (node.down) throw new Error('HTTP request failed.');
        node.at += 30_000;
        if (!isNews!(node.at)) throw new Error('Every node is behind');
        return { at: node.at, balances: owners.map(node.lies) };
      },
      onTrouble: (what) => void trouble.push(what),
      log: (line) => void log.push(line),
      now: at,
    });
    return { store, sealer, engine, account, watcher, calls, sent, said, node, log, trouble, now: at, wait: tick };
  }

  it('hands the indexer a key it does not know, once, reads the account, and tells of a waiting deposit once', async () => {
    const { store, account, watcher, calls, sent } = setup(toUnits('5', 18));
    expect(await watcher.tick()).toEqual({ read: 1, unread: 0 });
    await watcher.tick();
    expect(calls.deposits).toEqual([]);
    expect([await watcher.lookAtDeposits(), await watcher.lookAtDeposits()]).toEqual([true, true]);
    expect(calls.addKeys).toHaveLength(1);
    expect(calls.addKeys[0][0]).toMatch(/^0x[0-9a-f]{66}$/);
    expect(calls.addKeys[0][1]).toBe(account.viewKeys.discoveryPrivateKey);
    // Each reading asks for the records twice: before and after, to see that nothing moved meanwhile.
    expect(calls.records).toBe(4);
    expect(store.user(7).syncedAt).toBeGreaterThan(0);
    expect(calls.deposits[0]).toEqual({ owners: [account.depositAddress], token: '0x55d398326f99059ff775485246999027b3197955' });
    expect(sent.filter((r) => ARRIVED.exec(text([r]))?.[1] === '5')).toHaveLength(1);
  });

  it('tells of money at an address that was in use before as well, and mixes nobody up', async () => {
    const { store, engine, account, watcher, calls, node, sent } = setup();
    const older = [`0x${'1'.repeat(40)}`, `0x${'2'.repeat(40)}`];
    engine.onAccount(7, { ...account, older });
    const other = accountFor().account;
    engine.onAccount(9, other);
    const lies: Record<string, string> = {};
    node.lies = (owner) => toUnits(lies[owner] ?? '0', 18);
    const told = () => sent.splice(0).flatMap((r) => ARRIVED.exec(text([r]))?.[1] ?? []);
    await watcher.lookAtDeposits();
    expect([calls.deposits.at(-1)!.owners, told()]).toEqual([[account.depositAddress, ...older, other.depositAddress], []]);
    lies[older[1]!] = '5';
    await watcher.lookAtDeposits();
    await watcher.lookAtDeposits();
    expect([told(), store.user(9).waitingTold]).toEqual([['5'], '0.0000']);
    // More has come, to another one of them.
    lies[account.depositAddress] = '20';
    await watcher.lookAtDeposits();
    expect(told()).toEqual(['25']);
    // The addresses have changed while they were being read. What was found belongs to the old ones.
    lies[account.depositAddress] = '30';
    const third = `0x${'3'.repeat(40)}`;
    node.lies = (owner) => (owner === other.depositAddress && engine.onAccount(7, { ...account, depositAddress: third }), toUnits(lies[owner] ?? '0', 18));
    await watcher.lookAtDeposits();
    expect([told(), store.user(7).account!.depositAddress]).toEqual([[], third]);
    await watcher.lookAtDeposits();
    expect(told()).toEqual(['35']);
  });

  it('tells the phone what it has seen at the own addresses, so that the phone need not ask a node', async () => {
    const { store, engine, account, watcher, node, wait } = setup();
    const older = [`0x${'1'.repeat(40)}`];
    engine.onAccount(7, { ...account, older });
    const other = accountFor().account;
    engine.onAccount(9, other);
    const [mine, theirs] = [proofOf(account.viewKeys), proofOf(other.viewKeys)];
    const both = [account.depositAddress, ...older];
    // Which addresses are theirs is said to the phone that holds the account, and to nobody who has only their sign-in.
    expect([watcher.lyingAt(7, theirs), watcher.lyingAt(7, ''), watcher.lyingAt(9, mine), watcher.lyingAt(8, mine)]).toEqual([undefined, undefined, undefined, undefined]);
    // Nobody has looked yet.
    expect(watcher.lyingAt(7, mine)).toEqual({ known: both, seen: [], holding: [] });
    const lies: Record<string, string> = { [older[0]!]: '0.009', [other.depositAddress]: '3' };
    node.lies = (owner) => toUnits(lies[owner] ?? '0', 18);
    await watcher.lookAtDeposits();
    // Crumbs are not worth a word, and what is somebody else's is nobody's business.
    expect(watcher.lyingAt(7, mine)).toEqual({ known: both, seen: both, holding: [], ago: 0 });
    expect(watcher.lyingAt(9, theirs)).toEqual({ known: [other.depositAddress], seen: [other.depositAddress], holding: [other.depositAddress], ago: 0 });
    // Whoever has blocked the bot is not looked after, and their phone must not wait for it. The addresses are still theirs.
    store.update(9, (u) => (u.blocked = true));
    expect([watcher.lyingAt(9, theirs), watcher.addressesFor(9, theirs), watcher.addressesFor(9, mine)]).toEqual([undefined, [other.depositAddress], undefined]);
    store.update(9, (u) => (u.blocked = undefined));
    // A bot that stands still is found out by this.
    wait(70_000);
    expect(watcher.lyingAt(7, mine)!.ago).toBe(70_000);
    lies[older[0]!] = '0.01';
    await watcher.lookAtDeposits();
    expect(watcher.lyingAt(7, mine)).toEqual({ known: both, seen: both, holding: older, ago: 0 });
    // One address more since then: it was not looked at yet. And taken out, the bot knows none.
    engine.onAccount(7, { ...account, older: [...older, `0x${'2'.repeat(40)}`] });
    expect(watcher.lyingAt(7, mine)).toMatchObject({ known: [...both, `0x${'2'.repeat(40)}`], seen: both });
    store.update(7, (u) => (u.account = undefined));
    expect(watcher.lyingAt(7, mine)).toBeUndefined();
    await watcher.lookAtDeposits();
    engine.onAccount(7, account);
    expect(watcher.lyingAt(7, mine)).toEqual({ known: [account.depositAddress], seen: [], holding: [] });
  });

  it('goes on looking after an address from before when a phone that knows only one of them gives it the account again', () => {
    const { store, engine, account } = setup();
    const [first, second, third] = [account.depositAddress, `0x${'2'.repeat(40)}`, `0x${'3'.repeat(40)}`];
    engine.onAccount(7, { ...account, depositAddress: second, older: [first] });
    // Another phone has the account from its 24 words, and so far only the first address.
    engine.onAccount(7, account);
    expect([store.user(7).account!.depositAddress, store.user(7).account!.older]).toEqual([first, [second]]);
    engine.onAccount(7, { ...account, depositAddress: third, older: [first, second] });
    expect([store.user(7).account!.depositAddress, store.user(7).account!.older]).toEqual([third, [first, second]]);
    // Not without an end.
    for (let i = 10; i < 40; i++) engine.onAccount(7, { ...account, depositAddress: `0x${String(i).repeat(20)}` });
    expect([store.user(7).account!.older!.length, new Set(store.user(7).account!.older).size]).toEqual([20, 20]);
    // Another account has nothing of it.
    engine.onAccount(7, accountFor().account, { swap: true });
    expect(store.user(7).account!.older).toBeUndefined();
  });

  it('takes 404 for a key that is not known, too, and no trouble for one', async () => {
    for (const refuses of [401, 404]) {
      const { watcher, calls, said } = setup();
      said.refuses = refuses;
      expect(await watcher.tick(), `${refuses}`).toEqual({ read: 1, unread: 0 });
      expect(calls.addKeys, `${refuses}`).toHaveLength(1);
    }
    for (const refuses of [429, 451, 500, 503]) {
      const { watcher, calls, said } = setup();
      said.refuses = refuses;
      expect(await watcher.tick(), `${refuses}`).toEqual({ read: 0, unread: 1 });
      expect(calls.addKeys, `${refuses}`).toEqual([]);
    }
  });

  it('leaves the data file alone as long as an account does not change', async () => {
    const { store, watcher, wait } = setup();
    await watcher.tick();
    expect(store.user(7).extent).toEqual({ made: 0, used: 0 });
    const writes = vi.spyOn(store, 'update');
    wait(30_000);
    expect(await watcher.tick()).toEqual({ read: 1, unread: 0 });
    expect(writes).not.toHaveBeenCalled();
  });

  it('does not believe a reading server that has forgotten something, and says so if that lasts', async () => {
    const { store, account, engine, watcher, sent, wait } = setup();
    // The account as it was read last: 50 USDT, from four records of which two are used up.
    store.update(7, (u) => Object.assign(u, { cash: 50, syncedAt: 1, extent: { made: 4, used: 2 } }));
    watcher.here(7);
    // Now it says that there is nothing.
    expect(await watcher.tick()).toEqual({ read: 0, unread: 1 });
    expect(store.user(7)).toMatchObject({ cash: 50, syncedAt: 1 });
    wait(9 * 60_000);
    await watcher.tick();
    expect([watcher.short, watcher.answers]).toEqual([false, false]);
    wait(60_000);
    await watcher.tick();
    expect([watcher.short, watcher.answers]).toEqual([true, false]);
    // Somebody comes whose account has never had anything in it. That it reads as empty proves nothing.
    engine.onAccount(9, accountFor().account);
    watcher.here(9);
    expect(await watcher.tick()).toEqual({ read: 1, unread: 1 });
    expect(watcher.answers).toBe(false);
    // Whoever blocks the bot is not read any more. What was missing of theirs then says nothing about now, however long they stay away.
    store.update(7, (u) => (u.blocked = true));
    expect(await watcher.tick()).toEqual({ read: 1, unread: 0 });
    expect([watcher.answers, watcher.short]).toEqual([true, false]);
    wait(10 * 60_000);
    expect(watcher.short).toBe(false);
    store.update(7, (u) => (u.blocked = undefined));
    watcher.here(7);
    await watcher.tick();
    expect(watcher.answers).toBe(false);
    // Once it answers again, those that are still short have their ten minutes to catch up.
    vi.spyOn(watcher, 'syncUser').mockImplementationOnce(async () => (Object.assign(watcher, { proof: true }), true));
    await watcher.tick();
    expect([watcher.answers, watcher.short]).toEqual([true, false]);
    wait(10 * 60_000 - 1);
    watcher.here(7);
    await watcher.syncUser(7);
    wait(1);
    // Nobody has looked at it again after these ten minutes. So nobody knows whether anything is still missing.
    expect(watcher.short).toBe(false);
    await watcher.tick();
    expect([watcher.short, watcher.answers]).toEqual([true, false]);
    store.remove(9);
    // However long it lasts, an account that had all this does not have nothing.
    wait(3 * 86_400_000);
    watcher.here(7);
    expect(await watcher.tick()).toEqual({ read: 0, unread: 1 });
    expect(store.user(7)).toMatchObject({ cash: 50, extent: { made: 4, used: 2 } });
    // Where there was only a first deposit, its block may have been replaced. After a day that is taken for the truth. Nobody is told of anything that came or went.
    store.update(7, (u) => (u.extent = { made: 1, used: 0 }));
    expect(await watcher.tick()).toEqual({ read: 0, unread: 1 });
    wait(86_400_000);
    watcher.here(7);
    expect(await watcher.tick()).toEqual({ read: 1, unread: 0 });
    expect(store.user(7)).toMatchObject({ cash: 0, extent: { made: 0, used: 0 } });
    expect([sent, watcher.short, watcher.answers]).toEqual([[], false, true]);
    // When several accounts show less at the same time, it is the server, and a day is not enough.
    const other = accountFor();
    engine.onAccount(8, other.account);
    for (const id of [7, 8]) store.update(id, (u) => (u.extent = { made: 1, used: 0 }));
    for (const days of [0, 1, 5]) {
      wait(days * 86_400_000);
      for (const id of [7, 8]) watcher.here(id);
      expect(await watcher.tick(), `${days}`).toEqual({ read: 0, unread: 2 });
    }
    // One of them has blocked the bot. So there is only one left.
    store.update(8, (u) => (u.blocked = true));
    expect(await watcher.tick()).toEqual({ read: 1, unread: 0 });
    // Another account has nothing to do with what was read of this one.
    store.dropAccount(8);
    store.update(7, (u) => (u.extent = { made: 4, used: 2 }));
    engine.onAccount(7, accountFor().account, { swap: true });
    expect(store.user(7).extent).toBeUndefined();
    expect(await watcher.tick()).toEqual({ read: 1, unread: 0 });
    expect(account.payAddress).not.toBe(store.user(7).account!.payAddress);
  });

  it('reads every account closely for ten minutes after a start, and then that of whoever is here', async () => {
    const { store, engine, watcher, wait } = setup();
    for (const id of [8, 9, 21, 22, 23]) engine.onAccount(id, accountFor().account);
    expect(store.users()).toHaveLength(6);
    const read = async () => (await watcher.tick()).read;
    for (let i = 0; i < 19; i++, wait(30_000)) expect(await read(), `${i}`).toBe(6);
    wait(60_000);
    // Each of the others comes up once in ten rounds.
    const quiet = [];
    for (let i = 0; i < 10; i++, wait(30_000)) quiet.push(await read());
    expect(quiet.reduce((a, b) => a + b)).toBe(6);
    watcher.here(9);
    const again = [];
    for (let i = 0; i < 10; i++, wait(30_000)) again.push(await read());
    expect(again.reduce((a, b) => a + b)).toBe(15);
    // For two hours. After that this one waits for its turn again like the others.
    wait(2 * 3600_000 - 10 * 30_000 - 1);
    expect([await read(), await read()].map((n) => n > 0)).toEqual([true, true]);
    wait(1);
    const late = [];
    for (let i = 0; i < 10; i++, wait(30_000)) late.push(await read());
    expect(late.reduce((a, b) => a + b)).toBe(6);
  });

  it('reads an account again in every round when no settled picture of it was to be had, for ten minutes at most', async () => {
    const { watcher, said, wait } = setup();
    await watcher.tick();
    wait(3600_000);
    /** 1 for each of the next rounds in which the account is read. */
    const rounds = async (n: number) => {
      const seen = [];
      for (let i = 0; i < n; i++, wait(30_000)) seen.push(Object.values(await watcher.tick()).reduce((a, b) => a + b));
      return seen.join('');
    };
    // It lies still, so that is one round out of ten.
    expect(await rounds(20)).toMatch(/^0*10{9}10*$/);
    said.synced = false;
    expect(await rounds(50)).toMatch(/^0*1{21}0{9}10{9}10*$/);
    // Once it is settled it waits for its turn like the others. The next time everything begins anew.
    said.synced = true;
    expect(await rounds(20)).toMatch(/^0*10{9}10*$/);
    said.synced = false;
    expect(await rounds(40)).toMatch(/^0*1{21}0{9}10*$/);
  });

  it('does not take a round in which nobody was read for a server that answers', async () => {
    const { watcher, said, wait } = setup();
    expect([await watcher.tick(), watcher.answers]).toEqual([{ read: 1, unread: 0 }, true]);
    // The account lies still, so it is read in one round out of ten. And then the server is gone.
    wait(3600_000);
    said.statusDown = true;
    const seen: string[] = [];
    for (let i = 0; i < 40; i++, wait(30_000)) {
      const { read, unread } = await watcher.tick();
      seen.push(`${read + unread} ${watcher.answers}`);
    }
    const from = seen.indexOf('1 false');
    expect(from).toBeLessThan(10);
    expect(new Set(seen.slice(from))).toEqual(new Set(['1 false', '0 false']));
    said.statusDown = false;
    for (let i = 0; i < 10; i++, wait(30_000)) await watcher.tick();
    expect(watcher.answers).toBe(true);
  });

  it('writes into the log once an hour that accounts cannot be read, and not for each of them in every round', async () => {
    const { engine, watcher, said, log, wait } = setup();
    engine.onAccount(8, accountFor().account);
    said.refuses = 503;
    for (let i = 0; i < 10; i++, wait(30_000)) expect(await watcher.tick()).toEqual({ read: 0, unread: 2 });
    expect(log).toEqual(['2 accounts not read: GET /tags failed: 503']);
    // What is tried again after somebody pressed something says nothing of its own.
    vi.useFakeTimers();
    watcher.soon(7);
    await vi.advanceTimersByTimeAsync(60_000);
    vi.useRealTimers();
    expect(log).toHaveLength(1);
    wait(3600_000);
    watcher.here(7);
    await watcher.tick();
    expect(log).toHaveLength(2);
  });

  it('asks for everybody\'s deposit address in the same question, whoever is here', async () => {
    const { store, engine, watcher, calls, node, sent } = setup();
    const others = [8, 9, 21].map((id) => {
      const other = accountFor().account;
      engine.onAccount(id, other);
      return other.depositAddress;
    });
    const mine = store.user(7).account!.depositAddress;
    // Somebody comes and trades. The public node sees nothing of it: neither whom, nor when.
    for (let i = 0; i < 5; i++) {
      if (i === 2) {
        watcher.here(8);
        watcher.soon(8);
      }
      await watcher.tick();
      await watcher.lookAtDeposits();
    }
    expect(calls.deposits.map((q) => q.owners)).toEqual(Array(5).fill([mine, ...others]));
    // Whoever has gone is no longer asked for, and their address says nothing to anybody any more.
    store.update(9, (u) => (u.blocked = true));
    store.remove(21);
    node.lies = (owner) => toUnits(owner === mine ? '5' : '6', 18);
    await watcher.lookAtDeposits();
    expect(calls.deposits.at(-1)!.owners).toEqual([mine, others[0]]);
    expect(sent.map((r) => ARRIVED.exec(text([r]))?.[1])).toEqual(['5', '6']);
    // Nobody left: nothing to ask, and nothing is wrong.
    store.remove(7);
    store.remove(8);
    expect([await watcher.lookAtDeposits(), calls.deposits.length]).toEqual([true, 6]);
  });

  it('tells of waiting money once, also when a node is behind, and not while it is being moved in', async () => {
    const { store, engine, watcher, node, sent, now } = setup(toUnits('20', 18));
    const told = async (amount: string, at?: number) => {
      node.lies = () => toUnits(amount, 18);
      if (at !== undefined) node.at = at - 30_000;
      const seen = await watcher.lookAtDeposits();
      return [seen, sent.splice(0).map((r) => ARRIVED.exec(text([r]))?.[1])];
    };
    expect(await told('20')).toEqual([true, ['20']]);
    expect(await told('20')).toEqual([true, []]);
    expect(await told('0')).toEqual([true, []]);
    // A node that has not caught up yet still shows it. That is not the same money once more.
    const last = node.at;
    expect(await told('20', last - 60_000)).toEqual([false, []]);
    expect(await told('20', last)).toEqual([false, []]);
    expect(await told('20', last + 1000)).toEqual([true, ['20']]);
    // One that lies about the time does not silence all others for good.
    expect(await told('0', last + 10 ** 12)).toEqual([true, []]);
    expect(await told('20', last + 60_000)).toEqual([true, ['20']]);

    // On the phone the person has pressed "Move it in" a moment ago, before the chat had said anything.
    expect(await told('0')).toEqual([true, []]);
    const step = { id: 'in-1', ago: 0, got: { symbol: 'USDT', amount: 50 } };
    await engine.onStep(7, { ...step, state: 'going' });
    sent.length = 0;
    expect(await told('50')).toEqual([true, []]);
    // It came to nothing, so the money still lies there, and that is worth a word.
    await engine.onStep(7, { ...step, state: 'failed' });
    const later = () => store.update(7, (u) => u.going!.forEach((g) => (g.since -= 61_000)));
    later();
    expect(await told('50')).toEqual([true, ['50']]);
    // The second try goes through, and just as much arrives before anybody has looked at the empty address.
    await engine.onStep(7, { ...step, id: 'in-2', state: 'done', hash: `0x${'2'.repeat(64)}` });
    await engine.onBalances(7, { USDT: 50 }, [{ kind: 'in', at: Date.UTC(2026, 11, 22, 3), got: { symbol: 'USDT', amount: 50 }, hash: `0x${'2'.repeat(64)}` }]);
    sent.length = 0;
    expect(await told('50')).toEqual([true, []]);
    later();
    expect(await told('50')).toEqual([true, ['50']]);
    // A trade does not make it news again, and neither does money that somebody sends to the hidden account.
    const [two, four] = [`0x${'3'.repeat(64)}`, `0x${'4'.repeat(64)}`];
    const past = [{ kind: 'in' as const, at: now(), got: { symbol: 'USDT', amount: 50 }, hash: `0x${'2'.repeat(64)}` }];
    const legs = { paid: { symbol: 'USDT', amount: 10 }, got: { symbol: 'PEPE', amount: 1000 } };
    await engine.onStep(7, { id: 'trade-1', ago: 0, state: 'going', ...legs });
    const trade = { kind: 'trade' as const, at: now() - 20_000, ...legs, hash: two };
    expect(await engine.onBalances(7, { USDT: 40, PEPE: 1000 }, [...past, trade])).toHaveLength(1);
    later();
    expect(await told('50')).toEqual([true, []]);
    expect(await engine.onBalances(7, { USDT: 45, PEPE: 1000 }, [...past, trade, { kind: 'in', at: now(), got: { symbol: 'USDT', amount: 5 }, hash: four }])).toHaveLength(1);
    later();
    expect(await told('50')).toEqual([true, []]);
  });

  it('keeps quiet about waiting money only while that very money is being moved in', async () => {
    const { store, watcher, sent, now } = setup(toUnits('20', 18));
    const told = async (going: Partial<Going>) => {
      store.update(7, (u) => Object.assign(u, { waitingTold: undefined, going: [{ id: 'g', at: 0, since: now() - 90_000, state: 'going', got: { symbol: 'USDT', amount: 20 }, ...going }] }));
      sent.length = 0;
      await watcher.lookAtDeposits();
      return sent.length;
    };
    for (const state of ['handed', 'going', 'unknown'] as const) expect(await told({ state }), state).toBe(0);
    for (const state of ['done', 'failed'] as const) expect(await told({ state }), state).toBe(1);
    // A trade that is under way has nothing to do with it.
    expect(await told({ paid: { symbol: 'PEPE', amount: 5 } })).toBe(1);
  });

  it('says that the deposit addresses could not be read, once a round and not once a person', async () => {
    const { engine, watcher, node, log, sent, wait } = setup(toUnits('5', 18));
    engine.onAccount(8, accountFor().account);
    node.down = true;
    expect(await watcher.lookAtDeposits()).toBe(false);
    expect(log).toEqual(['2 deposit addresses not read: HTTP request failed.']);
    // Nor in every round of a day on which nothing answers.
    for (let i = 0; i < 119; i++) wait(30_000), await watcher.lookAtDeposits();
    expect(log).toHaveLength(1);
    wait(60_000);
    await watcher.lookAtDeposits();
    expect(log).toHaveLength(2);
    // The hidden accounts do not wait for these nodes.
    for (const id of [7, 8]) watcher.here(id);
    expect(await watcher.tick()).toEqual({ read: 2, unread: 0 });
    node.down = false;
    expect(await watcher.lookAtDeposits()).toBe(true);
    expect(sent.filter((r) => ARRIVED.exec(text([r]))?.[1] === '5')).toHaveLength(2);
  });

  it('says nothing of an account that was replaced or taken out while it was being read', async () => {
    for (const change of ['replaced', 'taken out', 'forgotten'] as const) {
      const { store, watcher, sent } = setup(toUnits('5', 18));
      const looks = [watcher.lookAtDeposits(), watcher.syncUser(7)] as const;
      if (change === 'replaced') store.update(7, (u) => (u.account = { ...u.account!, payAddress: 'other', depositAddress: `0x${'5'.repeat(40)}` }));
      else if (change === 'taken out') store.update(7, (u) => (u.account = undefined));
      else store.remove(7);
      expect([await looks[0], await looks[1]], change).toEqual([true, false]);
      expect(sent, change).toEqual([]);
      expect(store.has(7), change).toBe(change !== 'forgotten');
      if (change !== 'forgotten') expect([store.user(7).waitingTold, store.user(7).syncedAt], change).toEqual([undefined, undefined]);
    }
  });

  it('reads one account once even when asked twice at the same moment', async () => {
    const { watcher, calls } = setup();
    await Promise.all([watcher.syncUser(7), watcher.syncUser(7)]);
    expect(calls.records).toBe(2);
  });

  it('leaves people alone who blocked the bot, and says how many accounts it could not read', async () => {
    const { store, watcher, calls, said } = setup();
    said.statusDown = true;
    expect(await watcher.tick()).toEqual({ read: 0, unread: 1 });
    store.update(7, (u) => (u.blocked = true));
    calls.records = 0;
    expect(await watcher.tick()).toEqual({ read: 0, unread: 0 });
    expect(calls.records).toBe(0);
  });

  it('takes no reading while the indexer is catching up or records are still arriving', async () => {
    const { store, watcher, said } = setup();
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
  const answer = (a: Partial<Parameters<typeof intentFromAnswer>[1]>) => intentFromAnswer(chain, { action: 'none', symbol: null, spend_usdt: null, sell_percent: null, topic: null, ...a });

  it('accepts only answers that check out against the real token list', () => {
    expect(answer({ action: 'buy', symbol: 'PEPE', spend_usdt: 30 })).toMatchObject({ kind: 'buy', spend: '30', token: { symbol: 'PEPE' } });
    expect(answer({ action: 'buy', symbol: 'PEPE', spend_usdt: 1e-7 })).toMatchObject({ spend: '0.0000001' });
    expect(answer({ action: 'sell', symbol: 'PEPE', sell_percent: 50 })).toMatchObject({ kind: 'sell', fraction: 0.5 });
    expect(answer({ action: 'balance' })).toEqual({ kind: 'balance' });
    expect(answer({ action: 'eye' })).toEqual({ kind: 'eye' });
    expect(answer({ action: 'question', topic: 'cost' })).toEqual({ kind: 'about', topic: 'cost' });
    for (const topic of [null, 'weather', '__proto__']) expect(answer({ action: 'question', topic }), `${topic}`).toBeNull();
    expect(answer({ action: 'none' })).toBeNull();
    expect(answer({ action: 'buy', symbol: 'DOGE', spend_usdt: 30 })).toBeNull();
    expect(answer({ action: 'buy', symbol: 'pepe', spend_usdt: 30 })).toBeNull();
    expect(answer({ action: 'buy', symbol: 'USDT', spend_usdt: 30 })).toBeNull();
    expect(answer({ action: 'buy', symbol: 'PEPE', spend_usdt: null })).toBeNull();
    expect(answer({ action: 'buy', symbol: 'PEPE', spend_usdt: -5 })).toBeNull();
    expect(answer({ action: 'buy', symbol: 'PEPE', spend_usdt: Number.POSITIVE_INFINITY })).toBeNull();
    // Up to a million dollars, and from the first cent on.
    expect(answer({ action: 'buy', symbol: 'PEPE', spend_usdt: 1_000_000 })).toMatchObject({ spend: '1000000' });
    for (const spend_usdt of [0, 1_000_001, Number.NaN, '30' as never]) expect(answer({ action: 'buy', symbol: 'PEPE', spend_usdt }), `${spend_usdt}`).toBeNull();
    expect(answer({ action: 'buy', symbol: 'PEPE', spend_usdt: 0.5 })).toMatchObject({ spend: '0.5' });
    expect(answer({ action: 'sell', symbol: 'PEPE', sell_percent: 100 })).toMatchObject({ kind: 'sell', token: { symbol: 'PEPE' }, fraction: 1 });
    expect(answer({ action: 'sell', symbol: 'PEPE', sell_percent: 0.5 })).toMatchObject({ fraction: 0.005 });
    for (const sell_percent of [0, -5, 101, 150, Number.NaN]) expect(answer({ action: 'sell', symbol: 'PEPE', sell_percent }), `${sell_percent}`).toBeNull();
    expect(answer({ action: 'transfer_everything' as never, symbol: 'PEPE' })).toBeNull();
  });

  it('sends only the sentence and the public token list, and gives up quietly on anything unusual', async () => {
    const requests: any[] = [];
    let reply: any = { stop_reason: 'end_turn', parsed_output: { action: 'buy', symbol: 'PEPE', spend_usdt: 30, sell_percent: null } };
    const asked: string[] = [];
    const client = {
      beta: { messages: { parse: async (params: any, options: any) => (requests.push({ params, options }), typeof reply === 'function' ? reply() : reply) } },
      models: { retrieve: async (id: string) => (asked.push(id), typeof reply === 'function' ? reply() : {}) },
    };
    const told: unknown[] = [];
    const { read: understand, check } = createUnderstand(chain, (e) => told.push(e), client as never);

    expect(await understand('개구리 코인 삼십 불만 담아줘')).toMatchObject({ kind: 'buy', spend: '30', token: { symbol: 'PEPE' } });
    const { params, options } = requests[0];
    expect(params.messages).toEqual([{ role: 'user', content: '개구리 코인 삼십 불만 담아줘' }]);
    expect(params.system).toContain('PEPE');
    expect(params.system).not.toMatch(/0x[0-9a-fA-F]{40}/);
    for (const topic of TOPICS) expect(params.system).toMatch(new RegExp(`^- ${topic}: .{4,}`, 'm'));
    expect(params.system).not.toContain('undefined');
    expect(params.output_config.format.type).toBe('json_schema');
    // Somebody is waiting: two tries of eight seconds at most.
    expect(options).toEqual({ timeout: 8_000, maxRetries: 1 });

    reply = { stop_reason: 'refusal', parsed_output: null };
    expect(await understand('뭐든 사')).toBeNull();
    reply = { stop_reason: 'schema_enforcement_failed', parsed_output: { action: 'buy', symbol: 'PEPE', spend_usdt: 30, sell_percent: null } };
    expect(await understand('뭐든 사')).toBeNull();
    // Whoever runs the bot hears when Claude does not answer, and at the start already whether the credentials are good.
    await check();
    expect([asked, told]).toEqual([[params.model], []]);
    const lost = new Error('network');
    reply = () => {
      throw lost;
    };
    expect(await understand('뭐든 사')).toBeNull();
    expect(told).toEqual([lost]);
    await check();
    expect(told).toEqual([lost, lost]);
  });

  it('names the coins of today to Claude, also one that AnomaPay has listed since the bot was started', async () => {
    const [mine, said] = [structuredClone(chain), [] as string[]];
    const parsed_output = { action: 'buy', symbol: 'NEWCOIN', spend_usdt: 5, sell_percent: null, topic: null };
    const client = { beta: { messages: { parse: async ({ system }: { system: string }) => (said.push(system), { stop_reason: 'end_turn', parsed_output }) } } };
    const { read } = createUnderstand(mine, () => undefined, client as never);
    expect(await read('that new one, a fiver')).toBeNull();
    mine.tokens.push({ symbol: 'NEWCOIN', name: 'New Coin', address: `0x${'9'.repeat(40)}`, decimals: 18, feeEnabled: false, swapProviders: ['bebop'], kind: 'token' });
    expect(await read('that new one, a fiver')).toMatchObject({ kind: 'buy', token: { symbol: 'NEWCOIN' }, spend: '5' });
    expect(said.map((system) => system.includes('NEWCOIN — New Coin'))).toEqual([false, true]);
  });
});

it('writes exact amounts without rounding', () => {
  expect(exactUnits(toUnits('69.95', 18), 18)).toBe('69.95');
  expect(exactUnits(1n, 18)).toBe('0.000000000000000001');
  expect(exactUnits(3_000_000n * 10n ** 18n, 18)).toBe('3000000');
  expect(exactUnits(0n, 9)).toBe('0');
});
