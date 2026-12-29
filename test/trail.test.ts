// What a stranger can make of a past: the pasts below can be read at a glance by anybody who has
// the public record in front of them, and the answer has to say so.
import { describe, expect, it } from 'vitest';
import { WORDS } from '../src/bot/texts.js';
import { addedUp, company } from '../src/core/company.js';
import type { Mark } from '../src/core/crowd.js';
import { SHARED, saidOf } from '../src/core/shared-words.js';
import { type Circumstances, KEEP, type Step, type Verdict, assess, betterThan, daysUntil, follow, inTheOpen, isUnsure, linksAmong, missingIn, placesOf, reachOf, recent, remember } from '../src/core/trail.js';
import { withNames } from './counted.js';

const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;
const T0 = Date.UTC(2026, 11, 1, 12, 3);
const NOW = T0 + 9 * DAY;

const usdt = (amount: number) => ({ symbol: 'USDT', amount });
const pepe = (amount: number) => ({ symbol: 'PEPE', amount });
const came = (at: number, n: number): Step => ({ kind: 'in', at: T0 + at, got: usdt(n) });
const buy = (at: number, n: number, units = n * 231_190.37): Step => ({ kind: 'trade', at: T0 + at, paid: usdt(n), got: pepe(units) });
const sell = (at: number, units: number, n: number): Step => ({ kind: 'trade', at: T0 + at, paid: pepe(units), got: usdt(n) });
const out = (at: number, n: number, open: boolean | 'unknown' = true): Step => ({ kind: 'out', at: T0 + at, paid: usdt(n), ...(open !== 'unknown' && { open }) });

/** Others put in as much so many times a day. */
const others = (perDay: number) => (from: number, to: number) => Math.floor(((to - from) / DAY) * perDay);
/** Hourly marks of nine days and the one before, in which somebody else puts in `sum` USDT so many times a day, one after the other. */
const marksWith = (perDay: number, sum = 1000): Mark[] => withNames(Array.from({ length: 24 * 10 + 1 }, (_, i) => ({ at: T0 - DAY + i * HOUR, total: 1, there: { USDT: 1e7 + sum * Math.floor((i * perDay) / 24 + 0.5) } })));
/** What is said about the last step of a past. */
const said = (steps: Step[], perDay = 4, asked = steps.at(-1)!) => follow(steps, asked, linksAmong(steps, others(perDay)));
const chain = (t: { way: Verdict['way'] }) => t.way.map((l) => `${l.tie.clue}${l.tie.part ? ` ${l.tie.part}` : ''}`);
const rows = (steps: Step[], perDay = 4) => {
  const { clues } = said(steps, perDay);
  return steps.map((s) => clues.get(s)?.tie.clue);
};

