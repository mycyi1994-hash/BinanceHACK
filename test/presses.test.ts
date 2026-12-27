// The buttons under the bot's messages: what they send back, and that all of it is understood again. The left side of
// the table is what stands in people's chats. It may grow, and nothing on it may ever change.
import { describe, expect, it } from 'vitest';
import { sameAgain } from '../src/bot/ordering.js';
import { type Press, below, inPercent, press, readPress } from '../src/bot/presses.js';
import type { UserRecord } from '../src/bot/records.js';
import { SNAPSHOT, chainOf, isCoinName } from '../src/core/config.js';
import type { PlanTime } from '../src/core/schedule.js';
import { chatOf } from './played-chat.js';

const nine: PlanTime = { every: 'day', hour: 9, minute: 0 };
const monday: PlanTime = { every: 'week', weekday: 1, hour: 20, minute: 5 };
const month: PlanTime = { every: 'month', monthday: 15, hour: 9, minute: 30 };

const TABLE: Array<[string, Press, (string | undefined)?]> = [
  ['menu', { kind: 'menu' }, press.menu],
  ['more', { kind: 'more' }, press.more],
  ['help', { kind: 'help' }, press.help],
  ['tokens', { kind: 'tokens' }, press.tokens],
  ['bal', { kind: 'balance' }, press.balance],
  ['eye', { kind: 'eye' }, press.eye],
  ['search', { kind: 'search' }, press.search],
  ['unwait', { kind: 'stopWaiting' }, press.stopWaiting],
  ['dep', { kind: 'deposit' }, press.deposit],
  ['wd', { kind: 'withdraw' }, press.withdraw],
  ['alerts', { kind: 'alerts' }, press.alerts],
  ['plans', { kind: 'plans' }, press.plans],
  ['rules', { kind: 'rules' }, press.rules],
  ['drop', { kind: 'drop' }, press.drop],
  ['wasme', { kind: 'wasMe' }, press.wasMe],
  ['notme', { kind: 'notMe' }, press.notMe],
  ['lang:ko', { kind: 'language', lang: 'ko' }, press.language('ko')],
  ['lang:en', { kind: 'language', lang: 'en' }, press.language('en')],
  ['practice:on', { kind: 'practice', what: 'on' }, press.practice('on')],
  ['practice:off', { kind: 'practice', what: 'off' }, press.practice('off')],
  ['practice:top', { kind: 'practice', what: 'top' }, press.practice('top')],
  ['ask', { kind: 'questions' }, press.questions()],
  ['ask:cost', { kind: 'questions', topic: 'cost' }, press.questions('cost')],
  ['forget', { kind: 'forget', sure: false }, press.forget()],
  ['forget:yes', { kind: 'forget', sure: true }, press.forget(true)],
  ['claude:on', { kind: 'claude', wish: 'on' }, press.claude('on')],
  ['claude:off', { kind: 'claude', wish: 'off' }, press.claude('off')],
  ['claude:now', { kind: 'claude', wish: 'now' }, press.claude('now')],
  ['pick:buy', { kind: 'pick', purpose: 'buy' }, press.pick('buy')],
  ['pick:alert', { kind: 'pick', purpose: 'alert' }, press.pick('alert')],
  ['pick:plan', { kind: 'pick', purpose: 'plan' }, press.pick('plan')],
  ['pick:buy:stock', { kind: 'pick', purpose: 'buy', shelf: 'stock' }, press.pick('buy', { shelf: 'stock' })],
  ['pick:buy::10:', { kind: 'pick', purpose: 'buy', spend: '10' }, press.pick('buy', { spend: '10' })],
  ['pick:plan:meme:10:w1-2005', { kind: 'pick', purpose: 'plan', shelf: 'meme', spend: '10', time: monday }, press.pick('plan', { shelf: 'meme', spend: '10', time: monday })],
  ['pick:plan:::d-0900', { kind: 'pick', purpose: 'plan', time: nine }, press.pick('plan', { time: nine })],
  ['alert:c:PEPE', { kind: 'alertFor', symbol: 'PEPE' }, press.alertFor('PEPE')],
  ['alert:p:PEPE:-10', { kind: 'alertBy', symbol: 'PEPE', pct: -10 }, press.alertBy('PEPE', -10)],
  ['alert:x:PEPE:0.0000031', { kind: 'alertAt', symbol: 'PEPE', price: 0.0000031 }, press.alertAt('PEPE', 0.0000031).replace('3.1e-6', '0.0000031')],
  ['alert:x:PEPE:5:b10', { kind: 'alertAt', symbol: 'PEPE', price: 5, then: { side: 'buy', amount: 10 } }, press.alertAt('PEPE', 5, { side: 'buy', amount: 10 })],
  ['alert:x:PEPE:5:s50', { kind: 'alertAt', symbol: 'PEPE', price: 5, then: { side: 'sell', share: 50 } }, press.alertAt('PEPE', 5, { side: 'sell', share: 50 })],
  ['alert:x:PEPE:5:s', { kind: 'alertAt', symbol: 'PEPE', price: 5, then: { side: 'sell' } }, press.alertAt('PEPE', 5, { side: 'sell' })],
  ['alert:del:k3x9', { kind: 'dropAlert', id: 'k3x9' }, press.dropAlert('k3x9')],
  ['buy', { kind: 'buy' }, press.buy()],
  ['buy:c:TSLAB', { kind: 'buy', symbol: 'TSLAB' }, press.buy('TSLAB')],
  ['buy:a:PEPE:12.5:p', { kind: 'buyFor', symbol: 'PEPE', spend: '12.5', practice: true }, press.buyFor('PEPE', 12.5, true)],
  ['buy:a:PEPE:10:r', { kind: 'buyFor', symbol: 'PEPE', spend: '10', practice: false }, press.buyFor('PEPE', '10', false)],
  ['sell', { kind: 'sell' }, press.sell()],
  ['sell:c:PEPE', { kind: 'sell', symbol: 'PEPE' }, press.sell('PEPE')],
  ['sell:f:PEPE:50:r', { kind: 'sellShare', symbol: 'PEPE', share: 50, practice: false }, press.sellShare('PEPE', 50, false)],
  ['keep:PEPE', { kind: 'keep', symbol: 'PEPE' }, press.keep('PEPE')],
  ['plan:s:PEPE:10:m15-0930:p', { kind: 'planFor', symbol: 'PEPE', spend: '10', time: month, practice: true }, press.planFor('PEPE', true, { spend: '10', time: month })],
  ['plan:s:PEPE:::r', { kind: 'planFor', symbol: 'PEPE', practice: false }, press.planFor('PEPE', false)],
  ['plan:go:k3x9', { kind: 'planNow', id: 'k3x9' }, press.planNow('k3x9')],
  ['plan:skip:k3x9', { kind: 'skipPlan', id: 'k3x9' }, press.skipPlan('k3x9')],
  ['plan:del:k3x9', { kind: 'dropPlan', id: 'k3x9' }, press.dropPlan('k3x9')],
  ['plan:del:k3x9:x', { kind: 'stopPlan', id: 'k3x9' }, press.stopPlan('k3x9')],
  ['want', { kind: 'want' }, press.want()],
  ['want:WIF', { kind: 'want', word: 'WIF' }, press.want('WIF')],
  ['wait', { kind: 'wait' }, press.wait()],
  ['wait:k3x9', { kind: 'wait', order: 'k3x9' }, press.wait('k3x9')],
  ['wait:on', { kind: 'waitOn' }, press.waitOn],
  ['skip', { kind: 'othersJoin' }, press.othersJoin()],
  ['skip:k3x9', { kind: 'othersJoin', order: 'k3x9' }, press.othersJoin('k3x9')],
  ['rule:maxPerDay', { kind: 'rule', rule: 'maxPerDay' }, press.rule('maxPerDay')],
  ['set:stopLossPct:15', { kind: 'setRule', rule: 'stopLossPct', to: 15 }, press.setRule('stopLossPct', 15)],
  ['set:maxPerTrade:off', { kind: 'setRule', rule: 'maxPerTrade', to: null }, press.setRule('maxPerTrade', null)],
  ['cover:on', { kind: 'cover', on: true }, press.cover(true)],
  ['cover:off', { kind: 'cover', on: false }, press.cover(false)],
  ['ok:k3x9', { kind: 'approve', order: 'k3x9' }, press.approve('k3x9')],
  ['no:k3x9', { kind: 'cancel', order: 'k3x9' }, press.cancel('k3x9')],
  ['less:k3x9', { kind: 'less', order: 'k3x9' }, press.less('k3x9')],
  ['less:k3x9:2', { kind: 'less', order: 'k3x9', sum: '2' }, press.less('k3x9', 2)],
  // Written differently once, and still in chats: the list of coins with nothing chosen, and with an end that says nothing.
  ['pick:buy:', { kind: 'pick', purpose: 'buy' }],
  ['pick:plan::10:', { kind: 'pick', purpose: 'plan', spend: '10' }],
];

