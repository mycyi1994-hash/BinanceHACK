// Coins that AnomaPay has added since this version was made, and coins that it does not trade at
// the moment. Somebody may hold them all the same. Nothing of them may vanish from sight, nothing
// may be made up about them, and no button may offer what cannot be done.
import { beforeAll, describe, expect, it } from 'vitest';
import { Engine, type EngineOptions, type Reply } from '../src/bot/engine.js';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { Sealer, Store } from '../src/bot/store.js';
import { depositAccountFromSeed, keyringFromSeed, newSeed, payAddressOf, viewKeysOf } from '../src/core/account.js';
import { type TokenInfo, SNAPSHOT, SNAPSHOT_AT, chainOf } from '../src/core/config.js';
import { MADE_UP_PRICES, MadeUpPrices } from '../src/core/prices.js';
import { asksAt } from '../src/core/schedule.js';
import { PlayedAccount } from './played-account.js';
import { elsewhere, receipt, told } from './told.js';

/** What AnomaPay has added: the phone knows it, the bot does not yet. */
const ADDRESS = `0x${'5a'.repeat(20)}`;
const MOONER: TokenInfo = { symbol: 'MOONER', name: 'Mooner', address: ADDRESS, decimals: 6, swapProviders: ['bebop'], kind: 'token', feeEnabled: true };
/** Six digits after the point read as if there were eighteen. That is all a reader without the list can say. */
const asRead = (n: number) => n * 1e-12;

const said = told;
const buttons = (r: Reply) => (r.buttons ?? []).flat();
const labels = (r: Reply) => buttons(r).map((b) => b.text);

function setup(extra: Partial<EngineOptions> = {}) {
  let now = Date.UTC(2026, 11, 22, 3);
  const chain = structuredClone(chainOf(SNAPSHOT));
  const store = new Store();
  const prices = new MadeUpPrices();
  const engine = new Engine({ store, sealer: new Sealer(), chain, prices, mode: 'live', appUrl: 'https://example.test/', now: () => now, random: () => 0, ...extra });
  const account = new PlayedAccount(() => now);
  const look = () => engine.onBalances(7, ...account.look());
  /** Person 7 has an account with 100 USDT and this in it. */
  const open = async (holds: Record<string, number> = {}) => {
    const seed = newSeed();
    const keyring = keyringFromSeed(seed);
    engine.see(7, 'en');
    engine.onAccount(7, { payAddress: payAddressOf(keyring), depositAddress: depositAccountFromSeed(seed).address, viewKeys: viewKeysOf(keyring) });
    for (const [symbol, amount] of Object.entries({ USDT: 100, ...holds })) account.receive(symbol, amount);
    return look();
  };
  /** The phone has bought 1,234 MOONER for 10 USDT. */
  const buysMooner = () => {
    engine.onStep(7, { id: 'moon', ago: 0, state: 'going', paid: { symbol: 'USDT', amount: 10 }, got: { symbol: 'MOONER', amount: 1234 }, leaves: 10.05 });
    now += 50_000;
    account.trade(['USDT', 10], [ADDRESS, asRead(1234)], 0.05);
    now += 20_000;
  };
  /** AnomaPay takes these coins off its list, or puts them back. */
  const traded = (on: boolean, ...symbols: string[]) => chain.tokens.filter((t) => symbols.includes(t.symbol)).forEach((t) => (t.swapProviders = on ? ['bebop'] : []));
  return {
    chain, store, prices, engine, account, look, open, buysMooner, traded,
    say: async (text: string) => (await engine.onText(7, text))[0],
    press: async (data: string) => (await engine.onButton(7, data))[0],
    wait: (ms: number) => (now += ms),
    at: () => now,
  };
}

beforeAll(() => initSdkNode());

