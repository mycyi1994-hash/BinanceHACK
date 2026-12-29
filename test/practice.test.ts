// The phone's practice account: the same screens' worth of money logic as the real one, with
// pretend money and real prices.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { checkClock } from '../miniapp/src/clock.js';
import { costOf } from '../miniapp/src/holdings.js';
import { executeTrade, prepareOrder, prepareTrade } from '../miniapp/src/live.js';
import { BrowserBooks, PracticeWallet, ServerBooks, isExample } from '../miniapp/src/practice.js';
import { type ChainSettings, CASH_SYMBOL, SNAPSHOT, chainOf, findToken, toUnits, tokenCalled } from '../src/core/config.js';
import { PRACTICE_FEE, PRACTICE_GRANT, newBook, practiceTrade, topUp } from '../src/core/practice.js';
import { MADE_UP_PRICES } from '../src/core/prices.js';
import { DEFAULT_RULES } from '../src/core/rules.js';
import { KEEP } from '../src/core/trail.js';

const kept = new Map<string, string>();
const market = { price: 0.000005 };
/** Like the real source of prices: it knows those of the coins on its list. */
const pricesOf = ({ tokens }: ChainSettings) => ({ market: async (symbols: string[]) => (market.price ? Object.fromEntries(symbols.filter((s) => tokens.some((t) => t.symbol === s)).map((s) => [s, { price: market.price }])) : {}) });
const stages: string[] = [];
const step = (stage: string) => void stages.push(stage);
const open = { kind: 'wallet' as const, address: '0x1111111111111111111111111111111111111111' as const };

function purse(books = new BrowserBooks()): PracticeWallet {
  const w = new PracticeWallet(books, pricesOf);
  w.pace = 0;
  return w;
}

