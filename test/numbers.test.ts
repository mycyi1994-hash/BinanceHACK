// Every number from both sides: what a screen shows can be typed back, what the phone works out is
// what the bot books, and no digit of what somebody writes gets lost. The sums are made up at
// random, but they are the same ones each time.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Amount, sharesOf, wantedOf } from '../miniapp/src/amount.js';
import { prepareOrder, prepareTrade } from '../miniapp/src/live.js';
import { PracticeWallet } from '../miniapp/src/practice.js';
import { dotted, figure, firm, owned } from '../miniapp/src/ui.js';
import { Engine, type Reply } from '../src/bot/engine.js';
import { Sealer, Store } from '../src/bot/store.js';
import { CASH_SYMBOL, SNAPSHOT, chainOf, numberOf, toUnits, tradableTokens } from '../src/core/config.js';
import { amount, brief, cash, held, percent, price } from '../src/core/format.js';
import { type Level, asTyped, nearlyAll } from '../src/core/hiding.js';
import { uncover } from '../src/core/html.js';
import { parseIntent } from '../src/core/intent.js';
import type { Book } from '../src/core/practice.js';
import { MadeUpPrices } from '../src/core/prices.js';
import { type Step, follow, linksAmong } from '../src/core/trail.js';
import type { Intent } from '../src/core/wishes.js';

const chain = chainOf(SNAPSHOT);
const coins = tradableTokens(chain).filter((t) => t.symbol !== CASH_SYMBOL);

/** Numbers from 0 up to 1, the same row for the same seed. */
const dice = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const oneOf = <T>(chance: () => number, list: readonly T[]): T => list[Math.floor(chance() * list.length)];
/** Something between two powers of ten, small ones as often as large ones. */
const spread = (chance: () => number, from: number, to: number) => 10 ** (from + chance() * (to - from));

const line = (i: Intent): string => {
  switch (i.kind) {
    case 'buy': return `buy ${i.token.symbol} ${Number(i.spend)}`;
    case 'sell': return `sell ${i.token.symbol} ${Number(i.fraction.toFixed(4))}`;
    case 'plan': return `plan ${i.token.symbol} ${i.spend} ${i.time.every} ${i.time.weekday ?? i.time.monthday ?? ''}`.trim();
    case 'alert': return `alert ${i.token.symbol} ${i.when ?? '?'} ${i.pct ? `${i.pct}%` : i.price}${i.move ? ' move' : ''}${i.odd ? ` (${i.odd.join(' ')})` : ''}`;
    case 'when': return `when ${i.side} ${i.token.symbol} ${i.when ?? '?'} ${i.pct ? `${i.pct}%` : i.price}`;
    case 'pick': return ['pick', i.purpose, i.token?.symbol].filter(Boolean).join(' ');
    case 'unsure': return `sure? ${line(i.guess)}`;
    case 'unknown': return `? ${i.reason}`;
    default: return i.kind;
  }
};
const read = (said: string) => line(parseIntent(chain, said));

it('writes so much of a coin with all that matters of it, and without a fraction only from a thousand on', () => {
  const written = [0, 0.000012346, 0.5, 0.99999, 1, 12.3456789, 750.25, 999.99, 1000, 1000.99, 7_906_304.7].map(amount);
  expect(written).toEqual(['0', '0.00001235', '0.5', '1', '1', '12.3457', '750.25', '999.99', '1,000', '1,000', '7,906,304']);
});

