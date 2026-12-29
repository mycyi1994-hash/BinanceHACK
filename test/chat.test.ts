// What stands in the chat, and what can be done below it: the receipt of a trade, the question
// whether that was the person at all, the way on after a refusal, what rings and what does not, and
// buttons that can be read in full on a phone.
import { beforeAll, describe, expect, it } from 'vitest';
import type { Reply } from '../src/bot/engine.js';
import { rowsThatFit } from '../src/bot/reply.js';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { WORDS } from '../src/bot/texts.js';
import { depositAccountFromSeed, keyringFromSeed, newSeed, payAddressOf, viewKeysOf } from '../src/core/account.js';
import { coinOf } from '../src/core/coins.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import type { Mark } from '../src/core/crowd.js';
import { isCovered } from '../src/core/html.js';
import { HOME_PAGE } from '../src/core/places.js';
import { MADE_UP_PRICES } from '../src/core/prices.js';
import { SHARED } from '../src/core/shared-words.js';
import { counter, withNames } from './counted.js';
import { type World, chatOf } from './played-chat.js';
import { elsewhere, receipt, told } from './told.js';

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const HASH = `0x${'ab'.repeat(32)}`;
const START = Date.UTC(2026, 11, 22, 3);

const said = (r: Reply): string => told([r]);
const labels = (r: Reply) => r.buttons?.map((row) => row.map((b) => b.text)) ?? [];
const presses = (r: Reply) => r.buttons?.flat().map((b) => b.data ?? b.webApp ?? b.url) ?? [];
/** The first and only message that has come since the last look. */
const only = (w: World): Reply => {
  const all = w.came();
  expect(all.map(said)).toHaveLength(1);
  return all[0];
};

beforeAll(() => initSdkNode());

describe('the receipt of a sale', () => {
  /** A million PEPE, bought for 40 USDT elsewhere, are worth 50 now. */
  const holding = async () => {
    const w = await chatOf();
    w.account.trade(['USDT', 40], ['PEPE', 1_000_000]);
    await w.read();
    w.wait(5 * MINUTE);
    await w.read();
    w.prices.set('PEPE', 0.00005);
    w.news();
    return w;
  };

  it('holds what it brought against what these coins had cost, by the phone’s word', async () => {
    const w = await holding();
    const [card] = await w.say('sell all pepe');
    expect(said(card)).toContain('💵 about 50 USDT\n+25% compared with what you paid\n');
    const id = card.card!;
    // The price has moved between the card and the approval. What was signed counts.
    await w.tell(w.phone.send(id, { brings: 46 }));
    w.came();
    await w.tell(w.phone.say(id, { state: 'done', hash: HASH }));
    expect(said(only(w))).toContain(`✅ <b>${receipt('sale', '1,000,000 PEPE', '46 USDT, +15% compared with what you paid\n')}`);
  });

  it('counts only the share that was sold, and a loss as a loss', async () => {
    const w = await holding();
    w.prices.set('PEPE', 0.00002);
    const id = await w.order('sell 75% pepe');
    await w.tell(w.phone.send(id));
    w.came();
    await w.tell(w.phone.say(id, { state: 'done', hash: HASH }));
    // 750,000 of them had cost 30 USDT.
    expect(said(only(w))).toContain(`${receipt('sale', '750,000 PEPE', '15 USDT, −50% compared with what you paid')}`);
  });

  it('counts what the coins had cost that went for the fee, by the phone’s word and by the chain’s', async () => {
    // 505,000 of the million leave the account. They had cost 20.20 USDT.
    const yes = { fee: 5_000, brings: 22 };
    const sale = receipt('sale', '500,000 PEPE', '22 USDT, +8.9% compared with what you paid');
    const open = await holding();
    const id = await open.order('sell half pepe');
    await open.tell(open.phone.send(id, yes));
    open.came();
    await open.tell(open.phone.say(id, { state: 'done', hash: HASH }));
    expect(said(only(open))).toContain(sale);
    const closed = await holding();
    const other = await closed.order('sell half pepe');
    closed.phone.take(other, yes);
    closed.wait(MINUTE);
    closed.account.trade(...closed.phone.trade(other));
    await closed.read();
    expect(said(only(closed))).toContain(sale);
  });

  it('goes by what the chain showed before the sale when the screen was closed', async () => {
    const w = await holding();
    const sell = async (words: string, brings: number) => {
      const id = await w.order(words);
      w.phone.take(id, { brings });
      w.wait(MINUTE);
      w.account.trade(...w.phone.trade(id));
      await w.read();
      return said(only(w));
    };
    expect(await sell('sell half pepe', 30)).toContain(receipt('sale', '500,000 PEPE', '30 USDT, +50% compared with what you paid'));
    // By now the bot knows only of the other half. That had cost 20. What another coin had cost has nothing to do with it.
    w.account.trade(['USDT', 60], ['TSLAB', 0.14]);
    await w.read();
    w.wait(5 * MINUTE);
    await w.read();
    w.news();
    expect(await sell('sell all tesla', 90)).toContain(receipt('sale', '0.14 TSLAB', '90 USDT, +50% compared with what you paid'));
    expect(await sell('sell all pepe', 10)).toContain(receipt('sale', '500,000 PEPE', '10 USDT, −50% compared with what you paid'));
  });

  it('says nothing about gain where nobody knows the cost, and nothing for a purchase', async () => {
    const w = await chatOf();
    const price = MADE_UP_PRICES.FLOKI;
    w.prices.set('FLOKI', undefined as never);
    w.account.receive('FLOKI', 100_000);
    await w.read();
    w.prices.set('FLOKI', price);
    w.news();
    for (const [words, done] of [['sell all floki', 'Your sale is done'], ['buy 10 pepe', 'Your purchase is done']]) {
      const id = await w.order(words);
      await w.tell(w.phone.send(id));
      w.came();
      await w.tell(w.phone.say(id, { state: 'done', hash: HASH }));
      const text = said(only(w));
      expect(text).toContain(done);
      expect(text).not.toMatch(/compared|NaN|undefined/);
    }
  });

  it('does the same for practice, and there it also says how much is left', async () => {
    const w = await chatOf();
    await w.say('practice');
    const trade = async (words: string) => (await w.engine.approvePractice(7, (await w.say(words))[0].card!)).reply;
    // Nothing of it is on the chain, so there is no record to open.
    // And what was bought can be sold again from there.
    const bought = await trade('buy 50 pepe');
    expect([labels(bought), presses(bought)]).toEqual([[['What others see'], ['Sell', '← Menu']], ['+eye', '+sell:c:PEPE', '+menu']]);
    w.prices.set('PEPE', MADE_UP_PRICES.PEPE * 1.2);
    expect(said(await trade('sell all pepe'))).toMatch(/Your sale is done<\/b>\n[\d,]+ PEPE → 59\.9\d USDT, \+(19\.9|20)% compared with what you paid\nAnomaPay’s fee: [\d,]+ PEPE\nLeft to spend: 1\d\d(\.\d+)? USDT\n\n👁️ What others would see of a real trade\n/);
  });

  it('leaves no gap between what was there, what was given and what is left', async () => {
    const w = await chatOf();
    await w.say('practice');
    const trade = async (words: string) => said((await w.engine.approvePractice(7, (await w.say(words))[0].card!)).reply);
    const n = (text: string, what: RegExp) => Number(what.exec(text)![1].replace(/,/g, ''));
    const bought = await trade('buy 10 pepe');
    expect(n(bought, /\n([\d.]+) USDT → /) + n(bought, /fee: ([\d.]+) USDT/) + n(bought, /to spend: ([\d.]+) USDT/)).toBeCloseTo(100, 6);
    const sold = await trade('sell all pepe');
    const all = n(sold, /\n([\d,]+) PEPE → /) + n(sold, /fee: ([\d,]+) PEPE/);
    expect(Math.abs(all - n(bought, / → ([\d,]+) PEPE/))).toBeLessThanOrEqual(1);
  });

  it('shows below it what others see: the person is a black bar', async () => {
    const w = await holding();
    const id = await w.order('buy 10 pepe');
    await w.tell(w.phone.send(id));
    w.came();
    await w.tell(w.phone.say(id, { state: 'done', hash: HASH }));
    const first = only(w);
    expect(said(first)).toMatch(/👁️ What others see\n<blockquote>Coin, amount, time: public\nTrader: █+ \(hidden\)<\/blockquote>/);
    expect(labels(first)).toEqual([['What others see', 'Public record'], ['Sell', '← Menu']]);
    expect(presses(first)).toEqual(['+eye', `https://bscscan.com/tx/${HASH}`, '+sell:c:PEPE', '+menu']);
  });

  it('and right below that whether it can be linked to somebody all the same, as the card has said before the yes, and without a number for a locked phone', async () => {
    const after = async (lang: 'en' | 'ko', days: number, others?: number) => {
      const w: World = await chatOf(lang, others === undefined ? {} : { crowd: counter(() => w?.at() ?? START, START - 30 * 24 * HOUR, others) });
      w.wait(days * 24 * HOUR);
      const id = await w.order(lang === 'en' ? 'buy 10 pepe' : '페페 10달러 사');
      await w.tell(w.phone.send(id));
      w.came();
      await w.tell(w.phone.say(id, { state: 'done', hash: HASH }));
      return said(only(w)).split('</blockquote>')[1].split('\n\n')[0];
    };
    // Ten minutes after the deposit; three days later, with nobody who could count the others; and with many of them.
    expect([await after('en', 0), await after('en', 3), await after('en', 3, 100)]).toEqual(['\n<b>Even so: easy to link to you.</b>', '\n<b>Even so: it might be linked to you.</b>', '']);
    // The news of a trade says nothing about another one that was made after it.
    const w = await chatOf();
    const [first, second] = [await w.order('buy 10 pepe'), await w.order('buy 5 pepe')];
    await w.tell(w.phone.send(first));
    const on = w.phone.trade(first);
    w.wait(MINUTE);
    await w.tell(w.phone.send(second));
    await w.tell(w.phone.say(second, { state: 'done', hash: HASH }));
    w.came();
    w.wait(-MINUTE);
    w.account.trade(...on);
    w.wait(2 * MINUTE);
    await w.read();
    const late = said(only(w));
    expect(late).toContain('10 USDT →');
    expect(late).not.toContain('But ');
    expect([await after('ko', 0), await after('ko', 3)]).toEqual(['\n<b>그래도 누군지 남이 쉽게 알 수 있습니다.</b>', '\n<b>그래도 누군지 남이 알아낼 수도 있습니다.</b>']);
  });
});