describe('the practice account in a browser', () => {
  beforeEach(() => {
    kept.clear();
    stages.length = 0;
    market.price = 0.000005;
    vi.stubGlobal('localStorage', { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v) });
  });
  afterEach(() => vi.unstubAllGlobals());

  it('says what a trade has brought, and lies in the browser under a name that stays', async () => {
    const books = new BrowserBooks();
    expect(await books.trade('buy', 'PEPE', 10, 0.000005, false)).toBeCloseTo(2_000_000, 3);
    expect(await books.trade('sell', 'PEPE', 1_000_000, 0.000006, false)).toBeCloseTo(6, 6);
    // Under another one everybody would begin anew after the next version.
    expect([...kept.keys()]).toEqual(['practice-v1']);
  });

  it('begins anew where what lies there is no account any more', async () => {
    const [cash, positions] = [40, [{ symbol: 'PEPE', amount: 1, cost: 1 }]];
    for (const odd of [{ cash: 'x', positions }, { cash, positions: {} }, { cash, positions, trail: 3 }, { cash, positions, guests: {} }, { cash, positions, examples: 'PEPE' }]) {
      kept.set('practice-v1', JSON.stringify(odd));
      expect((await new BrowserBooks().read()).cash, JSON.stringify(odd)).toBe(100);
    }
    kept.set('practice-v1', JSON.stringify({ cash, positions }));
    expect((await new BrowserBooks().read()).cash).toBe(40);
  });

  it('starts with 100 pretend USDT, buys at the real price with a fee, and remembers it', async () => {
    const w = purse();
    expect((await w.balances()).bySymbol.get(CASH_SYMBOL)).toBeGreaterThan(toUnits('99.999999', 18));
    const p = await prepareTrade(w, 'buy', 'PEPE', toUnits('10', 18));
    expect(p.received).toBeCloseTo(10 / 0.000005, 3);
    expect(p.fee).toBeLessThanOrEqual(toUnits(String(PRACTICE_FEE), 18));
    // The price moves between looking and approving: what was shown is what is given, as with a real quote.
    market.price = 0.00001;
    let taken = 0;
    const done = await executeTrade(w, p, step, { accepted: () => taken++ });
    expect(done.received / p.received).toBeCloseTo(1, 9);
    expect(taken).toBe(1);
    expect(stages).toEqual(['signing', 'signing', 'sending', 'proofGeneration', 'broadcast']);

    // Another visit to the page finds the same account.
    const again = await purse().balances();
    expect(again.past.map((s) => s.kind)).toEqual(['in', 'trade']);
    expect(again.costs.get('PEPE')).toBeCloseTo(10 + PRACTICE_FEE, 9);
    expect(Number(again.bySymbol.get('USDT')) / 1e18).toBeCloseTo(90 - PRACTICE_FEE, 9);
    expect(again.synced && !again.settling).toBe(true);
  });

  it('shows a coin of which there is less than one', async () => {
    market.price = 421.1;
    const w = purse();
    await executeTrade(w, await prepareTrade(w, 'buy', 'TSLAB', toUnits('10', 18)), step);
    expect(Number((await w.balances()).bySymbol.get('TSLAB')) / 1e18).toBeCloseTo(10 / 421.1, 9);
  });

  it('sells everything without leaving a crumb', async () => {
    const w = purse();
    await executeTrade(w, await prepareTrade(w, 'buy', 'PEPE', 'all'), step);
    expect([...(await w.balances()).bySymbol.keys()]).toEqual(['PEPE']);
    await executeTrade(w, await prepareTrade(w, 'sell', 'PEPE', 'all'), step);
    const { bySymbol } = await w.balances();
    expect([...bySymbol.keys()]).toEqual(['USDT']);
    expect(Number(bySymbol.get('USDT')) / 1e18).toBeCloseTo(100 - 2 * PRACTICE_FEE, 6);
  });

  it('knows before a sale what the coins had cost, and keeps it with the sale', async () => {
    const w = purse();
    for (const much of ['6', '4']) await executeTrade(w, await prepareTrade(w, 'buy', 'PEPE', toUnits(much, 18)), step);
    const spent = 10 + 2 * PRACTICE_FEE;
    const before = await w.balances();
    const pepe = tokenCalled(await w.chain(), 'PEPE')!;
    const have = Number(before.owned.get('PEPE')) / 1e18;
    expect([have, have / 4, have * 2].map((much) => costOf(before, pepe, much)! / spent)).toEqual([1, 0.25, 1].map((x) => expect.closeTo(x, 9)));
    // Cash has no price, and of a coin that was never there nothing is known.
    expect([costOf(before, tokenCalled(await w.chain(), CASH_SYMBOL)!, 5), costOf(before, tokenCalled(await w.chain(), 'FLOKI')!, 5)]).toEqual([undefined, undefined]);
    market.price = 0.00001;
    // A quarter, and then the rest: together exactly what was spent, whatever they brought.
    const quarter = await prepareTrade(w, 'sell', 'PEPE', before.owned.get('PEPE')! / 4n);
    await executeTrade(w, quarter, step);
    await executeTrade(w, await prepareTrade(w, 'sell', 'PEPE', 'all'), step);
    const { past } = await w.balances();
    // The first money and the two buys have none.
    const [first, second, ...others] = past.map((s) => s.cost).reverse();
    expect(others).toEqual([undefined, undefined, undefined]);
    // The coins that went for the fee had cost something, too.
    expect(second! / spent).toBeCloseTo((quarter.given + quarter.feeGiven) / have, 6);
    expect(first! + second!).toBeCloseTo(spent, 6);
  });

  it('refuses what a real account would refuse', async () => {
    const w = purse();
    await expect(prepareTrade(w, 'buy', 'PEPE', toUnits('100.5', 18))).rejects.toMatchObject({ problem: { code: 'notEnough' } });
    await expect(prepareTrade(w, 'buy', 'PEPE', 0n)).rejects.toMatchObject({ problem: { code: 'badAmount' } });
    await expect(prepareTrade(w, 'sell', 'PEPE', 'all')).rejects.toMatchObject({ problem: { code: 'badAmount' } });
    // The fee comes on top, as with AnomaPay: exactly what there is does not leave enough for it.
    const have = (await w.balances()).bySymbol.get('USDT')!;
    await expect(prepareTrade(w, 'buy', 'PEPE', have)).rejects.toMatchObject({ problem: { code: 'feeShort' } });
    // Bought at a real price: it is not sold at a made-up one.
    await executeTrade(w, await prepareTrade(w, 'buy', 'PEPE', toUnits('1', 18)), step);
    market.price = 0;
    for (const side of ['buy', 'sell'] as const) await expect(prepareTrade(w, side, 'PEPE', toUnits('1', 18)), side).rejects.toMatchObject({ problem: { code: 'noQuote' } });
  });

  it('goes on with an example price where no real one comes, and a coin keeps the kind of price it was bought at', async () => {
    const example = (symbol: string) => ({ price: MADE_UP_PRICES[symbol], example: true });
    market.price = 0;
    const w = purse();
    const p = await prepareTrade(w, 'buy', 'PEPE', toUnits('10', 18));
    expect([p.received, isExample(p.quote)]).toEqual([expect.closeTo(10 / MADE_UP_PRICES.PEPE!, 0), true]);
    await executeTrade(w, p, step);
    expect(await w.market(['PEPE', 'FLOKI', 'NOWHERE'])).toEqual({ PEPE: example('PEPE'), FLOKI: example('FLOKI') });
    // The source is back, on another day. What was not bought has its real price, and what was did not jump.
    market.price = 0.000005;
    const later = purse();
    expect(await later.market(['PEPE', 'FLOKI'])).toEqual({ PEPE: example('PEPE'), FLOKI: { price: 0.000005 } });
    const real = await prepareTrade(later, 'buy', 'FLOKI', toUnits('10', 18));
    expect(isExample(real.quote)).toBe(false);
    await executeTrade(later, real, step);
    // Half of it goes: the rest is still counted as before. With the last of it the example goes, too.
    const units = async (symbol: string) => (await later.balances()).bySymbol.get(symbol)!;
    await executeTrade(later, await prepareTrade(later, 'sell', 'PEPE', (await units('PEPE')) / 2n), step);
    expect((await later.market(['PEPE'])).PEPE).toEqual(example('PEPE'));
    const rest = await prepareTrade(later, 'sell', 'PEPE', 'all');
    expect(isExample(rest.quote)).toBe(true);
    await executeTrade(later, rest, step);
    expect((await later.market(['PEPE'])).PEPE).toEqual({ price: 0.000005 });
    // Gone again: a coin that was bought at a real price gets none that is made up.
    market.price = 0;
    expect(await later.market(['PEPE', 'FLOKI'])).toEqual({ PEPE: example('PEPE') });
    // A source that breaks off is the same as one that has nothing to say.
    const broken = new PracticeWallet(new BrowserBooks(), () => ({ market: async () => Promise.reject(new Error('blocked')) }));
    expect(await broken.market(['TSLAB'])).toEqual({ TSLAB: example('TSLAB') });
  });

  it('has an example for every coin that this version knows', async () => {
    market.price = 0;
    const symbols = chainOf(SNAPSHOT).tokens.map((x) => x.symbol).filter((s) => s !== CASH_SYMBOL);
    expect(symbols.filter((s) => !MADE_UP_PRICES[s])).toEqual([]);
  });

  it('neither sells nor sends what is worth less than the fee', async () => {
    const w = purse();
    await executeTrade(w, await prepareTrade(w, 'buy', 'PEPE', toUnits('1', 18)), step);
    market.price /= 100;
    await expect(prepareTrade(w, 'sell', 'PEPE', 'all')).rejects.toMatchObject({ problem: { code: 'nothingLeft' } });
    const pepe = tokenCalled(await w.chain(), 'PEPE')!;
    await expect(w.prepareSend(pepe, 'all', open, await w.balances())).rejects.toMatchObject({ problem: { code: 'nothingLeft' } });
  });

  it('does not sell so little that nothing would come of it', async () => {
    const w = purse();
    await executeTrade(w, await prepareTrade(w, 'buy', 'PEPE', toUnits('10', 18)), step);
    await expect(prepareTrade(w, 'sell', 'PEPE', 1n)).rejects.toMatchObject({ problem: { code: 'nothingLeft' } });
  });

  it('sends with a fee on top; only an ordinary address leaves a trace', async () => {
    const w = purse();
    const usdt = tokenCalled(await w.chain(), CASH_SYMBOL)!;
    const p = await w.prepareSend(usdt, toUnits('20', 18), open, await w.balances());
    expect(p.amount).toBe(toUnits('20', 18));
    await w.sendOut(usdt, p.amount, open, [], step, { shownFee: p.fee });
    const after = await w.balances();
    expect(Number(after.bySymbol.get('USDT')) / 1e18).toBeCloseTo(80 - PRACTICE_FEE, 9);
    expect(after.past.at(-1)).toMatchObject({ kind: 'out', paid: { symbol: 'USDT', amount: 20 } });

    expect(after.past.at(-1)!.open).toBe(true);

    const hidden = { kind: 'anomapay' as const, payAddress: 'x' };
    const rest = await w.prepareSend(usdt, 'all', hidden, after);
    await w.sendOut(usdt, rest.amount, hidden, [], step, { shownFee: rest.fee });
    const end = await w.balances();
    expect([...end.bySymbol]).toEqual([]);
    // The account's own list has it. The stranger's view leaves it out by this mark.
    expect(end.past.at(-1)).toMatchObject({ kind: 'out', open: false });
  });

  it('writes down the true time of each step, also on a phone whose clock is hours off', async () => {
    const real = Date.now;
    vi.stubGlobal('location', { pathname: '/app/' });
    vi.stubGlobal('fetch', async () => new Response(null, { headers: { date: new Date(real()).toUTCString() } }));
    try {
      for (const hours of [-3, 5]) {
        kept.clear();
        vi.spyOn(Date, 'now').mockImplementation(() => real() + hours * 3600_000);
        await checkClock();
        const w = purse();
        const p = await prepareTrade(w, 'buy', 'PEPE', toUnits('10', 18));
        await executeTrade(w, p, step);
        await w.sendOut(tokenCalled(await w.chain(), CASH_SYMBOL)!, toUnits('20', 18), open, [], step, { shownFee: 0n });
        const { past } = await w.balances();
        const minutesAgo = [p.at, ...past.map((s) => s.at)].map((at) => Math.abs(Math.round((real() - at) / 60_000)));
        // The pretend money has come in just now. When others are asked to come, a day goes by for everything at once.
        expect(minutesAgo, `${hours} hours`).toEqual([0, 0, 0, 0]);
        await new BrowserBooks().join(10);
        expect((await w.balances()).past.map((s) => Math.round((real() - s.at) / 60_000)), `${hours} hours`).toEqual([1440, 1440, 1440]);
        await new BrowserBooks().top();
        expect(Math.abs((await w.balances()).past.at(-1)!.at - real()), `${hours} hours`).toBeLessThan(10_000);
      }
    } finally {
      vi.restoreAllMocks();
      await checkClock();
    }
  });

  it('takes a chat order with its rounded "everything"', async () => {
    const w = purse();
    await executeTrade(w, await prepareTrade(w, 'buy', 'PEPE', toUnits('10', 18)), step);
    const have = Number((await w.balances()).bySymbol.get('PEPE')) / 1e18;
    const order = { id: 'o', side: 'sell' as const, symbol: 'PEPE', sellAmount: have.toFixed(2), expected: '9.9', status: 'pending' as const, left: 60_000 };
    // Everything means that nothing is left over: the fee is taken out of it.
    const all = await prepareOrder(w, order);
    expect(all.sellAmount + all.fee).toBe((await w.balances()).bySymbol.get('PEPE'));
    await expect(prepareOrder(w, { ...order, sellAmount: String(have * 2) })).rejects.toMatchObject({ problem: { code: 'orderOutdated' } });
  });
});