describe('a number in a sentence', () => {
  it('keeps all its digits, whatever stands around it', () => {
    const frames: Array<[said: string, meant: string]> = [
      ['buy N usdt of pepe', 'buy PEPE N'], ['buy $N of pepe', 'buy PEPE N'], ['buy pepe for $N, thanks', 'buy PEPE N'],
      ['alert me when pepe hits N', 'alert PEPE ? N'], ['alert pepe > N', 'alert PEPE above N'], ['alert pepe < N', 'alert PEPE below N'],
      ['tell me when pepe is less than N', 'alert PEPE below N'], ['buy pepe at < N', 'when buy PEPE below N'],
      ['페페 N달러 사줘', 'buy PEPE N'], ['페페 N달러어치 사줘', 'buy PEPE N'], ['$N로 페페 사줘', 'buy PEPE N'],
      ['페페 N 되면 알려줘', 'alert PEPE ? N'], ['페페 N이면 알려줘', 'alert PEPE ? N'], ['페페 N일 때 알려줘', 'alert PEPE ? N'],
      ['페페 $N일 때 알려줘', 'alert PEPE ? N'], ['페페 N달러일 때 알려줘', 'alert PEPE ? N'], ['페페가 N일 경우 알려줘', 'alert PEPE ? N'],
      ['페페 N 이하로 떨어지면 알려줘', 'alert PEPE below N'], ['페페 N달러보다 비싸지면 알려줘', 'alert PEPE above N'],
    ];
    const chance = dice(1);
    const wrong = new Set<string>();
    for (let i = 0; i < 150; i++) {
      const whole = Math.ceil(spread(chance, 0, 6));
      const [text, n] = oneOf(chance, [[String(whole), whole], [whole.toLocaleString('en-US'), whole], [`${whole}.${String(i % 100).padStart(2, '0')}`, whole + (i % 100) / 100], [price(spread(chance, -9, 0)), undefined]] as Array<[string, number | undefined]>);
      for (const [said, meant] of frames) {
        const [asked, want] = [said.replace('N', () => text), meant.replace('N', String(n ?? Number(text)))];
        if (read(asked) !== want) wrong.add(`${asked} → ${read(asked)}, not ${want}`);
      }
    }
    expect([...wrong]).toEqual([]);
  });

  it('is not taken for something else than it was', () => {
    const rows: Array<[string, string]> = [
      // Other money is not ours, whatever its sign.
      ['buy ₹500 of pepe', '? only-usdt'], ['buy ₹ 500 pepe', '? only-usdt'], ['buy 500₽ of pepe', '? only-usdt'], ['buy 50¢ of pepe', '? only-usdt'], ['buy ₿2 of pepe', '? only-usdt'],
      ['buy link < 20', 'when buy LINK below 20'], ['비앤비 < 800 사줘', 'when buy WBNB below 800'], ['buy 10 pepe <3', 'buy PEPE 10'],
      // Two days in one sentence are more than one schedule.
      ['매주 월, 수 비앤비 5달러 사줘', '? time'], ['매주 월·수 비앤비 5달러 사줘', '? time'], ['매주 금 비앤비 5달러 사줘', 'plan WBNB 5 week 5'], ['매주 금 5달러 사줘', 'pick plan'],
      ['매달 말일에 페페 5달러', '? time'], ['매월 22일마다 비앤비 5달러 사줘', 'plan WBNB 5 month 22'],
      // Money that comes back from a coin is a sale.
      ['get 10 dollars back from pepe', 'pick sell PEPE'], ['convert all my pepe to dollars', 'sell PEPE 1'], ['swap half pepe', 'sell PEPE 0.5'], ['페페 전부 환전해줘', 'sell PEPE 1'],
      ['페페로 10달러 바꿔줘', 'buy PEPE 10'], ['swap 10 usdt to pepe', 'buy PEPE 10'],
      // The number belongs to the name.
      ['나스닥 100에 10달러 매수', 'buy QQQB 10'], ['buy 10 of nasdaq-100', 'buy QQQB 10'], ['S&P 500 10달러 사줘', 'buy SPYB 10'],
      ['비앤비 10% 이상 떨어지면 알려줘', 'alert WBNB below 10%'], ['비앤비 10% 떨어졌을 때 알려줘', 'alert WBNB below 10%'], ['비앤비 50달러 이상 오르면 알려줘', 'alert WBNB above 50 move'],
      ['alert me when bnb drops over 10%', 'alert WBNB below 10%'], ['alert me when bnb has dropped 10%', 'alert WBNB below 10%'], ['buy up to 10 usdt of pepe', 'buy PEPE 10'],
      ['sell two thirds of my pepe', 'sell PEPE 0.6667'], ['페페 삼분의 일 팔아줘', 'sell PEPE 0.3333'],
    ];
    expect(rows.map(([said]) => [said, read(said)])).toEqual(rows);
  });
});