describe('what a button sends back', () => {
  it('is understood, stays as it is, and may stand below its message', () => {
    for (const [data, means, made] of TABLE) {
      expect(readPress(data), data).toEqual(means);
      expect(readPress(below(data)), `+${data}`).toEqual(means);
      if (made !== undefined) expect(made).toBe(data);
    }
    // Every button that there is stands in the table.
    const all = Object.values(press).filter((x) => typeof x !== 'string').length + new Set(Object.values(press).filter((x) => typeof x === 'string')).size;
    expect(all).toBe(46);
    expect(new Set(TABLE.map(([, means]) => means.kind)).size).toBe(all);
  });

  it('fits into the 64 bytes that Telegram takes, for the longest name of a coin', () => {
    // Eight Korean letters take 24 bytes, and one more is no name of a coin any more.
    const longest = '가'.repeat(8);
    expect([longest, `${longest}가`, 'X'.repeat(16), 'X'.repeat(17), ...chainOf(SNAPSHOT).tokens.map((t) => t.symbol)].filter((s) => !isCoinName(s))).toEqual([`${longest}가`, 'X'.repeat(17)]);
    for (const data of [press.planFor(longest, true, { spend: '1000000.123456', time: month }), press.pick('plan', { shelf: 'stock', spend: '1000000.123456', time: month }), press.alertAt(longest, 0.000001234567890123, { side: 'buy', amount: 1000000.123456 }), press.sellShare(longest, 33.3333, true)])
      expect(Buffer.byteLength(data), data).toBeLessThanOrEqual(64);
  });

  it('sells the smallest share of a holding, too: of nothing no button can speak', () => {
    const shares = [1, 1 / 3, 0.25, 1e-7, 1e-15].map((share) => readPress(press.sellShare('PEPE', inPercent(share), false)));
    expect(shares.map((p) => p?.kind === 'sellShare' && p.share)).toEqual([100, 33.3333, 25, 0.0001, 0.0001]);
    // Five coins were to be sold, and then a billion came in: the button below still means this order.
    const u = { positions: [{ symbol: 'PEPE', amount: 1e9, cost: 1 }] } as unknown as UserRecord;
    expect(readPress(sameAgain(u, { side: 'sell', symbol: 'PEPE', sellAmount: '5' }))).toEqual({ kind: 'sellShare', symbol: 'PEPE', share: 0.0001, practice: false });
  });

  it('can carry any time that a scheduled buy may have', () => {
    const at = { hour: 9, minute: 5 };
    const times: PlanTime[] = [{ every: 'day', ...at }, ...[0, 3, 6].map((weekday): PlanTime => ({ every: 'week', weekday, ...at })), ...[1, 15, 28].map((monthday): PlanTime => ({ every: 'month', monthday, ...at }))];
    const codes = times.map((time) => press.planFor('PEPE', true, { spend: '10', time }));
    expect(codes.map((data) => data.split(':')[4])).toEqual(['d-0905', 'w0-0905', 'w3-0905', 'w6-0905', 'm1-0905', 'm15-0905', 'm28-0905']);
    expect(codes.map((data) => readPress(data))).toEqual(times.map((time) => ({ kind: 'planFor', symbol: 'PEPE', spend: '10', time, practice: true })));
  });

  it('means nothing when it is not from this bot, whatever it is', () => {
    const none = ['', ':', '+', 'x', 'constructor', '__proto__', 'toString:c:PEPE', 'buy:a:PEPE:10', 'buy:a:PEPE:-1:p', 'buy:a:PEPE:Infinity:p', 'buy:a:PEPE:1e999:r', 'buy:a::10:p', 'buy:z:PEPE', 'sell:f:PEPE:50', 'sell:f:PEPE::r', 'pick', 'pick:sell', 'alert', 'alert:c:', 'alert:p:PEPE:0', 'alert:p:PEPE:x', 'alert:x:PEPE:-5', 'plan', 'plan:s:PEPE:10:d-0900', 'plan:s:PEPE:10:d-0900:x', 'plan:x:k3x9', 'keep', 'rule', 'rule:constructor', 'rule:maxPerYear', 'set:maxPerTrade', 'set:maxPerTrade:x', 'set:maxPerTrade:-5', 'set:toString:5', 'ok', 'no:', 'less'];
    for (const data of none) expect(readPress(data), data).toBeUndefined();
    // No button of the bot says any of these times.
    for (const code of ['', 'd', 'd-9', 'd0-0900', 'w-0900', 'w7-0900', 'm0-0900', 'm29-0900', 'd-2400', 'd-0960']) expect(readPress(`plan:s:PEPE:10:${code}:p`), code).toEqual({ kind: 'planFor', symbol: 'PEPE', spend: '10', practice: true });
  });

  it('sells a share of what there is, and none that is hardly any or more than all', async () => {
    const { press: pressed } = await chatOf('en');
    await pressed('practice:on');
    await pressed(press.buyFor('PEPE', 10, true)).then(([card]) => pressed(press.approve(card.card!)));
    for (const share of [0.001, 100.01, 5000]) expect((await pressed(press.sellShare('PEPE', share, true)))[0].card, String(share)).toBeUndefined();
    for (const share of [0.02, 50, 100]) expect((await pressed(press.sellShare('PEPE', share, true)))[0].text, String(share)).toMatch(/Sell/);
  });

  it('for a coin that is not traded any more says so, for every button that names one', async () => {
    const { chain, press: pressed } = await chatOf('ko');
    await pressed('practice:on');
    for (const t of chain.tokens) if (t.symbol === 'PEPE') Object.assign(t, { swapProviders: [] });
    for (const [data, means] of TABLE) {
      if (!('symbol' in means) || means.symbol !== 'PEPE') continue;
      const [reply] = await pressed(data);
      expect(reply.text, data).toMatch(/PEPE: .*거래할 수 없습니다/);
    }
  });
});
