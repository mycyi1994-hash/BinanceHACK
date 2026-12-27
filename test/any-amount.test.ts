// Numbers of all kinds, typed by all kinds of fingers. What is shown has to be what is used, whatever is
// pressed, pasted or deleted. And the amount and AnomaPay's fee have to fit what somebody has, in however
// many pieces it lies there and however the fee moves. With pretend money the same, down to the last cent.
import type { AppResource } from '@anomaorg/anoma-app-sdk';
import { describe, expect, it } from 'vitest';
import { Amount, toPlain, toShown, wantedOf } from '../miniapp/src/amount.js';
import { fit } from '../miniapp/src/fit.js';
import { BrowserBooks, PracticeWallet } from '../miniapp/src/practice.js';
import type { Balances, Priced, Wanted } from '../miniapp/src/purse.js';
import { Trouble } from '../miniapp/src/trouble.js';
import { SNAPSHOT, chainOf, findToken, numberOf, toUnits } from '../src/core/config.js';
import { commas } from '../src/core/format.js';
import type { Market } from '../src/core/market.js';
import { reachOf } from '../src/core/pieces.js';
import { FeeRose, isEnough } from '../src/core/request.js';
import { type Chance, chanceOf, seeds } from './chance.js';

const chain = chainOf(SNAPSHOT);
const [usdt, pepe] = [findToken(chain, 'USDT')!, findToken(chain, 'PEPE')!];