describe('what a screen shows', () => {
  it('stands next to its neighbours with a dot between them, and what there is nothing to say of leaves no dot behind', () => {
    const read = (...parts: string[]) => dotted(...parts).replace(/<[^>]*>/g, '');
    expect([read('every day', 'practice'), read('every day', ''), read('', '')]).toEqual(['Every day ·\u00a0Practice', 'Every day', '']);
  });

  it('can be typed back, and then means all there is', () => {
    const chance = dice(2);
    for (let i = 0; i < 3000; i++) {
      const token = oneOf(chance, [chain.tokens.find((t) => t.symbol === CASH_SYMBOL)!, ...coins]);
      const have = toUnits(spread(chance, -1, 7).toFixed(Math.min(token.decimals, 12)), token.decimals);
      const amount = new Amount(token);
      const [shown] = owned(numberOf(have, token), token.symbol).split(' ');
      amount.read(shown);
      expect([amount.odd, wantedOf({ amount, have, quick: [], about: () => '' })], `${shown} of ${have} ${token.symbol}`).toEqual([false, 'all']);
    }
  });

  it('never is more than there is, never less for more, and never nothing for something', () => {
    const chance = dice(3);
    const worth = (text: string) => Number(text.replace(/[,$+%]/g, '').replace('−', '-'));
    for (let i = 0; i < 5000; i++) {
      const n = spread(chance, -10, 13);
      const more = n * (1 + chance() ** 4);
      for (const [name, write] of Object.entries({ cash, price, 'held.cash': held.cash, 'held.amount': held.amount })) {
        expect(write(n), name).toMatch(/^(\d{1,3}(,\d{3})*|\d+)(\.\d+)?$/);
        expect(worth(write(more)), `${name} ${n} ${more}`).toBeGreaterThanOrEqual(worth(write(n)));
        if (name.startsWith('held')) expect(worth(write(n)), `${name} ${n}`).toBeLessThanOrEqual(n * (1 + 1e-9));
        else expect(worth(write(n)), `${name} ${n}`).toBeGreaterThan(0);
      }
      expect(worth(percent(n)) / n, String(n)).toBeCloseTo(1, n > 100 ? 2 : n > 10 ? 1 : -10);
    }
  });

  it('is short in a list from a thousand millions on, counted as people count in either language, and never more than there is', () => {
    const said: Array<[n: number, en: string, ko: string]> = [
      [0.0123456, '0.01234', '0.01234'], [2_000_000, '2,000,000', '2,000,000'], [999_999_999.9, '999,999,999', '999,999,999'],
      [1e9, '1B', '10억'], [8_333_333_333, '8.33B', '83.3억'], [99_999_999_999, '99.9B', '999억'], [123_456_789_012, '123B', '1,234억'],
      [1e12, '1T', '1조'], [9_876_543_210_987, '9.87T', '9.87조'], [12_345e12, '12,345T', '12,345조'],
    ];
    for (const [n, en, ko] of said) expect([brief(n, 'en'), brief(n, 'ko')], String(n)).toEqual([en, ko]);
  });
});

