// Everything the bot can say to somebody who has everything, held against Telegram's own rules.
import { beforeAll, describe, expect, it } from 'vitest';
import { press } from '../src/bot/presses.js';
import type { Button, Reply } from '../src/bot/reply.js';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { CASH_SYMBOL, tradableTokens } from '../src/core/config.js';
import { plain } from '../src/core/format.js';
import { chatOf } from './played-chat.js';
import { lengthOf, refusedBy } from './telegram-rules.js';

beforeAll(() => initSdkNode());

it('the rules, as they are tried here, refuse what Telegram refuses', () => {
  const text = (t: string) => refusedBy({ text: t });
  const button = (b: Button) => refusedBy({ text: 'x', buttons: [[b]] });
  for (const bad of ['a < b', 'a & b', '<b>a', 'a</b>', '<b><i>a</b></i>', '<p>a</p>', '<img src="x">', '&nbsp;', ' ', '<b></b>', 'a'.repeat(4097)]) expect(text(bad), bad.slice(0, 20)).toBeDefined();
  for (const good of ['a &lt; b &amp; c', '<b><i>a</i></b>', '<a href="https://x.y">a</a>', '<b>a</b>'.repeat(4096)]) expect(text(good), good.slice(0, 20)).toBeUndefined();
  // One byte more than Telegram takes, in letters of three bytes. And one that the bot itself would not know.
  for (const bad of [{ text: 'a', data: press.keep(`xxx${'가'.repeat(19)}`) }, { text: 'a', data: 'x:y' }, { text: '', data: 'menu' }, { text: 'a', webApp: 'http://x.y' }, { text: 'a', url: 'x.y' }]) expect(button(bad), JSON.stringify(bad)).toBeDefined();
  for (const good of [{ text: 'a', data: press.keep(`xx${'가'.repeat(19)}`) }, { text: 'a', webApp: 'https://x.y' }, { text: 'a', url: 'tg://resolve?domain=x' }]) expect(button(good), JSON.stringify(good)).toBeUndefined();
});

describe.each(['en', 'ko'] as const)('what the bot says in %s to somebody who holds every coin', (lang) => {
  it('is taken by Telegram, whatever is typed and pressed', { timeout: 120_000 }, async () => {
    const w = await chatOf(lang);
    let longest = 0;
    const look = (what: string, replies: Reply[]): Reply[] => {
      for (const r of replies) {
        expect(refusedBy(r), `${what}: ${r.text.slice(0, 200)}`).toBeUndefined();
        longest = Math.max(longest, lengthOf(r.text));
      }
      return replies;
    };
    const all = tradableTokens(w.chain).map((t) => t.symbol);
    const prices = await w.prices.prices(all);
    const coins = all.filter((s) => s !== CASH_SYMBOL && prices[s]);
    w.store.update(7, (u) => (u.rules = { ...u.rules, maxPerTrade: null, maxPerDay: null }));
    for (const symbol of coins) {
      w.wait(3_600_000);
      w.account.trade(['USDT', 10.12], [symbol, Number((10 / prices[symbol]!).toFixed(6))]);
      await w.read();
    }
    look('the news', w.came());
    for (const [i, symbol] of coins.slice(0, 20).entries()) {
      look(symbol, await w.say(`alert ${symbol} above ${plain(prices[symbol]! * 1.5)}`));
      if (i < 10) look(symbol, await w.say(`buy ${5 + i}.25 ${symbol} every month on the ${i + 1}st at 21:45`));
    }
    const { alerts, plans } = w.store.user(7);
    expect([alerts?.length, plans?.length]).toEqual([20, 10]);
    // What a person types comes back in some of the answers.
    for (const typed of ['<b>', '&', '"><script>', `buy 10 ${'<'.repeat(4000)}`, `sell all ${'가'.repeat(4000)}`, 'a'.repeat(4096), '😀'.repeat(2048)]) look(typed.slice(0, 20), await w.say(typed));
    // From the menu through every button there is, but for those that take away what is there.
    const queue = ['menu', 'balance', 'eye', 'help', 'tokens', 'alerts', 'plans', 'rules'].map((typed) => ({ typed, data: '' }));
    const known = new Set<string>();
    for (const { typed, data } of queue) {
      if (known.has(typed || data) || known.size > 1200) continue;
      known.add(typed || data);
      const answer = look(typed || data, typed ? await w.say(typed) : await w.press(data));
      for (const b of answer.flatMap((r) => (r.buttons ?? []).flat())) if (b.data && !/^(forget:|practice:off|(alert|plan):del)/.test(b.data)) queue.push({ typed: '', data: b.data });
    }
    expect(known.size).toBeGreaterThan(300);
    // Telegram cuts off at 4,096. More coins may come, so there has to be room.
    expect(longest).toBeLessThan(2000);
  });
});