describe('the trail that a stranger can follow', () => {
  it('leads from a sale of all that was bought to the purchase, and from there to the deposit', () => {
    // 10 in, of which 9.945 arrive, all of it traded two minutes later, and a week later every one of these coins sold.
    const steps = [came(0, 9.945), buy(2 * MIN, 9.89, 2_288_781.27), sell(7 * DAY, 2_277_221.75, 11.2)];
    expect(said(steps)).toMatchObject({ level: 'easy', more: 0 });
    expect(chain(said(steps))).toEqual(['number 1', 'number 1']);
    expect(rows(steps)).toEqual([undefined, 'number', 'number']);
    // The same, had the coins been sold in a round number: only the coin is the same then.
    const round = [...steps.slice(0, 2), sell(7 * DAY, 1_500_000, 7.1)];
    expect([said(round).level, chain(said(round))]).toEqual(['possible', ['coin', 'number 1']]);
    expect(rows(round)).toEqual([undefined, 'number', 'coin']);
  });

  it('adds up what one address put in, and finds an older deposit behind a newer one', () => {
    expect(chain(said([came(0, 50), came(DAY, 50), buy(8 * DAY, 99.8)]))).toEqual(['number 1']);
    const older = said([came(0, 500), came(3 * HOUR, 5), buy(3 * DAY, 499)]);
    expect([older.level, older.way[0].earlier.got!.amount]).toEqual(['easy', 500]);
    // An amount like nobody else's.
    expect(said([came(0, 137.42), buy(7 * DAY, 137.36)]).level).toBe('easy');
    // The same waits with round amounts, and 28 times in between others have put in as much.
    expect(said([came(0, 137.42), buy(7 * DAY, 25)])).toMatchObject({ level: 'hard', way: [{ tie: { clue: 'crowd', others: 28 } }] });
  });

  it('counts how many hidden records a step has used up: from three on it stands out, however many others there were', () => {
    const paid = (pieces: number, at = 7 * DAY) => ({ ...buy(at, 35), pieces });
    const five = [0, 1, 2, 3, 4].map((h) => came(h * HOUR, 10));
    expect([1, 2, 3, 4].map((n) => said([...five, paid(n)]).level)).toEqual(['hard', 'hard', 'possible', 'possible']);
    // It leads to money that came in, and not from there.
    expect(said([...five, paid(4)]).way).toMatchObject([{ earlier: five[4], tie: { clue: 'pieces', pieces: 4 } }]);
    expect(said([paid(4, 0), came(HOUR, 10)]).level).toBe('possible');
    expect(said([paid(4, 0), came(HOUR, 10)]).way).toEqual([]);
    // What gives it away anyway comes first.
    expect(said([came(0, 35), { ...paid(3), at: T0 + 10 * MIN }]).way.map((l) => l.tie.clue)).toEqual(['soon']);
    const v = assess([...five, paid(3)], NOW, { marks: marksWith(4) })!;
    expect([v.level, WORDS.en.eye.why(v), WORDS.ko.eye.why(v)]).toEqual([
      'possible',
      'It was paid with 3 pieces of money at once. Everyone can see how many, and three or more are rare. If your money came from another AnomaPay account, a stranger cannot see that it came in.',
      '돈 조각 3개를 한 번에 썼습니다. 몇 개인지는 남에게 보이고, 세 개부터는 드뭅니다. 다른 AnomaPay 계좌에서 온 돈이라면, 들어온 것이 남에게 보이지 않습니다.',
    ]);
  });

  it('adds up only what came in since some of it was last given away', () => {
    // 50 and 50 came in, but 20 of it is gone. There are no 100 any more, so nobody can have traded all of them.
    expect(said([came(0, 50), came(DAY, 50), buy(5 * DAY, 20), buy(9 * DAY, 99.9)]).way.map((l) => l.tie.clue)).toEqual(['crowd']);
  });

  it('goes on from a trade to one a minute later', () => {
    const steps = [came(0, 100), buy(5 * DAY, 20, 4_623_807), sell(5 * DAY + MIN, 4_600_000, 19.8)];
    expect(said(steps)).toMatchObject({ level: 'hard' });
    // Hidden from the deposit both, but tied to one another: whoever finds one has the other.
    const early = [came(0, 100), buy(10 * MIN, 20, 4_623_807), sell(12 * MIN, 1_000_000, 4.1)];
    expect(chain(said(early))).toEqual(['soon']);
    // A purchase that has nothing to do with the rest stands a minute behind a sale that leads all the way home.
    const beside = [came(0, 100), buy(10 * MIN, 20, 4_623_807), sell(5 * DAY, 4_612_345, 19.8), buy(5 * DAY + MIN, 10)];
    expect([said(beside).level, chain(said(beside))]).toEqual(['easy', ['soon', 'number 1', 'soon']]);
  });

  it('knows also of a few minutes how many others were there, as far as anybody has counted', () => {
    const steps = [came(0, 100), buy(10 * MIN, 20, 4_623_807)];
    expect([said(steps, 4), said(steps, 4_000)].map((v) => v.way.map((l) => [l.tie.clue, l.tie.others]))).toEqual([[['soon', 0]], [['soon', 27]]]);
    expect(follow(steps, steps[1], linksAmong(steps, () => undefined)).way.map((l) => [l.tie.clue, l.tie.others])).toEqual([['soon', undefined]]);
  });

  it('looks back from a payment to an ordinary address, too', () => {
    // What a sale brought goes out to an address an hour later.
    const steps = [came(0, 100), buy(3 * DAY, 25, 5_780_000), sell(6 * DAY, 1_500_000, 7.137), out(6 * DAY + HOUR, 7.08)];
    const trade = said(steps, 4, steps[2]);
    expect([trade.level, chain(trade), trade.way[0].later.kind]).toEqual(['easy', ['number 1'], 'out']);
    // With another amount it is the hour that tells, as nobody else was there in it.
    const later = [...steps.slice(0, 3), out(6 * DAY + HOUR, 5)];
    expect(chain(said(later, 4, steps[2]))).toEqual(['alone']);
    // Another AnomaPay account gets it: nothing to see, and nothing that leads anywhere.
    expect(said([...steps.slice(0, 3), out(6 * DAY + HOUR, 7.08, false)], 4, steps[2]).level).toBe('hard');
    // Nobody knows where it went: then it is taken for an address.
    expect(said([...steps.slice(0, 3), out(6 * DAY + HOUR, 7.08, 'unknown')], 4, steps[2]).level).toBe('easy');
  });

  it('ties a payment to the deposit it came from', () => {
    const paid = assess([came(0, 50), out(40 * MIN, 49.9)], NOW)!;
    expect([paid.about, paid.level, chain(paid)]).toEqual(['payment', 'easy', ['number 1']]);
    // A payment names an address itself. That is not what is asked.
    expect(assess([came(0, 50), out(5 * DAY, 15)], NOW)).toMatchObject({ about: 'payment', level: 'possible', way: [{ tie: { clue: 'few', others: undefined } }] });
  });

  it('does not go through a payment that nobody can see', () => {
    // The rest of a coin is sold after a part of it went to another AnomaPay account. That part names no address.
    const steps = (open: boolean): Step[] => [came(0, 100), buy(4 * DAY, 25, 5_780_123), { kind: 'out', at: T0 + 5 * DAY, paid: pepe(1_500_000), open }, sell(8 * DAY, 4_270_000, 18.4)];
    expect([said(steps(false)).level, said(steps(true)).level]).toEqual(['hard', 'easy']);
  });

  it('knows what was left over after other steps: in one coin that says much, in cash only a little', () => {
    const coins = [came(0, 100), buy(10 * MIN, 25, 5_780_123), sell(3 * DAY, 1_500_000, 6.5), sell(6 * DAY, 4_270_000, 18.4)];
    expect(chain(said(coins))[0]).toBe('number rest');
    expect(said(coins).level).toBe('easy');
    const cash = [came(0, 100), buy(4 * DAY, 37.2), buy(8 * DAY, 62.69)];
    expect([said(cash).level, chain(said(cash))]).toEqual(['possible', ['number rest']]);
  });

  it('allows one guess on the way, not two', () => {
    // A day after the deposit, four others: a guess. The same coin: another one.
    const steps = [came(0, 100), buy(DAY, 25, 5_780_123), sell(8 * DAY, 1_000_000, 4.4)];
    expect(said(steps.slice(0, 2)).level).toBe('possible');
    expect(said(steps)).toMatchObject({ level: 'hard', way: [{ tie: { others: 32 } }] });
    // A sale of all of it leads to the purchase for certain, so there is one guess left.
    expect(chain(said([...steps.slice(0, 2), sell(8 * DAY, 5_780_123 * 0.998, 25.2)]))).toEqual(['number 1', 'few']);
    // The same coin was bought twice, once right after the deposit and once hidden well. A sale of some of it may be of either. That is a guess for each of them, and so it does not lead from the one to the other.
    const twice = [came(0, 100), buy(5 * MIN, 10), buy(4 * DAY, 25), sell(8 * DAY, 1_000_000, 4.4)];
    expect([said(twice), said(twice, 4, twice[2])].map((t) => [t.level, ...chain(t)])).toEqual([['possible', 'coin', 'soon'], ['hard', 'crowd']]);
  });

  it('counts the crowd of the least hidden of all steps that hang together', () => {
    const steps = [came(0, 100), buy(3 * DAY, 25, 5_780_123), sell(8 * DAY, 5_780_123 * 0.998, 25.2)];
    expect(said(steps)).toMatchObject({ level: 'hard', way: [{ tie: { others: 12 } }] });
  });

  it('says how many others are easy to tie besides the one in question, and marks them', () => {
    const steps = [came(0, 100), buy(5 * MIN, 25), buy(9 * MIN, 10), buy(4 * DAY, 10)];
    expect(said(steps)).toMatchObject({ level: 'hard', more: 2 });
    expect(rows(steps)).toEqual([undefined, 'soon', 'soon', undefined]);
    // Two that hang together, but lead nowhere, are not marked.
    expect(rows([came(0, 100), buy(4 * DAY, 10), buy(4 * DAY + 5 * MIN, 10)])).toEqual([undefined, undefined, undefined]);
  });

  it('knows what a step that is only being thought of would give away besides itself', () => {
    // A purchase that was hidden well. More money comes in later, and right after that all of the coins are to be sold.
    const steps = [came(0, 100), buy(7 * DAY, 25, 5_780_123), came(8 * DAY, 50)];
    const ask = (units: number, at = 8 * DAY + 10 * MIN) => assess(steps, T0 + at, { marks: marksWith(24), plan: { kind: 'trade', paid: pepe(units), got: usdt(26) } })!;
    const [whole, some] = [ask(5_780_123), ask(1_000_000)];
    expect([whole.level, chain(whole), whole.more]).toEqual(['easy', ['soon'], 1]);
    expect([some.level, chain(some), some.more]).toEqual(['easy', ['soon'], 0]);
    // Of several things that tie it to an earlier step, the strongest is told.
    expect([whole.clues.size, whole.clues.get(whole.asked)?.tie.clue]).toEqual([1, 'soon']);
  });

  /** One purchase of a coin a day, as a scheduled buy makes them, all of them long after the money came in. */
  const daily = (times: number, one: (i: number) => Partial<Step> = () => ({})) => [came(0, 200), ...Array.from({ length: times }, (_, i) => ({ ...buy((i + 5) * DAY + 17 * MIN, 10, 2_300_000 + 7_919 * i), ...one(i) }))];

  it('sees that the same trade again and again is one person’s, also where nobody can tell whose', () => {
    expect([1, 2, 3, 4, 5, 6].map((n) => [said(daily(n)).level, said(daily(n)).habit?.tie.times])).toEqual([['hard', undefined], ['hard', undefined], ['hard', undefined], ['hard', 3], ['hard', 4], ['hard', 5]]);
    // AnomaPay's fee of a few cents may still be in one of them, or in all but one. Seven cents too little is no fee, it is another amount.
    const last = (paid: number, withFee?: true) => (i: number) => (i === 3 ? { paid: usdt(paid), withFee } : {});
    expect([last(10.07, true), last(10.07), last(9.93, true)].map((one) => said(daily(4, one)).habit?.tie.times)).toEqual([3, undefined, undefined]);
    expect(said(daily(4, (i) => (i < 3 ? { paid: usdt(10.07), withFee: true } : {}))).habit?.tie.times).toBe(3);
    // Another amount each time, another coin each time, or a payment of as much: nothing to be seen.
    const dates = [said(daily(6, (i) => ({ paid: usdt(10 + i) }))), said(daily(6, (i) => ({ got: { symbol: `COIN${i}`, amount: 5 } }))), said([...daily(3), out(9 * DAY, 10)]), said([...daily(3), sell(9 * DAY, 10, 0.01)]),
      said([came(0, 200), ...['PEPE', 'PEPE', 'PEPE', 'FLOKI'].map((symbol, i) => ({ ...sell((i + 5) * DAY, 0, 3), paid: { symbol, amount: 10_000 } }))])];
    expect(dates.map((t) => t.habit)).toEqual([undefined, undefined, undefined, undefined, undefined]);
    // It counts only what was done before, and it leads on: whoever is known for one of them is a likely one for the others.
    const known = [...daily(5), buy(20 * DAY, 40)];
    expect([known[1], known[4]].map((asked) => said(known, 4, asked).habit?.tie.times)).toEqual([undefined, 3]);
    const first = [came(0, 200), ...daily(4).slice(1).map((s, i) => (i ? s : { ...s, at: T0 + 2 * MIN }))];
    expect([said(first).level, chain(said(first))]).toEqual(['possible', ['habit', 'soon']]);
  });

  it('does not say "hard" when no money was ever seen coming in', () => {
    expect(said([buy(0, 10)])).toMatchObject({ level: 'possible', way: [] });
    expect(assess([], NOW)).toBeUndefined();
    expect(assess([out(0, 5, false)], NOW)).toBeUndefined();
  });
});