describe('a coin that the bot has not heard of yet', () => {
  it('that the phone has bought is told by the name the phone gave it, and nobody is warned of a thief', async () => {
    const { store, look, open, buysMooner, say } = setup();
    await open();
    buysMooner();
    const news = said(await look());
    expect(news).toContain(receipt('purchase', '10 USDT', '1,234 MOONER'));
    expect(news).not.toMatch(/not through me|⚠️|0x5a/);
    expect(await look()).toEqual([]);
    expect(store.user(7).going!.find((g) => g.id === 'moon')!.state).toBe('seen');
    // The bot goes on calling it so where it speaks of this very trade.
    expect((await say('stranger')).text).toMatch(/\n• [^\n]* {2}10 USDT → 1,234 MOONER/);
  });

  it('is in the balance, without an amount, a worth or a gain', async () => {
    const { look, open, buysMooner, say, store } = setup();
    await open({ PEPE: 1_000_000 });
    buysMooner();
    await look();
    const { text } = await say('balance');
    expect(text).toContain('0x5a5a…5a5a: not on my list of coins, so I cannot say how much it is');
    // 89.95 in cash and a million PEPE. That something is missing in the sum is said beside it.
    expect(text).toContain('💰 <b>99.35 USDT</b>\n<i>without the coins that have no price right now</i>');
    expect(text).not.toMatch(/0\.0000|1,234|MOONER|5a%/);
    expect(store.user(7).positions.find((p) => p.symbol === ADDRESS)).toMatchObject({ cost: expect.closeTo(10.05, 9) });
  });

  it('that comes, goes or is sold without a word of the phone is called by its contract, and no number is made up', async () => {
    const { account, look, open, wait } = setup();
    await open();
    account.receive(ADDRESS, asRead(500));
    const [came] = await look();
    expect(said([came])).toMatch(/An unknown coin has arrived<\/b>\nA coin that is not on the list \(0x5a5a…5a5a\)\n[^]*I cannot say what it is called, how much it is or what it is worth\. If you do not know where it came from, leave it alone\./);
    wait(60_000);
    account.trade([ADDRESS, asRead(200)], ['USDT', 12]);
    account.trade([ADDRESS, asRead(100)], ['PEPE', 5000]);
    account.pay(ADDRESS, asRead(200));
    wait(130_000);
    const [sold, swapped, left] = await look();
    expect(said([sold])).toContain(elsewhere('sale', 'A coin that is not on the list (0x5a5a…5a5a)', '12 USDT'));
    expect(said([swapped])).toContain('Coins were swapped. Was that you?</b>\nA coin that is not on the list (0x5a5a…5a5a) → 5,000 PEPE (fee included)');
    expect(said([left])).toContain('⚠️ <b>Did you send this money?</b>\n\nA coin that is not on the list (0x5a5a…5a5a) left your hidden account');
    for (const r of [came, sold, swapped, left]) expect(r.text).not.toMatch(/0\.0000/);
  });

  it('that the phone has sold is told by its name, too, also when the chain shows it before the phone knows the outcome', async () => {
    const { account, engine, look, open, buysMooner, wait } = setup();
    await open();
    buysMooner();
    await look();
    engine.onStep(7, { id: 'sale', ago: 0, state: 'going', paid: { symbol: 'MOONER', amount: 100 }, got: { symbol: 'USDT', amount: 2 }, leaves: 100.5 });
    wait(50_000);
    account.trade([ADDRESS, asRead(100)], ['USDT', 2], asRead(0.5));
    wait(20_000);
    const news = said(await look());
    expect(news).toContain(receipt('sale', '100 MOONER', '2 USDT'));
    expect(news).not.toMatch(/not through me|0x5a/);
  });

  it('is not taken for a coin that the bot does know', async () => {
    const { account, engine, look, open, store, wait } = setup();
    await open();
    // The phone speaks of PEPE. What came in is something else, so it was not that purchase.
    engine.onStep(7, { id: 'pepe', ago: 0, state: 'going', paid: { symbol: 'USDT', amount: 10 }, got: { symbol: 'PEPE', amount: 1_000_000 }, leaves: 10.05 });
    wait(50_000);
    account.trade(['USDT', 10], [ADDRESS, asRead(1234)], 0.05);
    wait(130_000);
    expect(said(await look())).toContain(elsewhere('purchase', '10.05 USDT', 'a coin that is not on the list (0x5a5a…5a5a)'));
    expect(store.user(7).going!.find((g) => g.id === 'pepe')!.state).toBe('going');
    // The other way round it is the same: the bot knows what came in, and it is not what the phone speaks of.
    engine.onStep(7, { id: 'moon', ago: 0, state: 'going', paid: { symbol: 'USDT', amount: 20 }, got: { symbol: 'MOONER', amount: 1234 }, leaves: 20.05 });
    wait(50_000);
    account.trade(['USDT', 20], ['FLOKI', 1234], 0.05);
    wait(130_000);
    expect(said(await look())).toContain(elsewhere('purchase', '20.05 USDT', '1,234 FLOKI'));
    expect(store.user(7).going!.find((g) => g.id === 'moon')!.state).toBe('going');
  });

  it('cannot be sold here, and the wallet is shown as the place that knows it', async () => {
    const { look, open, press, buysMooner, say } = setup();
    await open();
    const nothing = await say('sell');
    expect([nothing.text, labels(nothing)]).toEqual(['You have nothing to sell yet.', ['Buy', '← Menu']]);
    buysMooner();
    await look();
    const only = await say('sell');
    expect(only.text).toContain('What you have cannot be sold through me right now');
    expect(buttons(only)[0]).toMatchObject({ text: 'Open the app', webApp: 'https://example.test/' });
    for (const data of [`sell:c:${ADDRESS}`, `sell:f:${ADDRESS}:100:r`, `alert:c:${ADDRESS}`]) expect((await press(data)).text, data).toBe('That button no longer works.');
  });

  it('has its name, its amount and its buttons once AnomaPay has named it here, too', async () => {
    const { account, chain, engine, look, open, buysMooner, prices, say, store } = setup();
    await open();
    buysMooner();
    await look();
    chain.tokens.push(MOONER);
    prices.set('MOONER', 0.01);
    // The next reading counts it as what it is.
    const [seen, steps] = account.look();
    const named = JSON.parse(JSON.stringify([seen, steps]).replaceAll(ADDRESS, 'MOONER').replaceAll(String(asRead(1234)), '1234'));
    expect(await engine.onBalances(7, named[0], named[1])).toEqual([]);
    expect(store.user(7).positions).toMatchObject([{ symbol: 'MOONER', amount: 1234, cost: expect.closeTo(10.05, 9) }]);
    expect((await say('balance')).text).toContain('MOONER: 12.34 USDT, +22.8%');
    expect(labels(await say('sell'))[0]).toContain('MOONER');
  });
});