describe('the practice book', () => {
  it('knows how much pretend money it ever gave, also after the list of steps has forgotten it', () => {
    let book = topUp(newBook(0), 1);
    for (let i = 0; i < KEEP; i += 2) {
      const bought = practiceTrade(book, 'buy', 'PEPE', 0.2, 0.5, i + 2);
      book = practiceTrade(bought.book, 'sell', 'PEPE', 0.3, 0.5, i + 3).book;
    }
    // Without that number, winning or losing would be counted from the last grant alone.
    expect(book.trail!.filter((s) => s.kind === 'in')).toHaveLength(1);
    expect(book.given).toBe(2 * PRACTICE_GRANT);
  });
});

describe('the practice account inside Telegram', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('is the one the bot keeps, and the bot’s refusals become plain reasons', async () => {
    const asked: Array<[string, unknown]> = [];
    let answer: [number, object] = [200, {}];
    vi.stubGlobal('fetch', async (path: string, init: RequestInit) => {
      asked.push([path, init.body ? JSON.parse(String(init.body)) : undefined]);
      return new Response(JSON.stringify(answer[1]), { status: answer[0] });
    });
    const books = new ServerBooks();
    const me = { mode: 'live', lang: 'en', practising: true, hasAccount: false, payAddress: null, rules: DEFAULT_RULES, covered: true, waiting: false, paysGas: false };
    answer = [200, { ...me, practice: { cash: 42, positions: [], trail: [] } }];
    expect((await purse(books as never).balances()).bySymbol.get('USDT')).toBeGreaterThan(toUnits('41.999999', 18));
    answer = [200, { ...me, practice: null }];
    await expect(books.read()).rejects.toMatchObject({ problem: { code: 'practiceOver' } });
    answer = [200, { received: 7 }];
    expect(await books.trade('buy', 'PEPE', 10)).toBe(7);
    const NAME = expect.stringMatching(/^[0-9a-f]{24}$/);
    expect(asked.at(-1)).toEqual(['/api/practice', { do: 'trade', side: 'buy', symbol: 'PEPE', amount: 10, id: NAME }]);
    for (const [error, code] of [['no-price', 'noQuote'], ['not-traded', 'untraded'], ['not-enough', 'short'], ['not-practising', 'practiceOver']]) {
      answer = [409, { error }];
      await expect(books.trade('buy', 'PEPE', 10)).rejects.toMatchObject({ problem: { code } });
    }

    answer = [200, { ok: true, received: 5 }];
    expect(await purse(books as never).approve('order-1', step)).toEqual({ received: 5 });
    expect(asked.at(-1)).toEqual(['/api/order/order-1/approve', { id: NAME }]);
    // The bot says why not, in its own words. Without a word it is the bot that has a problem.
    answer = [409, { error: 'refused', text: 'That order is already closed.' }];
    await expect(purse(books as never).approve('order-1', step)).rejects.toMatchObject({ problem: { code: 'refused', text: 'That order is already closed.' } });
    answer = [409, { error: 'refused' }];
    await expect(purse(books as never).approve('order-1', step)).rejects.toMatchObject({ problem: { code: 'botDown' } });
    // Nor is something called sent that the bot did not book.
    const w = purse(books as never);
    vi.spyOn(w, 'chain').mockResolvedValue(chainOf(SNAPSHOT));
    answer = [409, { error: 'not-enough' }];
    await expect(w.sendOut(findToken(chainOf(SNAPSHOT), 'USDT')!, toUnits('5', 18), open, [], step)).rejects.toMatchObject({ problem: { code: 'short' } });
  });

  it('goes by what the bot has heard of coins that this version does not know, or knows otherwise', async () => {
    const pepe = findToken(chainOf(SNAPSHOT), 'PEPE')!;
    const mooner = { ...pepe, symbol: 'MOONER', name: 'Mooner', address: `0x${'5a'.repeat(20)}`, decimals: 9 };
    const me = { mode: 'live', lang: 'en', practising: true, hasAccount: false, payAddress: null, rules: DEFAULT_RULES, covered: true, waiting: false, paysGas: false };
    let coins: unknown = [mooner, { ...pepe, swapProviders: [] }];
    const booked: object[] = [];
    vi.stubGlobal('fetch', async (path: string, init: RequestInit) => {
      if (path !== '/api/me') return booked.push(JSON.parse(String(init.body))), new Response('{"received":3}');
      return new Response(JSON.stringify({ ...me, coins, practice: { cash: 42, positions: [{ symbol: 'MOONER', amount: 1500, cost: 20 }, { symbol: 'PEPE', amount: 1e6, cost: 5 }], trail: [] } }));
    });
    market.price = 0.01;
    // The first thing that somebody does here may be to buy such a coin.
    expect((await prepareTrade(purse(new ServerBooks() as never), 'buy', 'MOONER', toUnits('1', 18))).received).toBeCloseTo(100, 6);
    const w = purse(new ServerBooks() as never);
    const bal = await w.balances();
    // As long as nothing new is said, it is the very same list: the prices of a moment ago are kept by it.
    expect(await w.balances().then((b) => b.chain === bal.chain)).toBe(true);
    expect([...bal.bySymbol].map(([symbol, units]) => [symbol, Number(units)])).toEqual([['USDT', expect.closeTo(42e18, -10)], ['MOONER', expect.closeTo(1500e9, -1)], ['PEPE', expect.closeTo(1e24, -16)]]);
    // It can be traded in practice like any other one.
    await executeTrade(w, await prepareTrade(w, 'sell', 'MOONER', toUnits('100', 9)), step);
    expect(booked.at(-1)).toMatchObject({ do: 'trade', side: 'sell', symbol: 'MOONER', amount: 100 });
    // The other one is not traded at the moment. It can still be sent, as with real money.
    for (const side of ['buy', 'sell'] as const) await expect(prepareTrade(w, side, 'PEPE', toUnits('1', 18)), side).rejects.toMatchObject({ problem: { code: 'listed', coin: 'PEPE' } });
    const token = tokenCalled(await w.chain(), 'PEPE')!;
    const sending = await w.prepareSend(token, toUnits('1000', 18), open, bal);
    await w.sendOut(token, sending.amount, open, [], step, { shownFee: sending.fee });
    expect(booked.at(-1)).toMatchObject({ do: 'send', symbol: 'PEPE', amount: 1000, open: true });
    // Nonsense about coins changes nothing, and a bot of an older version says nothing of them.
    for (coins of [undefined, null, 5, 'x', [5], [{ ...mooner, address: 'x' }], [{ ...mooner, symbol: '<b>' }]]) {
      const other = purse(new ServerBooks() as never);
      expect([...(await other.balances()).bySymbol.keys()], JSON.stringify(coins)).toEqual(['USDT', 'PEPE']);
      expect((await prepareTrade(other, 'sell', 'PEPE', toUnits('1000', 18))).received, JSON.stringify(coins)).toBeGreaterThan(0);
    }
  });

  it('takes a price that does not come to this phone from the bot, which books at it, and makes none up', async () => {
    const asked: string[] = [];
    let answer: () => Response = () => new Response(JSON.stringify({ prices: { PEPE: 0.000004, FLOKI: 'x', TUT: 0 } }));
    vi.stubGlobal('fetch', async (path: string) => (asked.push(path), answer()));
    const books = new ServerBooks();
    const w = purse(books as never);
    market.price = 0.000005;
    expect(await w.market(['PEPE', 'FLOKI'])).toEqual({ PEPE: { price: 0.000005 }, FLOKI: { price: 0.000005 } });
    // Cash needs no price, and nothing is missing: the bot is not asked.
    expect(await books.priced([CASH_SYMBOL, 'PEPE'], { PEPE: { price: 1, day: 3 } })).toEqual({ PEPE: { price: 1, day: 3 } });
    expect(asked).toEqual([]);
    market.price = 0;
    expect(await w.market(['PEPE', 'FLOKI', 'TUT', 'UNI'])).toEqual({ PEPE: { price: 0.000004 } });
    expect(await books.priced(['PEPE', 'UNI'], { UNI: { price: 9 } })).toEqual({ PEPE: { price: 0.000004 }, UNI: { price: 9 } });
    expect(asked).toEqual(['/api/prices', '/api/prices']);
    // One of an older version does not know the question, and one that is silent does not take away what is there.
    for (answer of [() => new Response('{"error":"not-found"}', { status: 404 }), () => new Response('<h1>Bad gateway</h1>', { status: 502 })]) {
      expect(await w.market(['PEPE'])).toEqual({});
      expect(await new PracticeWallet(books, () => ({ market: async () => ({ UNI: { price: 9 } }) })).market(['PEPE', 'UNI'])).toEqual({ UNI: { price: 9 } });
    }
  });

  it('is asked again under the same name when an answer got lost, and under another one for the next trade', async () => {
    vi.useFakeTimers();
    try {
      const names: string[] = [];
      vi.stubGlobal('fetch', async (_: string, init: RequestInit) => {
        names.push(JSON.parse(String(init.body)).id);
        if (names.length === 1) throw new TypeError('Failed to fetch');
        return new Response(names.length === 2 ? '<h1>Bad gateway</h1>' : '{"received":7}', { status: names.length === 2 ? 502 : 200 });
      });
      const books = new ServerBooks();
      const first = books.trade('buy', 'PEPE', 10);
      await vi.advanceTimersByTimeAsync(3_000);
      expect(await first).toBe(7);
      await books.trade('buy', 'PEPE', 10);
      expect(names).toHaveLength(4);
      expect([new Set(names.slice(0, 3)).size, new Set(names).size]).toEqual([1, 2]);
      // Without any answer it is said in the end. The bot may have booked it all the same, so the
      // next try goes by the same name, and so does nothing else.
      let answer = () => Promise.reject<Response>(new TypeError('Failed to fetch'));
      vi.stubGlobal('fetch', async (_: string, init: RequestInit) => {
        names.push(JSON.parse(String(init.body)).id);
        return answer();
      });
      names.length = 0;
      const lost = books.trade('buy', 'PEPE', 10).catch((e) => e.problem);
      await vi.advanceTimersByTimeAsync(20_000);
      expect(await lost).toMatchObject({ code: 'botDown' });
      const [name] = names;
      expect(new Set(names)).toEqual(new Set([name]));
      answer = async () => new Response('{"received":7}');
      await books.trade('buy', 'PEPE', 11);
      await books.trade('buy', 'PEPE', 10);
      await books.trade('buy', 'PEPE', 10);
      const [other, again, next] = names.slice(-3);
      expect([again, new Set([name, other, next]).size]).toEqual([name, 3]);
      // A clear no is an answer too.
      answer = async () => new Response('{"error":"no-price"}', { status: 409 });
      await expect(books.trade('buy', 'PEPE', 10)).rejects.toThrow();
      await expect(books.trade('buy', 'PEPE', 10)).rejects.toThrow();
      expect(names.at(-1)).not.toBe(names.at(-2));
    } finally {
      vi.useRealTimers();
    }
  });
});