describe('money of which nobody knows what was at its other end', () => {
  const sure = (s: Step): Step => ({ ...s, open: true });
  const unsure = (steps: Step[], o: Parameters<typeof assess>[2] = {}) => assess(steps, NOW, o)!.unsure;

  it('is named where the answer rests on it, and only there', () => {
    const [in50, paid] = [came(0, 50), out(40 * MIN, 49.9, 'unknown')];
    expect(unsure([in50, buy(2 * MIN, 25)])).toEqual(['in']);
    expect(unsure([sure(in50), buy(2 * MIN, 25)])).toEqual([]);
    // The last payment itself may have been one that nobody sees.
    expect([unsure([in50, paid]), unsure([sure(in50), paid]), unsure([in50, sure(paid)])]).toEqual([['in', 'out'], ['out'], ['in']]);
    // The way leads over the purchase to the money that came in. What was paid out days later has no part in it.
    expect(unsure([sure(in50), buy(2 * MIN, 25), { ...paid, at: T0 + 5 * DAY }])).toEqual([]);
  });

  it('is something else than money that is known to have gone between two AnomaPay accounts', () => {
    const [seen, hidden, guess] = [out(0, 5), out(0, 5, false), out(0, 5, 'unknown')];
    expect([seen, hidden, guess, buy(0, 5)].map((s) => [inTheOpen(s), isUnsure(s)])).toEqual([[true, false], [false, false], [true, true], [true, false]]);
    // Sent here by another account: nobody saw it, so nothing leads from the trade to it, however soon it was.
    const moved: Step = { ...came(0, 50), open: false };
    expect(inTheOpen(moved)).toBe(false);
    const verdict = assess([moved, buy(2 * MIN, 25)], NOW)!;
    expect(verdict).toMatchObject({ level: 'possible', way: [], unsure: [], within: true });
    expect([WORDS.en.eye.why(verdict), WORDS.ko.eye.why(verdict)]).toEqual(['Your money came from another AnomaPay account. When it was put into that one cannot be seen from here.', '다른 AnomaPay 계좌에서 온 돈입니다. 그 계좌에 언제 들어갔는지는 여기서 알 수 없습니다.']);
    expect(WORDS.en.eye.why(assess([buy(0, 5)], NOW)!)).toBe('I have not seen money come in, so I cannot compare.');
    expect(assess([moved], NOW)).toBeUndefined();
    // Neither money that came in otherwise nor a hidden payment to somebody else makes it so.
    expect([came(0, 50), sure(came(0, 50)), hidden].map((s) => assess([s, buy(2 * MIN, 25)], NOW)!.within)).toEqual([false, false, false]);
  });

  it('is no question for a step that is only being thought of, nor while practising', () => {
    expect(unsure([sure(came(0, 50))], { plan: { kind: 'out', paid: usdt(49.9) } })).toEqual([]);
    expect(unsure([came(0, 50)], { plan: { kind: 'trade', paid: usdt(49.9) } })).toEqual(['in']);
    expect(unsure([came(0, 50), buy(2 * MIN, 25)], { practice: true })).toEqual([]);
  });

  it('is said behind the reason, unless the answer is “hard” anyway', () => {
    const say = (steps: Step[], lang: 'en' | 'ko') => WORDS[lang].eye.why(assess(steps, NOW)!);
    const [soon, later] = [buy(2 * MIN, 25), (open: boolean | 'unknown') => out(5 * MIN, 7.7, open)];
    expect(say([came(0, 50), soon], 'en')).toBe('It came only 2 minutes after the money went in. If your money came from another AnomaPay account, a stranger cannot see that it came in.');
    expect(say([came(0, 50), soon], 'ko')).toBe('돈이 들어가고 겨우 2분 뒤였습니다. 다른 AnomaPay 계좌에서 온 돈이라면, 들어온 것이 남에게 보이지 않습니다.');
    // Paid out right after a trade: an address is named only where one is known.
    expect([say([soon, later(true)], 'en'), say([soon, later('unknown')], 'en')]).toEqual(['3 minutes later money was paid out to an address.', '3 minutes later money was paid out. If the money went to another AnomaPay account, a stranger cannot see that it left.']);
    expect([say([soon, later(true)], 'ko'), say([soon, later('unknown')], 'ko')]).toEqual(['3분 뒤에 어떤 주소로 돈이 나갔습니다.', '3분 뒤에 돈이 나갔습니다. 다른 AnomaPay 계좌로 보낸 돈이라면, 나간 것이 남에게 보이지 않습니다.']);
    // The same, where the payment gave itself away by its amount.
    const sold = [soon, sell(30 * MIN, 1_000_000, 7.7), out(9 * HOUR, 7.7, 'unknown')];
    const about = (lang: 'en' | 'ko', open?: boolean) => {
      const steps = sold.map((s) => (s.kind === 'out' && open ? { ...s, open } : s));
      return WORDS[lang].eye.why({ about: 'trade', unsure: open ? [] : ['out'], ...follow(steps, sold[1], linksAmong(steps, others(4))) });
    };
    expect([about('en', true), about('ko', true)]).toEqual(['What it brought was paid out to an address afterwards.', '그 거래로 받은 돈이 그 뒤 어떤 주소로 나갔습니다.']);
    expect([about('en'), about('ko')]).toEqual([expect.stringMatching(/^What it brought was paid out afterwards\. If the money went/), expect.stringMatching(/^그 거래로 받은 돈이 그 뒤에 나갔습니다\. 다른 AnomaPay/)]);
    expect([say([came(0, 50), later('unknown')], 'en'), say([came(0, 50), later('unknown')], 'ko')]).toEqual([expect.stringMatching(/If the money only went between AnomaPay accounts, a stranger cannot see that\.$/), expect.stringMatching(/AnomaPay 계좌끼리 주고받은 돈이라면 남에게 보이지 않습니다\.$/)]);
    const hard = assess([came(0, 50), buy(6 * DAY, 25)], NOW, { marks: marksWith(4) })!;
    expect([hard.level, hard.unsure, WORDS.en.eye.why(hard)]).toEqual(['hard', ['in'], expect.not.stringContaining('another AnomaPay account')]);
  });
});