describe('a coin that AnomaPay does not trade at the moment', () => {
  it('stays in the balance with what it is worth, and is left out where something is sold', async () => {
    const { open, say, traded } = setup();
    await open({ PEPE: 1_000_000, FLOKI: 100_000 });
    traded(false, 'PEPE');
    expect((await say('balance')).text).toMatch(/💰 <b>116\.50 USDT<\/b>\n\n[^]*PEPE: 9\.40 USDT/);
    expect(labels(await say('sell')).join()).toMatch(/^(?!.*PEPE).*FLOKI/);
    traded(false, 'FLOKI');
    expect((await say('sell')).text).toContain('What you have cannot be sold through me right now');
    traded(true, 'PEPE', 'FLOKI');
    expect(labels(await say('sell')).join()).toMatch(/PEPE.*FLOKI|FLOKI.*PEPE/);
  });

  it('has plain words behind every button that wanted to trade it', async () => {
    let day: number | undefined;
    const { engine, open, press, say, store, traded } = setup({ oldList: () => day });
    await open({ PEPE: 1_000_000 });
    const order = new URL((await engine.onText(7, 'sell all pepe'))[0].buttons![0][0].webApp!).searchParams.get('order')!;
    await say('buy 5 pepe every day at 9');
    const [plan] = store.user(7).plans!;
    traded(false, 'PEPE');
    const NOT_NOW = 'PEPE can be held and sent inside AnomaPay, but not traded there right now.';
    for (const data of ['sell:c:PEPE', 'sell:f:PEPE:50:r', 'buy:c:PEPE', 'buy:a:PEPE:10:r', 'alert:c:PEPE', `less:${order}`, `plan:go:${plan.id}`]) expect((await press(data)).text, data).toBe(NOT_NOW);
    // Typed, too.
    for (const words of ['buy 10 pepe', 'sell all pepe', 'buy 5 pepe every day', 'is pepe safe?']) expect((await say(words)).text, words).toBe(NOT_NOW);
    // The same on the phone, when it opens one of the chat's links.
    for (const ask of [{ sell: 'PEPE', share: 50 }, { plan: plan.id }, { less: order }]) expect(await engine.offer(7, ask), JSON.stringify(ask)).toMatchObject({ reply: { text: NOT_NOW } });
    // Of a list that is old by now it says from which day it is.
    day = SNAPSHOT_AT;
    for (const text of [(await press('sell:c:PEPE')).text, (await say('buy 10 pepe')).text]) expect(text).toBe('PEPE can be held and sent inside AnomaPay, but not traded there. So it was on December 22, 2026, on the newest list I have.');
    // A button for a coin that never was one is simply old, and so is one for the cash.
    for (const data of ['sell:c:NOPE', 'sell:c:USDT']) expect((await press(data)).text, data).toBe('That button no longer works.');
  });

  it('is watched all the same: alerts and lines come, without a button that cannot work', async () => {
    const { engine, open, prices, say, store, traded } = setup();
    await open({ PEPE: 1_000_000 });
    await say('tell me when pepe goes up 30%');
    expect(store.user(7).alerts).toHaveLength(1);
    traded(false, 'PEPE');
    prices.set('PEPE', MADE_UP_PRICES.PEPE * 1.6);
    const words = await engine.tick();
    expect(words.map((w) => w.about.split(' ')[0]).sort()).toEqual(['alert', 'line']);
    for (const { reply } of words) {
      expect(reply.text, reply.text).toMatch(/\n\nAnomaPay does not trade this coin at the moment\.$/);
      expect(labels(reply), reply.text).toEqual(['← Menu']);
    }
    for (const w of words) w.told();
    expect(await engine.tick()).toEqual([]);
  });

  it('is not bought by a schedule, and the schedule asks again the next time', async () => {
    const { engine, open, say, store, traded, wait, at } = setup();
    await open();
    await say('buy 5 pepe every day at 9');
    traded(false, 'PEPE');
    wait(asksAt(store.user(7).plans![0]) - at());
    const [due, ...more] = await engine.tick();
    expect(more).toEqual([]);
    expect(due.reply.text).toMatch(/Time for your scheduled buy, but it is not possible right now[^]*PEPE[^]*AnomaPay does not trade this coin at the moment\. I will ask again next time\./);
    expect(labels(due.reply)).toEqual(['Delete this schedule']);
    due.told();
    expect(await engine.tick()).toEqual([]);
    traded(true, 'PEPE');
    wait(86_400_000);
    const [again] = await engine.tick();
    expect(again.reply.text).toContain('Time for your scheduled buy');
    expect(buttons(again.reply)[0]).toMatchObject({ style: 'success' });
  });
});

