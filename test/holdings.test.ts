// What somebody has, what it is worth and whether it has gained: the numbers of the first screen.
import { describe, expect, it } from 'vitest';
import { costOf, moversOf, pictureOf } from '../miniapp/src/holdings.js';
import { SNAPSHOT, chainOf, findToken, toUnits } from '../src/core/config.js';

const chain = chainOf(SNAPSHOT);
const units = (symbol: string, amount: number): [string, bigint] => [symbol, toUnits(String(amount), findToken(chain, symbol)!.decimals)];
const owned = new Map([units('PEPE', 2_000_000), units('TSLAB', 0.1), units('USDT', 30), units('FLOKI', 0)]);
const market = { PEPE: { price: 0.00001, day: 4 }, TSLAB: { price: 400 } };

it('puts first what has moved most in a day, up or down, and leaves out what cannot be traded or has no known day', () => {
  const day = (price: number, day?: number) => ({ price, ...(day !== undefined && { day }) });
  const all = { PEPE: day(1, 3), FLOKI: day(1, -9), TSLAB: day(1, 0.5), WBNB: day(1), USDT: day(1, 20), NOPE: day(1, 50) };
  expect(moversOf(chain, all).map((c) => [c.symbol, c.day])).toEqual([['FLOKI', -9], ['PEPE', 3], ['TSLAB', 0.5]]);
});

describe('the balance', () => {
  it('has the cash first and then what is worth most, and adds up what has a price', () => {
    const { holdings, total, tied, unpriced } = pictureOf(chain, { owned, costs: new Map() }, market);
    expect(holdings.map((h) => [h.symbol, h.amount, h.value])).toEqual([['USDT', 30, 30], ['TSLAB', 0.1, 40], ['PEPE', 2_000_000, 20]]);
    expect([total, tied, unpriced]).toEqual([90, 0, false]);
    expect(holdings[2]).toMatchObject({ day: 4 });
  });

  it('says so when a coin has no price at the moment, and puts it last', () => {
    const { holdings, total, unpriced, profit } = pictureOf(chain, { owned, costs: new Map([['TSLAB', 35]]) }, { PEPE: market.PEPE });
    expect(holdings.map((h) => [h.symbol, h.value])).toEqual([['USDT', 30], ['PEPE', 20], ['TSLAB', undefined]]);
    // Nothing is known of what it has gained either.
    expect([total, unpriced, profit]).toEqual([50, true, undefined]);
  });

  it('knows what a step on its way has tied up', () => {
    const usable = new Map([units('PEPE', 500_000), units('USDT', 30), units('TSLAB', 0.1)]);
    const { holdings, tied, total } = pictureOf(chain, { owned, costs: new Map() }, market, usable);
    expect(holdings.map((h) => h.free)).toEqual([30, 0.1, 500_000]);
    expect([tied, total]).toEqual([15, 90]);
  });

  it('holds a gain only against what has cost something', () => {
    const gain = (...costs: Array<[string, number]>) => pictureOf(chain, { owned, costs: new Map(costs) }, market).profit;
    expect(gain(['PEPE', 16])).toEqual({ money: 4, pct: 25 });
    expect(gain(['PEPE', 25], ['TSLAB', 50])).toEqual({ money: -15, pct: -20 });
    // What was only received has no gain that anybody could work out, and spoils nobody else's.
    expect([gain(), gain(['PEPE', 0]), gain(['PEPE', 0], ['TSLAB', 32])]).toEqual([undefined, undefined, { money: 8, pct: 25 }]);
  });

  it('counts for a part of a coin a part of its cost, and never more than all of it', () => {
    const cost = (much: number, costs: Array<[string, number]> = [['PEPE', 16]]) => costOf({ owned, costs: new Map(costs) }, findToken(chain, 'PEPE')!, much);
    expect([cost(500_000), cost(2_000_000), cost(3_000_000), cost(500_000, [])]).toEqual([4, 16, 16, undefined]);
  });
});