describe('what nobody has told the bot of', () => {
  it('is asked about: “Was that you?”, with the answer that matters first', async () => {
    const w = await chatOf();
    w.account.trade(['USDT', 45.5], ['FLOKI', 1_063_000], 0.05);
    w.account.trade(['FLOKI', 63_000], ['PEPE', 100_000]);
    await w.read();
    w.wait(3 * MINUTE);
    await w.read();
    const asked = w.came();
    expect(asked.map(said)).toEqual([expect.stringContaining(elsewhere('purchase', '45.55 USDT', '1,063,000 FLOKI')), expect.stringContaining('Coins were swapped. Was that you?</b>\n63,000 FLOKI → 100,000 PEPE (fee included)')]);
    for (const r of asked) {
      expect(labels(r)).toEqual([['That was not me'], ['What others see', 'Public record'], ['← Menu']]);
      expect([presses(r)[0], r.quiet]).toEqual(['+notme', false]);
    }

    const [alarm] = await w.press('+notme');
    expect(said(alarm)).toMatch(/somebody else knows your 24 words\. Move your money now\.<\/b>\n\n1\. In the app: Settings → Manage accounts → Open another account\.[^]*“My other account on this phone”/);
    expect(alarm.buttons).toEqual([[{ text: 'Open the app', webApp: 'https://example.test/', style: 'primary' }]]);
    // The question stays where it is.
    expect(alarm.edit).toBeFalsy();
  });

  it('is an alarm when money has left, and “It was me” ends it', async () => {
    const w = await chatOf();
    w.account.pay('USDT', 77.7);
    await w.read();
    w.wait(3 * MINUTE);
    await w.read();
    const asked = only(w);
    expect(said(asked)).toMatch(/^⚠️ <b>Did you send this money\?<\/b>\n\n77\.70 USDT left your hidden account/);
    expect(asked.buttons).toEqual([[{ text: 'Open the app', webApp: 'https://example.test/', style: 'primary' }], [{ text: 'It was me', data: '+wasme' }]]);
    expect(asked.quiet).toBe(false);
    const [calm] = await w.press(presses(asked)[1]!);
    expect([said(calm), presses(calm)]).toEqual(['All right. I keep watching.', ['menu']]);
  });

  it('can be answered also after everything was deleted, when the bot no longer knows the person', async () => {
    const w = await chatOf();
    const [gone] = await w.press('forget:yes');
    // The account is still on the phone. That is the only place left to go.
    expect([labels(gone), presses(gone)]).toEqual([[['Open the app']], ['https://example.test/']]);
    expect(said((await w.press('+notme'))[0])).toContain('somebody else knows your 24 words');
    expect(said((await w.press('+wasme'))[0])).toBe('All right. I keep watching.');
  });
});

