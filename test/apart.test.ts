// Somebody who has an account on their phone and does not want the bot to look into it. It gets no key
// and no address of that account then. What can still be done from the chat is to open the wallet at
// the right place: the price, what others see of it, and the yes are all there.
import { describe, expect, it } from 'vitest';
import type { Reply } from '../src/bot/engine.js';
import { depositAccountFromSeed, keyringFromSeed, newSeed, payAddressOf, viewKeysOf } from '../src/core/account.js';
import { type World, chatOf } from './played-chat.js';

const buttons = (r: Reply) => (r.buttons ?? []).flat();
const links = (r: Reply) => buttons(r).flatMap((b) => (b.webApp ? [b.webApp.replace('https://example.test/', '')] : []));
/** Person 7, once the bot has stopped looking into their account. */
async function apart(lang: 'en' | 'ko' = 'en'): Promise<World> {
  const w = await chatOf(lang);
  w.account.trade(['USDT', 100], ['PEPE', 10_000_000]);
  await w.read();
  const { payAddress, depositAddress, sealedViewKeys } = w.store.user(7).account!;
  await w.tell(w.engine.stopWatching(7));
  w.came();
  const left = JSON.stringify(w.store.user(7));
  for (const gone of [payAddress, depositAddress, sealedViewKeys, 'PEPE']) expect(left).not.toContain(gone);
  return w;
}

describe('an account that the bot is not to look into', () => {
  it('is no reason to offer another one: the menu is the usual one, also after practice', async () => {
    const w = await apart();
    const [menu] = await w.say('menu');
    expect(buttons(menu!).map((b) => b.text)).toEqual(expect.arrayContaining(['Buy', 'Sell', 'Balance', 'What others see']));
    expect(menu!.text).not.toMatch(/account/i);
    await w.say('practice');
    const [again] = await w.say('leave practice');
    expect(buttons(again!).map((b) => b.text)).toEqual(expect.arrayContaining(['Buy', 'Sell']));
  });

  it('can be traded with from the chat: the button opens the wallet at the last look for just that, and no order is kept', async () => {
    const w = await apart();
    for (const [said, link] of [
      ['buy 10 pepe', '?buy=PEPE&amount=10'], ['sell half of my pepe', '?sell=PEPE&share=50'], ['sell all my pepe', '?sell=PEPE&share=100'], ['buy 25 tesla', '?buy=TSLAB&amount=25'],
    ] as const) {
      const reply = (await w.say(said)).at(-1)!;
      expect([said, links(reply)]).toEqual([said, [link]]);
      expect(reply.text, said).toMatch(/I do not look into your account/);
      expect(w.store.pending(7), said).toEqual([]);
    }
    // How much to buy, where nobody here knows how much there is.
    const pick = (await w.say('pepe')).at(-1)!;
    expect(links(pick)).toEqual([5, 10, 25, 50].map((n) => `?buy=PEPE&amount=${n}`));
    expect(pick.text).not.toContain('You have');
    // The person's own limit for one buy holds all the same.
    const over = (await w.say('buy 200 pepe')).at(-1)!;
    expect([links(over), buttons(over)[0]!.text]).toEqual([[], 'Change my limits']);
    expect(over.text).toContain('100 USDT');
  });

  it('is shown in the wallet and nowhere else', async () => {
    for (const lang of ['en', 'ko'] as const) {
      const w = await apart(lang);
      for (const said of lang === 'en' ? ['balance', 'what others see', 'sell'] : ['잔고', '남이 보는 것', '판매']) {
        const reply = (await w.say(said)).at(-1)!;
        expect([said, links(reply)]).toEqual([said, ['']]);
        expect(reply.text, said).toMatch(/I do not look into your account|계좌를 보지 않습니다/);
      }
    }
  });

  it('is promised nothing that the bot cannot keep: neither word of a deposit, nor a sum of what was spent today', async () => {
    for (const lang of ['en', 'ko'] as const) {
      const w = await apart(lang);
      const deposit = (await w.say(lang === 'en' ? 'deposit' : '입금')).at(-1)!.text;
      expect(deposit).toMatch(/that screen is where you see|그 화면에서 확인하세요/);
      expect(deposit).not.toMatch(/I tell you here|여기로 알려 드립니다/);
      // No limit for one buy, 300 for a day: this one is over it by itself.
      w.engine.setRule(7, 'maxPerTrade', null);
      const over = (await w.say(lang === 'en' ? 'buy 500 pepe' : '페페 500달러 사줘')).at(-1)!.text;
      expect(over).toMatch(/Your limit is 300 USDT per day, and this buy alone is 500 USDT|지금 한도는 하루에 300 USDT인데, 이번 주문만 500 USDT입니다/);
    }
  });

  it('does not keep the bot from what needs no look into it: alerts on a price, and buying regularly', async () => {
    const w = await apart();
    await w.say('tell me when bnb falls below 100');
    expect(w.store.user(7).alerts).toHaveLength(1);
    await w.say('buy 5 bnb every day at 9');
    expect(w.store.user(7).plans).toHaveLength(1);
    // From ten past three to a minute past nine.
    w.wait(351 * 60_000);
    await w.round();
    const due = w.came().find((r) => links(r).some((x) => x.startsWith('?buy=WBNB')))!;
    expect(links(due)).toContain('?buy=WBNB&amount=5');
  });

  it('is said on the phone, also of one that the bot has never heard of, and ends when it may look again', async () => {
    const w = await apart();
    const fresh = await chatOf();
    fresh.engine.see(8, 'en');
    expect((await fresh.engine.onText(8, 'buy 10 pepe'))[0]!.text).toMatch(/account/);
    fresh.engine.stayApart(8);
    expect(links((await fresh.engine.onText(8, 'buy 10 pepe')).at(-1)!)).toEqual(['?buy=PEPE&amount=10']);
    // Whoever is looked after is so until they end that.
    fresh.engine.stayApart(7);
    expect(fresh.store.user(7).apart).toBeUndefined();
    const seed = newSeed();
    const keyring = keyringFromSeed(seed);
    w.engine.onAccount(7, { payAddress: payAddressOf(keyring), depositAddress: depositAccountFromSeed(seed).address, viewKeys: viewKeysOf(keyring) });
    expect([w.store.user(7).apart, w.engine.hasAccount(w.store.user(7))]).toEqual([undefined, true]);
  });
});
