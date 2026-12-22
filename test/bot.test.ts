import { describe, expect, it } from 'vitest';
import { Engine, type Reply } from '../src/bot/engine.js';
import { Sealer, Store } from '../src/bot/store.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { parseIntent } from '../src/core/orders.js';
import { PracticePrices } from '../src/core/prices.js';
import { applyFill, checkBuy, DEFAULT_RULES, stopHits } from '../src/core/rules.js';
import { signInitData, verifyInitData } from '../src/core/telegram-auth.js';

const chain = chainOf(SNAPSHOT);

describe('reading what the user typed', () => {
  const p = (t: string) => parseIntent(chain, t);
  it('understands buys', () => {
    expect(p('페페 30달러어치 사')).toMatchObject({ kind: 'buy', spend: '30', token: { symbol: 'PEPE' } });
    expect(p('PEPE를 12.5 usdt 매수')).toMatchObject({ kind: 'buy', spend: '12.5', token: { symbol: 'PEPE' } });
    expect(p('buy $50 tesla')).toMatchObject({ kind: 'buy', spend: '50', token: { symbol: 'TSLAB' } });
    expect(p('哈基米 20불 사줘')).toMatchObject({ kind: 'buy', spend: '20', token: { symbol: '哈基米' } });
    expect(p('usd1 30달러어치 사')).toMatchObject({ kind: 'buy', spend: '30', token: { symbol: 'USD1' } });
    expect(p('0x25d887ce7a35172c62febfd67a1856f20faebb00 40달러 사')).toMatchObject({ kind: 'buy', spend: '40', token: { symbol: 'PEPE' } });
  });
  it('reads "1,000" as one thousand, and never turns a comma into a different amount', () => {
    expect(p('페페 1,000달러어치 사')).toMatchObject({ kind: 'buy', spend: '1000', token: { symbol: 'PEPE' } });
    expect(p('buy $1,250.5 pepe')).toMatchObject({ kind: 'buy', spend: '1250.5' });
    expect(p('페페, 30달러어치 사')).toMatchObject({ kind: 'buy', spend: '30' });
    expect(p('페페 2,5달러어치 사')).toMatchObject({ kind: 'unknown', reason: 'no-amount' });
    expect(p('페페 1,00달러 사')).toMatchObject({ kind: 'unknown', reason: 'no-amount' });
  });
  it('understands sells', () => {
    expect(p('페페 전부 팔아')).toMatchObject({ kind: 'sell', fraction: 1, token: { symbol: 'PEPE' } });
    expect(p('플로키 절반 팔아줘')).toMatchObject({ kind: 'sell', fraction: 0.5, token: { symbol: 'FLOKI' } });
    expect(p('sell 30% pepe')).toMatchObject({ kind: 'sell', fraction: 0.3 });
  });
  it('asks again instead of guessing', () => {
    expect(p('도지코인 30달러 사')).toMatchObject({ kind: 'unknown', reason: 'no-token' });
    expect(p('페페 사')).toMatchObject({ kind: 'unknown', reason: 'no-amount' });
    expect(p('페페 팔아')).toMatchObject({ kind: 'unknown', reason: 'no-amount' });
    expect(p('usdt 30달러 사')).toMatchObject({ kind: 'unknown', reason: 'cash-token' });
    expect(p('안녕')).toMatchObject({ kind: 'unknown', reason: 'unclear' });
  });
  it('knows the simple words', () => {
    expect(p('잔고').kind).toBe('balance');
    expect(p('입금').kind).toBe('deposit');
    expect(p('규칙').kind).toBe('rules');
    expect(p('목록').kind).toBe('tokens');
  });
});

describe('the user\'s own limits', () => {
  it('refuses buys over the per-trade limit, the daily limit or the balance', () => {
    expect(checkBuy(DEFAULT_RULES, 30, 0, 100)).toEqual({ ok: true });
    expect(checkBuy(DEFAULT_RULES, 150, 0, 500)).toMatchObject({ ok: false, rule: 'maxPerTrade' });
    expect(checkBuy(DEFAULT_RULES, 80, 250, 500)).toMatchObject({ ok: false, rule: 'maxPerDay' });
    expect(checkBuy(DEFAULT_RULES, 80, 0, 50)).toMatchObject({ ok: false, rule: 'balance' });
  });
  it('tracks cost through buys and partial sells, and finds stop hits once', () => {
    let pos = applyFill([], { side: 'buy', symbol: 'PEPE', amount: 1000, cash: 30 });
    pos = applyFill(pos, { side: 'buy', symbol: 'PEPE', amount: 1000, cash: 50 });
    expect(pos).toEqual([{ symbol: 'PEPE', amount: 2000, cost: 80, alerted: false }]);
    pos = applyFill(pos, { side: 'sell', symbol: 'PEPE', amount: 500, cash: 25 });
    expect(pos[0]).toMatchObject({ amount: 1500, cost: 60 });
    expect(stopHits(DEFAULT_RULES, pos, () => 0.037)).toEqual([]); // -7.5%
    expect(stopHits(DEFAULT_RULES, pos, () => 0.035)[0]).toMatchObject({ symbol: 'PEPE' }); // -12.5%
    expect(stopHits(DEFAULT_RULES, [{ ...pos[0], alerted: true }], () => 0.035)).toEqual([]);
    expect(applyFill(pos, { side: 'sell', symbol: 'PEPE', amount: 1500, cash: 50 })).toEqual([]);
  });
});