describe('the same thing worked out twice', () => {
  beforeEach(() => vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => {} }));
  afterEach(() => vi.unstubAllGlobals());

  /** A practice account in the chat, and the phone that looks at the very same one. */
  async function bothSides() {
    let now = Date.UTC(2026, 11, 22, 3);
    const [store, prices] = [new Store(), new MadeUpPrices()];
    const engine = new Engine({ store, sealer: new Sealer(), chain, prices, mode: 'practice', now: () => now, random: () => 0 });
    engine.see(1, 'en');
    await engine.onStart(1, 'practice');
    store.update(1, (u) => void Object.assign(u.rules, { maxPerTrade: null, maxPerDay: null }));
    const book = (): Book => store.user(1).practice!;
    const known = new Map<string, number>();
    const market = async (symbols: string[]) => Object.fromEntries(symbols.filter((s) => known.has(s)).map((s) => [s, { price: known.get(s)! }]));
    const books: ConstructorParameters<typeof PracticeWallet>[0] = { read: async () => structuredClone(book()), top: async () => {}, join: async () => {}, trade: async () => 0, send: async () => {}, priced: async (_symbols, real) => real };
    const phone = new PracticeWallet(books, () => ({ market }) as never);
    phone.pace = 0;
    const texts = (replies: Reply[]) => replies.map((r) => `${uncover(r.text).replace(/<[^>]+>/g, '')}\n${r.buttons?.flat().map((b) => b.data).join(' ')}`).join('\n');
    return {
      store, engine, phone, book,
      cost: (symbol: string, n: number) => (known.set(symbol, n), prices.set(symbol, n)),
      hold: (cashLeft: number, positions: Array<[symbol: string, amount: number, cost: number]>) =>
        store.update(1, (u) => void (u.practice = { ...u.practice!, cash: cashLeft, positions: positions.map(([symbol, amount, cost]) => ({ symbol, amount, cost })) })),
      press: async (data: string) => ((now += 1000), texts(await engine.onButton(1, data))),
      say: async (text: string) => ((now += 1000), texts(await engine.onText(1, text))),
    };
  }

  it('is the same account at the start: 100 USDT are 100 USDT', async () => {
    const { phone } = await bothSides();
    expect((await phone.balances()).bySymbol.get(CASH_SYMBOL)).toBe(100n * 10n ** 18n);
  });

  it('an order of the chat is booked in the figures that the phone has shown', async () => {
    const chance = dice(4);
    const wrong: string[] = [];
    let compared = 0;
    for (let i = 0; i < 400; i++) {
      const w = await bothSides();
      const [{ symbol }, worth, px] = [oneOf(chance, coins), spread(chance, 0, 4), spread(chance, -7, 4)];
      w.cost(symbol, px);
      w.hold(spread(chance, 0, 4), [[symbol, worth / px, worth]]);
      const what = chance() < 0.5 ? `buy:a:${symbol}:${oneOf(chance, [5, 10, 25, 13.37, w.book().cash])}:p` : `sell:f:${symbol}:${oneOf(chance, [25, 50, 97, 100, 33])}:p`;
      const id = /ok:(\w+)/.exec(await w.press(what))?.[1];
      if (!id) continue;
      const shown = await prepareOrder(w.phone, { ...w.store.order(id)!, left: 1 } as never);
      await w.press(`ok:${id}`);
      const { paid, got } = w.book().trail!.at(-1)!;
      const [phone, bot] = [[figure(shown.given, paid!.symbol), figure(shown.received, got!.symbol)], [figure(paid!.amount, paid!.symbol), figure(got!.amount, got!.symbol)]].map((x) => x.join(' → '));
      if (phone !== bot) wrong.push(`${what}: ${phone} on the phone, ${bot} in the book`);
      compared++;
    }
    expect(compared).toBeGreaterThan(250);
    expect(wrong).toEqual([]);
  });

  it('a share is the same on the button of the phone and in the chat', async () => {
    const chance = dice(5);
    const w = await bothSides();
    for (let i = 0; i < 300; i++) {
      const [token, px, worth] = [oneOf(chance, coins), spread(chance, -9, 5), spread(chance, 0, 5)];
      w.cost(token.symbol, px);
      w.hold(0, [[token.symbol, worth / px, worth]]);
      const have = (await w.phone.balances()).bySymbol.get(token.symbol)!;
      for (const { n, units } of sharesOf(have, token, px)) {
        const id = /ok:(\w+)/.exec(await w.press(`sell:f:${token.symbol}:${n}:p`))![1];
        expect(Number(w.store.order(id)!.sellAmount) / numberOf(units, token), `${n} % of ${worth / px} ${token.symbol}`).toBeCloseTo(1, 5);
      }
    }
  });

  it('whoever types what the phone shows gets the trade, with the fee taken out of it', async () => {
    const chance = dice(6);
    for (let i = 0; i < 200; i++) {
      const w = await bothSides();
      const [token, px, money] = [oneOf(chance, coins), spread(chance, -9, 4), spread(chance, 0, 4)];
      w.cost(token.symbol, px);
      w.hold(money, []);
      const { bySymbol } = await w.phone.balances();
      const cashToken = chain.tokens.find((t) => t.symbol === CASH_SYMBOL)!;
      const amount = new Amount(cashToken);
      amount.read(held.cash(money));
      const p = await prepareTrade(w.phone, 'buy', token.symbol, wantedOf({ amount, have: bySymbol.get(CASH_SYMBOL)!, quick: [], about: () => '' }));
      expect((p.given + p.feeGiven) / money, String(money)).toBeCloseTo(1, 9);
    }
  });

  it('the total is what its lines add up to', async () => {
    const chance = dice(7);
    for (let i = 0; i < 200; i++) {
      const w = await bothSides();
      w.cost('PEPE', 0.000004);
      w.hold(spread(chance, 0, 4), []);
      const text = await w.press('bal');
      expect(/💰 ([\d.,]+)/.exec(text)![1]).toBe(/💵 Cash: ([\d.,]+)/.exec(text)![1]);
    }
  });

  it('what is worth less than the fee is not offered for sale again and again', async () => {
    const w = await bothSides();
    w.cost('PEPE', 0.000004);
    w.hold(50, [['PEPE', 1213, 0.0114]]);
    w.cost('PEPE', 0.000003);
    expect(await w.engine.tick()).toEqual([]);
    expect(await w.press('sell:f:PEPE:100:p')).toContain('What you have of Pepe (PEPE) is worth less than AnomaPay’s fee');
    w.hold(0.02, []);
    expect(await w.press('buy:a:PEPE:0.02:p')).toContain('is worth less than AnomaPay’s fee');
    w.hold(0.03, []);
    expect(await w.press('buy:a:PEPE:0.03:p')).toContain('ok:');
  });

  it('"up 5 dollars" is a distance also for a coin that costs less than ten', async () => {
    const w = await bothSides();
    for (const [px, up, target] of [[9.8, 5, '14.80'], [21.4, 11, '32.40'], [21.4, 10, '31.40'], [9.8, 12, '12']] as const) {
      w.cost('UNI', px);
      expect(await w.say(`alert uni up ${up} dollars`), `${px} + ${up}`).toContain(`${target} USDT`);
    }
    // Nobody waits for it to lose two thirds of what it costs, but down to 10 it can go.
    w.cost('UNI', 15);
    expect(await w.say('alert uni down 10 dollars')).toContain('UNI below 10 USDT');
    expect(await w.say('alert uni down 5 dollars')).toContain('UNI below 10 USDT');
  });
});