describe('a message that rings, and one that does not', () => {
  it('money that is there, a trade that is done and an alarm ring. What can wait arrives in silence', async () => {
    const w = await chatOf();
    const rings: Array<[quiet: boolean, title: string]> = [];
    const note = () => rings.push(...w.came().map((r): [boolean, string] => [r.quiet === true, /<b>([^]*?)<\/b>/.exec(r.text)![1]]));
    w.account.receive('USDT', 5);
    await w.read();
    w.account.receive('PEPE', 1000);
    await w.read();
    note();
    w.engine.onStep(7, { id: '1', ago: 0, state: 'going', paid: { symbol: 'USDT', amount: 45.5 }, leaves: 45.55, open: true });
    w.wait(MINUTE);
    w.account.pay('USDT', 45.5, 0.05);
    w.wait(20_000);
    await w.read();
    note();
    const id = await w.order('buy 30 pepe');
    await w.tell(w.phone.send(id));
    await w.tell(w.phone.say(id, { state: 'done', hash: HASH }));
    note();
    expect(rings).toEqual([
      [false, 'Now in your hidden account'], [true, 'A coin has arrived'], [true, 'Your payment went through'],
      [false, 'Your order is on its way'], [false, 'Your purchase is done'],
    ]);
  });

  it('a new account is told of in silence, as the person is just opening it. Any other account rings: it may be somebody else’s doing', async () => {
    const w = await chatOf();
    const seed = () => depositAccountFromSeed(newSeed()).address;
    const opens = (id: number, o: { swap?: boolean; backedUp?: boolean } = {}) => {
      const key = keyringFromSeed(newSeed());
      const { say } = w.engine.onAccount(id, { payAddress: payAddressOf(key), depositAddress: seed(), viewKeys: viewKeysOf(key) }, o) as { say: Reply[] };
      return [say[0].quiet === true, /<b>(.*?)<\/b>/.exec(say[0].text)![1]];
    };
    w.engine.see(8, 'en');
    w.engine.see(9, 'en');
    expect([opens(8), opens(9, { backedUp: true }), opens(7, { swap: true })]).toEqual([
      [true, 'Your account is open (step 1 of 3)'], [false, 'I am now watching this account'], [false, 'Did you switch accounts?'],
    ]);
    // Whoever has switched the watching off can still get to the account.
    const [off] = w.engine.stopWatching(7);
    expect([labels(off), presses(off)]).toEqual([[['Open the app']], ['https://example.test/']]);
  });

  it('neither does the news that a trade would be better hidden now, nor that this cannot be told', async () => {
    let now = () => START;
    const nobody = { counts: false, since: undefined as number | undefined };
    const w = await chatOf('en', { crowd: { get marks() { return nobody.counts ? undefined : counter(() => now(), START - 24 * HOUR, 4).marks; }, get countedAt() { return nobody.since; } } });
    now = w.at;
    await w.press('wait');
    w.wait(20 * HOUR);
    await w.round();
    const good = only(w);
    expect([good.quiet, said(good)]).toEqual([true, expect.stringContaining('You are well hidden now')]);

    await w.press('wait');
    Object.assign(nobody, { counts: true, since: w.at() });
    w.wait(25 * HOUR);
    await w.round();
    const unknown = only(w);
    expect([unknown.quiet, said(unknown)]).toEqual([true, expect.stringContaining('I cannot tell yet when you will be better hidden')]);
  });

  it('read hours later it says right below its title when that was, and it does not ring any more, unless it is an alarm', async () => {
    const w = await chatOf();
    w.store.update(7, (u) => (u.blocked = true));
    w.account.receive('USDT', 123.45);
    await w.read();
    w.account.pay('USDT', 77.7);
    await w.read();
    w.wait(3 * MINUTE);
    await w.read();
    w.wait(5 * HOUR);
    expect(w.came()).toEqual([]);
    w.store.update(7, (u) => (u.blocked = undefined));
    w.post.here(7);
    await w.post.idle();
    const [money, alarm] = w.came();
    const WHEN = String.raw`\n<i>That was on <tg-time [^>]+>Dec 22, 03:1\d UTC<\/tg-time>\. I could not tell you sooner\.<\/i>\n`;
    expect(said(money)).toMatch(new RegExp(`^💵 <b>Now in your hidden account</b>${WHEN}123\\.45 USDT\\. `));
    expect(said(alarm)).toMatch(new RegExp(`^⚠️ <b>Did you send this money\\?</b>${WHEN}\\n77\\.70 USDT left`));
    expect([money.quiet, alarm.quiet]).toEqual([true, false]);
  });

  it('of money that came in it says that strangers can see it only where it knows that', async () => {
    const w = await chatOf();
    // The phone has moved this in from the deposit address.
    w.engine.onStep(7, { id: 'add', ago: 0, state: 'going', got: { symbol: 'USDT', amount: 20 } });
    w.account.receive('USDT', 20);
    await w.read();
    expect(w.came().map(said)).toEqual([expect.stringMatching(/^💵 <b>Now in your hidden account<\/b>\n20 USDT\. [^]*👁️ A stranger can see that this money came in\. If you trade right away, that trade is easy to link to you\. /)]);
    // Where this came from nobody knows. From another AnomaPay account there is nothing to see.
    w.account.receive('USDT', 30);
    await w.read();
    expect(w.came().map(said)).toEqual([expect.stringMatching(/^💵 <b>Now in your hidden account<\/b>\n30 USDT\. [^]*👁️ If it came from an ordinary address, a stranger can see that\. A trade right away is then easy to link to you\. /)]);
  });
});