describe('a number under any fingers', () => {
  it.each(seeds(40))('is always one that can be read, and worth what it shows (%i)', (seed) => {
    const c = chanceOf(seed);
    const token = c.pick(chain.tokens);
    const a = new Amount(token);
    for (let i = 0; i < 150; i++) {
      const keys = c.pick([...'0123456789', '.', '.', 'del', 'del', 'del', 'all of it', 'a quarter']);
      const shown = commas(a.text);
      if (keys === 'all of it' || keys === 'a quarter') a.set(BigInt(Math.floor(c.next() * 1e15)) * BigInt(Math.floor(c.next() * 1e9)), keys === 'all of it');
      else {
        // Now and then somewhere in the middle, or in place of a part of it.
        const [from, to] = c.some(0.7) ? [undefined, undefined] : [c.whole(0, shown.length), c.whole(0, shown.length)].sort((x, y) => x - y).map((at) => toPlain(shown, at));
        const at = a.key(keys, from, to);
        expect(at, a.text).toBeGreaterThanOrEqual(0);
        expect(at, a.text).toBeLessThanOrEqual(a.text.length);
        // The cursor stands behind the same digit in the number as it is shown.
        expect(toPlain(commas(a.text), toShown(a.text, at)), `${a.text} at ${at}`).toBe(at);
        expect(a.units, a.text).toBe(a.text ? toUnits(a.text.replace(/\.$/, ''), token.decimals) : 0n);
      }
      expect(a.text).toMatch(/^(?:(?:0|[1-9]\d*)(?:\.\d*)?)?$/);
      expect(a.text.length).toBeLessThanOrEqual(16);
      expect(a.text.split('.')[1]?.length ?? 0).toBeLessThanOrEqual(token.decimals);
      // A rounded one that a button put there is never more than there is.
      expect(a.text ? toUnits(a.text.replace(/\.$/, ''), token.decimals) : 0n).toBeLessThanOrEqual(a.units);
      expect(a.odd).toBe(false);
    }
  });

  it.each(seeds(40))('is taken from anywhere else only if it is plainly one (%i)', (seed) => {
    const c = chanceOf(seed);
    for (let i = 0; i < 100; i++) {
      const a = new Amount(usdt);
      const plain = c.some(0.5) ? String(c.whole(0, 9_999_999)) : `${c.whole(0, 99_999)}.${c.whole(0, 9_999)}`;
      const good = c.pick([plain, commas(plain), ` ${plain} `, plain.replace(/\d/g, (d) => String.fromCharCode(0xff10 + Number(d)))]);
      a.read(good);
      expect([good, a.odd, Number(a.text)]).toEqual([good, false, Number(plain)]);
      // With something in it that is no part of a number, nothing is taken, and nothing is worth anything.
      const bad = c.pick([`${plain},5`, `${plain}원`, `-${plain}`, `${plain} ${plain}`, `${plain}e5`, `0x${plain}`, `${plain}.1.2`, `$${plain}`, '1.000,5', '..', 'ten']);
      const b = new Amount(usdt);
      b.read(bad);
      expect([bad, b.odd, b.units]).toEqual([bad, true, 0n]);
    }
  });

  it('means everything only from the button for everything, or as the very number that is shown to its owner', () => {
    const have = toUnits('100.123456', usdt.decimals);
    const wanted = (units: string, all?: boolean) => {
      const amount = new Amount(usdt);
      amount.set(toUnits(units, usdt.decimals), all);
      return wantedOf({ amount, have, quick: [], about: () => '' });
    };
    expect([wanted('25'), wanted('100.12'), wanted('100.11'), wanted('25', true)]).toEqual([toUnits('25', usdt.decimals), 'all', toUnits('100.11', usdt.decimals), 'all']);
  });

  it('means no more what a button put there as soon as something is typed, pasted or taken away', () => {
    const have = toUnits('100.123456', usdt.decimals);
    const after = (then: (amount: Amount) => unknown) => {
      const amount = new Amount(usdt);
      amount.set(have, true);
      then(amount);
      return [wantedOf({ amount, have, quick: [], about: () => '' }), amount.units];
    };
    const [five, less] = [toUnits('5', usdt.decimals), toUnits('100.1', usdt.decimals)];
    expect(after(() => undefined)).toEqual(['all', have]);
    expect(after((a) => a.read('5'))).toEqual([five, five]);
    // Three digits less, for 100.12 is what stands there as all of it.
    expect(after((a) => ['del', 'del', 'del'].forEach((k) => a.key(k)))).toEqual([less, less]);
    expect(after((a) => a.clear())).toEqual([0n, 0n]);
    expect(after((a) => a.read(' '))).toEqual([0n, 0n]);
    // Something that is no number leaves the last one there to be read, but it is no order for everything. A button takes its place.
    const amount = new Amount(usdt);
    expect([amount.all, amount.odd, amount.units]).toEqual([false, false, 0n]);
    amount.set(have, true);
    amount.read('ten');
    expect([amount.all, amount.odd]).toEqual([false, true]);
    amount.set(five);
    expect([amount.odd, amount.units]).toEqual([false, five]);
    amount.read('ten');
    amount.read('5');
    expect([amount.odd, amount.units]).toEqual([false, five]);
  });
});

const settle = async <T extends Priced>(work: Promise<T>): Promise<T | Trouble | FeeRose> => work.catch((e: unknown) => (e instanceof Trouble || e instanceof FeeRose ? e : Promise.reject(e as Error)));