describe('what the question is about', () => {
  const marks = marksWith(24);
  const about = (steps: Step[]) => assess(steps, NOW, { marks })!.about;

  it('the last trade, a payment without one, or a trade right now', () => {
    expect(about([came(0, 100), buy(DAY, 10), out(2 * DAY, 5)])).toBe('trade');
    expect(about([came(0, 100), buy(DAY, 10), came(2 * DAY, 50), out(3 * DAY, 5)])).toBe('payment');
    expect(about([came(0, 100), buy(DAY, 10), came(2 * DAY, 50)])).toBe('now');
    expect(about([came(0, 100), out(DAY, 5, false)])).toBe('now');
  });

  it('a step that is only being thought of, whatever was done before', () => {
    const past = [came(0, 100), buy(3 * DAY, 25, 5_780_123)];
    const all = assess(past, NOW, { marks, plan: { kind: 'trade', paid: pepe(5_770_000), got: usdt(25) } })!;
    expect([all.about, all.level, chain(all)]).toEqual(['now', 'hard', ['crowd']]);
    // Two weeks later the purchase is as well hidden as it was. Minutes after the deposit it was not.
    const early = assess([came(0, 100), buy(3 * MIN, 25, 5_780_123)], NOW, { marks, plan: { kind: 'trade', paid: pepe(5_770_000), got: usdt(25) } })!;
    expect([early.level, chain(early)]).toEqual(['easy', ['number 1', 'soon']]);
    // Without an amount it is the smallest one. Of the hours in which the person did something themselves nobody else is counted.
    expect(assess(past, NOW, { marks, plan: { kind: 'trade' } })).toMatchObject({ about: 'now', level: 'hard', asked: { paid: usdt(1) }, way: [{ tie: { clue: 'crowd', others: expect.any(Number) } }] });
    // It is not written into the past.
    expect(past).toHaveLength(2);
  });

  it('the steps may come in any order', () => {
    const steps = [came(0, 100), buy(10 * MIN, 25, 5_780_123), sell(5 * DAY, 5_770_000, 25.1)];
    const verdict = assess(steps, NOW, { marks })!;
    expect(verdict).toMatchObject({ about: 'trade', level: 'easy', asked: steps[2] });
    expect(assess([steps[2], steps[0], steps[1]], NOW, { marks })).toEqual(verdict);
  });

  it('and what would be better: another time, or not quite all of it', () => {
    const planned = (past: Step[], paid: { symbol: string; amount: number }) => betterThan(assess(past, NOW, { marks, plan: { kind: 'trade', paid } })!);
    expect(planned([{ ...came(0, 100), at: NOW - 5 * MIN }], usdt(10))).toEqual({ wait: true });
    const past = [came(0, 100), buy(3 * MIN, 25, 5_780_123)];
    expect(planned(past, pepe(5_780_123))).toEqual({ less: true });
    expect(planned([...past, sell(DAY, 1_500_000, 6.5)], pepe(4_280_123))).toEqual({ less: true });
    // Just half of it: keeping back a little more would be another amount altogether.
    expect(assess(past, NOW, { marks, plan: { kind: 'trade', paid: pepe(5_780_123 / 2) } })).toMatchObject({ level: 'easy', way: [{ tie: { clue: 'number', part: 0.5 } }, { tie: { clue: 'soon' } }] });
    expect(planned(past, pepe(5_780_123 / 2))).toEqual({});
    // The purchase was easy to link, and no waiting makes this sale of it any better than that.
    expect(planned(past, pepe(1_100_000))).toEqual({ wait: false });
  });
});

/** As the bot keeps them that hears of one after the other. A phone reads all of them at once. */
const oneByOne = (steps: readonly Step[]): Step[] => steps.reduce<Step[]>((kept, s) => remember(kept, s), []);

describe('a busy person', () => {
  /** Many more trades than are kept, one every three hours, since money came in. */
  const all: Step[] = [came(0, 100), ...Array.from({ length: KEEP + 30 }, (_, i) => (i % 2 ? sell((i + 1) * 3 * HOUR, 1_000_000, 4.3) : buy((i + 1) * 3 * HOUR, 7)))];
  const kept = oneByOne(all);
  const now = all.at(-1)!.at + HOUR;
  /** What lay in AnomaPay every four hours. Somebody else puts in 50 every `days`. */
  const marksOf = (days = Infinity): Mark[] => {
    const mine = [...all];
    let [at, own] = [T0 - HOUR + 7 * MIN, 0];
    const marks: Mark[] = [];
    for (; at < now; at += 4 * HOUR) {
      while (mine.length && mine[0].at <= at) own += addedUp([mine.shift()!])('USDT');
      marks.push({ at, total: 1, there: { USDT: 5_000 + own + 50 * Math.floor((at - T0) / DAY / days) } });
    }
    return withNames(marks, all);
  };

  it('is not told that there were others where nobody was, however many of the own steps the list has forgotten', () => {
    expect(kept).toHaveLength(KEEP + 1);
    expect(kept[0]).toMatchObject({ kind: 'in', gone: 30 });
    for (const trail of [kept, all]) expect(assess(trail, now, { marks: marksOf() })!.way[0].tie.others).toBe(0);
  });

  it('is told of all others that there were, also while those steps were made that the list has forgotten', () => {
    // Until December 29, 2026 the bot kept 30 steps and the phone went by 150, and so the two of them told different numbers.
    const marks = marksOf(1);
    const since = (trail: Step[], from = T0) => company(marks, from + HOUR, now, usdt(20), trail)!;
    expect(since(kept, kept[1].at)).toBeLessThan(since(all) - 2);
    expect(since(kept)).toBe(since(all));
    const told = (trail: Step[]) => {
      const { level, others, way } = assess(trail, now, { marks })!;
      return { level, others, way: chain({ way }) };
    };
    expect(told(kept)).toEqual(told(all));
    expect(told(kept)).toMatchObject({ level: 'hard', others: since(all) });
    // Of money that was taken out nobody can tell then whether it was the own.
    const out_ = marks.map((m) => ({ ...m, there: { USDT: m.there!.USDT - 60 * Math.floor((m.at - T0) / DAY) } }));
    expect([kept, all].map((own) => company(out_, T0 + HOUR, kept[1].at - HOUR, usdt(20), own, 'either')! > company(out_, T0 + HOUR, kept[1].at - HOUR, usdt(20), own)!)).toEqual([false, false]);
  });

  it('is still told where a sale leads that belongs to the oldest purchase of all', () => {
    // A coin was bought first of all and never again. Then come more trades of another one than are kept, and early among them more money.
    const link: Step = { kind: 'trade', at: T0 + HOUR, paid: usdt(20), got: { symbol: 'LINK', amount: 1.4837 } };
    const past = [came(0, 200), link, ...all.slice(1, 11), { ...came(0, 60), at: all[10]!.at + HOUR }, ...all.slice(11)];
    const sale: Step = { kind: 'trade', at: now + 40 * DAY, paid: { symbol: 'LINK', amount: 1.4837 }, got: usdt(21) };
    const marks = withNames([...marksOf(1), ...Array.from({ length: 170 }, (_, i) => ({ at: now + (i + 1) * 6 * HOUR, total: 1, there: { USDT: 1e6 + 50 * Math.floor(i / 4) } }))]);
    for (const trail of [oneByOne(past), past]) {
      const found = assess([...trail, sale], sale.at + HOUR, { marks })!;
      expect([found.level, ...chain(found)]).toEqual(['easy', 'number 1', 'soon']);
    }
    // What came in before it stays as well, beside what came in last. All that lies in between is only counted.
    expect(oneByOne(past).slice(0, 4).map((s) => [s.kind, s.got?.symbol, s.gone])).toEqual([['in', 'USDT', undefined], ['trade', 'LINK', 10], ['in', 'USDT', 20], ['trade', all[31]!.got!.symbol, undefined]]);
    // Once it is bought again, the first time is a step like any other.
    expect(oneByOne([...past, { ...link, at: now + DAY }])[0]).toMatchObject({ kind: 'in', got: usdt(60), gone: 21 });
  });

  it('is told that there was nobody where the newest count is older than now', () => {
    const at = (minutes: number, lies: number): Mark => ({ at: NOW - minutes * MIN, total: 1, there: { USDT: lies } });
    // Money came in 35 minutes ago. The last look is ten minutes old, and since the one before it somebody put in three.
    expect(company([at(70, 1_010), at(40, 1_000), at(10, 1_003)], NOW - 35 * MIN, NOW, usdt(10), [])).toBe(0);
    // Somebody put in ten in that half hour: perhaps before the money came.
    expect(company([at(70, 1_010), at(40, 1_000), at(10, 1_010)], NOW - 35 * MIN, NOW, usdt(10), [])).toBeUndefined();
  });

  it('does not take a step of the same second for a new one that it has forgotten', () => {
    const hash = (i: number) => `0x${i.toString(16).padStart(64, '0')}`;
    const steps = Array.from({ length: KEEP + 10 }, (_, i): Step => ({ ...buy(Math.floor((i + 1) / 2) * HOUR, 5), hash: hash(i) }));
    steps[0] = { ...came(-HOUR, 100), hash: hash(0) };
    const kept = oneByOne(steps);
    // The oldest trade that is kept has a twin of the same second that is not.
    expect([kept[1].hash, kept[1].at, kept.some((s) => s.hash === hash(9))]).toEqual([hash(10), steps[9].at, false]);
    expect(missingIn(kept, steps)).toEqual([]);
    const next: Step = { ...buy(KEEP * HOUR, 5), hash: hash(KEEP * 2) };
    expect(missingIn(kept, [...steps, next])).toEqual([next]);
    // As long as there is room, one that turns up late is a new one, however old it is.
    expect(missingIn(steps.slice(1, KEEP), steps.slice(0, KEEP))).toEqual([steps[0]]);
  });

  it('forgets nothing as long as there is room, and adds up what it forgets', () => {
    const steps = [came(0, 100), ...Array.from({ length: KEEP - 1 }, (_, i) => buy((i + 1) * HOUR, 5))];
    expect(recent(steps)).toEqual(steps);
    // The money that came in stays in front of the newest ones.
    const one = recent([...steps, ...[1, 2].map((i) => buy((KEEP + i) * HOUR, 5))]);
    expect([one.length, one[0].gone, one[1].at]).toEqual([KEEP + 1, 1, T0 + 2 * HOUR]);
    expect(recent([...one, buy((KEEP + 3) * HOUR, 5), out((KEEP + 4) * HOUR, 5)])[0].gone).toBe(3);
    // Money that comes in later takes its place, once it is one of the old ones itself.
    const later = Array.from({ length: KEEP + 10 }, (_, i) => (i === 5 ? came((KEEP + 10 + i) * HOUR, 20) : buy((KEEP + 10 + i) * HOUR, 5)));
    const kept = later.reduce((so_far, s) => remember(so_far, s), one);
    expect(kept).toHaveLength(KEEP + 1);
    expect(kept[0]).toMatchObject({ kind: 'in', at: T0 + (KEEP + 15) * HOUR, gone: 4 });
  });
});

