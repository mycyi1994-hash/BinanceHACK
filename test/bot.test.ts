import { createHash, createHmac } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { Engine, type EngineOptions, type Reply } from '../src/bot/engine.js';
import { Limiter } from '../src/bot/limiter.js';
import { inKorean } from '../src/bot/operator-ko.js';
import { Operator, farewell, reasonOf } from '../src/bot/operator.js';
import { ORDER_LIFETIME_MS } from '../src/bot/records.js';
import { Sealer, Store } from '../src/bot/store.js';
import { verifyInitData, verifyLogin } from '../src/bot/telegram-auth.js';
import { WORDS } from '../src/bot/texts.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { PRACTICE_FEE, newBook, practiceSend, practiceTrade } from '../src/core/practice.js';
import { MADE_UP_PRICES, MadeUpPrices } from '../src/core/prices.js';
import { DEFAULT_RULES, RULE_CHOICES, type Rules, applyFill, isRule, limitBroken, lineHits } from '../src/core/rules.js';
import { KEEP, type Step, remember } from '../src/core/trail.js';
import { counter } from './counted.js';
import { signInitData, signLogin } from './telegram-signs.js';
import { told } from './told.js';

const DAY = 86_400_000;

/** One round of the bot's timer, with every message delivered. */
const round = async (engine: Engine) => {
  const words = await engine.tick();
  for (const w of words) w.told();
  return words;
};

const chain = chainOf(SNAPSHOT);
const START = Date.UTC(2026, 11, 22, 3, 0, 0);
const said = told;
const find = (r: Reply[], label: string) => {
  const b = r.flatMap((x) => x.buttons ?? []).flat().find((x) => x.text.includes(label));
  if (!b) throw new Error(`no button "${label}" in ${JSON.stringify(r.flatMap((x) => x.buttons ?? []).flat().map((x) => x.text))}`);
  return b;
};

/** `others`: so many times an hour somebody else spends more than any trade here, from `since` on. Without it nobody could count. */
function setup({ others, since = START, ...o }: Partial<EngineOptions> & { others?: number; since?: number } = {}) {
  let now = START;
  const prices = new MadeUpPrices();
  const store = new Store();
  const crowd = others === undefined ? undefined : counter(() => now, since, others);
  const engine = new Engine({ store, sealer: new Sealer(), chain, prices, crowd, mode: 'practice', now: () => now, ...o });
  const press = (replies: Reply[], label: string, user = 1) => engine.onButton(user, find(replies, label).data!);
  /** Practice from the first tap, in the given language. */
  const practising = async (lang: 'en' | 'ko' = 'en', user = 1) => {
    engine.see(user, lang);
    await engine.onStart(user, 'practice');
    return store.user(user).practice!;
  };
  return { engine, store, prices, press, practising, tick: (ms: number) => (now += ms), at: () => now };
}

describe('the person’s own limits', () => {
  it('are met up to the last cent, for one buy and for the day', () => {
    expect(limitBroken(DEFAULT_RULES, 100, 200)).toBeUndefined();
    expect(limitBroken(DEFAULT_RULES, 100.01, 0)).toEqual({ rule: 'maxPerTrade', limit: 100 });
    expect(limitBroken(DEFAULT_RULES, 80, 220.01)).toEqual({ rule: 'maxPerDay', limit: 300 });
    expect(limitBroken({ ...DEFAULT_RULES, maxPerTrade: null, maxPerDay: null }, 1e9, 1e9)).toBeUndefined();
    // Every way to make up 100 of three amounts with one decimal. As a computer adds them, some come to 100.00000000000001.
    const day = { ...DEFAULT_RULES, maxPerTrade: null, maxPerDay: 100 };
    let odd = 0;
    for (let a = 1; a < 999; a++) {
      for (let b = 1; a + b < 1000; b++) {
        const [first, second, third] = [a / 10, b / 10, (1000 - a - b) / 10];
        if (first + second + third > 100) odd++;
        if (limitBroken(day, third, first + second)) throw new Error(`${first} + ${second} + ${third}`);
      }
    }
    expect(odd).toBeGreaterThan(100);
    expect(limitBroken(day, 31.21, 4.4 + 64.4)).toEqual({ rule: 'maxPerDay', limit: 100 });
  });
  it('tracks cost through buys and partial sells, and finds the stop and profit lines once each', () => {
    let pos = applyFill([], { side: 'buy', symbol: 'PEPE', amount: 1000, cash: 30 });
    pos = applyFill(pos, { side: 'buy', symbol: 'PEPE', amount: 1000, cash: 50 });
    expect(pos).toMatchObject([{ symbol: 'PEPE', amount: 2000, cost: 80 }]);
    pos = applyFill(pos, { side: 'sell', symbol: 'PEPE', amount: 500, cash: 25 });
    expect(pos[0]).toMatchObject({ amount: 1500, cost: 60 });
    expect(lineHits(DEFAULT_RULES, pos, () => 0.037)).toEqual([]); // -7.5%
    expect(lineHits(DEFAULT_RULES, pos, () => 0.035)[0]).toMatchObject({ symbol: 'PEPE', line: 'stop' }); // -12.5%
    expect(lineHits(DEFAULT_RULES, pos, () => 0.0596)).toEqual([]); // +49%
    expect(lineHits(DEFAULT_RULES, pos, () => 0.0604)[0]).toMatchObject({ symbol: 'PEPE', line: 'profit' }); // +51%
    expect(lineHits(DEFAULT_RULES, [{ ...pos[0], alerted: true }], () => 0.035)).toEqual([]);
    expect(lineHits(DEFAULT_RULES, [{ ...pos[0], cheered: true }], () => 0.0604)).toEqual([]);
    // Buying more makes both speak again.
    expect(applyFill([{ ...pos[0], alerted: true, cheered: true }], { side: 'buy', symbol: 'PEPE', amount: 1, cash: 1 })[0]).toMatchObject({ alerted: false, cheered: false });
    expect(applyFill(pos, { side: 'sell', symbol: 'PEPE', amount: 1500, cash: 50 })).toEqual([]);
  });
  it('takes every limit and line that it offers', () => {
    const offered = Object.entries(RULE_CHOICES).flatMap(([rule, values]) => [...values, null].map((value) => ({ rule, value })));
    expect(offered.filter(({ rule, value }) => !isRule(rule, value))).toEqual([]);
    for (const [rule, value] of Object.entries(DEFAULT_RULES)) expect(RULE_CHOICES[rule as keyof Rules]).toContain(value);
  });
  it('speaks when a line is reached to the cent, although to a computer 9 is not quite ten percent less than 10', () => {
    expect((9 / 10 - 1) * 100).toBeGreaterThan(-10);
    expect((6 / 5 - 1) * 100).toBeLessThan(20);
    /** What a coin that cost so much and is worth so much now sets off. */
    const line = (own: Partial<Rules>, cost: number, value: number) => lineHits({ ...DEFAULT_RULES, ...own }, [{ symbol: 'PEPE', amount: 1, cost }], () => value)[0]?.line;
    for (let cost = 1; cost <= 60; cost++) {
      for (const pct of RULE_CHOICES.stopLossPct) expect([0, 0.01].map((less) => line({ stopLossPct: pct }, cost, (cost * (100 - pct + less)) / 100))).toEqual(['stop', undefined]);
      for (const pct of RULE_CHOICES.takeProfitPct) expect([0, 0.01].map((less) => line({ takeProfitPct: pct }, cost, (cost * (100 + pct - less)) / 100))).toEqual(['profit', undefined]);
    }
    // What a sale has left over is worth less than the fee for selling it as well.
    expect([0.04, 0.06].map((cost) => line({}, cost, cost / 2))).toEqual([undefined, 'stop']);
  });
});