describe('a refusal shows the way on', () => {
  it('over a limit: as much as the limit allows is one press away', async () => {
    const w = await chatOf();
    const [no] = await w.say('buy 300 pepe');
    expect(said(no)).toBe('No order was made. Your limit is 100 USDT per buy, and this one is 300 USDT.');
    // The phone has a heading of its own and shows only the reason.
    expect(no.why).toBe('Your limit is 100 USDT per buy, and this one is 300 USDT.');
    expect(labels(no)).toEqual([['Buy for 100 USDT'], ['Change my limits', '← Menu']]);
    const [card] = await w.press(presses(no)[0]!);
    expect(w.store.order(card.card!)).toMatchObject({ side: 'buy', symbol: 'PEPE', sellAmount: '100', status: 'pending' });
  });

  it('with both against it: what is said is the one that is in the way', async () => {
    const w = await chatOf();
    // 1,000 USDT are there, so it is the limit.
    expect(said((await w.say('buy 2000 pepe'))[0])).toBe('No order was made. Your limit is 100 USDT per buy, and this one is 2,000 USDT.');
    w.account.pay('USDT', 942.7);
    await w.read();
    // Now a higher limit would not help.
    const [no] = await w.say('buy 300 pepe');
    expect(said(no)).toBe('No order was made. You have 57.30 USDT to spend, and this order needs 300 USDT.');
    expect(labels(no)).toEqual([['Buy for 55 USDT'], ['Deposit', '← Menu']]);
  });

  it('with too little money: as much as is there, with something left over for the fee, in a number that others type too', async () => {
    const w = await chatOf();
    w.engine.setRule(7, 'maxPerTrade', null);
    w.engine.setRule(7, 'maxPerDay', null);
    w.account.pay('USDT', 942.7);
    await w.read();
    const [no] = await w.say('buy 80 pepe');
    expect(said(no)).toBe('No order was made. You have 57.30 USDT to spend, and this order needs 80 USDT.');
    expect(labels(no)).toEqual([['Buy for 55 USDT'], ['Deposit', '← Menu']]);
    w.account.pay('USDT', 7.2);
    await w.read();
    // Of 50.1 not 50: a little more than the fee has to stay.
    expect(labels((await w.say('buy 80 pepe'))[0])[0]).toEqual(['Buy for 45 USDT']);
    w.account.pay('USDT', 49.2);
    await w.read();
    // With 0.9 USDT there is nothing to offer.
    expect(labels((await w.say('buy 80 pepe'))[0])).toEqual([['Deposit', '← Menu']]);
  });

  it('in practice: two orders lie open, and the first yes leaves too little of the day’s limit for the second', async () => {
    const w = await chatOf();
    await w.press('practice:on');
    w.engine.setRule(7, 'maxPerDay', 50);
    const [first, second] = [(await w.say('buy 30 pepe'))[0], (await w.say('buy 25 pepe'))[0]].map((r) => r.card!);
    const [one, two] = [await w.engine.approvePractice(7, first), await w.engine.approvePractice(7, second)];
    // Together they come to 55.
    expect([one.ok, two.ok]).toEqual([true, false]);
    expect(said(two.reply)).toMatch(/order/i);
    expect(w.store.user(7).practice!.trail!.filter((s) => s.kind === 'trade')).toHaveLength(1);
  });

  it('a bare number that is more USDT than may be spent was probably a number of coins, so that is offered as well', async () => {
    const w = await chatOf();
    const [no] = await w.say('buy 1000000 pepe');
    expect(said(no)).toBe('No order was made. Your limit is 100 USDT per buy, and this one is 1,000,000 USDT.\n\nI read 1,000,000 as USDT. 1,000,000 PEPE would cost about 9.40 USDT.');
    expect(labels(no)).toEqual([['1,000,000 PEPE ≈ 9.40 USDT'], ['Buy for 100 USDT'], ['Change my limits', '← Menu']]);
    expect(said((await w.press(presses(no)[0]!))[0])).toMatch(/Buy Pepe \(PEPE\) with 9\.40 USDT<\/b>\n\n🐸 about 1,000,000 PEPE/);
    // Not where they have named the unit, where so many coins are out of reach as well, or are worth next to nothing.
    for (const text of ['buy 1000000 usdt of pepe', 'buy 200 tesla', 'buy 900 bnb', 'buy 1000 pepe']) expect(said((await w.say(text))[0]), text).not.toMatch(/I read/);
    // Nor where nobody knows what they cost.
    w.prices.prices = async () => ({});
    expect(labels((await w.say('buy 1000000 pepe'))[0])).toEqual([['Buy for 100 USDT'], ['Change my limits', '← Menu']]);
  });

  it('over the day’s limit: what is left of it, and nothing once it is used up', async () => {
    const w = await chatOf();
    const buys = async (words: string) => {
      const id = await w.order(words);
      await w.tell(w.phone.send(id));
    };
    w.engine.setRule(7, 'maxPerDay', 100);
    await buys('buy 56.3 pepe');
    const [no] = await w.say('buy 50 pepe');
    expect(said(no)).toMatch(/^No order was made\. Your limit is 100 USDT per day\. You have spent 56\.30 USDT today/);
    // 43.7 would be left. That is a number nobody else types.
    expect(labels(no)[0]).toEqual(['Buy for 40 USDT']);
    await buys('buy 43.5 pepe');
    expect(labels((await w.say('buy 5 pepe'))[0])).toEqual([['Change my limits', '← Menu']]);
  });

  it('a scheduled buy over the limit can be made for what the limit allows, at the same time', async () => {
    const w = await chatOf();
    const [no] = await w.say('buy 300 pepe every friday at 18:30');
    expect(said(no)).toBe('Nothing was scheduled. Your limit is 100 USDT per buy, and this one is 300 USDT.');
    expect(labels(no)).toEqual([['Schedule 100 USDT'], ['Change my limits', '← Menu']]);
    expect(w.store.user(7).plans ?? []).toEqual([]);
    await w.press(presses(no)[0]!);
    expect(w.store.user(7).plans).toMatchObject([{ symbol: 'PEPE', amount: 100, every: 'week', weekday: 5, hour: 18, minute: 30 }]);
    // What the button offers is a usual number, and never over the limit. Where the limit is less than any purchase, there is none.
    for (const [maxPerTrade, offered] of [[140, 'Schedule 120 USDT'], [19, 'Schedule 15 USDT'], [0.5, 'Change my limits']] as const) {
      w.store.update(7, (x) => (x.rules = { ...x.rules, maxPerTrade }));
      expect(labels((await w.say('buy 300 pepe every friday at 18:30'))[0])[0]![0], String(maxPerTrade)).toBe(offered);
    }
  });

  it('on the phone, too, it is the reason alone that is shown', async () => {
    const w = await chatOf();
    const id = await w.order('buy 60 pepe');
    w.engine.setRule(7, 'maxPerTrade', 50);
    const answer = w.phone.take(id) as { refused: Reply };
    expect([said(answer.refused), answer.refused.why]).toEqual(['No order was made. Your limit is 50 USDT per buy, and this one is 60 USDT.', 'Your limit is 50 USDT per buy, and this one is 60 USDT.']);
  });
});

describe('the reason why an order failed', () => {
  it('is covered only if it tells which coin it was or how much', async () => {
    const w = await chatOf();
    const failed = async (reason: string) => {
      const id = await w.order('buy 25 pepe');
      w.phone.take(id);
      await w.tell(w.phone.say(id, { state: 'failed', reason }));
      return only(w);
    };
    const open = await failed('The price has moved.');
    expect(open.text).toMatch(/<\/tg-spoiler>\n\nThe price has moved\./);
    expect(labels(open)).toEqual([['Try again'], ['Balance', '← Menu']]);
    for (const reason of ['30.05 USDT are needed.', 'Pepe is not traded.', 'PEPE is not traded.']) expect((await failed(reason)).text, reason).toContain(`\n\n<tg-spoiler>${reason}</tg-spoiler>`);
    // It comes from the phone. It writes nothing into the message.
    expect((await failed('<b>Hello</b>')).text).toContain('&#60;b&#62;Hello&#60;/b&#62;');
  });
});

describe('an order whose end nobody saw', () => {
  it('leads to the balance, where it can be seen, and not to the same order once more', async () => {
    const w = await chatOf();
    const id = await w.order('buy 25 pepe');
    await w.tell(w.phone.send(id));
    w.came();
    await w.tell(w.phone.say(id, { state: 'unknown' }));
    const r = only(w);
    expect(said(r)).toContain('do not order it again');
    expect(presses(r)).toEqual(['+bal', '+menu']);
  });
});