describe('an amount and its fee', () => {
  /** An account in so many pieces, and what AnomaPay takes for a request that uses so many of them up. */
  const world = (c: Chance) => {
    const some = Array.from({ length: c.whole(1, 14) }, () => BigInt(c.pick([1, 3, 50, 1_000, 33_333, 250_000, 5_000_000])) * 10n ** BigInt(c.pick([12, 12, 13])));
    const unspent = some.map((quantity) => ({ quantity, erc20TokenAddress: usdt.address })) as unknown as AppResource[];
    const have = some.reduce((n, x) => n + x, 0n);
    const base = BigInt(c.pick([0, 20_000, 50_000])) * 10n ** 12n;
    const each = BigInt(c.pick([0, 1_000, 9_000])) * 10n ** 12n;
    const moves = c.some(0.3);
    const bal = { bySymbol: new Map([['USDT', have]]), owned: new Map([['USDT', have]]), unspent, settling: false, torn: false } as unknown as Balances;
    const lastFees = new Map(c.some(0.5) ? [['USDT', BigInt(c.pick([0, 10_000, 60_000, 400_000])) * 10n ** 12n]] : []);
    return { some, have, bal, base, each, moves, lastFees, most: c.pick([3, 6, 44]) };
  };

  it.each(seeds(300))('fit what there is, or it is said rightly why they do not (%i)', async (seed) => {
    const c = chanceOf(seed);
    const { some, have, bal, base, each, moves, lastFees, most } = world(c);
    const reach = reachOf(some.map((quantity) => ({ quantity })), most);
    const wanted: Wanted = c.pick(['all' as const, have / 2n + 1n, BigInt(c.pick([1, 5, 10])) * 10n ** 17n, have, have - base, have + 1n]);
    let asked = 0;
    /** The last fee that was asked for a request like that. */
    let named = 0n;
    const feeOf = (units: bigint): bigint => {
      // As many pieces as it takes, the largest first.
      let [sum, n] = [0n, 0n];
      for (const q of [...some].sort((x, y) => (x < y ? 1 : -1))) if (sum < units) (sum += q), n++;
      const fee = base + each * n;
      return moves ? (fee * BigInt(c.whole(90, 115))) / 100n : fee;
    };
    const got = await settle(fit({ token: usdt, wanted, bal, most, lastFees }, async (amount, withFee) => {
      asked++;
      expect(amount > 0n && amount + withFee <= (reach < have ? reach : have), `asked for ${amount} with ${withFee} of ${have}, reach ${reach}`).toBe(true);
      return { fee: (named = feeOf(amount + withFee)) };
    }));
    const what = `${String(wanted)} of ${have} (${some.join()}), at most ${most}: ${got instanceof Trouble ? JSON.stringify(got.problem) : got instanceof FeeRose ? 'rose' : `${got.amount} + ${got.fee}`}`;
    expect(asked, what).toBeLessThanOrEqual(6);
    if (got instanceof FeeRose) throw new Error(what);
    if (got instanceof Trouble) {
      const { code } = got.problem;
      expect(['badAmount', 'notEnough', 'feeShort', 'manyPieces', 'nothingLeft'], what).toContain(code);
      if (code === 'badAmount') expect(typeof wanted === 'bigint' && wanted <= 0n, what).toBe(true);
      if (code === 'notEnough') expect(typeof wanted === 'bigint' && wanted > have, what).toBe(true);
      if (code === 'feeShort') expect(typeof wanted === 'bigint' && wanted <= have && wanted + named > have, what).toBe(true);
      if (code === 'manyPieces') expect(typeof wanted === 'bigint' && reach < have && wanted + named > reach, what).toBe(true);
      if (code === 'nothingLeft') expect(wanted === 'all' && named * 2n >= reach, what).toBe(true);
      return;
    }
    expect(got.amount > 0n && got.fee >= 0n && got.amount + got.fee <= reach, what).toBe(true);
    expect(isEnough(got.fee, named), `${what}, and ${named} was asked for`).toBe(true);
    if (wanted === 'all') {
      expect(got.rest, what).toBe(have - reach);
      // To the last unit, unless the fee keeps moving. Then room is left for what it may rise to.
      expect(reach - got.amount - got.fee, what).toBeLessThanOrEqual(moves ? ((base + each * BigInt(some.length)) * 13n) / 10n : 0n);
    } else expect(got.amount, what).toBe(wanted);
  });
});

