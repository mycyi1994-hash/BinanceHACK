// When what the bot goes by stays away: the price of a single coin, or the count of hidden records.
// Whoever relies on it is told, once, and so is whoever runs the bot.
import { beforeAll, describe, expect, it } from 'vitest';
import { Engine, type EngineOptions } from '../src/bot/engine.js';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { Sealer, Store } from '../src/bot/store.js';
import { depositAccountFromSeed, keyringFromSeed, newSeed, payAddressOf, viewKeysOf } from '../src/core/account.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import type { Mark } from '../src/core/crowd.js';
import { MADE_UP_PRICES } from '../src/core/prices.js';
import { withNames } from './counted.js';
import { PlayedAccount } from './played-account.js';
import { told } from './told.js';

const chain = chainOf(SNAPSHOT);
const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
/** Dec 22, 03:00 for somebody who has told no time zone. */
const START = Date.UTC(2026, 11, 22, 3);

beforeAll(() => initSdkNode());

function setup(extra: Partial<EngineOptions> = {}) {
  let now = START;
  const store = new Store();
  /** The coins without a price, and since when. */
  const gaps = new Map<string, number>();
  const prices = {
    prices: async (symbols: string[]) => Object.fromEntries(symbols.filter((s) => !gaps.has(s) && MADE_UP_PRICES[s]).map((s) => [s, MADE_UP_PRICES[s]])),
    noneSince: (s: string) => gaps.get(s),
    troubledSince: undefined as number | undefined,
  };
  const trouble: string[] = [];
  const engine = new Engine({ store, sealer: new Sealer(), chain, prices, mode: 'live', appUrl: 'https://example.test/', now: () => now, random: () => 0, onTrouble: (what) => void trouble.push(what), ...extra });
  /** Somebody with a real account who has bought these coins for 10 USDT each. Tells where their money comes in: at the address in use, and at one that was before it. */
  const person = async (id: number, ...symbols: string[]) => {
    const seed = newSeed();
    const keyring = keyringFromSeed(seed);
    const [depositAddress, before] = [1, 0].map((no) => depositAccountFromSeed(seed, no).address);
    engine.see(id, 'en');
    engine.onAccount(id, { payAddress: payAddressOf(keyring), depositAddress: depositAddress!, older: [before!], viewKeys: viewKeysOf(keyring) });
    const account = new PlayedAccount(() => now);
    account.receive('USDT', 1000, now - HOUR);
    for (const symbol of symbols) account.trade(['USDT', 10], [symbol, 10 / MADE_UP_PRICES[symbol]], 0, now - HOUR);
    await engine.onBalances(id, ...account.look());
    return [depositAddress!, before!];
  };
  /** One round of the bot. What it wants to say is delivered, unless Telegram does not take it. */
  const round = async (taken = true) => {
    const words = [...(await engine.tick()), ...engine.moments()];
    if (taken) for (const w of words) w.told();
    return words.map((w) => `${w.userId} ${w.about}: ${told([w.reply])}`);
  };
  return { engine, store, gaps, prices, trouble, person, round, wait: (ms: number) => (now += ms), at: () => now };
}