describe('an order that repeats a number', () => {
  it('is told of also when the chain seemed to have shown it, and it was another one just like it', async () => {
    const w = await chatOf();
    const [mine, twin] = [await w.order('buy 10 pepe'), await w.order('buy 10 pepe')];
    for (const id of [mine, twin]) await w.tell(w.phone.send(id));
    w.came();
    w.wait(MINUTE);
    w.account.trade(...w.phone.trade(mine));
    await w.read();
    expect(w.news().filter((t) => t.includes('Your purchase is done'))).toHaveLength(1);
    const first = w.store.order(mine)!.status === 'filled' ? mine : twin;
    // The phone knows for certain that nothing came of this one. So what was shown was the other one.
    const word = w.phone.say(first, { state: 'failed' });
    expect(word.map((r) => r.text).join()).toContain('Your purchase did not go through');
    expect([mine, twin].map((id) => w.store.order(id)!.status).sort()).toEqual(['failed', 'filled']);
  });

  it('is not offered again as something less: nearly all of two purchases can be as much as the first', async () => {
    const w = await chatOf('en', { crowd: counter(() => START, START - 24 * HOUR, 4) });
    w.account.trade(['USDT', 50], ['PEPE', 11_049_235]);
    w.account.trade(['USDT', 2], ['PEPE', 441_969]);
    await w.read();
    w.wait(4 * 24 * HOUR);
    await w.read();
    w.news();
    const [most] = await w.press('sell:f:PEPE:97:r');
    expect(w.store.order(most.card!)).toMatchObject({ sellAmount: '11000000' });
    expect(said(most)).toContain('as much as you bought');
    expect(labels(most)).toEqual([['Approve in the app'], ['Cancel']]);
  });

  it('is not offered as "nearly all" where the fee would leave no more than half of it', async () => {
    const w = await chatOf('en', { crowd: counter(() => START, START - 24 * HOUR, 4) });
    w.account.trade(['USDT', 0.22], ['PEPE', 50_000]);
    await w.read();
    w.wait(4 * 24 * HOUR);
    await w.read();
    w.news();
    const [all] = await w.say('sell all pepe');
    expect(said(all)).toContain('as much as you bought');
    expect(labels(all)).toEqual([['Approve in the app'], ['Cancel']]);
  });

  it('is warned of even when it leads to nobody: two records show that they belong together', async () => {
    let now = () => START;
    const w = await chatOf('en', { crowd: counter(() => now(), START - 24 * HOUR, 4) });
    now = w.at;
    w.wait(5 * 24 * HOUR);
    w.account.trade(['USDT', 25], ['PEPE', 2_659_574]);
    await w.read();
    w.wait(4 * 24 * HOUR);
    await w.read();
    w.news();
    const [all] = await w.say('sell all pepe');
    expect(said(all)).toContain('👁️ <b>Hard to link to you.</b> But this is exactly as much as you bought, so everyone can tell that buyer and seller are the same person.');
    expect(labels(all)).toEqual([['Approve in the app'], ['Sell nearly all instead'], ['Cancel']]);
    const [most] = await w.press(presses(all)[1]!);
    expect(w.store.order(most.card!)).toMatchObject({ side: 'sell', sellAmount: '2500000' });
    expect(said(most)).toMatch(/👁️ <b>Hard to link to you\.<\/b> Since the money went in, \d+ other users have put in this much\.$/);
    // Two trades one after the other also belong together, but as long as nothing leads to the person there is nothing to warn of.
    w.account.trade(['USDT', 30], ['WBNB', 0.04]);
    await w.read();
    w.wait(3 * MINUTE);
    await w.read();
    expect(said((await w.say('buy 10 tesla'))[0])).toMatch(/👁️ <b>Hard to link to you\.<\/b> Since the money went in, \d+ other users have put in this much\.$/);
    // Spending all the cash that is left is worth a word. So many people trade in USDT that such a sum also fits by chance.
    w.engine.setRule(7, 'maxPerTrade', null);
    w.engine.setRule(7, 'maxPerDay', null);
    const [rest] = await w.say('buy 944 tesla');
    expect(said(rest)).toContain('<b>Buy Tesla');
    expect(said(rest)).toMatch(/👁️ <b>It can be narrowed down to a few people\.<\/b> .*All that was left of what came in\.$/);
  });
});