describe('telegram mini app sign-in data', () => {
  const token = '123456:TEST-TOKEN';
  it('accepts data signed with the bot token and rejects anything else', () => {
    const data = signInitData({ id: 42, first_name: 'A' }, token);
    expect(verifyInitData(data, token)).toMatchObject({ ok: true, user: { id: 42 } });
    expect(verifyInitData(data, 'other:TOKEN')).toMatchObject({ ok: false, reason: 'bad-signature' });
    expect(verifyInitData(data.replace('%22id%22%3A42', '%22id%22%3A43'), token)).toMatchObject({ ok: false, reason: 'bad-signature' });
    // It is good for a day, to the minute.
    const [day, now] = [24 * 3600, Date.now() / 1000];
    expect(verifyInitData(signInitData({ id: 42 }, token, Math.round(now - day + 60)), token)).toMatchObject({ ok: true });
    expect(verifyInitData(signInitData({ id: 42 }, token, Math.round(now - day - 60)), token)).toMatchObject({ ok: false, reason: 'expired' });
    expect(verifyInitData('user=x', token)).toMatchObject({ ok: false, reason: 'malformed' });
    // A seal that can be none is no reason to stumble: anybody can send anything.
    for (const hash of ['', 'abc', 'z'.repeat(64), 'A'.repeat(64), 'a'.repeat(65)]) expect(verifyInitData(`user=x&hash=${hash}`, token), hash).toEqual({ ok: false, reason: 'malformed' });
    // Nor is a person that cannot be read, whoever has signed for them.
    const sealed = (user: string) => {
      const lines = `auth_date=${Math.floor(now)}\nuser=${user}`;
      const hash = createHmac('sha256', createHmac('sha256', 'WebAppData').update(token).digest()).update(lines).digest('hex');
      return `${new URLSearchParams({ auth_date: String(Math.floor(now)), user })}&hash=${hash}`;
    };
    expect(verifyInitData(sealed('{"id":42}'), token)).toMatchObject({ ok: true, user: { id: 42 } });
    for (const user of ['{"id":', 'null', '42', '{"id":"42"}', '{"id":-1}']) expect(verifyInitData(sealed(user), token), user).toEqual({ ok: false, reason: 'no-user' });
  });

  it('knows what Telegram adds to the address of a page, and takes neither of the two for the other', () => {
    // As https://core.telegram.org/widgets/login-legacy#checking-authorization says it, worked out by hand.
    const at = Math.floor(Date.now() / 1000);
    const lines = `auth_date=${at}\nfirst_name=Mi & Na\nid=42\nphoto_url=https://t.me/i/x.jpg?a=1\nusername=mina`;
    const hash = createHmac('sha256', createHash('sha256').update(token).digest()).update(lines).digest('hex');
    const login = `id=42&first_name=Mi%20%26%20Na&username=mina&photo_url=https%3A%2F%2Ft.me%2Fi%2Fx.jpg%3Fa%3D1&auth_date=${at}&hash=${hash}`;
    expect(verifyLogin(login, token)).toEqual({ ok: true, user: { id: 42, first_name: 'Mi & Na' }, authDate: at });
    expect(verifyLogin(login, 'other:TOKEN')).toEqual({ ok: false, reason: 'bad-signature' });
    expect(verifyLogin(login.replace('id=42', 'id=43'), token)).toEqual({ ok: false, reason: 'bad-signature' });
    expect(verifyLogin(`${login}&language_code=ko`, token), 'a field that Telegram has not signed').toEqual({ ok: false, reason: 'bad-signature' });
    expect(verifyLogin('id=42', token)).toEqual({ ok: false, reason: 'malformed' });
    const old = at - 24 * 3600;
    expect(verifyLogin(signLogin({ id: 42 }, token, old + 60), token)).toMatchObject({ ok: true });
    // It has run out, but it is theirs: only so many of these are answered, too.
    expect(verifyLogin(signLogin({ id: 42 }, token, old - 60), token)).toEqual({ ok: false, reason: 'expired', userId: 42 });
    expect(verifyLogin(signLogin({ id: 0 }, token, old - 60), token)).toEqual({ ok: false, reason: 'no-user' });
    for (const id of [0, -100, 1.5, NaN]) expect(verifyLogin(signLogin({ id }, token), token), String(id)).toEqual({ ok: false, reason: 'no-user' });
    expect(verifyInitData(login, token)).toEqual({ ok: false, reason: 'bad-signature' });
    expect(verifyLogin(signInitData({ id: 42 }, token), token)).toEqual({ ok: false, reason: 'bad-signature' });
  });
});

describe('both languages', () => {
  it('have every sentence, and no Korean is left in the English ones', () => {
    const walk = (en: unknown, ko: unknown, at: string): void => {
      expect(typeof ko, at).toBe(typeof en);
      if (typeof en === 'string') {
        if (!['b.otherLang', 'profile.commands.language'].includes(at)) expect(en, at).not.toMatch(/[가-힣]/);
      } else if (en && typeof en === 'object') {
        expect(Object.keys(ko as object).sort(), at).toEqual(Object.keys(en).sort());
        for (const k of Object.keys(en)) walk((en as never)[k], (ko as never)[k], at ? `${at}.${k}` : k);
      }
    };
    walk(WORDS.en, WORDS.ko, '');
  });
  it('fit Telegram’s limits for the bot’s own page', () => {
    for (const { profile } of Object.values(WORDS)) {
      expect(profile.short.length).toBeLessThanOrEqual(120);
      expect(profile.about.length).toBeLessThanOrEqual(512);
      for (const name of Object.keys(profile.commands)) expect(name).toMatch(/^[a-z0-9_]{1,32}$/);
    }
  });
  it('follow the person’s Telegram the first time, and their own choice after that', async () => {
    const { engine, store, press } = setup();
    engine.see(1, 'ko-KR');
    let r = await engine.onStart(1);
    expect(said(r)).toContain('거래는 보여도, 누군지는 안 보입니다');
    r = await press(r, 'English');
    expect(said(r)).toContain('Everyone sees the trade. Not who made it.');
    engine.see(1, 'ko-KR');
    expect(store.user(1).lang).toBe('en');
    engine.see(2, 'fr');
    expect(said(await engine.onStart(2))).toContain('Not who made it');
    expect(said(await engine.onText(2, '한국어'))).toContain('거래는 보여도');
  });
});