describe('a coin whose price stays away while all the others have one', () => {
  it('is told to whoever runs the bot after ten minutes, once, if anybody relies on it', async () => {
    const { gaps, prices, trouble, person, round, wait, at } = setup();
    await person(1, 'PEPE');
    await person(2, 'PEPE', 'FLOKI');
    const heard = async (ms = MINUTE) => (wait(ms), await round(), trouble.splice(0));
    gaps.set('PEPE', at()).set('TSLAB', at());
    expect(await heard(9 * MINUTE)).toEqual([]);
    // Nobody holds Tesla, so nobody misses its price.
    expect(await heard()).toEqual(['No price for PEPE for ten minutes']);
    expect(await heard()).toEqual([]);
    gaps.set('FLOKI', at());
    expect(await heard(9 * MINUTE)).toEqual([]);
    expect(await heard()).toEqual(['No price for PEPE, FLOKI for ten minutes']);
    // One of them is back. That is no news about the other one.
    gaps.delete('PEPE');
    expect(await heard()).toEqual([]);
    // Another gap is another message.
    gaps.set('PEPE', at());
    expect(await heard(11 * MINUTE)).toEqual(['No price for PEPE, FLOKI for ten minutes']);
    // While the whole list is silent, that is told elsewhere, and not coin by coin.
    gaps.clear();
    await heard();
    for (const s of ['PEPE', 'FLOKI']) gaps.set(s, at());
    prices.troubledSince = at();
    expect(await heard(HOUR)).toEqual([]);
    prices.troubledSince = undefined;
    expect(await heard()).toEqual(['No price for PEPE, FLOKI for ten minutes']);
  });

  it('is told to the people who rely on it after half an hour, once per gap, until they have heard it', async () => {
    const { gaps, person, round, store, wait, at } = setup();
    await person(1, 'PEPE');
    await person(2, 'TSLAB');
    gaps.set('PEPE', at());
    wait(29 * MINUTE);
    expect(await round()).toEqual([]);
    wait(MINUTE);
    const TOLD = [expect.stringMatching(/^1 blind: ⚠️ <b>I cannot watch some prices<\/b>\nPEPE\n\nNo price has come in since <tg-time [^>]+>Dec 22, 03:00 UTC<\/tg-time>\. Until it is back, I cannot send you price alerts or tell you when a coin you bought has fallen or risen a lot\./)];
    expect(await round(false)).toEqual(TOLD);
    expect(await round()).toEqual(TOLD);
    wait(5 * HOUR);
    expect(await round()).toEqual([]);
    // They begin to rely on another coin that is missing since the very same moment.
    gaps.set('TSLAB', gaps.get('PEPE')!);
    store.update(1, (u) => (u.positions = [...u.positions, { symbol: 'TSLAB', amount: 1, cost: 400 }]));
    expect(await round()).toEqual([expect.stringMatching(/^1 blind: .*\nPEPE, Tesla\n\nNo price has come in since .*Dec 22, 03:00/), expect.stringMatching(/^2 blind: .*\nTesla\n\nNo price has come in since .*Dec 22, 03:00/)]);
    expect(await round()).toEqual([]);
    gaps.delete('TSLAB');
    // It comes back, and goes again.
    gaps.delete('PEPE');
    expect(await round()).toEqual([]);
    gaps.set('PEPE', at());
    wait(29 * MINUTE);
    expect(await round()).toEqual([]);
    wait(MINUTE);
    expect(await round()).toEqual([expect.stringMatching(/\nPEPE\n\nNo price has come in since .*Dec 22, 08:30/)]);
  });

  it('concerns only those who have set something to be watched for it', async () => {
    const { engine, gaps, person, round, store, wait, at } = setup();
    await person(1, 'PEPE');
    for (const rule of ['stopLossPct', 'takeProfitPct']) engine.setRule(1, rule, null);
    // A coin that was sent, and whose price nobody knew: there is no line to be reached.
    await person(2);
    store.update(2, (u) => (u.positions = [{ symbol: 'PEPE', amount: 5, cost: 0, alerted: false, cheered: false }]));
    // An alert is reason enough, without holding any of it.
    await person(3);
    await engine.onText(3, 'tell me when pepe goes up 30%');
    // One line is enough, too.
    await person(4, 'PEPE');
    engine.setRule(4, 'stopLossPct', null);
    await person(5, 'PEPE');
    engine.setRule(5, 'takeProfitPct', null);
    gaps.set('PEPE', at());
    wait(31 * MINUTE);
    expect((await round()).map((s) => s.split(':')[0])).toEqual(['3 blind', '4 blind', '5 blind']);
  });

  it('is named with up to three others, with the time from which all of them are missing', async () => {
    const { engine, gaps, person, round, store, wait, at } = setup();
    await person(1, 'PEPE', 'FLOKI', 'CHEEMS', 'TUT', 'TSLAB');
    for (const s of ['PEPE', 'FLOKI', 'CHEEMS', 'TUT']) gaps.set(s, at());
    wait(10 * MINUTE);
    gaps.set('TSLAB', at());
    wait(30 * MINUTE);
    expect(await round()).toEqual([expect.stringMatching(/\nPEPE, FLOKI, CHEEMS and 2 more\n\nNo price has come in since .*Dec 22, 03:10/)]);
    // In Korean, by the clock of somebody in Seoul, and for somebody who came back after being forgotten.
    await engine.onButton(1, 'forget:yes');
    await person(1, 'PEPE');
    store.update(1, (u) => (u.lang = 'ko'));
    expect(await round()).toEqual([expect.stringMatching(/가격을 볼 수 없는 코인이 있습니다<\/b>\nPEPE\n\n12월 22일 12:00부터 가격이 들어오지 않습니다\./)]);
  });

  it('has no worth in the lists either: they name how many there are, and no money that nobody knows', async () => {
    const { engine, gaps, person, at } = setup();
    await person(1, 'PEPE', 'WBNB');
    const answer = async (text: string) => (await engine.onText(1, text))[0]!;
    const buttons = async (text: string) => (await answer(text)).buttons!.map((row) => row.map((b) => b.text));
    expect(await buttons('sell')).toEqual([['🐸 PEPE  10 USDT'], ['🔶 BNB  10 USDT'], ['← Menu']]);
    expect((await answer('sell pepe')).text).toContain('You have 1,063,829 PEPE, worth 10 USDT\n');
    expect((await answer('buy 1m pepe')).text).toContain('1,000,000 PEPE would cost about 9.40 USDT');
    gaps.set('PEPE', at());
    expect(await buttons('sell')).toEqual([['🔶 BNB  10 USDT'], ['🐸 PEPE  1,063,829'], ['← Menu']]);
    expect((await answer('sell pepe')).text).toContain('You have 1,063,829 PEPE\n');
    expect((await answer('buy 1m pepe')).text).not.toContain('would cost');
  });

  it('is said with its time when somebody asks for a trade', async () => {
    const { engine, gaps, person, store, wait, at } = setup();
    await person(1, 'PEPE');
    gaps.set('PEPE', at());
    const asked = async (text: string) => (await engine.onText(1, text))[0].text;
    wait(9 * MINUTE);
    for (const text of ['buy 10 pepe', 'sell half my pepe', 'tell me when pepe goes up 30%']) expect(await asked(text), text).toBe('I could not get a price for Pepe (PEPE) just now. Please try again in a moment.');
    wait(2 * MINUTE);
    for (const text of ['buy 10 pepe', 'sell half my pepe', 'tell me when pepe goes up 30%']) expect(await asked(text), text).toMatch(/^I have had no price for Pepe \(PEPE\) since <tg-time unix="1797908400" format="Dt">Dec 22, 03:00 UTC<\/tg-time>\. Please try again later\.$/);
    expect((await engine.onText(1, 'balance'))[0].text).toContain('no price right now');
    // The time is that of the person's own clock.
    store.update(1, (u) => (u.tz = 'Asia/Seoul'));
    expect(await asked('buy 10 pepe')).toContain('since Dec 22, 12:00.');
  });
});