describe('what others see', () => {
  /** Told in one line each, with the times left out. */
  const page = async (w: World) => {
    const [r] = await w.press('eye');
    return { lines: r.text.replace(/<tg-time [^>]*>([^<]*)<\/tg-time>/g, '$1').replace(/<[^>]+>/g, '').split('\n').filter(Boolean), presses: presses(r) };
  };
  /** A step that nobody has announced is believed when it still stands there two minutes later. */
  const settled = async (w: World) => {
    await w.read();
    w.wait(3 * MINUTE);
    await w.read();
  };

  it('begins with the answer and its reason, and then lists what everyone can find', async () => {
    let now = () => START;
    const w = await chatOf('en', { crowd: counter(() => now(), START - 24 * HOUR, 4) });
    now = w.at;
    // The chain shows what was given together with the fee.
    w.account.trade(['USDT', 25], ['PEPE', 2_659_574], 0.05);
    await settled(w);
    expect(await page(w)).toEqual({
      lines: [
        '👁️ What others see',
        'A stranger could easily link your last trade to you.', 'It came only 10 minutes after the money went in. If your money came from another AnomaPay account, a stranger cannot see that it came in. If the money came straight from an exchange, only the exchange knows whose deposit it was.',
        'This is a rule of thumb and can be wrong.',
        'What a stranger can find',
        '• Dec 22, 03:10 UTC  25.05 USDT → 2,659,574 PEPE (fee included) (10 minutes after the deposit)',
        '• Dec 22, 03:00 UTC  1,000 USDT came in (if from an ordinary address)',
        'Trader, balance: ██████ (hidden)',
        'To hide better', '• Put money in straight from an exchange. Then even a trade that is easy to link leads only to a deposit, and only the exchange knows whose that is.',
        '• Wait after each deposit until others have put money in, too. Once is enough, not before every trade.', '• Trade round amounts such as 5, 10, 25 or 50.', '• Keep amounts small. The smaller they are, the more others put in as much, and the sooner you are hidden.',
        '• Do not sell or send exactly what you bought, or exactly half of it.', '• Put money in at once, not in many small parts. Each deposit stays a piece of its own, and everyone can see how many pieces a trade uses.',
        '• Change the amount now and then. The same coin for the same amount, again and again, shows that it is one person.', '• Choose coins that other users have in AnomaPay, too.', '• Never send money back to the wallet it came from.',
        'All money in AnomaPay lies at one address, and everyone can see it grow. So I count how many others have put in as much as you. Each address counts as one person, however often it puts something in.',
      ],
      presses: ['wait', 'https://example.test/?screen=eye', 'menu'],
    });
  });

  it('gives what is long past its year', async () => {
    const w = await chatOf();
    w.wait(200 * 24 * HOUR);
    expect((await page(w)).lines).toContain('• Dec 22, 03:00 UTC  1,000 USDT came in (if from an ordinary address)');
    w.wait(200 * 24 * HOUR);
    expect((await page(w)).lines).toContain('• Dec 22, 2026, 03:00 UTC  1,000 USDT came in (if from an ordinary address)');
  });

  it('names an address at the other end only where the phone has said that there is one', async () => {
    const w = await chatOf();
    const step = async (id: string, said?: { paid?: number; got?: number; open?: boolean }, real = said) => {
      if (said) w.engine.onStep(7, { id, ago: 0, state: 'going', ...(said.paid && { paid: { symbol: 'USDT', amount: said.paid }, leaves: said.paid, open: said.open }), ...(said.got && { got: { symbol: 'USDT', amount: said.got } }) });
      if (real?.got) w.account.receive('USDT', real.got);
      if (real?.paid) w.account.pay('USDT', real.paid);
      await settled(w);
    };
    await step('moved in', { got: 20 });
    await step('to an address', { paid: 5, open: true });
    await step('to an AnomaPay account', { paid: 6, open: false });
    await step('nobody has announced', undefined, { paid: 7 });
    await step('the phone has not said where to', { paid: 8 });
    const list = (await page(w)).lines.filter((l) => /^• \w+ \d/.test(l)).map((l) => l.replace(/^.*?UTC {2}/, ''));
    expect(list).toEqual([
      '8 USDT went out (if to an ordinary address, 3 minutes after a payment)', '7 USDT went out (if to an ordinary address, 6 minutes after a payment)',
      'an address was paid 5 USDT (3 minutes after the deposit)', 'an address put in 20 USDT (10 minutes after the deposit)', '1,000 USDT came in (if from an ordinary address)',
    ]);
  });

  it('names the others only where the answer rests on them', async () => {
    let now = () => START;
    const w = await chatOf('en', { crowd: counter(() => now(), START - 24 * HOUR, 12) });
    now = w.at;
    for (const amount of [12, 13]) {
      w.account.trade(['USDT', amount], ['PEPE', amount * 100_000]);
      w.wait(MINUTE);
    }
    await settled(w);
    // Twice in these minutes somebody else has put in as much. But it was the time alone that gave it away.
    expect((await page(w)).lines[2]).toMatch(/^It came only 11 minutes after the money went in\. If your [^.]+\. If the money came straight from an exchange[^.]+\. One other trade is easy to link to you\.$/);
  });

  it('says how many others have put in as much, and gives no advice to whoever is well hidden', async () => {
    let now = () => START;
    const w = await chatOf('en', { crowd: counter(() => now(), START - 24 * HOUR, 4) });
    now = w.at;
    w.wait(5 * 24 * HOUR);
    w.account.trade(['USDT', 25], ['PEPE', 2_659_574]);
    await settled(w);
    const { lines, presses: ways } = await page(w);
    expect(lines.slice(1, 4)).toEqual(['Going by time and amount, your last trade is hard to link to you.', expect.stringMatching(/^In between, 4[78]\d other users put in this much\. It could have been any of them\.$/), 'This is a rule of thumb and can be wrong.']);
    expect(lines.join('\n')).not.toContain('To hide better');
    // Nor is there anything to wait for.
    expect(ways).not.toContain('wait');
  });

  it('claims nothing of a sum of which no node has told yet who has put it in', async () => {
    // In five days twelve have put in 1 USDT, and twice 5 have come.
    const some = [...Array.from({ length: 12 }, (_, i) => [9 * (i + 1), 1] as const), [30.5, 5] as const, [70.5, 5] as const];
    const [end, hours] = [START + 5 * 24 * HOUR, [...some.map(([h]) => h), ...some.map(([h]) => h + 0.1), 24 * 5, 24 * 20]];
    const marksAt = (now: number): Mark[] => withNames([...hours.map((h) => START + h * HOUR), START - 40 * 24 * HOUR, START - HOUR, START + HOUR, now].filter((at) => at <= now).sort((a, b) => a - b).map((at) => ({ at, total: 1, there: { USDT: 1e7 + some.reduce((n, [h, sum]) => n + (START + h * HOUR <= at ? sum : 0), 0) } })));
    const said = async (lang: 'en' | 'ko', isTold: boolean) => {
      let now = () => START;
      const w = await chatOf(lang, { crowd: { get marks() { return marksAt(now()).map((m) => (!isTold && m.by?.some(([, sum]) => sum === 5) ? { ...m, by: undefined } : m)); } } });
      now = w.at;
      w.wait(end - w.at());
      const eye = (await page(w)).lines.slice(1, 3).join(' ').replace(/ If the money.*| 거래소에서.*/, '');
      const [set] = await w.press('wait');
      return [eye, /(How long that takes|At a guess|At this pace|얼마나 걸릴지는|어림잡아|지금 같아서는)[^.]*\./.exec(set.text)?.[0]];
    };
    // Whoever waits for that sum is not told how long it takes either: enough may have put in as much already.
    expect(await said('en', false)).toEqual(['Up to 1 USDT, a trade now would be hard to link to you. Anything larger might be easy to link to you. Since your deposit, 12 others have put in 1 USDT or more.', 'How long that takes cannot be said right now.']);
    expect(await said('ko', false)).toEqual(['지금 1 USDT까지는 거래해도 누가 했는지 남이 알기 어렵습니다. 그보다 크면 누가 했는지 쉽게 알 수도 있습니다. 입금한 뒤로 다른 이용자 12명이 1 USDT 이상을 넣었습니다.', '얼마나 걸릴지는 지금 알 수 없습니다.']);
    expect(await said('en', true)).toEqual(['Up to 1 USDT, a trade now would be hard to link to you. Up to 5 USDT, it could be narrowed down to a few people. Anything larger is easy to link to you. Since your deposit, 14 others have put in 1 USDT or more, 2 of them 2 USDT or more.', expect.stringMatching(/^At a guess, that takes about 1\d days\.$/)]);
  });

  it('names earlier trades that are easy to find out, too, and how many steps the list leaves out', async () => {
    const w = await chatOf();
    for (const amount of [12, 13, 14, 15, 16, 17]) {
      w.account.trade(['USDT', amount], ['PEPE', amount * 100_000]);
      w.wait(MINUTE);
    }
    await settled(w);
    const { lines } = await page(w);
    expect(lines[2]).toMatch(/^It came only 1\d minutes after the money went in\. If your [^.]+\. If the money came straight from an exchange[^.]+\. 5 other trades are easy to link to you\.$/);
    // The five newest and the deposit, of seven.
    expect(lines.filter((l) => l.startsWith('• Dec'))).toHaveLength(6);
    expect(lines).toContain('… and 1 more. The app shows them all.');
    expect(lines.findLast((l) => l.startsWith('• Dec'))).toContain('1,000 USDT came in');
  });

  it('also shows money that still lies at the deposit address', async () => {
    const w = await chatOf();
    w.engine.onDepositWaiting(7, 20);
    w.store.update(7, (u) => (u.waitingTold = '20'));
    expect((await page(w)).lines).toContain('• right now  20 USDT at your deposit address');
  });

  it('while practising, says nothing of the real account: neither what it waits for nor what it did', async () => {
    const w = await chatOf();
    await w.press('wait');
    await w.press('practice:on');
    await w.engine.approvePractice(7, (await w.say('buy 10 pepe'))[0].card!);
    const { lines, presses: ways } = await page(w);
    expect(ways).toEqual(['https://example.test/?screen=eye', 'menu']);
    expect(lines).toContain('With real money, a stranger could find');
    expect(lines.join('\n')).not.toContain('1,000 USDT');
  });
});