describe('telegram mini app sign-in data', () => {
  const token = '123456:TEST-TOKEN';
  it('accepts data signed with the bot token and rejects anything else', () => {
    const data = signInitData({ id: 42, first_name: 'A' }, token);
    expect(verifyInitData(data, token)).toMatchObject({ ok: true, user: { id: 42 } });
    expect(verifyInitData(data, 'other:TOKEN')).toMatchObject({ ok: false, reason: 'bad-signature' });
    expect(verifyInitData(data.replace('%22id%22%3A42', '%22id%22%3A43'), token)).toMatchObject({ ok: false, reason: 'bad-signature' });
    expect(verifyInitData(signInitData({ id: 42 }, token, 1_000_000), token)).toMatchObject({ ok: false, reason: 'expired' });
    expect(verifyInitData('user=x', token)).toMatchObject({ ok: false, reason: 'malformed' });
  });
});

describe('a whole conversation in practice mode', () => {
  const setup = () => {
    let now = Date.UTC(2026, 11, 22, 3, 0, 0);
    const prices = new PracticePrices();
    const store = new Store();
    const engine = new Engine({ store, sealer: new Sealer(), chain, prices, mode: 'practice', now: () => now });
    const press = (replies: Reply[], label: string) => {
      const b = replies.flatMap((r) => r.buttons ?? []).flat().find((x) => x.text.startsWith(label));
      if (!b?.data) throw new Error(`no button "${label}"`);
      return engine.onButton(1, b.data);
    };
    return { engine, store, prices, press, tick: (ms: number) => (now += ms) };
  };

  it('start → account → deposit → buy → balance → stop alert → sell', async () => {
    const { engine, store, prices, press } = setup();
    let r = await engine.onStart(1);
    expect(r[0].text).toContain('연습 모드');
    r = await press(r, '계좌 만들기');
    expect(r[0].text).toContain('연습 계좌가 만들어졌습니다');
    r = await press(r, '입금');
    r = await press(r, '연습용 100 USDT 받기');
    expect(store.user(1).cash).toBe(100);

    r = await engine.onText(1, '페페 30달러어치 사');
    expect(r[0].text).toContain('주문 확인');
    expect(r[0].text).toContain('쓸 돈: 30 USDT');
    expect(store.user(1).cash).toBe(100); // nothing happens before approval
    r = await press(r, '승인');
    expect(r[0].text).toContain('샀습니다');
    expect(store.user(1).cash).toBe(70);
    expect(store.user(1).positions[0]).toMatchObject({ symbol: 'PEPE', cost: 30 });

    r = await engine.onText(1, '잔고');
    expect(r[0].text).toContain('합계 100 USDT');

    expect(await engine.checkStops()).toEqual([]);
    prices.set('PEPE', 0.0000094 * 0.88); // price falls 12%
    const alerts = await engine.checkStops();
    expect(alerts).toHaveLength(1);
    expect(alerts[0].reply.text).toContain('12% 내렸습니다');
    expect(store.user(1).positions[0].amount).toBeGreaterThan(0); // the bot did not sell by itself
    expect(await engine.checkStops()).toEqual([]); // and does not nag

    r = await press([alerts[0].reply], '전부 팔기');
    expect(r[0].text).toContain('팔 것: PEPE');
    r = await press(r, '승인');
    expect(r[0].text).toContain('팔았습니다');
    expect(store.user(1).positions).toEqual([]);
    expect(store.user(1).cash).toBeCloseTo(96.4, 5);
  });

  it('refuses orders over the limits, and an approved order cannot be used twice or late', async () => {
    const { engine, store, press, tick } = setup();
    await press(await engine.onStart(1), '계좌 만들기');
    await engine.onButton(1, 'dep:practice');
    await engine.onButton(1, 'dep:practice');

    let r = await engine.onText(1, '테슬라 150달러어치 사');
    expect(r[0].text).toContain('한 번에 100 USDT까지만');
    expect(r[0].text).toContain('주문을 넣지 않았습니다');

    r = await engine.onButton(1, 'set:maxPerTrade:30');
    expect(store.user(1).rules.maxPerTrade).toBe(30);
    r = await engine.onText(1, '테슬라 50달러어치 사');
    expect(r[0].text).toContain('한 번에 30 USDT까지만');

    r = await engine.onText(1, '테슬라 30달러어치 사');
    const first = r;
    r = await press(first, '승인');
    expect(r[0].text).toContain('샀습니다');
    r = await press(first, '승인');
    expect(r[0].text).toContain('이미 처리된 주문');

    r = await engine.onText(1, '페페 20달러어치 사');
    tick(61_000);
    r = await press(r, '승인');
    expect(r[0].text).toContain('60초가 지나');
    expect(store.user(1).cash).toBe(170);

    r = await engine.onText(1, '페페 20달러어치 사');
    r = await press(r, '취소');
    expect(r[0].text).toContain('취소했습니다');
    expect(store.user(1).cash).toBe(170);
  });

  it('keeps one user from touching another user\'s order', async () => {
    const { engine, store, press } = setup();
    await press(await engine.onStart(1), '계좌 만들기');
    await engine.onButton(1, 'dep:practice');
    const offer = await engine.onText(1, '페페 30달러어치 사');
    const data = offer[0].buttons![0][0].data!;
    await engine.onButton(2, 'acct:practice');
    const r = await engine.onButton(2, data);
    expect(r[0].text).toContain('찾지 못했습니다');
    expect(store.user(1).cash).toBe(100);
  });
});