describe('a count of the others that nobody can give', () => {
  it('is told after a day to those who wait for a better moment, once per gap, and they go on waiting', async () => {
    const crowd: { marks?: Mark[]; countedAt?: number; untoldSince?: (from: number) => number } = { countedAt: START };
    const { engine, person, round, store, wait, at } = setup({ crowd: crowd as EngineOptions['crowd'] });
    await person(1);
    await person(2);
    await engine.onButton(1, 'wait');
    wait(23 * HOUR);
    expect(await round()).toEqual([]);
    wait(HOUR);
    const TOLD = [expect.stringMatching(/^1 crowd: 👁️ <b>I cannot tell yet when you will be better hidden<\/b>\n\nSince .*Dec 22, 03:00.* no public server has told me who puts in how much, so I cannot count the other users\. I keep trying/)];
    expect(await round(false)).toEqual(TOLD);
    expect(await round()).toEqual(TOLD);
    wait(40 * HOUR);
    expect(await round()).toEqual([]);
    expect(store.user(1).waitForCrowd).toBe(true);
    // Somebody who left and came back is told like anybody new, by their own clock.
    await engine.onButton(1, 'forget:yes');
    await person(1);
    await engine.onButton(1, 'wait');
    store.update(1, (u) => (u.tz = 'Asia/Seoul'));
    expect(await round()).toEqual([expect.stringContaining('Since Dec 22, 12:00 no public server')]);
    store.update(1, (u) => (u.tz = 'UTC'));
    // Counted once in between, then silence again.
    crowd.countedAt = at();
    wait(23 * HOUR);
    expect(await round()).toEqual([]);
    wait(2 * HOUR);
    expect(await round()).toEqual([expect.stringMatching(/Since Dec 24, 19:00 no public server/)]);
    // They are counted again: five have put something in since. But nobody tells who that was, and it may have been one person. After a day that is told, too.
    const nameless = Array.from({ length: 24 * 7 }, (_, i): Mark => ({ at: at() - i * HOUR, total: 1, there: { USDT: 2_800 - 25 * Math.floor(i / 5) } })).reverse();
    let [since, asked] = [at() - 23 * HOUR, 0];
    Object.assign(crowd, { marks: nameless, countedAt: at(), untoldSince: (from: number) => ((asked = from), since) });
    expect(await round()).toEqual([]);
    since -= HOUR;
    expect(await round()).toEqual([expect.stringMatching(/Since Dec 24, 20:00 no public server has told me who puts in how much/)]);
    // It is about what has come since their own money came in, and nothing before that.
    expect([await round(), asked]).toEqual([[], START + 63 * HOUR]);
    expect(store.user(1).waitForCrowd).toBe(true);
    // And when it is known, they hear what they have waited for.
    crowd.marks = withNames(nameless);
    expect(await round()).toEqual([expect.stringMatching(/^1 crowd: 👁️ <b>You are better hidden now<\/b>\n\nSince your money came in, 5 other users have put in/)]);
    expect(store.user(1).waitForCrowd).toBeUndefined();
  });
});

