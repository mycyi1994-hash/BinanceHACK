// What the phone says about what others see, and what it keeps to itself: the two pages on the back of
// the card, the public record below them, the picture of the crowd, the word on the home screen, and the
// cover over one's own amounts. The screens are read as text; no browser and no server are needed for that.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Look } from '../miniapp/src/balance-now.js';
import type { What } from '../miniapp/src/job.js';
import type { Wallet } from '../miniapp/src/wallet.js';
import { addedUp } from '../src/core/company.js';
import { SNAPSHOT, chainOf, toUnits } from '../src/core/config.js';
import type { Mark } from '../src/core/crowd.js';
import { textOf } from '../src/core/html.js';
import type { Step } from '../src/core/trail.js';
import { withNames } from './counted.js';

const shown = vi.hoisted(() => ({ sheets: [] as string[], toasts: [] as string[], acts: {} as Record<string, () => void>, look: undefined as unknown }));
vi.mock('../miniapp/src/telegram.js', () => ({ inTelegram: false, withBot: false, tg: undefined, telegramUser: () => undefined, languageTag: () => 'en-US', telegramStores: () => [], buzz: () => undefined, openLink: () => undefined }));
vi.mock('../miniapp/src/nav.js', () => ({
  sheet: (html: string) => {
    shown.sheets.push(html);
    return { on: () => undefined, close: () => undefined, fill: () => undefined, acts: (acts: typeof shown.acts) => void (shown.acts = acts), has: () => null, root: { querySelectorAll: () => [] } };
  },
  toast: (what: string) => void shown.toasts.push(what),
}));

/** The account as the screen before has read it. */
vi.mock('../miniapp/src/balance-now.js', async (original) => ({ ...(await original<object>()), lastLook: () => shown.look }));

const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;
const NOW = new Date(2026, 11, 20, 15, 30).getTime();
const MINE = `0x${'ab'.repeat(18)}c1d2`;
const CHAIN = chainOf(SNAPSHOT);

const usdt = (amount: number) => ({ symbol: 'USDT', amount });
const pepe = (amount: number) => ({ symbol: 'PEPE', amount });
const came = (ago: number, n: number): Step => ({ kind: 'in', at: NOW - ago, got: usdt(n) });
const buy = (ago: number, n: number, units: number, hash?: string): Step => ({ kind: 'trade', at: NOW - ago, paid: usdt(n), got: pepe(units), hash });
const sell = (ago: number, units: number, n: number): Step => ({ kind: 'trade', at: NOW - ago, paid: pepe(units), got: usdt(n) });

const holding = (symbol: string, amount: number, value: number) => ({ symbol, amount, value, free: amount, units: 1n, token: { symbol, address: `0x${symbol}` } });
const looked = (past: Step[], holdings = [holding('USDT', 50, 50), holding('PEPE', 1_000_000, 4)], synced = true) =>
  ({ bal: { synced }, seen: { past, chain: CHAIN, bySymbol: new Map(holdings.map((h) => [h.symbol, toUnits(String(h.amount), 18)])) }, picture: { holdings, total: holdings.reduce((n, h) => n + h.value, 0), tied: 0, unpriced: false } }) as unknown as Look;
/** So many times in the last ten days somebody else has put in `sum` USDT, at an even pace, and it was looked at every hour. `own`: what is among it of one's own. */
const marks = (times: number, sum = 1000, own: Step[] = []): Mark[] =>
  withNames(Array.from({ length: 241 }, (_, i) => NOW - (240 - i) * HOUR).map((at, i) => ({ at, total: i, there: { USDT: 1e7 + sum * Math.floor((times * i) / 240 + 0.5) + addedUp(own.filter((s) => s.at <= at))('USDT') } })), own);

let kept: Map<string, string>;
/** The app as it is after it was opened. */
async function open() {
  vi.resetModules();
  const [eye, { state }, cover, steps, ui, records, notes] = await Promise.all([
    import('../miniapp/src/screens/eye.js'), import('../miniapp/src/state.js'), import('../miniapp/src/discreet.js'), import('../miniapp/src/step-words.js'), import('../miniapp/src/ui.js'), import('../miniapp/src/screens/records.js'), import('../miniapp/src/notes.js'),
  ]);
  state.wallet = { payAddress: `0x${'5'.repeat(64)}`, depositAccount: { address: MINE }, depositAddresses: [MINE] } as unknown as Wallet;
  return { ...eye, ...cover, ...steps, ...ui, ...records, writeNote: notes.writeNote, state };
}
/** The two pages: which one is in front, and of each what stands at the top, the sum, and what stands on the strip. A bar is written as ▇, and ≈ is what is still on its way. */
const pages = (html: string) => {
  const part = (page: string, what: RegExp) => textOf(page.match(what)?.[1].replace(/<i class="bar".*?<\/i>/g, '▇').replace(/<i class="wait".*?<\/i>/g, '≈') ?? '').replace(/\s+/g, ' ').trim();
  return html.split('<div class="paper').slice(1).map((page) => ({
    name: part(page, /<span class="cap">(.*?)<\/span>/), sum: part(page, /<span class="sum">(.*?)<\/span><\/p>/),
    who: part(page, /<\/span><\/span>(.*?)<\/button>/), front: page.includes('aria-hidden="false"'),
  }));
};
const count = (html: string, what: string | RegExp) => html.split(what).length - 1;