describe('trying it with pretend money', () => {
  it('start → one tap → buy without typing → what others see → stop line → sell', async () => {
    const { engine, store, prices, press } = setup();
    engine.see(1, 'en');
    let r = await engine.onStart(1);
    r = await press(r, 'Try it with pretend money');
    expect(said(r)).toContain('You have 100 pretend USDT');
    r = await press(r, 'PEPE');
    expect(said(r)).toContain('You have 100 USDT');
    expect(r[0].buttons![0].map((b) => b.text)).toEqual(['5 USDT', '10 USDT', '25 USDT', '50 USDT']);
    r = await press(r, '25 USDT');
    expect(said(r)).toContain('Buy Pepe (PEPE) with 25 USDT');
    expect(r[0]).toMatchObject({ edit: true, card: expect.any(String) });
    expect(store.user(1).practice!.cash).toBe(100); // nothing happens before approval
    r = await press(r, 'Approve');
    // As with AnomaPay the fee comes on top: 25 USDT are turned into coins, a little more is paid.
    const coins = 25 / MADE_UP_PRICES.PEPE;
    expect(said(r)).toContain('Your purchase is done');
    expect(said(r)).toMatch(/<\/b>\n25 USDT → [\d,]+ PEPE\nAnomaPay’s fee: 0\.03 USDT\nLeft to spend: 74\.97 USDT\n/);
    // Nothing of it stands in the public record, so there is nothing to open there either.
    expect(said(r)).not.toContain('BscScan');
    // The same trade as everyone else would see it: all of it, and a bar for the name.
    expect(said(r)).toMatch(/What others would see of a real trade\n<blockquote>Coin, amount, time: public\nTrader: █+ \(hidden\)\nAn ordinary bot: your address<\/blockquote>/);
    expect(store.user(1).practice!.positions[0]).toMatchObject({ symbol: 'PEPE', amount: coins, cost: 25 + PRACTICE_FEE });
    // The real account knows nothing of it.
    expect(store.user(1)).toMatchObject({ cash: 0, positions: [] });

    r = await engine.onText(1, 'balance');
    expect(said(r)).toContain('Practice');
    expect(said(r)).toContain('Others see: ██');
    expect(said(r)).toContain('💵 Cash: 74.97 USDT\n🐸 PEPE: 25 USDT, −0.1%');

    expect(await round(engine)).toEqual([]);
    prices.set('PEPE', MADE_UP_PRICES.PEPE * 0.88);
    const alerts = await round(engine);
    expect(alerts).toHaveLength(1);
    expect(alerts[0].reply.text).toContain('is down 12.1%');
    expect(store.user(1).practice!.positions[0].amount).toBeGreaterThan(0); // the bot did not sell by itself
    expect(await round(engine)).toEqual([]); // and does not nag

    r = await press([alerts[0].reply], 'Sell all');
    expect(said(r)).toMatch(/<b>Sell all your Pepe \(PEPE\)<\/b>\n\n🐸 2,6\d\d,\d\d\d PEPE\n💵 about /);
    r = await press(r, 'Approve');
    expect(said(r)).toContain('Your sale is done');
    expect(store.user(1).practice!.positions).toEqual([]);
    expect(store.user(1).practice!.cash).toBeCloseTo(75 + coins * MADE_UP_PRICES.PEPE * 0.88 - 2 * PRACTICE_FEE, 9);
  });

  it('works the same in Korean, typed', async () => {
    const { engine, press, practising } = setup();
    await practising('ko');
    let r = await engine.onText(1, '페페 10달러 사');
    expect(said(r)).toContain('10 USDT로 페페 (PEPE) 구매');
    r = await press(r, '승인');
    expect(said(r)).toContain('구매가 끝났습니다');
    expect(said(r)).toMatch(/<\/b>\n10 USDT → [\d,]+ PEPE\n[^]*진짜 거래였다면 남이 볼 것\n<blockquote>코인, 금액, 시각: 누구나 볼 수 있음\n거래한 사람: █+ \(가려짐\)\n보통 봇이었다면: 내 지갑 주소<\/blockquote>/);
    expect(said(await engine.onText(1, '잔고'))).toContain('남이 보는 것: ██');
  });

  it('speaks up once when a coin rises past the profit line', async () => {
    const { engine, prices, press, practising } = setup();
    await practising();
    await press(await engine.onText(1, 'buy 10 tesla'), 'Approve');
    prices.set('TSLAB', MADE_UP_PRICES.TSLAB * 1.6);
    const alerts = await round(engine);
    // The line that it has passed, not the one below which a coin would be called fallen.
    expect(alerts.map((a) => a.reply.text).join()).toMatch(/A coin is up 50% or more<\/b>\n[^]*Tesla \(TSLAB\) is up 59\.6%[^]*You can change the 50% in the settings\./);
    expect(await round(engine)).toEqual([]);
    const kept = await press([alerts[0].reply], 'Keep it');
    expect(said(kept)).toContain('Tesla (TSLAB) stays');
    expect(await round(engine)).toEqual([]);
    // A new line is a new wish.
    await engine.onButton(1, 'set:takeProfitPct:25');
    expect((await round(engine)).map((a) => a.reply.text).join()).toContain('A coin is up 25% or more');
    expect(await round(engine)).toEqual([]);
  });

  it('gives more of it when asked on the phone, and takes less than a dollar for an order', async () => {
    const { engine, store, press, practising } = setup();
    await practising();
    await press(await engine.onText(1, 'buy $0.5 pepe'), 'Approve');
    expect(store.user(1).practice).toMatchObject({ cash: 100 - 0.5 - PRACTICE_FEE, positions: [{ symbol: 'PEPE' }] });
    engine.practice(1, 'top');
    expect(store.user(1).practice!.cash).toBeCloseTo(200 - 0.5 - PRACTICE_FEE, 9);
  });

  it('asks about the sale of everything with other words than about that of a part', async () => {
    for (const [lang, all, half, near] of [['en', 'Sell all your Pepe (PEPE)', 'Sell 50% of your Pepe (PEPE)', /rounded/], ['ko', '전부 판매', '50% 판매', /딱 떨어지게/]] as const) {
      const { engine, press, practising } = setup();
      await practising(lang);
      await press(await engine.onText(1, 'buy 10 pepe'), lang === 'en' ? 'Approve' : '승인');
      const [whole, part] = [said(await engine.onButton(1, 'sell:f:PEPE:100:p')), said(await engine.onButton(1, 'sell:f:PEPE:50:p'))];
      expect(whole).toContain(all);
      expect(whole).not.toMatch(near);
      expect(part).toContain(half);
      expect(part).toMatch(near);
    }
  });

  it('offers only what there is money for, and each button orders what stands on it', async () => {
    const { engine, store, press, practising } = setup();
    await practising();
    expect(said(await engine.onButton(1, 'sell:c:PEPE'))).toContain('You have no Pepe (PEPE).');
    const offered = async (data: string) => (await engine.onButton(1, data))[0]!.buttons!.flat().map((b) => `${b.text} = ${b.data}`);
    const withCash = async (cash: number) => {
      store.update(1, (u) => (u.practice!.cash = cash));
      return offered('buy:c:PEPE');
    };
    const [back, tell] = ['← Back = pick:buy', 'Alert me instead = alert:c:PEPE'];
    expect(await withCash(100)).toEqual([...[5, 10, 25, 50].map((n) => `${n} USDT = buy:a:PEPE:${n}:p`), back, tell]);
    expect(await withCash(12)).toEqual([...[5, 10].map((n) => `${n} USDT = buy:a:PEPE:${n}:p`), back, tell]);
    // Too little for any of these: then smaller ones.
    expect(await withCash(4.99)).toEqual([...[1, 2, 3].map((n) => `${n} USDT = buy:a:PEPE:${n}:p`), back, tell]);
    expect(await withCash(2)).toEqual([...[1, 2].map((n) => `${n} USDT = buy:a:PEPE:${n}:p`), back, tell]);
    expect(await withCash(0.99)).toEqual(['+100 pretend USDT = practice:top', back, tell]);
    await withCash(100);
    await press(await engine.onText(1, 'buy 10 pepe'), 'Approve');
    expect(await offered('sell:c:PEPE')).toEqual(['25% = sell:f:PEPE:25:p', '50% = sell:f:PEPE:50:p', 'Nearly all = sell:f:PEPE:97:p', 'All = sell:f:PEPE:100:p', '← Back = sell']);
    // Of a coin that is worth a few cents the fee takes so much that nobody would call the rest "nearly all".
    store.update(1, (u) => (u.practice!.positions = u.practice!.positions.map((p) => ({ ...p, amount: 50_000 }))));
    expect(await offered('sell:c:PEPE')).toEqual(['25% = sell:f:PEPE:25:p', '50% = sell:f:PEPE:50:p', 'All = sell:f:PEPE:100:p', '← Back = sell']);
  });

  it('leaves a message about money where it is when one of its buttons is pressed', async () => {
    const { engine, press, practising } = setup();
    await practising();
    const bought = await press(await engine.onText(1, 'buy 10 pepe'), 'Approve');
    // The question has become the receipt, and the receipt stays.
    expect(bought[0].edit).toBe(true);
    for (const label of ['What others see', 'Menu']) expect((await press(bought, label))[0].edit, label).toBeUndefined();
    expect(said(await press(bought, 'What others see'))).toContain('👁️ <b>What others see</b>');
    // Anywhere else the answer takes the place of what was pressed.
    expect((await press(await engine.onText(1, 'balance'), 'Menu'))[0].edit).toBe(true);
  });

  it('ticks the limit that holds now', async () => {
    const { engine, practising } = setup();
    await practising();
    const ticked = async (rule: string) => (await engine.onButton(1, `rule:${rule}`))[0].buttons!.flat().map((b) => b.text).filter((t) => t.startsWith('✓'));
    expect(await ticked('maxPerTrade')).toEqual(['✓ 100']);
    expect(await ticked('stopLossPct')).toEqual(['✓ −10%']);
    // What has been chosen holds from then on, and the page says so.
    for (const [data, value] of [['set:maxPerTrade:off', 'no limit'], ['set:stopLossPct:20', '−20%']]) expect(said(await engine.onButton(1, data)).replace(/\n/g, ' '), data).toMatch(new RegExp(`^Changed\\..*${value}`));
    expect(await ticked('maxPerTrade')).toEqual(['✓ No limit']);
    expect(await ticked('stopLossPct')).toEqual(['✓ −20%']);
    // A number typed on the phone need not be one of the choices.
    await engine.onButton(1, 'set:maxPerTrade:77');
    expect(await ticked('maxPerTrade')).toEqual([]);
  });

  it('refuses orders over the limits, and an approved order cannot be used twice or late', async () => {
    const { engine, store, press, practising, tick } = setup();
    await practising();
    await engine.onButton(1, 'practice:top');
    const money = () => store.user(1).practice!.cash;
    expect(money()).toBe(200);

    let r = await engine.onText(1, 'buy 150 tesla');
    expect(said(r)).toContain('No order was made. Your limit is 100 USDT per buy, and this one is 150 USDT.');

    await engine.onButton(1, 'set:maxPerTrade:30');
    expect(store.user(1).rules.maxPerTrade).toBe(30);
    expect(said(await engine.onText(1, 'buy 50 tesla'))).toContain('Your limit is 30 USDT per buy');
    // The amounts offered on buttons keep to the limit as well.
    expect((await engine.onButton(1, 'buy:c:TSLAB'))[0].buttons![0].map((b) => b.text)).toEqual(['5 USDT', '10 USDT', '25 USDT']);

    const first = await engine.onText(1, 'buy 30 tesla');
    expect(said(await press(first, 'Approve'))).toContain('Your purchase is done');
    expect(said(await press(first, 'Approve'))).toContain('already closed');

    r = await engine.onText(1, 'buy 20 pepe');
    tick(ORDER_LIFETIME_MS - 10_000);
    expect(store.order(r[0].card!)!.status).toBe('pending');
    tick(11_000);
    r = await press(r, 'Approve');
    expect(said(r)).toContain('The 10 minutes are over');
    expect(money()).toBeCloseTo(170 - PRACTICE_FEE, 9);
    // "Try again" makes a fresh order for the same amount, at the price of now.
    expect(said(await press(r, 'Try again'))).toContain('Buy Pepe (PEPE) with 20 USDT');

    r = await engine.onText(1, 'buy 20 pepe');
    expect(said(await press(r, 'Cancel'))).toContain('Nothing was traded');
    expect(money()).toBeCloseTo(170 - PRACTICE_FEE, 9);

    await engine.onButton(1, 'set:maxPerDay:off');
    await engine.onButton(1, 'set:maxPerTrade:off');
    expect(said(await engine.onText(1, 'buy 500 pepe'))).toContain('You have 169.97 USDT to spend');
  });

  it('counts the daily limit by the person’s own day', async () => {
    const { engine, store, press, practising, tick } = setup();
    await practising();
    await engine.onButton(1, 'practice:top');
    engine.setZone(1, 'America/New_York'); // 22:00 on 21 December there
    await engine.onButton(1, 'set:maxPerDay:100');
    await press(await engine.onText(1, 'buy 90 pepe'), 'Approve');
    expect(said(await engine.onText(1, 'buy 20 pepe'))).toContain('You have spent 90 USDT today');
    tick(2 * 3600_000 + 60_000); // past midnight in New York
    expect(said(await engine.onText(1, 'buy 20 pepe'))).toContain('Buy Pepe');
    engine.setZone(1, 'Nowhere/Land');
    expect(store.user(1).tz).toBe('America/New_York');
  });

  it('keeps one person from touching another person’s order', async () => {
    const { engine, store, press, practising } = setup();
    await practising();
    await practising('en', 2);
    const offer = await engine.onText(1, 'buy 30 pepe');
    expect(said(await press(offer, 'Approve', 2))).toContain('cannot find that order');
    expect(said(await press(offer, 'Cancel', 2))).toContain('cannot find that order');
    expect(store.user(1).practice!.cash).toBe(100);
    expect(store.user(2).practice!.cash).toBe(100);
  });

  it('answers people without an account by offering both ways in, and never makes an order for them', async () => {
    const { engine, store } = setup({ mode: 'live', appUrl: 'https://example.test' });
    const r = await engine.onText(1, 'buy 10 pepe');
    expect(said(r)).toContain('You have no account here yet');
    expect(find(r, 'pretend money').data).toBe('practice:on');
    expect(find(r, 'real account').webApp).toBe('https://example.test/?screen=create');
    expect(store.pending(1)).toEqual([]);
    // Reading along is free: the list and the help need no account.
    expect(said(await engine.onText(1, 'stocks'))).toContain('Tesla');
    expect(said(await engine.onText(1, 'help'))).toContain('not made by Anoma');
    expect(said(await engine.onButton(1, 'bal'))).toContain('You have no account here yet');
  });

  it('answers old or made-up buttons politely', async () => {
    const { engine, practising } = setup();
    await practising();
    for (const data of ['nonsense', 'buy:a:PEPE:-5', 'buy:a:DOGE:5', 'sell:f:PEPE:500', 'set:cash:1000000', 'set:maxPerTrade:-1', 'rule:nothing', 'plan:e:PEPE:5:hour', 'sell:f:PEPE:100:r', 'keep:NOPE']) {
      expect(said(await engine.onButton(1, data)), data).toContain('no longer works');
    }
  });

  it('books pretend trades and sends exactly, and refuses what is not there', () => {
    let book = newBook(1);
    expect(book).toMatchObject({ cash: 100, positions: [], trail: [{ kind: 'in' }] });
    const bought = practiceTrade(book, 'buy', 'PEPE', 10, 0.00001, 2);
    expect(bought.received).toBeCloseTo(10 / 0.00001, 6);
    expect(bought.book.cash).toBeCloseTo(90 - PRACTICE_FEE, 9);
    book = bought.book;
    expect(() => practiceTrade(book, 'buy', 'PEPE', 91, 0.00001, 3)).toThrow('not-enough');
    expect(() => practiceTrade(book, 'sell', 'TSLAB', 1, 400, 3)).toThrow('not-enough');
    // What was given and what came for it, in both directions.
    expect(book.trail!.at(-1)).toMatchObject({ kind: 'trade', paid: { symbol: 'USDT', amount: 10 }, got: { symbol: 'PEPE', amount: bought.received } });
    const sold = practiceTrade(book, 'sell', 'PEPE', 500_000, 0.00002, 3);
    expect([sold.received, sold.book.trail!.at(-1)]).toMatchObject([10, { kind: 'trade', paid: { symbol: 'PEPE', amount: 500_000 }, got: { symbol: 'USDT', amount: 10 } }]);
    const half = practiceSend(book, 'PEPE', bought.received / 2, true, 4, 0.00001);
    expect(half.positions[0].amount).toBeCloseTo(bought.received / 2 - PRACTICE_FEE / 0.00001, 6);
    expect(half.trail!.at(-1)).toMatchObject({ kind: 'out', paid: { symbol: 'PEPE' } });
    // Sent to another hidden account, there is nothing a stranger could find, and the step says so.
    const less = practiceSend(book, 'USDT', 5, false, 4);
    expect(less.trail!.at(-1)).toMatchObject({ kind: 'out', open: false });
    // A dollar costs a dollar, without anybody saying so.
    expect(less.cash).toBeCloseTo(book.cash - 5 - PRACTICE_FEE, 9);
    expect(half.trail!.at(-1)!.open).toBe(true);
    expect(() => practiceSend(book, 'USDT', 1000, true, 4)).toThrow('not-enough');
    // The list of steps does not grow without end.
    const trail = remember(book.trail, ...Array.from({ length: KEEP + 80 }, (_, i): Step => ({ kind: 'out', at: 100 + i })));
    // Of what is older only the money stays that came in last, and the purchase of a coin that nothing has brought since.
    expect([trail.length, ...trail.slice(0, 3).map((s) => s.at), trail.at(-1)!.at]).toEqual([KEEP + 2, 1, 2, 180, KEEP + 179]);
  });
});