describe('the words for it', () => {
  const say = (steps: Step[], lang: 'en' | 'ko', perDay = 4, asked = steps.at(-1)!) => WORDS[lang].eye.why({ about: 'trade', unsure: [], ...follow(steps, asked, linksAmong(steps, others(perDay))) });

  it('name what ties the trade, and where it leads', () => {
    const sold = [came(0, 9.945), buy(2 * MIN, 9.89, 2_288_781.27), sell(7 * DAY, 2_277_221.75, 11.2)];
    expect(say(sold, 'en')).toBe('It was exactly as much as you bought, and that purchase is easy to link to you.');
    expect(say(sold, 'ko')).toBe('산 수량 그대로입니다. 그 구매는 누가 했는지 남이 쉽게 알 수 있습니다.');
    expect(say(sold.slice(0, 2), 'en')).toMatch(/^It took exactly as much as came in\. A number like that/);
    expect(say([came(0, 10), buy(2 * MIN, 5)], 'en', 400)).toBe('It came only 2 minutes after the money went in.');
    expect(say([came(0, 10), buy(3 * DAY, 5)], 'en')).toBe('In between, 12 other users put in this much. It could have been any of them.');
  });

  it('say of a trade that is hidden well when it is one of many that are the same', () => {
    const daily = [came(0, 200), ...[5, 6, 7, 8].map((day, i) => buy(day * DAY, 10, 2_300_000 + 7_919 * i))];
    expect([say(daily, 'en'), say(daily, 'ko')]).toEqual([
      'In between, 32 other users put in this much. It could have been any of them. But this is the 4th time for the same coin and the same amount, so everyone can tell that it is one person.',
      '그사이 다른 이용자 32명이 이만큼 넣었습니다. 그중 누구일 수도 있습니다. 다만 같은 코인을 같은 금액으로 거래하는 것이 4번째라서, 같은 사람이라는 것은 누구나 알 수 있습니다.',
    ]);
    const next = assess(daily.slice(0, 4), T0 + 8 * DAY, { marks: marksWith(4), plan: { kind: 'trade', paid: usdt(10), got: pepe(2_300_000) } })!;
    expect([WORDS.en.eye.short(next), WORDS.ko.eye.short(next)]).toEqual([
      ['Hard to link to you.', 'But this is the 4th time for the same coin and the same amount, so everyone can tell that it is one person.'],
      ['누군지 남이 알기 어렵습니다.', '다만 같은 코인을 같은 금액으로 거래하는 것이 4번째라서, 같은 사람이라는 것은 누구나 알 수 있습니다.'],
    ]);
    // Where somebody can find the person anyway, that is worth more words than the habit.
    const soon = assess([came(0, 200), ...daily.slice(1, 4), came(8 * DAY, 200)], T0 + 8 * DAY + 2 * MIN, { marks: marksWith(4), plan: { kind: 'trade', paid: usdt(10), got: pepe(2_300_000) } })!;
    expect([soon.level, soon.habit?.tie.times, WORDS.en.eye.why(soon), WORDS.en.eye.short(soon)[1]]).toEqual(['easy', 3, expect.not.stringContaining('4th'), expect.not.stringContaining('4th')]);
    // One of them was made two minutes after the money came in: then it is the habit that leads there.
    const known = [came(0, 200), buy(2 * MIN, 10), ...daily.slice(2)];
    expect([say(known, 'en'), say(known, 'ko')]).toEqual([
      'It was the same coin for the same amount as in 3 earlier trades, and one of those is easy to link to you.',
      '앞서 3번 거래한 것과 같은 코인, 같은 금액입니다. 그중 한 번은 누가 했는지 남이 쉽게 알 수 있습니다.',
    ]);
  });

  it('are short in the last look before a yes: the answer first, then what it rests on, then the strongest reason', () => {
    const ahead = (past: Step[], plan: Pick<Step, 'kind' | 'paid' | 'got'>, o: { practice?: boolean; marks?: Mark[] } = {}) => {
      const verdict = assess(past, NOW, { ...o, plan })!;
      return (['en', 'ko'] as const).map((lang) => WORDS[lang].eye.short(verdict));
    };
    /** Money that came in before now, from an address if that is known. */
    const before = (minutes: number, n: number, open?: boolean): Step => ({ kind: 'in', at: NOW - minutes * MIN, got: usdt(n), ...(open !== undefined && { open }) });
    const five = { kind: 'trade' as const, paid: usdt(5), got: pepe(1_150_000) };
    expect(ahead([before(9, 60, true)], five)).toEqual([['Easy to link to you.', 'The money went in only 9 minutes ago.'], ['누군지 남이 쉽게 알 수 있습니다.', '돈이 들어간 지 9분밖에 안 됐습니다.']]);
    // Nobody knows where that money came from. That belongs to the answer, so it stands right behind it and not behind the reason.
    expect(ahead([before(9, 60)], five)).toEqual([
      ['Easy to link to you.', 'Only if your money came from an ordinary address. The money went in only 9 minutes ago.'],
      ['누군지 남이 쉽게 알 수 있습니다.', '보통 주소에서 온 돈일 때만 그렇습니다. 돈이 들어간 지 9분밖에 안 됐습니다.'],
    ]);
    // Of pretend money everybody knows.
    expect(ahead([before(9, 60)], five, { practice: true })[0]).toEqual(['Easy to link to you.', 'The money went in only 9 minutes ago.']);
    // An amount that stands in two records says more than the time does.
    expect(ahead([before(3 * 24 * 60, 137.42, true)], { ...five, paid: usdt(137.36) })).toEqual([['Easy to link to you.', 'Exactly as much as came in.'], ['누군지 남이 쉽게 알 수 있습니다.', '들어온 금액 그대로입니다.']]);
    const [most, nameless] = [{ ...five, paid: usdt(58.5) }, marksWith(4).map((m) => ({ ...m, by: undefined }))];
    expect(ahead([before(3 * 24 * 60, 60, true)], most, { marks: marksWith(1) })).toEqual([['It can be narrowed down to a few people.', 'About as much as came in.'], ['누군지 남이 몇 사람으로 좁힐 수 있습니다.', '들어온 금액과 비슷한 금액입니다.']]);
    // But as long as nobody can say how many others have put in as much, that may be nobody, and then it would be easy to tell.
    for (const marks of [undefined, nameless]) expect(ahead([before(3 * 24 * 60, 60, true)], most, { marks })).toEqual([
      ['It might be linked to you.', 'How many others have put in this much since the money went in is not known right now.'], ['누군지 남이 알아낼 수도 있습니다.', '돈이 들어간 뒤로 이만큼 넣은 다른 이용자가 몇 명인지 지금은 알 수 없습니다.'],
    ]);
    // Hours in which nobody else has put in as much, in which some have, and others whom nobody could count.
    expect(ahead([before(3 * 60, 60, true)], five, { marks: marksWith(4) })).toEqual([['Easy to link to you.', 'No other user has put in this much since the money went in.'], ['누군지 남이 쉽게 알 수 있습니다.', '돈이 들어간 뒤로 이만큼 넣은 다른 이용자가 없습니다.']]);
    expect(ahead([before(24 * 60, 60, true)], five, { marks: marksWith(4) })).toEqual([
      ['It can be narrowed down to a few people.', 'Since the money went in, only 4 other users have put in this much.'], ['누군지 남이 몇 사람으로 좁힐 수 있습니다.', '돈이 들어간 뒤로 이만큼 넣은 다른 이용자는 4명뿐입니다.'],
    ]);
    expect([6, 12].map((h) => ahead([before(h * 60, 60, true)], five, { marks: marksWith(4) })[0][1])).toEqual(['1 other user has', '2 other users have'].map((they) => `Since the money went in, only ${they} put in this much.`));
    // Whoever has put in less could not have made this trade.
    expect(ahead([before(24 * 60, 60, true)], five, { marks: marksWith(4, 4) })[0][1]).toBe('No other user has put in this much since the money went in.');
    expect(ahead([before(24 * 60, 60, true)], five)).toEqual([
      // As few or as many as there may be: nobody knows.
      ['It might be linked to you.', 'How many others have put in this much since the money went in is not known right now.'], ['누군지 남이 알아낼 수도 있습니다.', '돈이 들어간 뒤로 이만큼 넣은 다른 이용자가 몇 명인지 지금은 알 수 없습니다.'],
    ]);
    // All that is said of such a step leaves it open, with whatever was done so far, too.
    const past = [came(4 * DAY, 60), buy(8 * DAY, 5)];
    const [nobodyKnows, counted] = [assess(past, NOW)!, assess(past, NOW, { marks: marksWith(1) })!];
    expect([[nobodyKnows.level, saidOf(nobodyKnows)], [counted.level, saidOf(counted)], saidOf({ level: 'hard' })]).toEqual([['possible', 'maybe'], ['possible', 'possible'], 'hard']);
    for (const lang of ['en', 'ko'] as const)
      for (const said of [SHARED[lang].eye.head, SHARED[lang].eye.still, SHARED[lang].eye.level, SHARED[lang].eye.done.trade, SHARED[lang].eye.done.payment]) expect(said.maybe).toMatch(/might|Possibly|수도 있습니다/);
    const reach = reachOf(placesOf(past.slice(0, 1), NOW, {}, 60));
    expect([reach.uncounted, SHARED.en.eye.upTo(reach), SHARED.ko.eye.upTo(reach)]).toEqual([true, ['A trade now might be linked to you.', ''], ['지금 거래하면 누가 했는지 남이 알아낼 수도 있습니다.', '']]);
    // Where practice has let others come for the small sums, or a node has told of some and not of others, that much is known.
    const upTo = (hard: number, possible: number, uncounted?: true) => (['en', 'ko'] as const).map((lang) => SHARED[lang].eye.upTo({ hard, possible, all: false, uncounted }).join(' '));
    expect(upTo(10, 10, true)).toEqual(['Up to 10 USDT, a trade now would be hard to link to you. Anything larger might be easy to link to you.', '지금 10 USDT까지는 거래해도 누가 했는지 남이 알기 어렵습니다. 그보다 크면 누가 했는지 쉽게 알 수도 있습니다.']);
    expect(upTo(1, 2, true)[0]).toBe('Up to 1 USDT, a trade now would be hard to link to you. Up to 2 USDT, it could be narrowed down to a few people. Anything larger might be easy to link to you.');
    expect(upTo(0, 2, true)).toEqual(['Up to 2 USDT, a trade now could be narrowed down to a few people. Anything larger might be easy to link to you.', '지금 2 USDT까지는 거래해도 남이 몇 사람으로밖에 좁히지 못합니다. 그보다 크면 누가 했는지 쉽게 알 수도 있습니다.']);
    expect(upTo(0, 2)[0]).toMatch(/Anything larger is easy to link to you\.$/);
    // Well hidden, wherever the money came from: it rests on how many others there are.
    for (const open of [true, undefined])
      expect(ahead([before(6 * 24 * 60, 60, open)], five, { marks: marksWith(4) })).toEqual([
        ['Hard to link to you.', 'Since the money went in, 24 other users have put in this much.'],
        ['누군지 남이 알기 어렵습니다.', '돈이 들어간 뒤로 다른 이용자 24명이 이만큼 넣었습니다.'],
      ]);
    // Whoever pays money out is one of all who put as much in or took it out.
    const pays = (hours: number, marks = marksWith(4)) => ahead([before(hours * 60, 60, true)], { kind: 'out', paid: usdt(5) }, { marks }).map(([, why]) => why);
    expect(pays(6 * 24)).toEqual(['Since the money went in, other users have put in or paid out this much 24 times.', '돈이 들어간 뒤로 다른 이용자가 이만큼 넣거나 보낸 일이 24번 있었습니다.']);
    expect([6, 12, 24].map((h) => pays(h)[0])).toEqual(['once', 'twice', '4 times'].map((times) => `Since the money went in, other users have put in or paid out this much only ${times}.`));
    expect(pays(24)[1]).toBe('돈이 들어간 뒤로 다른 이용자가 이만큼 넣거나 보낸 일은 4번뿐입니다.');
    expect(pays(24, [])).toEqual(['How often others have put in or paid out this much since the money went in is not known right now.', '돈이 들어간 뒤로 다른 이용자가 이만큼 넣거나 보낸 일이 몇 번인지 지금은 알 수 없습니다.']);
    // A minute behind a sale that leads all the way home: it is that trade which gives this one away, and not the money that came in.
    const sold = [before(9 * 24 * 60, 100, true), { ...five, at: NOW - 9 * DAY + 10 * MIN, paid: usdt(20), got: pepe(4_623_807) }, { kind: 'trade' as const, at: NOW - MIN, paid: pepe(4_612_345), got: usdt(19.8) }];
    expect(ahead(sold, { kind: 'trade', paid: usdt(10), got: pepe(2_300_000) })).toEqual([['Easy to link to you.', '1 minute after another trade.'], ['누군지 남이 쉽게 알 수 있습니다.', '다른 거래 1분 뒤입니다.']]);
    // Hidden well, but the same number stands in two records. That is worth a word also then.
    const twice = [before(8 * 24 * 60, 60, true), { ...five, at: NOW - 3 * DAY }];
    expect(ahead(twice, { kind: 'trade', paid: five.got, got: usdt(5.4) }, { marks: marksWith(4) })).toEqual([
      ['Hard to link to you.', 'But this is exactly as much as you bought, so everyone can tell that buyer and seller are the same person.'],
      ['누군지 남이 알기 어렵습니다.', '다만 산 수량 그대로라서, 산 사람과 판 사람이 같다는 것은 누구나 알 수 있습니다.'],
    ]);
    // Selling just what was bought leads to that purchase, and from there to nobody: no money is known to have come in.
    const same = ahead([{ ...five, at: NOW - 5 * DAY }], { kind: 'trade', paid: five.got, got: usdt(5.4) });
    expect(same).toEqual([['This is exactly as much as you bought, so everyone can tell that buyer and seller are the same person.', ''], ['산 수량 그대로라서, 산 사람과 판 사람이 같다는 것은 누구나 알 수 있습니다.', '']]);
    // Exactly what a sale has brought is traded on, or sent to somebody: one person did both, whoever that is.
    const sale = [{ kind: 'trade' as const, at: NOW - 3 * DAY, paid: pepe(4_612_345), got: usdt(19.87) }];
    expect(ahead(sale, { ...five, paid: usdt(19.87) }).map(([head]) => head)).toEqual(['This is exactly as much as the sale brought, so everyone can tell that both trades are by the same person.', '판매 금액 그대로라서, 두 거래를 같은 사람이 했다는 것은 누구나 알 수 있습니다.']);
    expect(ahead(sale, { kind: 'out', paid: usdt(19.87) }).map(([head]) => head)).toEqual(['This is exactly as much as the sale brought, so everyone can tell that the payment and that trade are by the same person.', '판매 금액 그대로라서, 그 거래를 한 사람이 보냈다는 것은 누구나 알 수 있습니다.']);
  });

  it('never promise that it is a few people while that hangs on a number which nobody can say, whatever else speaks for it', () => {
    const nameless = (marks: Mark[], when = (_: Mark) => true) => marks.map((m) => (when(m) ? { ...m, by: undefined } : m));
    const marks = marksWith(4);
    const both = (v: Verdict) => (['en', 'ko'] as const).map((lang) => WORDS[lang].eye.whys(v)[0]);
    /** Between which steps nobody can say how many others there were: the days on which they were made. */
    const open = (v: Verdict) => v.uncounted && [v.uncounted.earlier, v.uncounted.later].map((s) => (s.at - T0) / DAY);
    // As much as came in, more or less. That is a hint, and the number of the others decides, too.
    const most = [came(0, 60), buy(6 * DAY, 58.5)];
    const [untold, few, crowd] = [nameless(marks), marksWith(1), marks].map((all) => assess(most, NOW, { marks: all })!) as [Verdict, Verdict, Verdict];
    expect([untold, few, crowd].map((v) => [v.level, v.way[0]!.tie.clue, open(v)])).toEqual([['possible', 'size', [0, 6]], ['possible', 'size', undefined], ['possible', 'size', undefined]]);
    expect(both(untold)).toEqual([
      'It was about as much as came in, and that is a hint. How many others put in this much in between is not known right now.', '들어온 금액과 비슷한 금액이라서 단서가 됩니다. 그사이 이만큼 넣은 다른 이용자가 몇 명인지 지금은 알 수 없습니다.',
    ]);
    expect(both(few)).toEqual(['It was about as much as came in, and that is a hint.', '들어온 금액과 비슷한 금액이라서 단서가 됩니다.']);
    // One of them is known for certain. More of them make it no worse.
    const one = assess(most, NOW, { marks: nameless(marks, (m) => m.at > T0 + DAY / 2) })!;
    expect([one.level, one.others, open(one), both(one)]).toEqual(['possible', undefined, undefined, both(few)]);
    // So are the ten that practice has let come. As many as that are there, whoever else is.
    const practised = [undefined, [{ at: T0 + 3 * DAY, amount: 60 }]].map((guests) => assess(most, NOW, { practice: true, guests })!);
    expect(practised.map((v) => [v.level, open(v), both(v)[0]])).toEqual([['possible', [0, 6], both(untold)[0]], ['possible', undefined, both(few)[0]]]);
    // All that was bought is sold again. The two belong together, and of the purchase nobody can say.
    const sold = [came(0, 200), buy(2 * DAY, 25, 5_781_250), sell(6 * DAY, 5_781_250, 27)];
    const until = (day: number) => assess(sold, NOW, { marks: nameless(marks, (m) => m.at <= T0 + day * DAY) })!;
    const told = (v: Verdict) => [v.level, chain(v).join(), open(v)];
    expect([until(2), until(0)].map(told)).toEqual([['possible', 'number 1,few', [0, 2]], ['possible', 'number 1,few', undefined]]);
    expect(both(until(2))).toEqual([
      'It was exactly as much as you bought, and that purchase might be linked to you. How many others had put in as much before you bought is not known right now.', '산 수량 그대로입니다. 그 구매는 누가 했는지 남이 알아낼 수도 있습니다. 앞서 구매하기 전에 그만큼 넣은 다른 이용자가 몇 명인지 지금은 알 수 없습니다.',
    ]);
    expect(both(until(0))).toEqual(['It was exactly as much as you bought, and that purchase can be narrowed down to a few people.', '산 수량 그대로입니다. 그 구매는 누가 했는지 남이 몇 사람으로 좁힐 수 있습니다.']);
  });

  it('say “hard” only if it holds whoever those are of whom no node has told: two guesses are no way, but one of them may be none', () => {
    const [untilDay1, all] = [(m: Mark) => m.at > T0 && m.at <= T0 + DAY, marksWith(4)];
    const past = [{ ...came(0, 500), open: true }, buy(DAY, 50, 5_123_456)];
    const part = { kind: 'trade' as const, paid: pepe(2_000_000), got: usdt(21.6) };
    const now = (by: Mark['by'] | 'as it was', plan: Circumstances['plan'] = part) =>
      assess(past, NOW, { plan, marks: all.map((m) => (untilDay1(m) && by !== 'as it was' && m.by?.some(([, sum]) => sum === 1000) ? { ...m, by } : m)) })!;
    const told = (v: Verdict) => [v.level, chain(v).join(), v.uncounted && [v.uncounted.earlier, v.uncounted.later].map((s) => past.indexOf(s)), v.waited];
    // Somebody sells some of what was bought a day after the money had come in. Four times others put as much in on that day.
    expect(told(now('as it was'))).toEqual(['hard', 'crowd', undefined, 'hard']);
    expect(told(now([]))).toEqual(['possible', 'coin,alone', undefined, 'possible']);
    // Which of the two it is, nobody can say yet. It would change with no waiting, so none is recommended.
    const open = now(undefined);
    expect(told(open)).toEqual(['possible', 'coin,few', [0, 1], 'possible']);
    expect([saidOf(open), betterThan(open), daysUntil(open, all, past)]).toEqual(['maybe', { less: undefined, wait: false }, undefined]);
    expect((['en', 'ko'] as const).map((lang) => [WORDS[lang].eye.short(open), WORDS[lang].eye.whys(open)[0]])).toEqual([
      [['It might be linked to you.', 'The same coin as in an earlier trade.'], 'It would be the same coin as in an earlier trade, and that purchase might be linked to you. How many others had put in as much before you bought is not known right now.'],
      [['누군지 남이 알아낼 수도 있습니다.', '전에 거래한 것과 같은 코인입니다.'], '전에 거래한 것과 같은 코인입니다. 그 구매는 누가 했는지 남이 알아낼 수도 있습니다. 앞서 구매하기 전에 그만큼 넣은 다른 이용자가 몇 명인지 지금은 알 수 없습니다.'],
    ]);
    // Another purchase does not hang on that one at all.
    expect(told(now(undefined, { kind: 'trade', paid: usdt(10), got: pepe(1_000_000) }))[0]).toBe('hard');
  });

  it('name the time that was counted: since the last trade, in between, or before an earlier purchase that gives this step away', () => {
    const say = (v: Verdict, counted?: boolean) => (['en', 'ko'] as const).map((lang) => WORDS[lang].eye.whys(v, counted)[0]);
    // All that was bought three days after the money had come in is sold. Of the two the purchase is hidden among fewer.
    const [money, bought] = [{ ...came(0, 200), open: true }, buy(3 * DAY, 25, 5_781_250)];
    const all = assess([money, bought], NOW, { marks: marksWith(4), plan: { kind: 'trade', paid: bought.got, got: usdt(27) } })!;
    expect([all.level, all.way.map((l) => l.later === bought), say(all), say(all, true)]).toEqual(['hard', [true],
      ['Before you bought, 12 other users had put in as much. It could have been any of them.', '앞서 구매하기 전에 다른 이용자 12명이 그만큼 넣었습니다. 그중 누구일 수도 있습니다.'],
      ['You bought 3 days after the money went in. It could have been any of them.', '앞서 구매한 것은 돈이 들어가고 3일 뒤였습니다. 그중 누구일 수도 있습니다.'],
    ]);
    // Money leaves after a trade: before it does, and once it has.
    const pays = assess([money, { ...bought, at: NOW - 3 * DAY }], NOW, { marks: marksWith(4), plan: { kind: 'out', paid: usdt(10) } })!;
    expect([pays.level, say(pays), say(pays, true)]).toEqual(['hard',
      ['Since your last trade, other users have put in or paid out this much 12 times. It could be any of them.', '마지막 거래 뒤로 다른 이용자가 이만큼 넣거나 보낸 일이 12번 있었습니다. 그중 누구일 수도 있습니다.'],
      ['Your last trade was 3 days ago. It could be any of them.', '마지막 거래를 한 지 3일 됐습니다. 그중 누구일 수도 있습니다.'],
    ]);
    const paid = [money, bought, out(4 * DAY, 10)];
    const [few, untold] = [marksWith(4), marksWith(4).map((m) => (m.at > bought.at ? { ...m, by: undefined } : m))].map((marks) => assess(paid, NOW, { marks })!) as [Verdict, Verdict];
    expect([few, untold].map((v) => [v.about, v.level, saidOf(v)])).toEqual([['trade', 'possible', 'possible'], ['trade', 'possible', 'maybe']]);
    const left = ['24 hours later money was paid out to an address.', '24시간 뒤에 어떤 주소로 돈이 나갔습니다.'];
    expect([say(few), say(few, true)]).toEqual([left, left]);
    expect(say(untold)).toEqual([`${left[0]} How often others put in or paid out this much in between is not known right now.`, `${left[1]} 그사이 다른 이용자가 이만큼 넣거나 보낸 일이 몇 번인지 지금은 알 수 없습니다.`]);
  });

  it('say so where the count does not go back to the day on which the money came in: some may be missing, also where nobody was counted', () => {
    const marks = marksWith(4).filter((m) => m.at > NOW - 2 * DAY);
    const about = (at: number, n: number, marks_ = marks) => assess([came(at, 100), buy(9 * DAY - HOUR, n)], NOW, { marks: marks_, plan: undefined })!;
    const [few, alone, known] = [about(0, 25), about(0, 25, withNames(marks.map((m) => ({ ...m, there: { USDT: 1e7 } })))), about(8 * DAY, 25)];
    expect([few, alone, known].map((v) => [v.level, v.partly])).toEqual([['possible', true], ['easy', true], ['possible', undefined]]);
    for (const v of [few, alone]) expect([WORDS.en.eye.why(v), WORDS.ko.eye.why(v)]).toEqual([expect.stringContaining('Not all of that time could be counted, so some may be missing.'), expect.stringContaining('그 기간을 전부 셀 수는 없어서, 빠진 것이 있을 수 있습니다.')]);
    expect(WORDS.en.eye.why(known)).not.toContain('Not all');
    // Whoever is hidden by those that were counted needs no more of them. And where an amount gives it away, no others would have helped.
    expect([about(0, 25, marksWith(24).filter((m) => m.at > NOW - 2 * DAY)), about(0, 99.8)].map((v) => [v.level, WORDS.en.eye.why(v).includes('Not all')])).toEqual([['hard', false], ['easy', false]]);
  });

  it('say what a verdict rests on, one way or the other or both', () => {
    const all = [['in'], ['out'], ['in', 'out'], []] as Array<Verdict['unsure']>;
    expect(all.map((unsure) => WORDS.en.eye.provided({ level: 'easy', unsure }))).toEqual(['Only if your money came from an ordinary address.', 'Only if the money went to an ordinary address.', 'Only if ordinary addresses were at the other end.', '']);
    expect(all.map((unsure) => WORDS.ko.eye.provided({ level: 'possible', unsure }))).toEqual(['보통 주소에서 온 돈일 때만 그렇습니다.', '보통 주소로 보낸 돈일 때만 그렇습니다.', '보통 주소와 주고받은 돈일 때만 그렇습니다.', '']);
    // Hidden from everybody is hidden also if it was no ordinary address.
    for (const lang of ['en', 'ko'] as const) expect(WORDS[lang].eye.provided({ level: 'hard', unsure: ['in'] })).toBe('');
  });

  it('are there in both languages for every clue, and never show a hole', () => {
    const pasts: Step[][] = [
      [came(0, 10), buy(2 * MIN, 5)], [came(0, 10), buy(9 * HOUR, 5)], [came(0, 10), buy(DAY, 9.5)], [came(0, 13.42), buy(DAY, 6.71)], [came(0, 10), buy(6 * DAY, 9.5)],
      [came(0, 100), buy(4 * DAY, 37.2), buy(8 * DAY, 62.69)], [came(0, 100), buy(3 * DAY, 25), sell(3 * DAY + 2 * MIN, 1_000_000, 4)],
      [came(0, 100), buy(2 * MIN, 25), sell(8 * DAY, 1_000_000, 4)], [came(0, 100), buy(2 * MIN, 25), sell(8 * DAY, 5_500_000, 24)], [buy(0, 5)],
      [came(0, 100), buy(2 * MIN, 5), buy(4 * DAY, 5), buy(5 * DAY, 5), buy(6 * DAY, 5)], [came(0, 100), buy(3 * DAY, 5), buy(4 * DAY, 5), buy(5 * DAY, 5), buy(6 * DAY, 5)],
    ];
    for (const steps of pasts) {
      for (const lang of ['en', 'ko'] as const) {
        for (const perDay of [0, 4]) {
          const trail = follow(steps, steps.at(-1)!, linksAmong(steps, others(perDay)));
          for (const about of ['trade', 'payment', 'now'] as const) {
            const verdict: Verdict = { about, unsure: [], ...trail };
            const { why, clue, short, brief } = WORDS[lang].eye;
            const text = [why(verdict), ...[...trail.clues.values()].map(clue), ...short(verdict), ...trail.way.map(brief)].join(' ');
            expect(text, `${lang} ${about}`).not.toMatch(/undefined|NaN|null|\[object/);
          }
        }
      }
    }
  });
});