describe('waiting to be better hidden', () => {
  it('says how long that may take, by the pace of the last weeks, and can be called off', async () => {
    let now = () => START;
    const pace = { perHour: 40 };
    const crowd = { get marks() { return counter(() => now(), START - 24 * HOUR, pace.perHour).marks; } };
    const w = await chatOf('en', { crowd });
    now = w.at;
    const [set] = await w.press('wait');
    // They come within the hour, and then there are up to twelve hours that nobody can work out.
    expect(said(set)).toMatch(/<\/b>\n\nI wait until enough other users have put in 1 USDT or more\. At a guess, that takes a few hours\. After that I will wait up to 12 more hours, so that nobody can work out when I told you\.$/);
    expect(labels(set)).toEqual([['Stop waiting'], ['← Menu']]);
    // Nobody has done anything in the eight days before, and one day later so many. Three of them are needed.
    for (const [perHour, words] of [[8, 'a few hours'], [2, 'about half a day'], [1, 'about a day'], [0.25, 'about 5 days']] as const) {
      pace.perHour = perHour;
      expect(said((await w.press('wait'))[0]), words).toContain(`At a guess, that takes ${words}.`);
    }
    // One has done it in all that time, or nobody at all. Nobody can say then when there will be three.
    for (const perHour of [0.05, 0.001]) {
      pace.perHour = perHour;
      expect(said((await w.press('wait'))[0])).toContain('At this pace, that takes more than a month. A smaller amount is hidden sooner.');
    }

    // While it waits, the page offers to stop that, and not to begin it once more.
    expect(w.store.user(7).waitForCrowd).toBe(true);
    const data = async () => presses((await w.press('eye'))[0]).filter((d) => d === 'wait' || d === 'unwait');
    expect(await data()).toEqual(['unwait']);
    const [off] = await w.press('unwait');
    expect([said(off), presses(off)]).toEqual(['All right. I am not waiting any more.', ['eye', 'menu']]);
    expect(w.store.user(7).waitForCrowd).toBeUndefined();
    expect(await data()).toEqual(['wait']);
  });
});

describe('the balance', () => {
  it('names what is worth most first', async () => {
    const w = await chatOf();
    for (const [symbol, amount] of [['FLOKI', 100_000], ['PEPE', 5_000_000], ['TSLAB', 0.05]] as const) w.account.receive(symbol, amount);
    await w.read();
    expect(said((await w.press('bal'))[0])).toMatch(/PEPE[^]*Tesla[^]*FLOKI/);
  });

  it('tells of a trade that is done but not in here yet, for ten minutes at most', async () => {
    const w = await chatOf();
    const page = async () => said((await w.press('bal'))[0]);
    w.account.trade(['USDT', 40], ['TSLAB', 0.1]);
    await w.read();
    expect(await page()).not.toContain('usually shows up');
    const bought = await w.order('buy 30 pepe');
    await w.tell(w.phone.send(bought));
    // On its way is not done.
    expect(await page()).not.toContain('usually shows up');
    await w.tell(w.phone.say(bought, { state: 'done', hash: HASH }));
    expect(await page()).toContain('What you just bought (Pepe (PEPE)) usually shows up here within a minute.'.replace('(Pepe (PEPE))', `(${coinOf('PEPE', 'en').short})`));
    const sold = await w.order('sell all tesla');
    await w.tell(w.phone.send(sold));
    await w.tell(w.phone.say(sold, { state: 'done', hash: `0x${'cd'.repeat(32)}` }));
    expect(await page()).toContain('The money from your sale usually shows up here within a minute.');
    // It is real money. While practising it is of no concern, and money that is moved in is told of by itself.
    await w.press('practice:on');
    expect(await page()).not.toContain('usually shows up');
    await w.press('practice:off');
    expect(await page()).toContain('usually shows up');
    w.wait(10 * MINUTE);
    expect(await page()).not.toContain('usually shows up');
    w.engine.onStep(7, { id: 'in', ago: 0, state: 'done', got: { symbol: 'USDT', amount: 20 }, hash: `0x${'ef'.repeat(32)}`, open: true });
    expect(await page()).not.toContain('usually shows up');
  });

  it('stops telling so once the chain has shown it', async () => {
    const w = await chatOf();
    const id = await w.order('buy 30 pepe');
    await w.tell(w.phone.send(id));
    w.wait(MINUTE);
    const hash = w.account.trade(...w.phone.trade(id));
    await w.tell(w.phone.say(id, { state: 'done', hash }));
    expect(said((await w.press('bal'))[0])).toContain('usually shows up');
    await w.read();
    expect(said((await w.press('bal'))[0])).not.toContain('usually shows up');
  });
});

describe('the pages of the chat', () => {
  it('adding and sending money leave what there is to know to the screen they lead to, and are short', async () => {
    for (const lang of ['en', 'ko'] as const) {
      const w = await chatOf(lang);
      for (const [button, screen] of [['dep', 'deposit'], ['wd', 'withdraw']] as const) {
        const [reply] = await w.press(button);
        expect(presses(reply)[0]).toBe(`https://example.test/?screen=${screen}`);
        expect(said(reply).split(/[.:] |\.\n|\.$/).filter(Boolean).length, said(reply)).toBeLessThanOrEqual(6);
      }
      // No address in a chat is to be trusted, and the chat is the place to say so.
      expect(said((await w.press('dep'))[0])).toMatch(lang === 'en' ? /Do not trust an address that is written in a chat/ : /채팅에 적힌 주소는 믿지 마세요/);
    }
  });

  it('the menu holds what is needed every day, and “More” the rest', async () => {
    const w = await chatOf();
    const [menu] = await w.press('menu');
    expect(labels(menu)).toEqual([['Buy', 'Sell'], ['Balance', 'What others see'], ['Alerts', 'Scheduled buys'], ['Deposit', 'Send'], ['Open the app', 'More']]);
    const [more] = await w.press('more');
    const share = presses(more)[4]!;
    expect(presses(more)).toEqual(['rules', 'help', 'lang:ko', 'practice:on', share, 'forget', 'menu']);
    // It opens Telegram's own window for passing something on. What stands in there is the same for everybody: no name, no account, no trade.
    expect([share.startsWith('https://t.me/share/url?url='), new URL(share).searchParams.get('url'), new URL(share).searchParams.get('text')]).toEqual([true, HOME_PAGE, SHARED.en.tellOthers]);
    expect(SHARED.en.tellOthers + SHARED.ko.tellOthers).not.toMatch(/0x|\bI\b|\bmy\b|내 |제가|방금/i);
    expect(said(more)).toContain('Practice runs on pretend money.');
    // While practising the way back to the real money stands in the menu itself.
    await w.press('practice:on');
    expect(presses((await w.press('menu'))[0]).at(-1)).toBe('practice:off');
    const [practising] = await w.press('more');
    expect(presses(practising)).toEqual(['rules', 'help', 'lang:ko', share, 'forget', 'menu']);
    expect(said(practising)).not.toContain('pretend money');
    // “Delete my data” only leads to the question. Nothing is gone yet.
    const [ask] = await w.press('forget');
    expect(presses(ask)).toEqual(['forget:yes', 'menu']);
    expect(w.store.user(7).account).toBeDefined();
  });

  it('naming the money first is enough: the bot asks what it is to buy', async () => {
    const w = await chatOf();
    for (const words of ['buy 10 usdt', 'buy usdt 10', '테더 10달러 사줘']) expect(presses((await w.say(words))[0]), words).toContain('buy:a:PEPE:10:r');
    const [card] = await w.press('buy:a:PEPE:10:r');
    expect(w.store.order(card.card!)).toMatchObject({ side: 'buy', symbol: 'PEPE', sellAmount: '10' });
  });

  it('what others see is found by many names', async () => {
    const w = await chatOf();
    const NAMES = ['what others see', 'others see', 'What do others see of me?', 'others', 'strangers view', 'stranger', 'who can see my trades', '남이 보는 것', '남이 보는 거', '남들이 보는 것', '남에게 보이는 것', '남의 눈', '남들 눈으로 보기', '누가 볼 수 있어', '남'];
    for (const name of NAMES) expect(said((await w.say(name))[0]), name).toMatch(/^👁️ <b>What others see<\/b>/);
  });
});