describe('a trade of USDT itself', () => {
  it('is none, and the bot says what USDT is there for', async () => {
    const { engine, practising } = setup();
    await practising();
    const [{ text, buttons }] = await engine.onText(1, 'sell usdt');
    expect([text, buttons!.flat().map((b) => b.data)]).toEqual([expect.stringContaining('USDT is the money you trade with.'), ['tokens']]);
  });
});

describe('price alerts', () => {
  it('can be set by typing or by buttons, speak once, and trade nothing', async () => {
    const { engine, store, prices, press, practising } = setup();
    await practising();
    let r = await engine.onText(1, 'tell me when BNB hits 1000');
    expect(said(r)).toContain('🔶 BNB above 1,000 USDT');
    expect(said(r)).toContain('Now 880 USDT. It has to rise another 13.6%.');
    r = await engine.onButton(1, 'pick:alert');
    r = await press(r, 'NVIDIA');
    r = await press(r, '−10%');
    expect(said(r)).toContain('🎮 NVIDIA below 169.20 USDT');
    expect(said(await engine.onText(1, 'alert BNB below 900'))).toContain('already there: 880 USDT');
    expect(store.user(1).alerts).toHaveLength(2);

    expect(await round(engine)).toEqual([]);
    prices.set('WBNB', 1003);
    const hit = await round(engine);
    expect(hit.map((h) => h.reply.text).join()).toContain('BNB reached 1,000 USDT');
    expect(hit[0].reply.text).toContain('Nothing was traded');
    expect(find([hit[0].reply], 'Buy').data).toBe('buy:c:WBNB');
    expect(await round(engine)).toEqual([]);

    r = await engine.onText(1, 'alerts');
    expect(said(r)).toContain('\n🎮 NVIDIA below 169.20 USDT\n');
    r = await press(r, '✕ NVIDIA below 169.20');
    expect(said(r)).toContain('None yet');
    expect(store.user(1).alerts).toEqual([]);
  });
  it('start from the price of now when they are made with buttons, and say so when there is none', async () => {
    const { engine, prices, practising } = setup();
    await practising();
    expect(said(await engine.onButton(1, 'alert:c:PEPE'))).toContain('0.0000094');
    vi.spyOn(prices, 'prices').mockResolvedValue({});
    const [without] = await engine.onButton(1, 'alert:c:PEPE');
    expect(without.text).not.toMatch(/NaN|undefined|object/);
    // One press asks again.
    expect(without.buttons![0]).toMatchObject([{ data: 'alert:c:PEPE' }]);
  });
  it('need no account and no pretend money: a price is everybody’s to know', async () => {
    const { engine, store, prices, press } = setup({ mode: 'live', appUrl: 'https://example.test' });
    let r = await engine.onText(1, 'alert BNB above 1000');
    expect(said(r)).toContain('🔶 BNB above 1,000 USDT');
    r = await engine.onButton(1, 'pick:alert');
    r = await press(r, 'NVIDIA');
    await press(r, '−10%');
    // Nothing is said of coins that somebody has bought: they have none.
    r = await engine.onText(1, 'alerts');
    expect([said(r).includes('🔶 BNB above 1,000 USDT'), said(r).includes('when a coin you bought'), find(r, 'Menu').data]).toEqual([true, false, 'menu']);
    // Practice comes and goes. They stay, and speak.
    await engine.onStart(1, 'practice');
    await engine.onButton(1, 'practice:off');
    prices.set('WBNB', 1003);
    expect((await round(engine)).map((h) => h.reply.text).join()).toContain('BNB reached 1,000 USDT');
    r = await engine.onButton(1, 'alerts');
    expect(said(await press(r, '✕ NVIDIA'))).toContain('None yet');
    expect(store.user(1).alerts).toEqual([]);
    // Whatever moves money still wants an account.
    for (const text of ['buy 10 pepe', 'balance', 'plans']) expect(said(await engine.onText(1, text)), text).toContain('You have no account here yet');
  });
  it('stop at twenty', async () => {
    const { engine, practising } = setup();
    await practising();
    for (let i = 0; i < 20; i++) await engine.onText(1, `alert BNB above ${1000 + i}`);
    expect(said(await engine.onText(1, 'alert BNB above 2000'))).toContain('up to 20 alerts');
  });
});

