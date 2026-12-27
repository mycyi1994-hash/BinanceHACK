// AnomaPay's reading server marks a record as used up, all of it, before it lists what was made in
// the same transaction. For a while an order looks like money that somebody else has sent away.
import { describe, expect, it } from 'vitest';
import { chatOf } from './played-chat.js';

const MINUTE = 60_000;

/** An order that has gone out 40 seconds ago and of which only that can be read. `half`: what the account's past then looks like. */
async function halfRead(said: string) {
  const w = await chatOf();
  const id = await w.order(said);
  w.phone.send(id);
  w.wait(40_000);
  const hash = w.account.trade(...w.phone.trade(id));
  const [, steps] = w.account.look();
  return { w, id, half: steps.map((s) => (s.hash === hash ? { ...s, kind: 'out' as const, paid: { symbol: 'USDT', amount: 1000 }, got: undefined } : s)) };
}

describe('an order of which only the one half can be read yet', () => {
  it('is not taken for money that somebody else has sent away', async () => {
    const { w, id, half } = await halfRead('buy 40 pepe');
    const lacks = [];
    for (const minutes of [1, 2, 6, 2]) lacks.push((w.wait(minutes * MINUTE), w.engine.lacks(7, half)));
    // Not for ever, though: it could be somebody else.
    expect(lacks).toEqual([true, true, true, false]);
    await w.read();
    expect([w.news().join(), w.store.order(id)!.status]).toEqual([expect.stringContaining('Your purchase is done'), 'filled']);
  });

  it('is not taken for a larger one while only the change is missing, however much of the money it was', async () => {
    for (const sum of [40, 600, 990]) {
      const w = await chatOf();
      for (const rule of ['maxPerTrade', 'maxPerDay'] as const) w.engine.setRule(7, rule, null);
      const id = await w.order(`buy ${sum} pepe`);
      w.phone.send(id);
      w.wait(40_000);
      const hash = w.account.trade(...w.phone.trade(id));
      const [, steps] = w.account.look();
      expect(w.engine.lacks(7, steps.map((s) => (s.hash === hash ? { ...s, paid: { symbol: 'USDT', amount: 1000 } } : s))), String(sum)).toBe(true);
      expect(w.engine.lacks(7, steps), String(sum)).toBe(false);
    }
  });

  it('is told as what it was, even after it was taken for a payment', async () => {
    const { w, id, half } = await halfRead('buy 40 pepe');
    w.wait(5 * MINUTE);
    await w.tell(await w.engine.onBalances(7, {}, half));
    expect(w.news().join()).toContain('Did you send this money?');
    await w.read();
    expect([w.news().join(), w.store.order(id)!.status]).toEqual([expect.stringContaining('Your purchase is done'), 'filled']);
    expect(w.store.user(7).trail!.map((s) => s.kind)).toEqual(['in', 'trade']);
  });

  it('stands whole in the history in the end, also when the bot was let in only after it, and nobody is told of it', async () => {
    const { w, half } = await halfRead('buy 40 pepe');
    const { account } = w.store.user(7);
    w.store.remove(7);
    w.engine.see(7, 'en');
    w.wait(5 * MINUTE);
    w.store.update(7, (u) => (u.account = { ...account!, createdAt: w.at() }));
    const [seen, whole] = w.account.look();
    // The other way round it looks like coins that have come in.
    const came = whole.map((s) => (s.kind === 'trade' ? { ...s, kind: 'in' as const, paid: undefined } : s));
    for (const [steps, kinds] of [[half, ['in', 'out']], [whole, ['in', 'trade']], [whole, ['in', 'trade']]] as const) {
      await w.tell(await w.engine.onBalances(7, seen, steps));
      expect(w.store.user(7).trail!.map((s) => s.kind)).toEqual(kinds);
    }
    w.store.update(7, (u) => (u.trail = undefined));
    for (const [steps, kinds] of [[came, ['in', 'in']], [whole, ['in', 'trade']]] as const) {
      await w.tell(await w.engine.onBalances(7, seen, steps));
      expect(w.store.user(7).trail!.map((s) => s.kind)).toEqual(kinds);
    }
    expect(w.news()).toEqual([]);
  });

  it('is not believed either when the phone has already told how it ended', async () => {
    const { w, id, half } = await halfRead('buy 40 pepe');
    const { hash } = half.at(-1)!;
    await w.tell([w.phone.say(id, { state: 'done', hash })].flat());
    expect(w.news().join()).toContain('Your purchase is done');
    // Neither without the coin, nor with the coin and without the change.
    const noChange = w.account.look()[1].map((s) => (s.hash === hash ? { ...s, paid: { symbol: 'USDT', amount: 1000 } } : s));
    expect([half, noChange, w.account.look()[1]].map((steps) => w.engine.lacks(7, steps))).toEqual([true, true, false]);
    w.wait(11 * MINUTE);
    expect([half, noChange].map((steps) => w.engine.lacks(7, steps))).toEqual([false, false]);
  });

  it('is not read into a payment that nobody has announced: that stays a warning', async () => {
    const { w } = await halfRead('buy 40 pepe');
    await w.read();
    w.came();
    w.account.pay('USDT', 500);
    w.wait(121_000);
    expect(w.engine.lacks(7, w.account.look()[1])).toBe(false);
    await w.read();
    expect(w.news().join()).toContain('Did you send this money?');
  });
});