describe('an account in which', () => {
  it('there are only crumbs, so that one request cannot even carry the fee: it says that nothing goes, and not less than nothing', async () => {
    const unspent = Array.from({ length: 60 }, () => ({ quantity: 10n ** 15n, erc20TokenAddress: usdt.address })) as unknown as AppResource[];
    const all = new Map([['USDT', 60n * 10n ** 15n]]);
    const bal = { bySymbol: all, owned: all, unspent, settling: false, torn: false } as unknown as Balances;
    const got = await settle(fit({ token: usdt, wanted: 5n * 10n ** 15n, bal, most: 44, lastFees: new Map() }, async () => ({ fee: 5n * 10n ** 16n })));
    expect(got).toMatchObject({ problem: { code: 'manyPieces', most: '0 USDT' } });
  });

  it('nothing can be used: all of it is no amount, or money that is still on its way back', async () => {
    const nothing = (more: object) => ({ bySymbol: new Map(), owned: new Map([['USDT', 5n]]), unspent: [], settling: false, torn: false, ...more }) as unknown as Balances;
    for (const [bal, code] of [[nothing({}), 'badAmount'], [nothing({ settling: true }), 'tied'], [nothing({ settling: true, owned: new Map() }), 'badAmount']] as const) {
      expect(await settle(fit({ token: usdt, wanted: 'all', bal, most: 44, lastFees: new Map() }, () => Promise.reject(new Error('asked'))))).toMatchObject({ problem: { code } });
    }
  });
});

describe('a book of pretend money', () => {
  it.each(seeds(40))('says after each step what the screen said before it (%i)', async (seed) => {
    const c = chanceOf(seed);
    const books = new BrowserBooks();
    const prices: Record<string, number> = { PEPE: 4e-6, WBNB: 880, TSLAB: 421.1 };
    const wallet = new PracticeWallet(books, () => ({ market: async (symbols: string[]) => Object.fromEntries(symbols.map((s) => [s, { price: prices[s] } as Market])) }));
    wallet.pace = 0;
    for (let i = 0; i < 25; i++) {
      for (const s of Object.keys(prices)) prices[s]! *= 0.9 + c.next() * 0.22;
      const bal = await wallet.balances();
      const symbol = c.pick(Object.keys(prices));
      const coin = findToken(chain, symbol)!;
      const buying = c.some(0.5);
      const [give, get] = buying ? [usdt, coin] : [coin, usdt];
      const have = bal.bySymbol.get(give.symbol) ?? 0n;
      const wanted: Wanted = c.pick(['all' as const, have / 2n, have, toUnits(c.pick(['0.5', '1', '5', '10']), give.decimals)]);
      const away = c.some(0.2);
      const said = await settle(away ? wallet.prepareSend(give, wanted, { kind: 'wallet', address: `0x${'1'.repeat(40)}` }, bal) : wallet.prepareSwap(give, get, wanted, bal));
      if (said instanceof FeeRose) throw said;
      if (said instanceof Trouble) {
        expect(['badAmount', 'notEnough', 'feeShort', 'nothingLeft']).toContain(said.problem.code);
        continue;
      }
      expect(said.amount + said.fee <= have).toBe(true);
      const came = 'quote' in said ? BigInt((said as { quote: { minBuyAmount: string } }).quote.minBuyAmount) : 0n;
      if (away) await wallet.sendOut(give, said.amount, { kind: 'wallet', address: `0x${'1'.repeat(40)}` }, [], () => undefined);
      else await wallet.swap(give, get, said.amount, (said as unknown as { quote: never }).quote, [], () => undefined);
      const now = await wallet.balances();
      const near = (is: bigint, should: bigint, token = give) => expect(numberOf(is, token), `${symbol} ${buying ? 'buy' : 'sell'} ${String(wanted)}`).toBeCloseTo(numberOf(should, token), token === pepe ? 2 : 8);
      near(now.bySymbol.get(give.symbol) ?? 0n, have - said.amount - said.fee);
      if (!away) near(now.bySymbol.get(get.symbol) ?? 0n, (bal.bySymbol.get(get.symbol) ?? 0n) + came, get);
      const last = now.past.at(-1)!;
      expect(last.paid?.amount).toBeCloseTo(numberOf(said.amount, give), give === pepe ? 2 : 8);
    }
  });
});