describe('while AnomaPay has BNB Chain switched off', () => {
  it('no order is made that the phone could only refuse, and the same button works once it is on again', async () => {
    const { chain, store, engine, open, say, press } = setup();
    await open({ PEPE: 1_000_000 });
    chain.enabled = false;
    const off = /^AnomaPay has paused its service on BNB Chain for now\. Your money is where it was\./;
    const [buy, sell, half, over] = [await say('buy 10 pepe'), await say('sell all pepe'), await say('sell 25% of my pepe'), await say('buy 90000 pepe')];
    for (const r of [buy, sell, half, over]) {
      expect(r.text).toMatch(off);
      expect([r.card, labels(r)]).toEqual([undefined, ['Try again', '← Menu']]);
    }
    expect([buy, sell, half].map((r) => buttons(r)[0].data)).toEqual(['buy:a:PEPE:10:r', 'sell:f:PEPE:100:r', 'sell:f:PEPE:25:r']);
    expect(store.pending(7)).toEqual([]);
    // What a scheduled buy leads to, too.
    engine.setZone(7, 'UTC');
    await say('buy 5 pepe every day at 9');
    expect((await engine.offer(7, { plan: store.user(7).plans![0].id })).reply.text).toMatch(off);
    // A look is always possible.
    expect((await say('balance')).text).toMatch(/109\.40 USDT[^]*PEPE: 9\.40 USDT/);
    chain.enabled = true;
    expect((await press('buy:a:PEPE:10:r')).card).toBe(store.pending(7)[0].id);
    expect((await press('sell:f:PEPE:25:r')).card).toBe(store.pending(7)[1].id);
  });

  it('practice goes on: pretend money needs nothing of AnomaPay', async () => {
    const { chain, store, prices, engine, open, say, press } = setup();
    await open();
    await press('practice:on');
    chain.enabled = false;
    const buy = await say('buy 10 pepe');
    expect(store.order(buy.card!)?.practice).toBe(true);
    await engine.approvePractice(7, buy.card!);
    const sell = await say('sell all pepe');
    expect(store.order(sell.card!)).toMatchObject({ side: 'sell', practice: true });
    // And when there is no price, the answer says that it is about pretend money, too.
    prices.set('PEPE', undefined as never);
    for (const asked of ['buy 10 pepe', 'sell all pepe']) expect((await say(asked)).text, asked).toMatch(/Practice[^]*could not get a price/);
  });
});