describe('scheduled buys', () => {
  it('ask at the person’s own time and buy only after approval, at the price of that moment', async () => {
    const { engine, store, prices, press, practising, tick } = setup({ random: () => 0 }); // 03:00 UTC
    await practising('ko'); // Korea time until the phone says otherwise: 12:00
    let r = await engine.onText(1, '매일 21시 비앤비 5달러 사줘');
    expect(said(r)).toContain('🔶 BNB 5 USDT어치, 매일 21:00쯤');
    // Older versions of Node call it by the full name of the country.
    expect(said(r)).toMatch(/21:00부터 한 시간 안 \((대한민국|한국) 표준시\)/);
    tick(9 * 3600_000 - 60_000);
    expect(await round(engine)).toEqual([]);
    tick(60_000);
    prices.set('WBNB', 900);
    const due = await round(engine);
    expect(due).toHaveLength(1);
    expect(due[0].reply.text).toContain('예약한 구매 시간입니다');
    expect(store.user(1).practice!.positions).toEqual([]);
    expect(await round(engine)).toEqual([]); // asked once

    r = await press([due[0].reply], '지금 구매');
    expect(said(r)).toContain('가격 900 USDT');
    r = await press(r, '승인');
    expect(store.user(1).practice!.positions[0]).toMatchObject({ symbol: 'WBNB', cost: 5 + PRACTICE_FEE });

    tick(86_400_000);
    // Left out once, it is asked again the next time. Deleted, never.
    for (const [button, answer, times] of [['이번은 건너뛰기', '다음 예약 때 다시 물어보겠습니다', 1], ['예약 지우기', '다시 묻지 않습니다', 0]] as const) {
      const next = await round(engine);
      expect(next).toHaveLength(1);
      expect(said(await press([next[0].reply], button))).toContain(answer);
      expect(store.user(1).practice!.positions).toHaveLength(1);
      expect(store.user(1).plans ?? []).toHaveLength(times);
      tick(86_400_000);
    }
    expect(await round(engine)).toEqual([]);
  });

  it('can be made with buttons alone, and move with the person’s clock', async () => {
    const { engine, store, press, practising } = setup();
    await practising();
    let r = await engine.onButton(1, 'plans');
    r = await press(r, 'New scheduled buy');
    r = await press(r, 'Tesla');
    r = await press(r, '10 USDT');
    r = await press(r, 'Every Tuesday around 09:00');
    expect(said(r)).toMatch(/^🧪 <i>Practice<\/i>[^]*10 USDT of Tesla, every Tuesday around 09:00/);
    expect(store.user(1).plans![0]).toMatchObject({ every: 'week', weekday: 2, nextAt: Date.UTC(2026, 11, 22, 9), practice: true });
    engine.setZone(1, 'Asia/Seoul'); // where nine o'clock on Tuesday has passed already
    expect(store.user(1).plans![0].nextAt).toBe(Date.UTC(2026, 11, 29, 0));
  });

  it('are there once, however often the same one is asked for. One at another time is another one', async () => {
    const { engine, store, practising } = setup();
    await practising();
    const [when, one] = [['every day at 8:30', 'every day at 8:45', 'every day at 9:30', 'every monday at 8:30', 'every tuesday at 8:30', 'every month on the 1st', 'every month on the 2nd'], 'buy 5 bnb'];
    const all = [...when.map((x) => `${one} ${x}`), 'buy 6 bnb every day at 8:30', 'buy 5 tesla every day at 8:30'];
    for (let i = 0; i < 2; i++) {
      for (const words of all) await engine.onText(1, words);
      expect(store.user(1).plans).toHaveLength(all.length);
    }
  });

  it('keep the time that was named while the coin is still being looked for', async () => {
    const { engine, store, press, practising } = setup();
    await practising();
    await press(await engine.onText(1, 'buy 5 every monday at 8'), 'Memecoins');
    await engine.onText(1, 'pepe');
    expect(store.user(1).plans).toMatchObject([{ symbol: 'PEPE', amount: 5, every: 'week', weekday: 1, hour: 8, minute: 0 }]);
  });

  it('come at another minute each time, within the hour that was named, and never before it', async () => {
    let chance = 0.5;
    const { engine, store, practising, tick, at } = setup({ random: () => chance });
    await practising();
    expect(said(await engine.onText(1, 'buy 5 bnb every day at 9'))).toContain('I ask at another minute each time');
    const nine = Date.UTC(2026, 11, 22, 9);
    const waitUntil = (moment: number) => tick(moment - at());
    waitUntil(nine + 29 * 60_000);
    expect(await round(engine)).toEqual([]);
    waitUntil(nine + 30 * 60_000);
    chance = 0.999_999;
    expect(await round(engine)).toHaveLength(1);
    // The next day at another minute, and the hour is counted from nine again, not from when it was asked.
    waitUntil(nine + DAY + 59 * 60_000);
    expect(await round(engine)).toEqual([]);
    waitUntil(nine + DAY + 60 * 60_000);
    chance = 0;
    expect(await round(engine)).toHaveLength(1);
    waitUntil(nine + 2 * DAY - 1);
    expect(await round(engine)).toEqual([]);
    waitUntil(nine + 2 * DAY);
    expect(await round(engine)).toHaveLength(1);
    // A plan from before this was so has no such minute yet.
    store.update(1, (u) => delete u.plans![0].late);
    chance = 0.5;
    waitUntil(nine + 3 * DAY);
    expect(await round(engine)).toHaveLength(1);
    // Six hours too late is counted from the minute in which it would have been asked.
    waitUntil(nine + 4 * DAY + 6.4 * 3600_000);
    expect((await round(engine)).map((m) => m.reply.text).join()).toContain('Time for your scheduled buy');
    waitUntil(nine + 5 * DAY + 6.6 * 3600_000);
    expect((await round(engine)).map((m) => m.reply.text).join()).toContain('A scheduled buy was missed');
  });

  it('make an order for each of two people who press at the same moment, also where both have one of the same name', async () => {
    const { engine, store, practising } = setup();
    for (const [user, words] of [[1, 'buy 5 bnb every day at 9'], [2, 'buy 7 pepe every day at 9']] as const) {
      await practising('en', user);
      await engine.onText(user, words);
      store.update(user, (u) => u.plans!.forEach((p) => (p.id = 'the-same')));
    }
    const [mine, theirs] = await Promise.all([1, 2].map((user) => engine.offer(user, { plan: 'the-same', practice: true })));
    expect([mine, theirs].map((x) => [x!.order!.userId, x!.order!.symbol, x!.order!.sellAmount])).toEqual([[1, 'WBNB', '5'], [2, 'PEPE', '7']]);
    // One person who presses twice at the same moment gets one and the same.
    const twice = await Promise.all([1, 1].map((user) => engine.offer(user, { plan: 'the-same', practice: true })));
    expect(twice.map((x) => x.order!.id)).toEqual([mine, mine].map((x) => x!.order!.id));
  });

  it('are not lost when the clock is put forward or back between the hour and the question', async () => {
    const { engine, store, practising, tick, at } = setup({ random: () => 0.5 });
    await practising();
    await engine.onText(1, 'buy 5 bnb every day at 9');
    tick(Date.UTC(2026, 11, 22, 9, 10) - at());
    engine.setZone(1, 'Asia/Seoul'); // where it is ten past six in the evening
    expect(store.user(1).plans![0].nextAt).toBe(Date.UTC(2026, 11, 22, 9));
    tick(20 * 60_000);
    expect(await round(engine)).toHaveLength(1);
    // From then on by the new clock.
    expect(store.user(1).plans![0].nextAt).toBe(Date.UTC(2026, 11, 23, 0));
  });

  it('say so when a turn was missed by hours instead of asking then, and keep to the per-buy limit', async () => {
    const { engine, store, practising, tick } = setup({ random: () => 0 });
    await practising();
    await engine.onText(1, 'buy 5 bnb every day at 9');
    tick(6 * 3600_000 + 7 * 3600_000); // the bot was off from before nine until sixteen
    const missed = await round(engine);
    expect(missed.map((m) => m.reply.text).join()).toMatch(/A scheduled buy was missed[^]*5 USDT of BNB, every day around 09:00[^]*I could not ask you on/);
    // There is nothing to approve in it.
    expect(missed[0].reply.buttons!.flat().map((b) => b.data)).toEqual(['plans']);
    // Nor is it worth a sound.
    expect(missed[0].reply.quiet).toBe(true);
    expect(store.pending(1)).toEqual([]);
    expect(await round(engine)).toEqual([]);
    tick(17 * 3600_000);
    expect(await round(engine)).toHaveLength(1);
    expect(said(await engine.onText(1, 'buy 500 bnb every day'))).toContain('Nothing was scheduled. Your limit is 100 USDT per buy, and this one is 500 USDT.');
  });
});