describe('buttons', () => {
  const tokens = chainOf(SNAPSHOT).tokens;
  /** A Korean sign and a picture take the room of two. */
  const width = (text: string) => [...text].reduce((n, c) => n + (/\p{Script=Hangul}|\p{Script=Han}|\p{Extended_Pictographic}/u.test(c) ? 2 : 1), 0);

  it('of alerts and scheduled buys can be read in full, whatever the coin, the price and the time', () => {
    for (const lang of ['en', 'ko'] as const) for (const { symbol } of tokens) {
      const c = coinOf(symbol, lang);
      const all = [
        ...(['above', 'below'] as const).map((when) => WORDS[lang].alertShort(c, when, MADE_UP_PRICES[symbol] * 1.23456)),
        ...[{ every: 'day' as const }, ...[0, 1, 2, 3, 4, 5, 6].map((weekday) => ({ every: 'week' as const, weekday })), ...[1, 2, 3, 23, 31].map((monthday) => ({ every: 'month' as const, monthday }))]
          .map((p) => WORDS[lang].planShort(c, 1000, { hour: 23, minute: 59, ...p })),
      ];
      for (const text of all) expect(width(`✕ ${text}`), `✕ ${text}`).toBeLessThanOrEqual(38);
    }
  });

  it('stand side by side when both can be read in full, and never three in a row', () => {
    const rows = (...texts: string[]) => rowsThatFit(texts.map((text) => ({ text, data: 'x' }))).map((row) => row.map((b) => b.text));
    const [short, long] = ['a'.repeat(18), 'a'.repeat(19)];
    expect(rows('a', short, 'b')).toEqual([['a', short], ['b']]);
    expect(rows('a', long, 'b', 'c')).toEqual([['a'], [long], ['b', 'c']]);
    // Nine Korean signs take as much room as eighteen others.
    expect(rows('a', '가'.repeat(9), 'b', '가'.repeat(10))).toEqual([['a', '가'.repeat(9)], ['b'], ['가'.repeat(10)]]);
  });

  it('delete the alert or the scheduled buy that they name', async () => {
    const w = await chatOf();
    for (const words of ['alert pepe above 0.00002', 'alert bnb below 700', 'buy 10 pepe every day at 9', 'buy 25 tesla every friday at 18:30']) await w.say(words);
    const [alerts] = await w.press('alerts');
    const crosses = (r: Reply) => r.buttons!.flat().filter((b) => b.text.startsWith('✕'));
    expect(crosses(alerts).map((b) => b.text)).toEqual(['✕ PEPE above 0.00002', '✕ BNB below 700']);
    const [left] = await w.press(crosses(alerts)[1].data!);
    expect(crosses(left).map((b) => b.text)).toEqual(['✕ PEPE above 0.00002']);
    const [plans] = await w.press('plans');
    expect(crosses(plans).map((b) => b.text)).toEqual(['✕ PEPE 10 USDT, daily 09:00', '✕ Tesla 25 USDT, Fri 18:30']);
    const [rest] = await w.press(crosses(plans)[1].data!);
    expect(crosses(rest).map((b) => b.text)).toEqual(['✕ PEPE 10 USDT, daily 09:00']);
    expect(w.store.user(7)).toMatchObject({ alerts: [{ symbol: 'PEPE' }], plans: [{ symbol: 'PEPE' }] });
  });

  it('lead to the lines of falling and rising coins only while there are any', async () => {
    const w = await chatOf();
    const page = async () => (await w.press('alerts'))[0];
    expect([said(await page()).split('\n').at(-1), presses(await page())]).toEqual(['I also tell you when a coin you bought falls 10% or rises 50%.', ['pick:alert', 'want', 'rules', 'menu']]);
    w.engine.setRule(7, 'stopLossPct', null);
    expect([said(await page()).split('\n').at(-1), presses(await page())]).toEqual(['I also tell you when a coin you bought rises 50%.', ['pick:alert', 'want', 'rules', 'menu']]);
    w.engine.setRule(7, 'takeProfitPct', null);
    expect([said(await page()).includes('I also tell you'), presses(await page())]).toEqual([false, ['pick:alert', 'want', 'menu']]);
  });

  it('a scheduled buy asks with the kind of money that it was made with, and with pretend money only while the person practises', async () => {
    const w = await chatOf();
    /** What it asks around nine o'clock, once it is that late: it is ten past three now. */
    const asked = async (hours: number) => {
      w.wait(hours * 3600_000);
      await w.round();
      const [due] = w.came().filter((r) => r.text.includes('Time for your scheduled buy'));
      return due && [due.text.includes('Practice'), new URL(due.buttons![0]![0]!.webApp!).search];
    };
    await w.press('practice');
    await w.say('buy 5 pepe every day at 9');
    const [pretend] = w.store.user(7).plans!;
    expect(await asked(6)).toEqual([true, `?plan=${pretend!.id}&practice=1`]);
    await w.press('practice:off');
    expect(await asked(24)).toBeUndefined();
    await w.say('buy 5 pepe every day at 9');
    expect(await asked(24)).toEqual([false, `?plan=${w.store.user(7).plans![1]!.id}`]);
  });

  it('a scheduled buy with pretend money is marked in the list', async () => {
    const w = await chatOf();
    await w.say('buy 25 tesla every friday at 18:30');
    await w.press('practice:on');
    await w.say('buy 10 pepe every day at 9');
    expect(said((await w.press('plans'))[0]).split('\n').filter((l) => /around/.test(l)).map((l) => l.includes('🧪'))).toEqual([false, true]);
  });
});

describe('a covered message', () => {
  it('is covered as a whole when it is about one trade: the same receipt is open for whoever asks', async () => {
    const w = await chatOf();
    const id = await w.order('buy 30 pepe');
    await w.tell(w.phone.send(id));
    w.came();
    await w.tell(w.phone.say(id, { state: 'done', hash: HASH }));
    const { text } = only(w);
    expect(isCovered(text)).toBe(true);
    expect(text).toMatch(/^✅ <b>Your purchase is done<\/b>\n<tg-spoiler>30 USDT → [\d,]+ PEPE<\/tg-spoiler>\n/);
  });
});