describe('a coin that comes in without a trade', () => {
  it('counts as bought at the price of now, if there is one and if the cost of the others is known', async () => {
    const { account, look, open, prices, wait } = setup();
    await open();
    const comes = async (n: number) => (account.receive('PEPE', n), wait(60_000), said(await look()));
    const [COUNTED, UNKNOWN] = [/A coin has arrived<\/b>\n500 PEPE\n[^]*I count it as bought at the price of this moment/, /A coin has arrived<\/b>\n500 PEPE\n[^]*I could not get a price for it just now, so I cannot tell you about gain and loss/];
    expect(await comes(500)).toMatch(COUNTED);
    expect(await comes(500)).toMatch(COUNTED);
    account.pay('PEPE', 1000);
    await look();
    const price = MADE_UP_PRICES.PEPE;
    prices.set('PEPE', undefined as never);
    expect(await comes(500)).toMatch(UNKNOWN);
    // With a price again, the first ones still have none, and so has the whole.
    prices.set('PEPE', price);
    expect(await comes(500)).toMatch(UNKNOWN);
  });
});

describe('what the phone hears of coins', () => {
  it('are only those that its own version cannot know', () => {
    const { chain, engine, traded } = setup();
    expect(engine.coins()).toEqual([]);
    chain.tokens.push(MOONER);
    traded(false, 'PEPE');
    expect(engine.coins()).toEqual([expect.objectContaining({ symbol: 'PEPE', swapProviders: [] }), MOONER]);
  });
});

describe('practice with a coin that cannot be traded at the moment', () => {
  it('sends it as in real life, but neither buys nor sells it, and says why', async () => {
    const { engine, prices, store, traded } = setup({ mode: 'practice' });
    engine.see(7, 'en');
    await engine.onStart(7);
    await engine.onButton(7, 'practice:on');
    expect(await engine.practiceTrade(7, 'buy', 'PEPE', 20)).toMatchObject({ received: expect.any(Number) });
    traded(false, 'PEPE');
    expect(await engine.practiceTrade(7, 'buy', 'PEPE', 20)).toEqual({ error: 'not-traded' });
    expect(await engine.practiceTrade(7, 'sell', 'PEPE', 1000)).toEqual({ error: 'not-traded' });
    expect(await engine.practiceTrade(7, 'buy', 'NOPE', 20)).toEqual({ error: 'not-traded' });
    const before = store.user(7).practice!.positions[0].amount;
    expect(await engine.practiceSend(7, 'PEPE', 1000, false)).toEqual({ ok: true });
    expect(store.user(7).practice!.positions[0].amount).toBeLessThan(before - 1000);
    // Without a price nobody can say what the fee is.
    prices.set('PEPE', undefined as never);
    expect(await engine.practiceSend(7, 'PEPE', 1000, false)).toEqual({ error: 'no-price' });
    expect(await engine.practiceSend(7, 'NOPE', 1000, false)).toEqual({ error: 'no-price' });
    // Cash is worth itself, whether the price list has it or not.
    prices.set('USDT', undefined as never);
    expect(await engine.practiceSend(7, 'USDT', 5, false)).toEqual({ ok: true });
    // Where there is no wallet to open, there is still something to buy.
    const all = store.user(7).practice!.positions.length;
    const [none] = await engine.onText(7, 'sell');
    expect([all, none.text, labels(none)]).toEqual([1, expect.stringContaining('What you have cannot be sold through me right now'), ['Open the app', '← Menu']]);
    const bare = setup({ mode: 'practice', appUrl: undefined });
    bare.engine.see(7, 'en');
    await bare.engine.onButton(7, 'practice:on');
    await bare.engine.practiceTrade(7, 'buy', 'PEPE', 20);
    bare.traded(false, 'PEPE');
    const [other] = await bare.engine.onText(7, 'sell');
    expect([other.text, labels(other)]).toEqual([expect.stringContaining('What you have cannot be sold through me right now'), ['Buy', '← Menu']]);
    // Whoever is not practising hears that first.
    expect([await engine.practiceTrade(8, 'buy', 'PEPE', 20), await engine.practiceSend(8, 'USDT', 5, false)]).toEqual([{ error: 'not-practising' }, { error: 'not-practising' }]);
  });
});