describe('the stranger’s view', () => {
  it('lets ten others put in as much at a press while the money is pretend, and says up to which sum that hides', async () => {
    const { engine, store, practising, tick } = setup();
    await practising();
    tick(60_000);
    const shows = ([{ text, buttons }]: Reply[]) => [/<b>([^<]*(?:easy|hard|narrowed)[^<]*)<\/b>/.exec(text)![1], buttons!.flat()[0]!.text];
    expect(shows(await engine.onText(1, 'what others see'))).toEqual(['A trade now would be easy to link to you.', 'Let 10 others put in 10 USDT each']);
    expect(shows(await engine.onButton(1, 'skip'))).toEqual(['Up to 10 USDT, a trade now would be hard to link to you.', 'Let 10 others put in 25 USDT each']);
    expect(store.user(1).practice!.guests).toMatchObject([{ amount: 10 }]);
  });

  it('shows what practice would have left behind, and how easily it could be put together', async () => {
    const { engine, press, practising, tick } = setup({ others: 4, since: START - 7 * 86_400_000 });
    await practising();
    const eye = async () => said(await engine.onText(1, 'what others see'));
    // The pretend money has only just come in, as it would have with real money. So the first thing one sees is what the bot warns of.
    expect(await eye()).toMatch(/<b>A trade now would be easy to link to you\.<\/b>\nThe money went in only 1 minute ago\.[^]*<b>With real money, a stranger could find<\/b>\n• <tg-time[^>]*>Dec 22, 03:00 UTC<\/tg-time> {2}an address put in 100 USDT\n\nTrader, balance: █+ \(hidden\)\n\n<i>Practice never reaches the public record\./);
    const early = await engine.onText(1, 'buy 10 pepe');
    expect(said(early)).toMatch(/\n\n👁️ If this were real money: <b>Easy to link to you\.<\/b> The money went in only 1 minute ago\.$/);
    // With pretend money nobody has to wait for that to change. It is the same order, and it takes the place of its card.
    const first = await press(early, 'Let 10 others put in as much');
    expect([first[0].edit, first[0].card === early[0].card, first[0].buttons!.flat().map((b) => b.text)]).toEqual([true, true, ['Approve', 'Cancel']]);
    expect(said(first)).toMatch(/10 others have put in as much<\/b>, in practice only\.\n\n[^]*Buy Pepe[^]*\n\n👁️ If this were real money, and 10 others had put in as much since: <b>Hard to link to you\.<\/b>$/);
    // Of more than these others have put in it says nothing better than what was counted on the chain.
    expect(await eye()).toMatch(/<b>Up to 50 USDT, a trade now would be hard to link to you\.<\/b>\nUp to 100 USDT, it could be narrowed down to a few people\. Since your deposit, \d+ others have put in 50 USDT or more\. In practice they come at a press\. 100 USDT is about as much as you put in, and that is a hint of its own\.\n<i>This is a rule of thumb and can be wrong\.<\/i>/);
    await press(first, 'Approve');
    // The answer first, then what stands in the record, the newest on top.
    expect(await eye()).toMatch(/^[^]*<b>Going by time and amount, your last trade is hard to link to you\.<\/b>\nIn between, \d+ other users put in this much\.[^]*<\/tg-time> {2}10 USDT → 1,06\d,\d\d\d PEPE\n• [^\n]*an address put in 100 USDT\n/);

    // What is added later counts from then on.
    await engine.onButton(1, 'practice:top');
    tick(3 * 60_000);
    const second = await engine.onText(1, 'buy 10 pepe');
    expect(said(second)).toContain('👁️ If this were real money: <b>Easy to link to you.</b> The money went in only 3 minutes ago.');
    // Nobody is told later about a better moment for pretend money: the others come at a press.
    expect(second[0].buttons!.flat().map((b) => b.text)).toEqual(['Approve', 'Let 10 others put in as much', 'Cancel']);
    await press(second, 'Approve');
    expect(await eye()).toContain('<b>A stranger could easily link your last trade to you.</b>\nIt came only 3 minutes after the money went in.');
    tick(42 * 60_000);
    await press(await engine.onText(1, 'buy 10 pepe'), 'Approve');
    // Three times by others. The pretend trade in between is none: practice moves nothing on the chain.
    expect(await eye()).toContain('<b>A stranger could narrow your last trade down to a few people.</b>\nIn between, only 3 other users put in this much.');
    expect(await eye()).toContain('To hide better');
  });

  it('says after a trade what its card has said before it, whatever the amount', async () => {
    const before = { 'Easy to link': 'easily', 'It can be narrowed down': 'narrow', 'Hard to link': 'hard' } as Record<string, string>;
    for (const joined of [undefined, 10, 50]) {
      const { engine, store, press, practising } = setup({ others: 0.1, since: START - 30 * DAY });
      await practising();
      if (joined) engine.practice(1, { join: joined });
      const start = structuredClone(store.user(1).practice!);
      for (let n = 1; n <= 100; n++) {
        store.update(1, (u) => (u.practice = structuredClone(start)));
        const card = await engine.onText(1, `buy $${n} pepe`);
        const told = before[/<b>(Easy to link|It can be narrowed down|Hard to link)[^<]*<\/b>/.exec(card[0].text)![1]];
        // The receipt as well, as far as it is not well hidden.
        const still = /<\/blockquote>\nIf this were real money[^<]*<b>(Easy to link|It can be narrowed down)/.exec((await press(card, 'Approve'))[0].text)?.[1];
        expect(still ? before[still] : 'hard', `the receipt of ${n} USDT, with others who put in ${joined}`).toBe(told);
        const answer = /<b>(?:A stranger could |Going by time and amount, )[^<]*(easily|narrow|hard)[^<]*<\/b>/.exec(said(await engine.onText(1, 'what others see')))![1];
        expect(answer, `${n} USDT, with others who put in ${joined}`).toBe(told);
        // Those who came at a press hide what is no larger than what each of them has put in.
        if (joined) expect(told, `${n} USDT, with others who put in ${joined}`).toBe(n <= joined ? 'hard' : told);
      }
    }
  });

  it('says so when it is hard to tell, and still answers when the counter does not', async () => {
    const { engine, press, practising, tick } = setup({ others: 0.5 });
    await practising('ko');
    tick(3 * 86_400_000);
    await press(await engine.onText(1, '페페 10달러 사'), '승인');
    const r = said(await engine.onText(1, '남이 보는 것'));
    expect(r).toContain('<b>마지막 거래는 시각과 금액만으로는 누가 했는지 알기 어렵습니다.</b>\n그사이 다른 이용자 36명이 이만큼 넣었습니다. 그중 누구일 수도 있습니다.\n<i>어림짐작한 것이라');
    expect(r).not.toContain('더 잘 숨으려면');

    for (const crowd of [undefined, { marks: undefined }]) {
      const broken = setup({ crowd });
      await broken.practising();
      broken.tick(3 * 86_400_000);
      expect(said(await broken.engine.onText(1, 'stranger'))).toContain('<b>A trade now might be linked to you.</b>\nHow many others have put in this much since the money went in is not known right now.\n<i>This is a rule of thumb and can be wrong.</i>');
      await broken.press(await broken.engine.onText(1, 'buy 10 pepe'), 'Approve');
      expect(said(await broken.engine.onText(1, 'stranger'))).toContain('<b>A stranger might be able to link your last trade to you.</b>\nHow many others put in this much in between is not known right now.');
    }
  });

  it('looks nothing up for practice: there is no record of it', async () => {
    const asked: string[] = [];
    const { engine, press, practising } = setup({ lookUp: async (hash) => Promise.reject(asked.push(hash)) });
    await practising();
    await press(await engine.onText(1, 'buy 10 pepe'), 'Approve');
    const eye = await engine.onText(1, 'stranger');
    expect(eye[0].buttons!.flat().map((b) => b.data)).toEqual(['menu']);
    expect(await engine.search(1)).toBeUndefined();
    expect(asked).toEqual([]);
  });
});