describe('a count of which only a part is certain', () => {
  it('is no reason to tell somebody who waits that it is better now, when it turns out that there are no more of them than before', async () => {
    const crowd: { marks?: Mark[]; untoldSince?: () => number | undefined } = {};
    const { engine, person, round, store, wait, at } = setup({ crowd: crowd as EngineOptions['crowd'] });
    await person(1);
    wait(40 * HOUR);
    /** Every three hours somebody puts in 100. Of the first ones it is certain that they were different people. Who the last five were stands in `last`. */
    const marks = (certain: number, last: (i: number) => Mark['by']): Mark[] =>
      Array.from({ length: certain + 6 }, (_, i): Mark => ({ at: START + i * 3 * HOUR, total: 100 + i, there: { USDT: 5_000 + 100 * i }, by: i === 0 ? undefined : i <= certain ? [[`p${i}`, 100]] : last(i) }));
    const press = async (certain: number) => {
      await engine.onButton(1, 'unwait');
      Object.assign(crowd, { marks: marks(certain, () => undefined), untoldSince: at });
      const { text } = (await engine.onButton(1, 'wait'))[0]!;
      expect(text).toContain('How long that takes cannot be said right now.');
      expect(await round()).toEqual([]);
      crowd.untoldSince = () => undefined;
    };
    // Five for certain, and five more of whom nobody knows. Then a node tells that these were sales. Whoever pressed the button had those five already, and waits for more.
    await press(5);
    crowd.marks = marks(5, () => []);
    expect([await round(), store.user(1).waitForCrowd]).toEqual([[], true]);
    crowd.marks = marks(5, (i) => [[`p${i}`, 100]]);
    expect(await round()).toEqual([expect.stringMatching(/^1 crowd: 👁️ <b>You are well hidden now<\/b>\n\nSince your money came in, 10 other users have put in/)]);
    // Two for certain: with three of them it is better, and that may be as soon as it is known.
    await press(2);
    crowd.marks = marks(2, () => []);
    expect([await round(), store.user(1).waitForCrowd]).toEqual([[], true]);
    crowd.marks = marks(2, () => [['p9', 100]]);
    expect(await round()).toEqual([expect.stringMatching(/^1 crowd: 👁️ <b>You are better hidden now<\/b>\n\nSince your money came in, 3 other users have put in/)]);
  });
});

describe('a count that one stands in oneself', () => {
  it('names as others only those who are, whichever of the own addresses the money came from, and also before the account shows it', async () => {
    const crowd: { marks?: Mark[] } = {};
    const { engine, person, wait } = setup({ crowd: crowd as EngineOptions['crowd'] });
    const [inUse, before] = (await person(1)).map((address) => address.slice(2, 10).toLowerCase());
    await person(2);
    wait(36 * HOUR);
    // Both had put money in an hour before. Since then it was the first one alone, once from each address.
    crowd.marks = [[-2], [0], [12, before!], [36, inUse!]].map(([hours, who], i): Mark => ({ at: START + Number(hours) * HOUR, total: 100 + i, there: { USDT: who ? 5_000 + 100 * i : 5_000 }, by: who ? [[String(who), 100]] : undefined }));
    const answer = async (id: number) => told((await engine.onButton(id, 'eye'))!);
    expect(await answer(1)).toContain('<b>A trade now would be easy to link to you.</b>\nSince your deposit, nobody else has put in even 1 USDT.');
    expect(await answer(2)).toContain('<b>Up to 100 USDT, a trade now could be narrowed down to a few people.</b>\nSince your deposit, 2 others have put in 100 USDT or more.');
  });
});

describe('a record that is odd', () => {
  it('costs only its own person the alerts, and whoever runs the bot hears of it', async () => {
    const { engine, gaps, person, round, store, trouble, wait, at } = setup({ crowd: { marks: undefined, countedAt: START } });
    for (const id of [1, 2, 3]) {
      await person(id, 'PEPE');
      await engine.onButton(id, 'wait');
    }
    store.update(2, (u) => (u.tz = 'Mars/Olympus'));
    gaps.set('PEPE', at());
    wait(25 * HOUR);
    trouble.length = 0;
    expect((await round()).map((s) => s.split(':')[0])).toEqual(['1 blind', '3 blind', '1 crowd', '3 crowd']);
    expect(trouble).toEqual(['No price for PEPE for ten minutes', 'The alerts and schedules of one person could not be checked', 'The alerts and schedules of one person could not be checked']);
    // One that is odd in such a way that not even its coins can be listed.
    store.update(2, (u) => Object.assign(u, { tz: 'UTC', alerts: [null] }));
    gaps.set('PEPE', at());
    wait(25 * HOUR);
    expect((await round()).map((s) => s.split(':')[0])).toEqual(['1 blind', '3 blind', '2 crowd']);
  });
});