describe('how easily somebody can be recognised', () => {
  it('never gets easier with more people around', () => {
    const [chance, rank, DAY] = [dice(8), { easy: 0, possible: 1, hard: 2 } satisfies Record<Level, number>, 86_400_000];
    for (let i = 0; i < 3000; i++) {
      const [spend, bought] = [spread(chance, 0, 4), spread(chance, 0, 9)];
      let at = 0;
      const next = () => (at += Math.round(oneOf(chance, [40 * 60_000, DAY, 10 * DAY]) * chance()));
      const sold = oneOf(chance, [bought, bought / 2, nearlyAll(bought, true, spend), asTyped(bought / 2, true), bought * chance()]);
      const steps: Step[] = [
        { kind: 'in', at: next(), got: { symbol: CASH_SYMBOL, amount: oneOf(chance, [spend, spend * 2, 100]) }, open: oneOf(chance, [true, undefined]) },
        { kind: 'trade', at: next(), paid: { symbol: CASH_SYMBOL, amount: spend }, got: { symbol: 'PEPE', amount: bought } },
        { kind: 'trade', at: next(), paid: { symbol: 'PEPE', amount: sold }, got: { symbol: CASH_SYMBOL, amount: spend * (sold / bought) } },
      ].slice(0, 2 + Math.round(chance())) as Step[];
      const perDay = spread(chance, -1, 3);
      const levels = [0, 1, 3, 30].map((k) => rank[follow(steps, steps.at(-1)!, linksAmong(steps, (from, to) => Math.floor(((to - from) / DAY) * perDay * k))).level]);
      expect(levels, JSON.stringify(steps)).toEqual([...levels].sort());
    }
  });
});

it('knows how wide a figure is, a Korean letter for one and a half: at the largest letters a long one is a little smaller', () => {
  const signs = (text: string) => Number(/--signs:([\d.]+)/.exec(firm(text))![1]);
  expect([signs('$12.50'), signs('3개'), signs('1,234,567 PEPE'), signs('&lt;0.1%')]).toEqual([6, 2.5, 14, 5]);
});