describe('looking after the bot', () => {
  it('lets a person do a few things at once and then slows them down', () => {
    let now = 0;
    const l = new Limiter(3, 3_000, () => now);
    expect([l.take(1), l.take(1), l.take(1), l.take(1)]).toEqual([true, true, true, false]);
    expect(l.take(2)).toBe(true);
    now = 1_000;
    expect([l.take(1), l.take(1)]).toEqual([true, false]);
  });
  it('forgets whoever has been quiet for long enough, however many there were', () => {
    let now = 0;
    const l = new Limiter(3, 3_000, () => now);
    const known = () => [...(l as any).left.keys()];
    for (let i = 0; i < 1000; i++) l.take(i);
    now = 1_000;
    l.take(7);
    now = 3_000;
    l.take('new');
    expect(known()).toEqual([7, 'new']);
  });
  it('tells the operator about trouble once an hour, without saying who or which address', async () => {
    const sent: string[] = [];
    const log = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    let now = 0;
    const op = new Operator(77, async (_id, text) => sent.push(text), () => now);
    op.report('Something broke', new Error(`user 123456789 at 0x${'ab'.repeat(20)} <b>`));
    op.report('Something broke', 'again');
    expect(sent).toEqual(['⚠️ Something broke\nuser … at 0x…  b ']);
    expect(log.mock.calls[0]).toEqual(['Something broke: user … at 0x… <b>']);
    now = 3600_001;
    op.report('Something broke', 'again');
    expect(sent).toHaveLength(2);
    new Operator(undefined, async (_id, text) => sent.push(text)).report('quiet');
    expect(sent).toHaveLength(2);
    // What only the log has to know does not use up the word of this hour.
    op.report('Small', 'why', false);
    expect([sent.length, log.mock.lastCall]).toEqual([2, ['Small: why']]);
    op.report('Small', 'and why now');
    expect(sent.at(-1)).toBe('⚠️ Small\nand why now');
    log.mockRestore();
  });
  it('greets the operator at the start. If that does not arrive, the log says what to do', async () => {
    const [told, log] = [[] as string[], vi.spyOn(console, 'error').mockImplementation(() => undefined)];
    const quiet = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const op = new Operator(77, async (_id, text) => told.push(text));
    // In order, cut off, and with nobody in its memory.
    for (const [cutOff, people] of [[false, 37], [true, 37], [false, 0]] as const) await op.greet(cutOff, people, 12);
    expect(told).toEqual([expect.stringMatching(/^✅ The bot is running\. It knows 37 people, 12 of them with an account\./), expect.stringMatching(/^⚠️ .*cut off.* 37 people/), expect.stringMatching(/^⚠️ .*knows nobody.*volume is missing/)]);
    expect(quiet.mock.calls.flat()).toEqual(told.splice(0));
    for (const accounts of [1, 0]) await op.greet(false, 1, accounts);
    expect(told.splice(0)).toEqual(['who has an account.', 'who has no account yet.'].map((who) => expect.stringContaining(`It knows one person, ${who}`)));
    expect(log.mock.calls).toEqual([]);
    const lost = Object.assign(new Error("Network request for 'sendMessage' failed!"), { error: { code: 'ECONNRESET', message: 'https://api.telegram.org/bot123:SECRET/sendMessage' } });
    await new Operator(77, () => Promise.reject(lost)).greet(false, 1, 0);
    expect(log.mock.calls).toEqual([["Reports to OPERATOR_CHAT_ID do not arrive (Network request for 'sendMessage' failed! (ECONNRESET)). Open the bot in Telegram and press Start there."]]);
    // Node says it in another place than the Telegram library.
    const [away, plain] = [new TypeError('fetch failed', { cause: Object.assign(new Error('getaddrinfo EAI_AGAIN api.telegram.org'), { code: 'EAI_AGAIN' }) }), new Error('no')];
    // A code that is a mere number tells nobody anything.
    const off = new Error('called off', { cause: new DOMException('off', 'AbortError') });
    expect([away, plain, off, 'only a word', undefined].map(reasonOf)).toEqual(['fetch failed (EAI_AGAIN)', 'no', 'called off', 'only a word', '']);
    await new Operator(undefined, async (_id, text) => told.push(text)).greet(false, 1, 0);
    expect(told).toEqual([]);
    quiet.mockRestore();
    log.mockRestore();
  });
  it('speaks to whoever runs it in the language they have chosen: every word it may say to them is there in Korean, too', async () => {
    const code = readdirSync(new URL('../src/bot', import.meta.url)).filter((f) => f.endsWith('.ts')).map((f) => readFileSync(new URL(`../src/bot/${f}`, import.meta.url), 'utf8')).join('\n');
    const said = [...code.matchAll(/(?:\breport|\blasting|onTrouble(?:\?\.)?|\btrouble|return say|\binsist|pulse\.every)\((?:[\dA-Z_ *]+, )?'((?:[^'\\]|\\.)+)'/g)].map((m) => m[1].replace(/\\'/g, "'"));
    expect(said.length).toBeGreaterThan(25);
    const ends = [...code.matchAll(/(?:(?:\blasting|\bover)\([^\n]*, '([A-Z][^']+)'\)|\binsist\('[^']+', '([^']+)')/g)].map((m) => m[1] ?? m[2]);
    expect(ends).toHaveLength(10);
    for (const what of [...said, 'No answer from the public nodes of BNB Chain for ten minutes', 'There are answers again from Telegram', 'No price for PEPE, FLOKI for ten minutes', ...ends]) {
      const words = inKorean(what, '');
      expect(words, what).toMatch(/^[^\n]*[가-힣]/);
      expect(words, what).not.toMatch(/undefined|[a-z]{3,} [a-z]{3,}/);
    }
    const heard: string[] = [];
    let now = 0;
    const log = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const op = new Operator(77, async (_id, text) => heard.push(text), () => now, () => 'ko');
    op.report('What the bot knows could not be saved', new Error('ENOSPC: no space left on device, write'));
    op.report('No answer from the price list (DexScreener) for ten minutes', 'Alerts, stop lines and orders wait for it.');
    op.over('No answer from the price list (DexScreener) for ten minutes', 'There are answers again from the price list (DexScreener)', 'It was silent for 3 hours. What waited goes out by itself, you need not do anything.');
    op.report('Telegram does not know that the address of the phone screens belongs to this bot, so nobody is signed in there', 'Send /setdomain to @BotFather, choose this bot and send https://bot.example');
    // Something new that nobody has put into Korean yet is told all the same.
    op.report('A new kind of trouble', 'as it came');
    await Promise.resolve();
    expect(heard).toEqual([
      expect.stringMatching(/^⚠️ 봇이 아는 것을 저장하지 못했습니다\n호스트에서 .*\n\(ENOSPC: no space left on device, write\)$/),
      '⚠️ 가격표(DexScreener)에서 10분째 답이 없습니다\n가격 알림과 손절선, 주문이 기다립니다. 하실 일은 없습니다. 끝나면 알려 드립니다.',
      '✅ 가격표(DexScreener)에서 다시 답이 옵니다\n3시간 동안 답이 없었습니다. 밀린 것은 저절로 나갑니다. 하실 일은 없습니다.',
      expect.stringMatching(/\/setdomain.*\nhttps:\/\/bot\.example$/s),
      '⚠️ A new kind of trouble\nas it came',
    ]);
    // Why it ends is told in both languages, each time with what to do.
    for (const [why, sign] of [['/data/store.json holds accounts and is not encrypted, although DATA_KEY is set.', /암호화되어 있지 않습니다/], ['x: DATA_KEY does not open it', /DATA_KEY가 저장할 때 쓴 것과/], ['Nothing can be kept in /data/store.json (DATA_FILE): EACCES', /볼륨이 \/data에/], ['PORT 80 is in use by another program.', /같은 PORT를/], ['x is not a function', /봇 코드의 문제/]] as const) {
      expect(farewell(why)).toMatch(sign);
      expect(farewell(why).endsWith(`at your host.\n${why}`)).toBe(true);
    }
    // The log stays in one language.
    expect(log.mock.calls.flat().join()).not.toMatch(/[가-힣]/);
    log.mockRestore();
    vi.spyOn(console, 'log').mockImplementation(() => undefined);
    for (const [cutOff, people] of [[false, 37], [true, 37], [false, 0]] as const) await op.greet(cutOff, people, 12);
    expect(heard.slice(5)).toEqual([expect.stringMatching(/^✅ 봇이 켜졌습니다\. 아는 사람 37명, 그중 계좌가 있는 사람 12명/), expect.stringMatching(/^⚠️ .*갑자기 꺼졌습니다.*37명/), expect.stringMatching(/^⚠️ .*아는 사람이 없습니다.*볼륨/)]);
    vi.restoreAllMocks();
  });
  it('says what went wrong with a question to the chain in one line, without the question', () => {
    const everybody = Array.from({ length: 50 }, (_, i) => `0x${String(i).padStart(40, 'a')}`).join();
    const http = Object.assign(new Error(`HTTP request failed.\n\nStatus: 429\nRequest body: ${everybody}`), { status: 429 });
    const call = new Error(`HTTP request failed.\n\nRaw Call Arguments: ${everybody}`, { cause: new Error('no word of its own', { cause: http }) });
    expect([http, call].map(reasonOf)).toEqual(['HTTP request failed. (429)', 'HTTP request failed. (429)']);
    // What is said already is not said twice.
    expect(reasonOf(Object.assign(new Error('ENOSPC: no space left on device, write'), { code: 'ENOSPC' }))).toBe('ENOSPC: no space left on device, write');
    // Two that name each other as the cause do not hold it up.
    const [a, b] = [new Error('a') as Error & { cause?: unknown }, new Error('b') as Error & { cause?: unknown }];
    [a.cause, b.cause] = [b, a];
    expect(reasonOf(a)).toBe('a');
  });
  it('tells trouble again after one minute, two, four and so on as long as the word of it does not get through', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    let [now, tries, away] = [0, 0, true];
    const op = new Operator(77, async () => {
      tries += 1;
      if (away) throw new Error('away');
    }, () => now);
    const report = async (at: number) => {
      now = at;
      op.report('Something broke');
      await Promise.resolve();
      await Promise.resolve();
      return tries;
    };
    expect([await report(0), await report(59_000), await report(60_000), await report(179_000)]).toEqual([1, 1, 2, 2]);
    away = false;
    expect([await report(180_000), await report(240_000), await report(180_000 + 3600_000)]).toEqual([3, 3, 4]);
    log.mockRestore();
  });
  it('tells that a trouble is over whenever it has told of it, also when that is the second time within the hour', async () => {
    const quiet = [vi.spyOn(console, 'error'), vi.spyOn(console, 'log')].map((spy) => spy.mockImplementation(() => undefined));
    const told: string[] = [];
    let now = 0;
    const op = new Operator(77, async (_id, text) => told.push(text), () => now);
    // Told, over, told again after an hour, over soon after that. Then once more within the hour: neither is told.
    for (const [begins, ends] of [[0, 10], [65, 67], [80, 95]]) {
      now = begins * 60_000;
      op.report('No answer');
      now = ends * 60_000;
      op.over('No answer', 'Over', `after ${ends} minutes`);
    }
    expect(told.splice(0)).toEqual(['⚠️ No answer', '✅ Over\nafter 10 minutes', '⚠️ No answer', '✅ Over\nafter 67 minutes']);
    // Of Telegram's silence nothing can be told before it is over.
    op.over('No answer from Telegram', 'Over', '', true);
    expect(told.splice(0)).toEqual(['✅ Over']);
    // What goes on for a day is told when it begins and when it is over.
    for (let hour = 0; hour < 24; hour++, now += 3600_000) op.lasting('It is wrong', 'It is ten minutes ahead', 'It is right again');
    for (let i = 0; i < 3; i++) op.lasting('It is wrong', undefined, 'It is right again');
    expect(told.splice(0)).toEqual(['⚠️ It is wrong\nIt is ten minutes ahead', '✅ It is right again']);
    // And when it begins once more on another day.
    now += 24 * 3600_000;
    for (let hour = 0; hour < 3; hour++, now += 3600_000) op.lasting('It is wrong', 'It is an hour ahead', 'It is right again');
    expect(told).toEqual(['⚠️ It is wrong\nIt is an hour ahead']);
    for (const spy of quiet) spy.mockRestore();
  });
  it('speaks both languages to whoever runs it while it does not know theirs: after it has lost its memory', async () => {
    const quiet = [vi.spyOn(console, 'error'), vi.spyOn(console, 'log')].map((spy) => spy.mockImplementation(() => undefined));
    const told: string[] = [];
    const op = new Operator(77, async (_id, text) => told.push(text), Date.now, () => undefined);
    await op.greet(false, 0, 0);
    op.report('Accounts could not be read', 'why');
    op.report('Something new', 'why');
    expect(told).toEqual([expect.stringMatching(/^⚠️ 봇이 켜졌는데 아는 사람이 없습니다\.[^]*\n\n⚠️ The bot is running and knows nobody\./), expect.stringMatching(/^⚠️ 계좌를 읽지 못했습니다\n[^]*\n\nAccounts could not be read\nwhy$/), '⚠️ Something new\nwhy']);
    for (const spy of quiet) spy.mockRestore();
  });
  it('counts accounts and trades without naming anyone', async () => {
    const { engine, press, practising } = setup();
    await practising();
    await press(await engine.onText(1, 'buy 10 pepe'), 'Approve');
    expect(engine.totals()).toEqual({ accounts: 0, trades: 0, practising: 1, practiceTrades: 1 });
  });
});