beforeEach(() => {
  kept = new Map();
  shown.sheets = [];
  shown.toasts = [];
  shown.look = undefined;
  vi.useFakeTimers({ now: NOW, toFake: ['Date'] });
  vi.stubGlobal('localStorage', { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) });
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('the back of the card', () => {
  const past = [came(3 * DAY, 60), buy(2 * DAY, 5, 1_000_000), came(DAY, 4)];

  it('leaves out here what an ordinary bot would have shown of this very account', async () => {
    const app = await open();
    expect(pages(app.versus(looked(past), false, false, false))).toEqual([{ name: 'Hidden from others', sum: '▇', who: '▇', front: true }, { name: 'With an ordinary bot', sum: '$54.00', who: '0xabab…c1d2', front: false }]);
  });

  it('has one page in front and one behind it, and only the one behind can be pressed or is silent', async () => {
    const app = await open();
    const at = (red: boolean) => app.versus(looked(past), false, red, true);
    expect([false, true].map((red) => pages(at(red)).map((p) => p.front))).toEqual([[true, false], [false, true]]);
    for (const red of [false, true]) expect([count(at(red), ' disabled'), count(at(red), 'aria-hidden="true"'), at(red).match(/data-at="(\d)"/)![1]]).toEqual([1, 1, red ? '1' : '0']);
    // Only what a press has just brought to the front comes there by moving.
    expect([at(true).includes('swapped'), app.versus(looked(past), false, true, false).includes('swapped')]).toEqual([true, false]);
  });

  it('says that it is an example as long as there is nothing of one’s own, and does not put the own address next to made-up sums', async () => {
    const app = await open();
    const ordinary = (l: Look) => pages(app.versus(l, false, false, false))[1];
    expect(ordinary(looked([], []))).toMatchObject({ name: 'Ordinary bot (example)', sum: '$120.00', who: '0x1234…5678' });
    // Pretend money has no address either.
    app.state.practice = {} as never;
    expect(ordinary(looked(past))).toMatchObject({ name: 'With an ordinary bot', sum: '$54.00', who: '0x1234…5678' });
    // Everything was sold and sent away: that is one's own past, and no example.
    app.state.practice = null;
    expect(ordinary(looked(past, []))).toMatchObject({ name: 'With an ordinary bot', sum: '$0.00', who: '0xabab…c1d2' });
  });

  it('names no figure while nothing is known, and no sum while the amounts are covered', async () => {
    const app = await open();
    expect(app.versus(undefined, true, false, false)).not.toMatch(/\$|0x|\d (coins?|trades?)|example/);
    // A part of the account is not there yet: nothing would be wrong. And a black line would look like a cover.
    expect(pages(app.versus(looked(past, [], false), false, false, false))[1].sum).toBe('≈');
    // Nor is it an example then, not even when nothing at all is there yet.
    expect(pages(app.versus(looked([], [], false), false, false, false))[1]).toMatchObject({ name: 'With an ordinary bot', sum: '≈', who: '0xabab…c1d2' });
    app.setDiscreet(true);
    expect(pages(app.versus(looked(past), false, false, false))[1].sum).toBe('All of it');
    // An example is nobody's.
    expect(pages(app.versus(looked([], []), false, false, false))[1].sum).toBe('$120.00');
  });
});

describe('how well a trade would be hidden right now, on the own side of the card', () => {
  /** Each column of the chart: up to how much it is for, how high it stands, what that means, and in the sheet the number above it. */
  const columns = (html: string) => [...html.matchAll(/<span data-level="(\w+)" style="--part:(\d+)%">(?:<b>(.*?)<\/b>)?<i><\/i>\$(\d+)<\/span>/g)].map(([, level, part, n, sum]) => [Number(sum), n ?? Number(part), level]);
  /** What the card says: up to how much, what stands under the chart, and the chart itself. */
  const card = (html: string) => ({ says: textOf(html.match(/<b data-level="\w+">(.*?)<\/b>/)?.[1] ?? ''), level: html.match(/<b data-level="(\w+)">/)?.[1], below: textOf(html.match(/<small>(.*)<\/small>/)?.[1] ?? ''), columns: columns(html) });
  const all = (part: number, level: string, ...sums: number[]) => (sums.length ? sums : [1, 2, 5, 10, 25, 50]).map((sum) => [sum, part, level]);

  it('grows with what others put in, says when the next sum is hidden, and has nothing more to say once all of them are', async () => {
    const app = await open();
    // Three times a day somebody else puts in a lot. Ten times are needed.
    const after = (ago: number) => card(app.standingNow(looked([came(ago, 60)]), marks(30)));
    expect(after(10 * MIN)).toEqual({ level: 'easy', says: 'Easy to link to you', below: '1 USDT: hidden in about 3 days', columns: all(0, 'easy') });
    expect(after(DAY)).toEqual({ level: 'possible', says: 'Up to 50 USDT: down to a few people', below: '1 USDT: hidden in about 2 days', columns: all(30, 'possible') });
    expect(after(2 * DAY + 12 * HOUR)).toEqual({ level: 'possible', says: 'Up to 50 USDT: down to a few people', below: '1 USDT: hidden in about a day', columns: all(70, 'possible') });
    expect(after(4 * DAY)).toEqual({ level: 'hard', says: 'Up to 50 USDT: hard to link to you', below: '', columns: all(100, 'hard') });
    // So many come that ten can have done so in these ten minutes. It is too soon all the same.
    expect(card(app.standingNow(looked([came(10 * MIN, 60)]), marks(240)))).toMatchObject({ level: 'easy', below: '1 USDT: hidden in about half a day' });
  });

  it('says up to which sum: small ones are hidden sooner, for more people put in as much', async () => {
    const app = await open();
    const five = card(app.standingNow(looked([came(4 * DAY, 60)]), marks(30, 5)));
    expect(five).toEqual({ level: 'hard', says: 'Up to 5 USDT: hard to link to you', below: '10 USDT: hidden in over a month', columns: [...all(100, 'hard', 1, 2, 5), ...all(0, 'easy', 10, 25, 50)] });
    expect(card(app.standingNow(looked([came(DAY, 60)]), marks(30, 5)))).toMatchObject({ level: 'possible', says: 'Up to 5 USDT: down to a few people', below: '1 USDT: hidden in about 2 days' });
    // It goes as far as there is cash, and is not there where there is none to buy with.
    const cash = (n: number) => app.standingNow(looked([came(4 * DAY, 60)], [holding('USDT', n, n)]), marks(30));
    expect([4, 5, 250].map((n) => card(cash(n)).columns.map(([sum]) => sum))).toEqual([[1, 2], [1, 2, 5], [1, 2, 5, 10, 25, 50, 100]]);
    expect([cash(0.99), cash(0)]).toEqual(['', '']);
  });

  it('never waits for a count that nobody has: then it can be asked for', async () => {
    const app = await open();
    // Nothing is claimed that nobody has counted.
    const unknown = app.standingNow(looked([came(DAY, 60)]));
    expect([textOf(unknown).trim(), card(unknown).level, / disabled/.test(unknown)]).toEqual(['How well hidden would a trade be now?', undefined, false]);
    // With nobody to count, minutes alone still say enough.
    expect(card(app.standingNow(looked([came(HOUR, 60)])))).toMatchObject({ level: 'easy', below: '' });
    // Nor is it where all that is known is that money has come, thirty times, and nobody has told from whom: that may have been one person. Then it is asked, and no empty column looks like "nobody".
    const nameless = marks(30).map((m) => ({ ...m, by: undefined }));
    const asks = (html: string) => [textOf(html).trim(), columns(html)];
    expect(asks(app.standingNow(looked([came(DAY, 60)]), nameless))).toEqual(['How well hidden would a trade be now?', []]);
    // The same on the receipt of a small deposit that came on top of an older one.
    shown.look = looked([came(20 * DAY, 60)]);
    expect([undefined, nameless].map((all) => asks(app.standingAfter(came(0, 0.5), all)))).toEqual(Array(2).fill(['How well hidden would a trade be now?', []]));
    // Before the account is read there is a place for it, and nothing to press.
    expect(app.standingNow()).toMatch(/^<button disabled id="stand"/);
  });

  it('tells what is known, and leaves open what is not: of some sums it may be known already who has put them in, and of others not', async () => {
    const app = await open();
    // Twelve have put in 1 USDT. Twice 5 have come, and nobody has told yet from whom.
    const some = [...Array.from({ length: 12 }, (_, i) => [i + 1, 1] as const), [3.5, 5] as const, [7.5, 5] as const];
    const at = [...some.map(([days]) => days), ...some.map(([days]) => days + 0.004), 0, 20].sort((a, b) => b - a).map((days) => NOW - days * DAY);
    const all_ = withNames(at.map((t) => ({ at: t, total: 1, there: { USDT: 1e7 + some.reduce((n, [days, sum]) => n + (NOW - days * DAY <= t ? sum : 0), 0) } })));
    const partly = all_.map((m) => (m.by?.some(([, sum]) => sum === 5) ? { ...m, by: undefined } : m));
    const now = (marks: Mark[]) => card(app.standingNow(looked([came(13 * DAY, 60)], [holding('USDT', 10, 10)]), marks));
    // Nor is anything said of when 2 will be hidden: they may be already.
    expect(now(partly)).toMatchObject({ level: 'hard', says: 'Up to 1 USDT: hard to link to you', below: '', columns: [[1, 100, 'hard'], [2, 0, 'unknown'], [5, 0, 'unknown'], [10, 0, 'easy']] });
    expect(now(all_)).toMatchObject({ says: 'Up to 1 USDT: hard to link to you', below: '2 USDT: hidden in over a month', columns: [[1, 100, 'hard'], [2, 20, 'possible'], [5, 20, 'possible'], [10, 0, 'easy']] });
    app.explainNow(looked([came(13 * DAY, 60)], [holding('USDT', 10, 10)]), { marks: partly });
    const sheet = shown.sheets.at(-1)!;
    expect(columns(sheet)).toEqual([[1, '12', 'hard'], [2, '–', 'unknown'], [5, '–', 'unknown'], [10, '0', 'easy']]);
    expect(sheet.match(/role="img" aria-label="(.*?)"/)![1].replace(/\s/g, ' ')).toBe('1 USDT: 12 people, Hard to tell. 2 USDT: Not known right now. 5 USDT: Not known right now. 10 USDT: Nobody, Easy to tell');
    expect(textOf(sheet)).toContain('Up to 1 USDT, a trade now would be hard to link to you.Anything larger might be easy to link to you.');
    // What the dash is stands below, where there is one.
    app.explainNow(looked([came(13 * DAY, 60)], [holding('USDT', 10, 10)]), { marks: all_ });
    expect([sheet, shown.sheets.at(-1)!].map((html) => textOf(html).includes('A dash means that it is not known right now.'))).toEqual([true, false]);
  });

  it('is there for five weeks after money came in that a stranger can see, also once it is hidden well: that is what somebody has waited for', async () => {
    const app = await open();
    const hidden: Step = { ...came(DAY, 60), open: false };
    expect([app.standingNow(looked([hidden]), marks(30)), app.cameInAt(looked([hidden]))]).toEqual(['', undefined]);
    expect(app.cameInAt(looked([came(5 * DAY, 60), hidden, buy(HOUR, 5, 1_000_000)]))).toBe(NOW - 5 * DAY);
    expect([undefined, NOW - 34.9 * DAY, NOW - 35.1 * DAY].map(app.isFresh)).toEqual([false, true, false]);
    const level = (ago: number, times: number) => card(app.standingNow(looked([came(ago, 60)]), marks(times))).level;
    expect([level(9.9 * DAY, 30), level(30 * DAY, 30), level(20 * DAY, 5)]).toEqual(['hard', 'hard', 'possible']);
  });

  it('opens the same with its numbers, whatever was done before: how many others, when it will be better, and a way there', async () => {
    const app = await open();
    const sheet = (past: Step[], counted: Mark[] | null, better?: { text: string; act: () => unknown }) => {
      shown.sheets = [];
      app.explainNow(looked(past), { marks: counted }, better);
      return shown.sheets[0];
    };
    const early = sheet([came(DAY, 60), buy(23 * HOUR, 5, 1_000_000)], marks(30), { text: 'Let 10 others put in as much', act: () => undefined });
    expect(columns(early)).toEqual([1, 2, 5, 10, 25, 50].map((sum) => [sum, '3', 'possible']));
    // Whoever listens hears the numbers and what they mean.
    expect(early.match(/role="img" aria-label="(.*?)"/)![1].replace(/\s/g, ' ')).toMatch(/^1 USDT: 3 people, Down to a few people\. 2 USDT: 3 people/);
    const said = textOf(early);
    for (const part of ['Up to 50 USDT, a trade now could be narrowed down to a few people.', 'How many others have put in as much since your money came in. From 10 on, a trade is hard to link to you.', 'At a guess, 1 USDT will be hidden in about 2 days. You wait once per deposit.', 'If the money came straight from an exchange'])
      expect(said).toContain(part);
    expect([count(early, 'id="better"'), count(early, 'data-do="counted"'), count(early, 'data-do="tips"')]).toEqual([1, 1, 1]);
    // Hidden, and nothing more to say about when, or about the exchange.
    const late = textOf(sheet([came(5 * DAY, 60), buy(DAY, 5, 1_000_000)], marks(30)));
    expect(late).toContain('Up to 50 USDT, a trade now would be hard to link to you.');
    expect(late).not.toMatch(/At a guess|exchange/);
    // A sum like the one that came in is a hint of its own, however many others there are. So a full column can be less than black.
    const like = sheet([came(5 * DAY, 50)], marks(30));
    expect([columns(like).at(-1), textOf(like)]).toEqual([[50, '15', 'possible'], expect.stringContaining('50 USDT is about as much as you put in, and that is a hint of its own.')]);
    // Too soon, whoever else was there: that is said, too. And where nobody could count, there is no chart of nothing.
    expect(textOf(sheet([came(10 * MIN, 60)], marks(240)))).toContain('The money went in only 10 minutes ago.');
    const unknown = sheet([came(DAY, 60)], null);
    expect([columns(unknown), textOf(unknown)]).toEqual([[], expect.stringMatching(/A trade now might be linked to you\.\s*How many others have put in this much since the money went in is not known right now\./)]);
  });
});

describe('how the others are counted', () => {
  it('stands behind the answer with the numbers of the last four weeks, and without those of people as long as it is not known who they were', async () => {
    const app = await open();
    const counted = (marks: Mark[]) => {
      app.explainNow(looked([came(DAY, 60)]), { marks });
      shown.acts.counted!();
      return textOf(shown.sheets.at(-1)!);
    };
    const of = (sum: number) => `Put in ${sum} USDT or more`;
    const known = counted(marks(30, 5));
    expect(known).toMatch(/Money in it\s*10,000,150 USDT/);
    expect(known).toMatch(new RegExp(`${of(1)}\\s*30 people\\s*${of(2)}\\s*30 people\\s*${of(5)}\\s*30 people\\s*${of(10)}`));
    const unknown = counted(marks(30, 5).map((m) => ({ ...m, by: undefined })));
    expect(unknown).toMatch(/Money in it\s*10,000,150 USDT/);
    expect(unknown).not.toContain('Put in');
  });
});

describe('the answer to who made it', () => {
  const past = [came(4 * DAY, 60), buy(DAY, 5, 1_156_000)];
  /** The sheet with all that there is to say about it. */
  const panel = async (steps: Step[], counts: number | Mark[]) => ((await open()).answerSheet(looked(steps), { marks: typeof counts === 'number' ? marks(counts, 1000, steps) : counts }), shown.sheets.at(-1)!);
  /** The picture: ● another user, ◎ oneself, ○ a place that nobody took. */
  const places = (html: string) => html.match(/class="places"[^>]*>(.*?)<\/div>/)?.[1].replaceAll('<i class="on"></i>', '●').replaceAll('<i class="me"></i>', '◎').replaceAll('<i></i>', '○');

  it('stands in one line right below the trade that it is about, with what leads from it to the deposit', async () => {
    const app = await open();
    const html = app.eyePanel(looked(past), { marks: marks(30) });
    const [trade, told, before] = html.split('Public record</h2>')[1].split(/(?=<div class="coin">|<button class="row look told")/).slice(1);
    expect([trade, before].map((x) => textOf(x.replace(/^.*?<b/, '<b')).slice(0, 12))).toEqual(['5 USDT →\u00a01,1', '60 USDT put ']);
    expect([count(html, 'data-do="answer"'), told.match(/<b data-level="(\w+)">(.*?)<\/b><small>(.*?)<\/small>/)?.slice(1)]).toEqual([1, ['possible', 'It can be narrowed down to a few people.', '3 days after the deposit']]);
    // Below that trade it is not said a second time.
    expect(trade).not.toContain('class="clue"');
    // With nothing done since money last came in, there is no such step. How well a trade would be hidden right now stands on the own side.
    for (const steps of [[came(DAY, 60)], [...past, came(HOUR, 7)]]) expect(app.eyePanel(looked(steps), { marks: marks(30) })).not.toContain('data-do="answer"');
    // Of money that nobody saw come in there is nothing to say.
    expect(app.eyePanel(looked([{ ...came(DAY, 60), open: false }]), { marks: marks(30) })).not.toContain('class="row look told"');
  });

  it('is drawn as a place for each thing others did in between, and one’s own after them', async () => {
    // Three of ten days lie between the two.
    const some = await panel(past, 30);
    expect(places(some)).toBe(`${'●'.repeat(9)}◎○`);
    expect(textOf(some)).toMatch(/Others who put in as much: 9You\s*From 10 on, time and amount alone give little away\./);
    const many = await panel(past, 100);
    expect(places(many)).toBe(`${'●'.repeat(10)}◎`);
    expect(textOf(many)).toContain('Others who put in as much: 30');
    const none = await panel(past, 0);
    expect([places(none), textOf(none).includes('Nobody else put in as much')]).toEqual([`◎${'○'.repeat(10)}`, true]);
  });

  it('counts for a payment who has paid out as much, too, and says so', async () => {
    const leaving = withNames(marks(100).map((m) => ({ ...m, there: { USDT: 2e7 - m.there!.USDT } })));
    const paid: Step[] = [came(4 * DAY, 60), { kind: 'out', at: NOW - DAY, paid: usdt(5), open: true }];
    expect([places(await panel(past, leaving)), places(await panel(paid, leaving))]).toEqual([`◎${'○'.repeat(10)}`, `${'●'.repeat(10)}◎`]);
    // Nobody can see who was paid. So this is no number of people.
    expect(textOf(await panel(paid, leaving))).toContain('Put in or paid out as much by others: 30×');
  });

  it('is no picture of a crowd where an amount or a few minutes gave it away', async () => {
    // All that came in, and all of what was bought.
    const same = await panel([came(4 * DAY, 137.42), buy(DAY, 137.36, 31_780_000)], 30);
    const back = await panel([...past, sell(HOUR, 1_156_000, 5.2)], 30);
    // Ten minutes, with others in between as busy as never before. They are no help against that.
    const soon = await panel([came(DAY + 10 * MIN, 60), buy(DAY, 5, 1_156_000)], 240);
    expect([same, back, soon].map((html) => [places(html), html.match(/class="meter" data-level="(\w+)"/)?.[1]])).toEqual([[undefined, 'easy'], [undefined, 'possible'], [undefined, 'easy']]);
    // Even where all of them could be counted.
    const busy = await panel([came(DAY + 10 * MIN, 60), buy(DAY, 5, 1_156_000)], [{ at: NOW - DAY - 9 * MIN, total: 1, there: { USDT: 1000 } }, { at: NOW - DAY - MIN, total: 2, there: { USDT: 1100 } }]);
    expect([places(busy), textOf(busy).includes('It came only 10 minutes after the money went in.')]).toEqual([undefined, true]);
    // Three steps back, the newest of them one minute: a picture of that minute would say nothing of the others. Each has a row of its own.
    const far = await panel([came(6 * DAY, 100), buy(6 * DAY - 10 * MIN, 20, 4_623_807), sell(DAY, 4_612_345, 19.8), buy(DAY - MIN, 10, 2_300_000)], 30);
    expect([places(far), far.match(/class="line way">(.*?)<\/ol>/)?.[1].split('<li').length, far.match(/class="meter" data-level="(\w+)"/)?.[1]]).toEqual([undefined, 5, 'easy']);
    // The same ten minutes, and nobody else has put in as much: that is what the picture shows.
    expect(places(await panel([came(DAY + 10 * MIN, 60), buy(DAY, 5, 1_156_000)], 0))).toMatch(/^◎○+$/);
  });

  it('comes with what would have helped, and the other rules are one press away', async () => {
    const rules = (html: string) => [...html.matchAll(/<h3 class="tipshead">(.*?)<\/h3><ul class="tips( hit)?">(.*?)<\/ul>/g)].map(([, head, hit, rows]) => [head, Boolean(hit), textOf(rows.replaceAll('</li>', ' | '))]);
    const back = [...past, sell(HOUR, 1_156_000, 5.2)];
    // Sold just what was bought, a few days after the deposit: two rules were missed.
    const both = rules(await panel(back, 30));
    expect(both[0]).toEqual(['Next time', true, 'Wait after each deposit until others have put money in, too. Once is enough, not before every trade. | Do not sell or send exactly what you bought, or exactly half of it. | ']);
    expect([both.length, count(await panel(back, 30), 'data-do="tips"')]).toEqual([1, 1]);
    // An amount like the one that came in.
    expect(rules(await panel([came(4 * DAY, 137.42), buy(DAY, 137.36, 31_780_000)], 30))[0][2]).toBe('Trade round amounts such as 5, 10, 25 or 50. | ');
    // Nearly all of what came in, and only a few minutes later.
    expect(rules(await panel([came(4 * DAY, 100), buy(DAY, 95, 21_900_000)], 240))[0][2]).toBe('Trade round amounts such as 5, 10, 25 or 50. | ');
    expect(rules(await panel([came(DAY + 10 * MIN, 60), buy(DAY, 5, 1_156_000)], 240))[0][2]).toBe('Wait after each deposit until others have put money in, too. Once is enough, not before every trade. | ');
    // More than all others have there, in cash and in a coin.
    const lying = (there: Record<string, number>) => withNames(marks(240).map((m, i) => ({ ...m, there: { USDT: 9e6 + (i % 2) * 2500, ...there } })));
    expect(rules(await panel([came(9 * DAY, 5000), buy(DAY, 2000, 460e6)], lying({ USDT: 3000 + 1840 })))[0][2]).toBe('Keep amounts small. The smaller they are, the more others put in as much, and the sooner you are hidden. | ');
    expect(rules(await panel([came(9 * DAY, 60), buy(9 * DAY - 10 * MIN, 5, 1_156_000), sell(DAY, 500_000, 2.2)], lying({ PEPE: 656_000 })))[0][2]).toBe('Wait after each deposit until others have put money in, too. Once is enough, not before every trade. | Choose coins that other users have in AnomaPay, too. | ');
    // Well hidden: nothing was missed, so nothing is preached.
    expect(await panel(past, 100)).not.toContain('tipshead');
  });

  it('waits for the count, and is given without one where nobody can count', async () => {
    const app = await open();
    const waiting = app.eyePanel(looked(past), {});
    expect([count(waiting, 'aria-busy="true"'), waiting.includes('data-do="answer"')]).toEqual([1, false]);
    // Bars that say "a few people", and words that do, would say more than is known.
    const unknown = app.eyePanel(looked(past), { marks: null });
    expect([unknown.includes('<b data-level="possible">It might be linked to you.</b>'), count(unknown, 'class="meter" data-level')]).toEqual([true, 0]);
    // Then nobody can say either that there were too few of them, or draw them.
    app.answerSheet(looked(past), { marks: null });
    expect(shown.sheets.at(-1)).toContain('<p class="level" data-level="possible">Possibly.</p><p class="thought">');
    expect(shown.sheets.at(-1)).not.toMatch(/class="places"|class="meter"|Next time/);
    expect(shown.sheets.at(-1)).toContain('data-do="tips"');
  });
});

describe('the public record below the card', () => {
  /** Each line: what happened, when, and who can be read from it. */
  const lines = (html: string) => [...html.split('Public record</h2>')[1].matchAll(/<div class="coin">.*?<b class="num">(.*?)<\/b><span class="sub parts"><span class="num">(.*?)<\/span>(.*?)<\/span>(?:<span class="clue" data-level="(\w+)">(.*?)<\/span>)?<\/span><\/div>/g)]
    .map(([, what, , who, level, clue]) => [textOf(what), textOf(who.replace(/<i class="bar".*?<\/i>/g, '▇')).trim(), ...(level ? [level, textOf(clue)] : [])]);
  const steps: Step[] = [
    { ...came(6 * DAY, 60), hash: '0xa1' }, came(5 * DAY, 25), buy(4 * DAY, 5, 1_156_000), { ...buy(3 * DAY, 10, 2_000_000), withFee: true },
    { kind: 'out', at: NOW - 2 * DAY, paid: usdt(7), hash: '0xb2' }, { kind: 'out', at: NOW - DAY, paid: usdt(8), open: true },
  ];

  it('lists what a stranger can find, each with the address that can be read from it, or with when one can', async () => {
    const app = await open();
    const see = (past: Step[]) => lines(app.eyePanel(looked(past), { marks: marks(240), all: true }));
    app.writeNote('0xa1', { kind: 'deposit', of: 'x', at: NOW - 6 * DAY });
    app.writeNote('0xb2', { kind: 'open', of: 'x', at: NOW - 2 * DAY, to: '0x1234567890123456789012345678901234567890' });
    expect(see(steps).map((x) => x.slice(0, 2))).toEqual([
      ['8 USDT paid out', 'If it went to an ordinary address, that address shows too'],
      ['7 USDT paid out', 'To 0x1234…7890'],
      ['10 USDT →\u00a02,000,000 PEPE', 'With feeTrader ▇'],
      ['5 USDT →\u00a01,156,000 PEPE', 'Trader ▇'],
      ['25 USDT put into AnomaPay', 'If it came from an ordinary address, that address shows too'],
      ['60 USDT put into AnomaPay', 'From 0xabab…c1d2'],
    ]);
    // Pretend money comes from nowhere in particular, and says so above the list.
    app.state.practice = {} as never;
    expect(see([came(DAY, 25)])).toEqual([['25 USDT put into AnomaPay', 'From 0x1234…5678']]);
    expect(app.eyePanel(looked([came(DAY, 25)]), { marks: marks(30) })).toContain('Practice never reaches the public record.');
    expect(see([{ kind: 'out', at: NOW - DAY, paid: usdt(8) }])).toEqual([['8 USDT paid out', '']]);
  });

  it('shows the newest three, and the rest on demand', async () => {
    const app = await open();
    const few = app.eyePanel(looked(steps), { marks: marks(30) });
    expect([lines(few).length, textOf(few.match(/data-do="traces">(.*?)<\/button>/)![1])]).toEqual([3, 'Show 3 more']);
    expect(app.eyePanel(looked(steps.slice(0, 3)), { marks: marks(30) })).not.toContain('data-do="traces"');
    expect([lines(app.openPanel(looked(steps), {}, [])).length, lines(app.openPanel(looked(steps), { all: true }, [])).length]).toEqual([3, 6]);
  });

  it('shows the last trade in any case, with what is said of it and the way to look it up, however much was paid since', async () => {
    const app = await open();
    const paid = [3, 2, 1].map((days): Step => ({ kind: 'out', at: NOW - days * DAY, paid: usdt(days), open: true }));
    const html = app.eyePanel(looked([came(9 * DAY, 60), buy(5 * DAY, 5, 1_156_000, '0xa1'), ...paid]), { marks: marks(30) });
    expect(lines(html).map(([what]) => what)).toEqual(['1 USDT sent out', '2 USDT sent out', '3 USDT sent out', '5 USDT →\u00a01,156,000 PEPE'].map((x) => expect.stringContaining(x.split(' sent')[0])));
    expect([count(html, 'data-do="answer"'), count(html, 'id="lookup"'), textOf(html.match(/data-do="traces">(.*?)<\/button>/)![1])]).toEqual([1, 1, 'Show 1 more']);
    // Money has come in since, so the question is about the last payment now. The last trade can be looked up all the same.
    const later = app.eyePanel(looked([came(9 * DAY, 60), buy(5 * DAY, 5, 1_156_000, '0xa1'), came(4 * DAY, 30), ...paid]), { marks: marks(30) });
    expect(lines(later).map(([what]) => what).at(-1)).toBe('5 USDT →\u00a01,156,000 PEPE');
    expect([count(later, 'data-do="answer"'), count(later, 'id="lookup"')]).toEqual([1, 1]);
  });

  it('names the coins and no sum for whoever has covered their amounts: the record does not say whose they are, but this phone does', async () => {
    const app = await open();
    const past = [came(9 * DAY, 60), buy(5 * DAY, 5, 1_156_000)];
    const sides = () => [app.eyePanel(looked(past), { marks: marks(30) }), app.openPanel(looked(past), {}, [])].map((html) => lines(html).map(([what]) => what));
    app.setDiscreet(true);
    // No bar either: on this page it would say that others do not see the sum.
    expect(sides()).toEqual([['USDT →\u00a0PEPE', 'USDT put into AnomaPay'], ['USDT →\u00a0PEPE', 'USDT came in']]);
    expect(textOf(app.eyePanel(looked(past), { marks: marks(30) }))).not.toMatch(/1,156,000|5 USDT|60/);
    app.setDiscreet(false);
    expect(sides()).toEqual([['5 USDT →\u00a01,156,000 PEPE', '60 USDT put into AnomaPay'], ['5 USDT →\u00a01,156,000 PEPE', '60 USDT came in']]);
  });

  it('names the sums that stand in the public record, also on the page of an ordinary bot: without the fee, where this phone knows it', async () => {
    const app = await open();
    app.writeNote('0xb2', { kind: 'trade', of: 'x', at: NOW - DAY, fee: usdt(0.05), paid: 4 });
    const past: Step[] = [{ ...buy(DAY, 4.05, 990_000, '0xb2'), withFee: true }];
    for (const html of [app.eyePanel(looked(past), { marks: marks(30) }), app.openPanel(looked(past), {}, [])]) {
      expect(lines(html)[0][0]).toBe('4 USDT →\u00a0990,000 PEPE');
      expect(html).not.toMatch(/4\.05|with fee/i);
    }
  });

  it('says of an older trade what gives it away, too, where that is known', async () => {
    const app = await open();
    // Bought ten minutes after the money came in, and once more a week later.
    const past = [came(9 * DAY, 60), buy(9 * DAY - 10 * MIN, 5, 1_156_000), buy(DAY, 5, 1_100_000)];
    expect(lines(app.eyePanel(looked(past), { marks: marks(240) }))).toEqual([['5 USDT →\u00a01,100,000 PEPE', 'Trader ▇'], ['5 USDT →\u00a01,156,000 PEPE', 'Trader ▇', 'easy', '10 minutes after the deposit'], ['60 USDT put into AnomaPay', expect.any(String)]]);
    // Before the others are counted nothing is said of any of them.
    expect(app.eyePanel(looked(past), {})).not.toContain('class="clue"');
  });

  it('finds nothing where everything was hidden, and says that instead of that no money has moved, or that it is still loading', async () => {
    const app = await open();
    expect(textOf(app.eyePanel(looked([{ kind: 'in', at: NOW - DAY, got: usdt(5), open: false }]), { marks: marks(30) }))).toContain('Nothing. What you have done so far cannot be seen by others.');
    expect(textOf(app.eyePanel(looked([]), { marks: marks(30) }))).toContain('Nothing. No money has moved yet.');
    const loading = textOf(app.eyePanel(looked([], [], false), { marks: marks(30) }));
    expect(loading).toContain('Still loading your account from AnomaPay.');
    expect(loading).not.toMatch(/Nothing|No money/);
  });

  it('is with an ordinary bot everything that was ever done, with one address in every line', async () => {
    const app = await open();
    const past: Step[] = [{ ...came(6 * DAY, 60), hash: '0xa1' }, buy(4 * DAY, 5, 1_156_000), { kind: 'in', at: NOW - 2 * DAY, got: usdt(5), open: false }, { kind: 'out', at: NOW - DAY, paid: usdt(8), open: false }];
    const html = app.openPanel(looked(past), { all: true }, ['<div>PEPE $4.00</div>']);
    expect(lines(html)).toEqual([
      ['8 USDT paid out', 'From 0xabab…c1d2'], ['5 USDT came in', 'To 0xabab…c1d2'], ['5 USDT →\u00a01,156,000 PEPE', 'Trader 0xabab…c1d2'], ['60 USDT came in', 'To 0xabab…c1d2'],
    ]);
    expect([html.includes('PEPE $4.00'), html.includes('class="bar"')]).toEqual([true, false]);
    // Here two of the four are nowhere to be seen.
    expect(lines(app.eyePanel(looked(past), { marks: marks(30) })).map(([what]) => what)).toEqual(['5 USDT →\u00a01,156,000 PEPE', '60 USDT put into AnomaPay']);
    // Of an account in which nothing has happened yet there is nothing to list. It says why all of it would be in the open.
    const empty = app.openPanel(looked([], []), {}, []);
    expect([textOf(empty), empty.includes('class="coin"')]).toEqual(['An ordinary bot trades from your wallet address. So everyone can see your balance, your coins and every trade.', false]);
  });
});

describe('the word on the home screen about the last trade', () => {
  it('is there where nobody has to count to know that it is easy, and for the rest only after counting', async () => {
    const { giveaway } = await open();
    const [soon, exact] = [[came(DAY + 10 * MIN, 60), buy(DAY, 5, 1_156_000)], [came(4 * DAY, 137.42), buy(DAY, 137.36, 31_780_000)]];
    expect([giveaway(looked(soon)), giveaway(looked(exact))]).toEqual([true, true]);
    // Three hours: easy only because nobody else has put in as much.
    const alone = [came(DAY + 3 * HOUR, 60), buy(DAY, 5, 1_156_000)];
    expect([giveaway(looked(alone)), giveaway(looked(alone), marks(30)), giveaway(looked(alone), marks(240))]).toEqual([false, true, false]);
    // Money has come in these hours, and no node has told yet from whom. Then nobody can say.
    expect(giveaway(looked(alone), marks(240).map((m) => ({ ...m, by: undefined })))).toBe(false);
    // A lucky guess is no news, and neither is a payment: it is no trade.
    expect(giveaway(looked([came(4 * DAY, 60), buy(DAY, 5, 1_156_000)]), marks(30))).toBe(false);
    expect(giveaway(looked([came(DAY, 60), { kind: 'out', at: NOW - DAY + 5 * MIN, paid: usdt(7), open: true }]), marks(30))).toBe(false);
  });
});

describe('what a stranger will make of a step, before the yes', () => {
  const plan = { kind: 'trade' as const, paid: usdt(5), got: pepe(1_156_000) };
  it('is waited for in as many lines as it will have at least, in practice as with real money', async () => {
    const app = await open();
    const count = (html: string) => html.split(/<small>|<b[ >]/).length - 1;
    for (const practice of [false, true]) expect(count(app.foretelling(practice)), String(practice)).toBe(count(app.foretell(looked([came(10 * MIN, 60)]).seen, plan, practice, { marks: marks(30) })!.html));
  });

  const ahead = async (past: Step[], o: { practice?: boolean; marks?: Mark[]; plan?: Pick<Step, 'kind' | 'paid' | 'got'> } = {}) => (await open()).foretell(looked(past).seen, o.plan ?? plan, o.practice === true, { marks: o.marks });
  const drawn = (html: string) => [html.match(/class="meter" data-level="(\w+)"/)?.[1], html.match(/<b data-level="(\w+)">(.*?)<\/b>/)?.slice(1), [...html.matchAll(/<small>(.*?)<\/small>/g)].map((x) => x[1])];
  const sheetText = () => textOf(shown.sheets.at(-1)!);

  it('is two short lines that lead to the rest, and goes with the step until its receipt', async () => {
    const f = (await ahead([came(10 * MIN, 60)]))!;
    expect(drawn(f.html)).toEqual(['easy', ['easy', 'Still easy to link to you.'], ['Only if your money came from an ordinary address. The money went in only 10 minutes ago.']]);
    expect([count(f.html, 'data-do="explain"'), f.found, f.better]).toEqual([1, { level: 'easy', unsure: ['in'] }, { wait: false }]);
    f.explain();
    expect(shown.sheets).toHaveLength(1);
    expect(sheetText()).toMatch(/^Could a stranger link this to you\?Yes, easily\..*The money went in only 10 minutes ago\.If your money came from another AnomaPay account, a stranger cannot see that it came in\. If the money came straight from an exchange, only the exchange knows whose deposit it was\.What would helpWait after each deposit until others have put money in, too\. Once is enough, not before every trade\./s);
    // The way back is drawn only where it has more than one step.
    expect(shown.sheets[0]).not.toContain('class="line way"');
    const far = (await ahead([came(4 * DAY, 60), buy(4 * DAY - 9 * MIN, 5, 1_156_000)], { plan: { kind: 'trade', paid: pepe(1_156_000), got: usdt(5.2) } }))!;
    far.explain();
    expect(textOf(shown.sheets[1].match(/class="line way">(.*?)<\/ol>/s)![1])).toMatch(/^A trade right now.*Bought PEPE.*Received/s);
    // What gives it away is that the number stands in two records. That is the reason already, and is not said a second time.
    expect(count(textOf(shown.sheets[1]), /xactly as much as you bought/)).toBe(2);
    expect(textOf(shown.sheets[1])).not.toContain('so everyone can tell');
  });

  it('says nothing where there is nothing to hold it against', async () => {
    expect(await ahead([])).toBeUndefined();
    // Money that nobody saw come in leads nowhere.
    expect(await ahead([{ ...came(10 * MIN, 60), open: false }])).toBeUndefined();
    // The same money, seen.
    expect(await ahead([{ ...came(10 * MIN, 60), open: true }])).toMatchObject({ found: { level: 'easy', unsure: [] } });
  });

  it('warns of a number that stands in two records, and says that not all of it would be better', async () => {
    const f = (await ahead([buy(4 * DAY, 5, 1_156_000)], { plan: { kind: 'trade', paid: pepe(1_156_000), got: usdt(5.2) } }))!;
    // It leads to nobody yet, so there is no level: nothing for the meter, and nothing for the receipt.
    expect(drawn(f.html)).toEqual([undefined, ['possible', 'This is exactly as much as you bought, so everyone can tell that buyer and seller are the same person.'], []]);
    expect([f.found, f.better]).toEqual([undefined, { less: true }]);
    f.explain();
    expect(sheetText()).toContain('Do not sell or send exactly what you bought, or exactly half of it.');
    expect(shown.sheets[0]).not.toContain('class="meter"');
  });

  it('says of pretend money what real money would mean, and never that its origin is unknown', async () => {
    const f = (await ahead([came(10 * MIN, 60)], { practice: true }))!;
    expect(drawn(f.html)).toEqual(['easy', ['easy', 'Easy to link to you.'], ['If this were real money:', 'The money went in only 10 minutes ago.']]);
    expect(f.found).toEqual({ level: 'easy', unsure: [] });
    f.explain();
    expect(sheetText()).toContain('If this were real money:');
    // What the time was that the answer counts from, unless that is the reason for it.
    const later = (await ahead([came(7 * DAY, 60)], { practice: true, marks: marks(240) }))!;
    expect(drawn(later.html)).toEqual(['hard', ['hard', 'Hard to link to you.'], ['If this were real money, put in 7 days ago:', 'Since the money went in, 168 other users have put in this much.']]);
    expect(later.found).toEqual({ level: 'hard', unsure: [], since: 7 * 24 * 60 });
  });

  it('keeps quiet about what to do better when it is hidden well', async () => {
    const f = (await ahead([came(9 * DAY + 30 * MIN, 60)], { marks: marks(240) }))!;
    expect([drawn(f.html), f.better, f.found?.level]).toEqual([['hard', ['hard', 'Hard to link to you.'], ['Since the money went in, 216 other users have put in this much.']], { wait: false }, 'hard']);
    f.explain();
    expect(shown.sheets[0]).not.toMatch(/tipshead/);
  });
});

describe('looking the last trade up', () => {
  const [one, two] = ['0xa1', '0xb2'];
  const steps = [came(4 * DAY, 60), buy(2 * DAY, 5, 1_156_000, one), buy(DAY, 7, 1_600_000, two)];

  it('is offered under the last trade, and its answer stays with the trade it is about', async () => {
    const app = await open();
    const row = (f: object, past = steps) => app.eyePanel(looked(past), { marks: marks(30), ...f });
    const asked = row({});
    expect([count(asked, 'id="lookup"'), asked.indexOf('id="lookup"') > asked.indexOf('7 USDT →'), asked.indexOf('id="lookup"') < asked.indexOf('5 USDT →')]).toEqual([1, true, true]);
    expect(textOf(asked)).toContain('so it learns which one you looked at');
    expect(textOf(row({ search: { hash: two, is: 'clean' } }))).toContain('Your deposit address is not in it');
    expect(textOf(row({ search: { hash: two, is: 'found' } }))).toMatch(/Your address is in this record.*Please stop trading here/);
    expect(row({ search: { hash: two, is: 'found' } })).toContain('data-do="report"');
    expect(row({ search: { hash: two, is: 'clean' } })).not.toContain('id="lookup"');
    // It did not come off: try again. And an answer about the trade before says nothing about this one.
    expect(row({ search: { hash: two, is: 'failed' } })).toContain('id="lookup"');
    expect(row({ search: { hash: one, is: 'clean' } })).toContain('id="lookup"');
    // Nothing to look up where a trade has no record, or is only pretended.
    expect(row({}, [steps[0], buy(DAY, 7, 1_600_000)])).not.toContain('id="lookup"');
    app.state.practice = {} as never;
    expect(row({})).not.toContain('id="lookup"');
  });
});

describe('money that lies at the ordinary address', () => {
  it('stands with what is in the open, however much it is', async () => {
    const app = await open();
    const { lookForMoney } = await import('../miniapp/src/arrivals.js');
    const chain = chainOf(SNAPSHOT);
    const look = { ...looked([], []), chain } as Look;
    for (const [units, figure] of [['3', '3'], ['999.5', '999.50'], ['1000', '1,000'], ['1234.5', '1,234.50']]) {
      // Each in an account of its own: nobody asks about the same one twice in a minute.
      app.state.wallet = { payAddress: `account-${units}`, depositAccount: { address: MINE }, depositAddresses: [MINE], findAddresses: async () => false, moneyAt: async () => ({ no: 0, units: toUnits(units, 18) }) } as unknown as Wallet;
      await lookForMoney(look);
      app.state.lang = 'en';
      expect(textOf(app.eyePanel(look, {}))).toContain(`${figure} USDT at your deposit address`);
      app.state.lang = 'ko';
      expect(textOf(app.eyePanel(look, {}))).toContain(`입금 주소에 ${figure} USDT`);
    }
  });
});

describe('more pretend money', () => {
  it('is announced once it is there, and not before', async () => {
    const { state } = await open();
    const { topUp } = await import('../miniapp/src/screens/answers.js');
    let there!: () => void;
    state.practice = { books: { top: () => new Promise<void>((ok) => (there = ok)) } } as never;
    const done = topUp();
    await new Promise((ok) => setTimeout(ok, 5));
    expect(shown.toasts).toEqual([]);
    there();
    await done;
    expect(shown.toasts.map(textOf)).toEqual([expect.stringContaining('100 USDT')]);
  });
});

describe('amounts that are covered', () => {
  it('are bars wherever they are one’s own, on this phone also the next time, until the next press', async () => {
    let app = await open();
    expect([app.discreet(), app.mine('57.30')]).toEqual([false, '57.30']);
    app.setDiscreet(true);
    expect(app.mine('57.30', 4)).toMatch(/^<i class="bar" role="img" aria-label="[^"\d]+" style="width:calc\(4em \* var\(--zoom, 1\)\)"><\/i>$/);
    const covered = (html: string) => textOf(html).replace(/\s+/g, ' ');
    const row = app.stepRow(buy(DAY, 5, 1_156_000), 0, 'Dec 19');
    expect(covered(row)).toBe('🐸PEPEBought · Dec 19');
    // A cover is as long as the kind of number it lies on, and never shows how long this one is.
    expect([...row.matchAll(/style="width:calc\(([\d.]+)em /g)].map((x) => x[1])).toEqual(['4', '4']);
    app.recordSheet([{ ...buy(DAY, 5, 1_156_000), withFee: true }], 0);
    expect(covered(shown.sheets[0])).not.toMatch(/1,156,000|5 USDT|with fee/i);
    // On the page of the public record a bar means that others do not see it. They do see these sums, so there a word covers them.
    expect([...shown.sheets[0].matchAll(/<div class="kv"><span>(Paid|Got)<\/span><span>(.*?)<\/span>/g)].map(([, , what]) => what)).toEqual(Array(4).fill('Public'));
    app = await open();
    expect(app.discreet()).toBe(true);
    app.setDiscreet(false);
    expect([app.mine('57.30'), covered(app.stepRow(buy(DAY, 5, 1_156_000), 0, 'Dec 19'))]).toEqual(['57.30', '🐸PEPEBought · Dec 19+1,156,000−5 USDT']);
    app = await open();
    expect(app.discreet()).toBe(false);
  });

  it('are covered all the same in a browser that keeps nothing, for as long as the page is open', async () => {
    const app = await open();
    vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => { throw new Error('full'); }, removeItem: () => undefined });
    app.setDiscreet(true);
    expect([app.discreet(), textOf(app.mine('57.30'))]).toEqual([true, '']);
  });
});

describe('what a step is called', () => {
  it('names what is given and what comes of it', async () => {
    const app = await open();
    const to = { kind: 'wallet', address: `0x${'12'.repeat(20)}` };
    const all = [
      { kind: 'buy', paid: usdt(10), got: { symbol: 'BNB', amount: 0.01136 } }, { kind: 'sell', paid: pepe(500_000), got: usdt(2.05) },
      { kind: 'send', sent: usdt(7), to }, { kind: 'send', sent: usdt(7), to: { kind: 'hidden', payAddress: `0x${'9'.repeat(60)}abcdef` } }, { kind: 'add', amount: usdt(30) },
    ] as unknown as What[];
    expect(all.map(app.dealOf)).toEqual(['10 USDT →\u00a00.01136 BNB', '500,000 PEPE →\u00a02.05 USDT', '7 USDT →\u00a00x1212…1212', '7 USDT →\u00a00x9999…cdef', '30 USDT']);
    // And if nothing came of it, what that nothing is.
    expect(all.map(app.failedOf)).toEqual(['BNB was not bought', 'PEPE was not sold', 'USDT was not sent', 'USDT was not sent', 'Your money was not moved in']);
    // To whoever gets it, WBNB is not BNB. Between two AnomaPay accounts nobody sees a difference.
    const bnb = (way: object) => ({ kind: 'send', sent: { symbol: 'WBNB', amount: 0.05 }, to: { ...to, ...way } }) as unknown as What;
    const ways = [bnb({}), bnb({ plain: true }), bnb({ kind: 'anomapay', payAddress: 'somebody' })];
    expect(ways.map((w) => [app.dealOf(w).split(' →')[0], app.failedOf(w)])).toEqual([['0.05 WBNB', 'WBNB was not sent'], ['0.05 BNB', 'BNB was not sent'], ['0.05 BNB', 'BNB was not sent']]);
  });

  it('says of a sale what came of it, wherever that is known, and of nothing else', async () => {
    const app = await open();
    /** The rows of the sheet: what each is called, and what it says. */
    const rows = (past: Step[], at: number) => {
      app.recordSheet(past, at);
      return Object.fromEntries([...shown.sheets.at(-1)!.matchAll(/<div class="kv">.*?<\/div>/g)].map(([row]) => textOf(row.replace('</span>', '|')).replace(/\s+/g, ' ').trim().split('|')));
    };
    const past: Step[] = [
      { ...buy(9 * DAY, 10, 2_000_000), withFee: true }, { ...sell(8 * DAY, 1_000_000, 6), withFee: true }, { ...sell(7 * DAY, 1_000_000, 4), withFee: true },
      { kind: 'in', at: NOW - 6 * DAY, got: pepe(5) }, sell(5 * DAY, 5, 1), { kind: 'out', at: NOW - DAY, paid: usdt(3.05), withFee: true },
      buy(3 * DAY, 2, 1000), { kind: 'trade', at: NOW - 2 * DAY, paid: pepe(500), got: { symbol: 'CAKE', amount: 3 } },
    ];
    expect(rows(past, 1)).toEqual({ Paid: '1,000,000 PEPE With fee', Got: '6 USDT', 'Handled by': 'AnomaPay', 'Sent from': '0xabab…c1d2', 'Profit or loss': '+$1.00 · +20%' });
    expect(rows(past, 2)['Profit or loss']).toBe('−$1.00 · −20%');
    // A buy, coins that somebody sent, money sent out, and one coin for another: three of those are not three dollars.
    expect([0, 4, 5, 7].map((at) => rows(past, at)['Profit or loss'])).toEqual([undefined, undefined, undefined, undefined]);
    expect(rows(past, 5)).toEqual({ Sent: '3.05 USDT With fee' });
    // For a spreadsheet: every number alone in its column, without commas, signs for money or the long minus, so that one can calculate with it.
    const table = app.asTable(past).split('\n').map((line) => line.split('\t'));
    expect(table.map((row) => row[6])).toEqual(['Profit or loss (USDT)', '', '1', '-1', '', '', '', '', '']);
    expect(table.map((row) => row.length)).toEqual(table.map(() => 11));
    expect([table[1], table[2], table[4], table[6]].map((row) => row.slice(1, 6))).toEqual([
      ['Bought PEPE (with fee)', '10', 'USDT', '2000000', 'PEPE'], ['Sold PEPE (with fee)', '1000000', 'PEPE', '6', 'USDT'], ['Received', '', '', '5', 'PEPE'], ['Sent (with fee)', '3.05', 'USDT', '', ''],
    ]);
    // The list of practice steps is short, so there each sale brings its own number.
    app.state.practice = {} as never;
    expect([rows([{ ...sell(DAY, 1_000_000, 6), cost: 4 }], 0), rows(past, 1)]).toEqual([{ Paid: '1,000,000 PEPE', Got: '6 USDT', 'Handled by': 'AnomaPay', 'Sent from': '0x1234…5678', 'Profit or loss': '+$2.00 · +50%' }, expect.not.objectContaining({ 'Profit or loss': expect.anything() })]);
    app.setDiscreet(true);
    expect(rows([{ ...sell(DAY, 1_000_000, 6), cost: 4 }], 0)['Profit or loss']).toBe('');
  });

  it('says where a payment went: an ordinary address whole, of an AnomaPay address the two ends', async () => {
    const app = await open();
    const place = (to: string) => {
      app.writeNote('0xb7', { kind: 'open', of: 'x', at: NOW - DAY, to });
      app.recordSheet([{ kind: 'out', at: NOW - DAY, paid: usdt(5), hash: '0xb7' }], 0);
      return shown.sheets.at(-1)!.match(/<div class="whom">(.*?)<\/div>/)![1].replace(/<[^>]*>/g, '|').split(/[|\s]+/).filter(Boolean).slice(1);
    };
    expect(place('0x1234567890123456789012345678901234567890')).toEqual(['0x1234', '5678', '9012', '3456', '7890', '1234', '5678', '9012', '3456', '7890']);
    expect(place(`3PTvb2U9${'x'.repeat(100)}Tqz8RLDL`)).toEqual(['3PTv', 'b2U9', '…', 'Tqz8', 'RLDL']);
    // Older notes hold no more than this.
    expect(place('3PTvb2…z8RLDL')).toEqual(['3PTvb2…z8RLDL']);
  });

  it('of money in or out shows the page that others got, the very one of its receipt, or says why there is none', async () => {
    const app = await open();
    /** What stands on the sheet, in order. ▇ is a bar, and what others do not get to see stands behind a stroke. */
    const says = (hash: string, step: Partial<Step> = { kind: 'in', got: usdt(5) }) => {
      app.recordSheet([{ kind: 'out', at: NOW - DAY, hash, ...step }], 0);
      const [page, own = ''] = shown.sheets.at(-1)!.replace(/<i class="bar".*?<\/i>/g, '▇').split(/<div class="foot"|<div class="group below"/);
      const lines = (html: string) => [...html.matchAll(/<div class="kv"><span>(.*?)<\/span><span>(.*?)<\/span><\/div>/g)].map(([, name, what]) => `${textOf(name)}: ${textOf(what)}`);
      return [...lines(page), ...lines(own).map((x) => `| ${x}`), ...[...shown.sheets.at(-1)!.matchAll(/<p class="said below">(.*?)<\/p>/g)].map(([, x]) => textOf(x).replace(/\s+/g, ' ').trim())];
    };
    app.writeNote('0xc3', { kind: 'hidden', of: 'x', at: NOW - DAY });
    app.writeNote('0xd4', { kind: 'deposit', of: 'x', at: NOW - DAY });
    // Its own deposit address and the sum are in the open, so they need no words.
    expect(says('0xd4')).toEqual(['From: 0xabab…c1d2', 'To: AnomaPay', 'Amount: 5 USDT']);
    // Another address has been in use since. Which one it was is noted now. Where it is not, none is named.
    const { wallet } = app.state;
    app.state.wallet = { ...wallet, depositAccount: { address: `0x${'9'.repeat(40)}` }, depositAddresses: [MINE, `0x${'9'.repeat(40)}`] } as unknown as Wallet;
    app.writeNote('0xd5', { kind: 'deposit', of: 'x', at: NOW - DAY, from: MINE });
    expect([says('0xd5'), says('0xd4')]).toEqual([['From: 0xabab…c1d2', 'To: AnomaPay', 'Amount: 5 USDT'], ['To: AnomaPay', 'Amount: 5 USDT']]);
    app.state.wallet = wallet;
    // Between two accounts in AnomaPay nothing is. What it was, only this phone says.
    expect(says('0xc3')).toEqual(['From: ▇', 'To: ▇', 'Amount: ▇', '| Got: 5 USDT', 'This came from another AnomaPay account. Others cannot see it.']);
    expect(says('0xf6', { paid: usdt(7), open: false })).toEqual(['From: ▇', 'To: ▇', 'Amount: ▇', '| Sent: 7 USDT']);
    // Nothing is claimed that this phone does not know.
    expect(says('0xe5')).toEqual(['Got: 5 USDT', expect.stringContaining('If it came from an ordinary address, everyone can see that address and the amount.')]);
  });

  it('never passes a step with pretend money off as something on the public record', async () => {
    const app = await open();
    const called = (step: Step) => {
      app.recordSheet([step], 0);
      return ['BNB Chain public record', 'Public record, an example'].filter((name) => shown.sheets.at(-1)!.includes(name));
    };
    app.writeNote('0xd4', { kind: 'deposit', of: 'x', at: NOW - DAY });
    expect([buy(DAY, 5, 1_156_000), { ...came(DAY, 5), hash: '0xd4' }].map(called)).toEqual([['BNB Chain public record'], ['BNB Chain public record']]);
    app.state.practice = {} as never;
    expect([buy(DAY, 5, 1_156_000), came(DAY, 5)].map(called)).toEqual([['Public record, an example'], ['Public record, an example']]);
  });
});

describe('days on the phone', () => {
  it('are written as in the chat, and name the year only where it is long ago', async () => {
    const app = await open();
    const at = [new Date(2026, 11, 20, 9, 5), new Date(2026, 11, 19, 18, 42), new Date(2025, 0, 3, 0, 7)].map((d) => d.getTime());
    expect(at.map(app.dayOf)).toEqual(['Today', 'Yesterday', 'Jan 3, 2025']);
    expect(at.map((x) => textOf(app.momentOf(x)))).toEqual(['Dec 20, 09:05', 'Dec 19, 18:42', 'Jan 3, 2025, 00:07']);
    app.state.lang = 'ko';
    expect(at.map(app.dayOf)).toEqual(['오늘', '어제', '2025년 1월 3일']);
    expect(at.map((x) => textOf(app.momentOf(x)))).toEqual(['12월 20일 09:05', '12월 19일 18:42', '2025년 1월 3일 00:07']);
    // In the first days of a year nearly everything was in another one.
    vi.setSystemTime(new Date(2027, 0, 3, 19));
    expect([new Date(2026, 11, 31, 19), new Date(2026, 1, 1), new Date(2027, 1, 1)].map((d) => app.dateOf(d.getTime()))).toEqual(['12월 31일', '2026년 2월 1일', '2월 1일']);
    // The day before has a name, too, be it in the year before: from its first minute to its last.
    vi.setSystemTime(new Date(2027, 0, 1, 0, 5));
    expect([new Date(2027, 0, 1), new Date(2026, 11, 31, 23, 59), new Date(2026, 11, 31), new Date(2026, 11, 30, 23, 59)].map((d) => app.dayOf(d.getTime()))).toEqual(['오늘', '어제', '어제', '12월 30일']);
    app.state.lang = 'en';
    expect(app.dayOf(new Date(2026, 11, 31, 12).getTime())).toBe('Yesterday');
  });
});
