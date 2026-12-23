// The gas helper gives real money away, in public, to whoever asks. So what is tested here is
// mostly when it does not.
import type { Hex } from 'viem';
import { describe, expect, it } from 'vitest';
import { GasHelper, type Ways } from '../src/bot/gas.js';
import { APPROVAL_GAS, type DepositState } from '../src/core/chain.js';

const ETHER = 10n ** 18n;
const GWEI = 10n ** 9n;
/** What BNB Chain asks these days. */
const USUAL = GWEI / 20n;
const at = (n: number): Hex => `0xabcdef${n.toString(16).padStart(34, '0')}`;

function played(o: { gasPrice?: bigint; purse?: bigint } = {}) {
  let now = 1_000_000;
  const world = {
    gasPrice: o.gasPrice ?? USUAL,
    purse: o.purse ?? ETHER / 100n,
    places: new Map<string, { money: bigint; gas: bigint; allowance: bigint; sent: number }>(),
    sent: [] as Array<{ to: Hex; wei: bigint; gasPrice: bigint }>,
    /** Payments that were sent but do not stand on the chain yet. */
    open: [] as Array<() => void>,
    holdBack: false,
    fails: false,
    /** Payments go out and never arrive. */
    lost: false,
    /** Nobody can say what the helper has left. */
    blind: false,
    said: [] as string[],
    later: (ms: number) => void (now += ms),
  };
  const place = (owner: Hex) => world.places.get(owner.toLowerCase()) ?? { money: 0n, gas: 0n, allowance: 0n, sent: 0 };
  const ways: Ways = {
    state: async (owner): Promise<DepositState> => {
      const p = place(owner);
      return { tokenBalance: p.money, gasBalance: p.gas, allowance: p.allowance, approvalCost: APPROVAL_GAS * world.gasPrice };
    },
    sentBy: async (owner) => place(owner).sent,
    purse: async () => {
      if (world.blind) throw new Error('no node answers');
      return world.purse;
    },
    send: async (to, wei, gasPrice) => {
      if (world.fails || world.purse < wei) throw new Error('insufficient funds for gas * price + value');
      world.purse -= wei;
      world.sent.push({ to, wei, gasPrice });
      return `0x${world.sent.length}`;
    },
    mined: (hash) =>
      new Promise<void>((ok, no) => {
        if (world.lost) return no(new Error('not there after a minute'));
        const stands = () => {
          const { to, wei } = world.sent[Number(hash) - 1];
          const p = place(to);
          world.places.set(to.toLowerCase(), { ...p, gas: p.gas + wei });
          ok();
        };
        if (world.holdBack) world.open.push(stands);
        else stands();
      }),
  };
  const helper = new GasHelper(ways, (what) => world.said.push(what), () => now);
  /** A deposit address with this much money in it that has never been used. */
  const holding = (n: number, money = 5n * ETHER, more: Partial<{ gas: bigint; allowance: bigint; sent: number }> = {}) => (world.places.set(at(n), { money, gas: 0n, allowance: 0n, sent: 0, ...more }), at(n));
  return { helper, holding, world };
}

describe('the gas helper', () => {
  it('pays the fee of a new deposit address once, with room for a higher price, and at the price it was told', async () => {
    const { helper, holding, world } = played();
    expect(await helper.pay(7, holding(1))).toBe(true);
    expect(world.sent).toEqual([{ to: at(1), wei: 12_000_000_000_000n, gasPrice: USUAL }]);
    // Asked again it says yes, because the money is on its way or there, and pays nothing more.
    expect(await helper.pay(7, at(1))).toBe(true);
    world.later(11 * 60_000);
    expect(await helper.pay(7, at(1))).toBe(true);
    expect([world.sent.length, world.said]).toEqual([1, []]);
    // A trace of BNB that does not reach for the fee is as good as none.
    expect(await helper.pay(7, holding(2, 5n * ETHER, { gas: 1n }))).toBe(true);
    expect(world.sent).toHaveLength(2);
  });

  it('pays the same address a second time only when nothing has arrived after ten minutes', async () => {
    const { helper, holding, world } = played();
    world.lost = true;
    expect(await helper.pay(7, holding(1))).toBe(true);
    world.later(9 * 60_000);
    expect(await helper.pay(7, at(1))).toBe(true);
    expect(world.sent).toHaveLength(1);
    // What was lost keeps nobody else waiting.
    world.lost = false;
    expect(await helper.pay(8, holding(2))).toBe(true);
    world.later(60_000);
    expect(await helper.pay(7, at(1))).toBe(true);
    expect(world.sent.map((s) => s.to)).toEqual([at(1), at(2), at(1)]);
  });

  it('gives nothing to an address that needs nothing, holds nothing, or was used before', async () => {
    const { helper, holding, world } = played();
    const no = [
      holding(1, 0n),
      holding(2, ETHER - 1n),
      holding(3, 5n * ETHER, { allowance: 2n ** 255n }),
      // It was given the fee before and used it for something else.
      holding(4, 5n * ETHER, { sent: 1 }),
      at(5),
    ];
    for (const owner of no) expect(await helper.pay(7, owner), owner).toBe(false);
    expect(await helper.pay(7, holding(6, 5n * ETHER, { gas: ETHER }))).toBe(true);
    expect([world.sent, world.said]).toEqual([[], []]);
  });

  it('knows an address in any letters, and two questions at the same moment for one', async () => {
    const { helper, holding, world } = played();
    world.holdBack = true;
    const mixed = holding(1).replace(/[bdf]/g, (x) => x.toUpperCase()) as Hex;
    expect(mixed).toMatch(/^0xaBcDeF0/);
    expect(await Promise.all([helper.pay(7, at(1)), helper.pay(7, mixed), helper.pay(8, at(1))])).toEqual([true, true, true]);
    expect(world.sent).toHaveLength(1);
  });

  it('has a limit per person, however often they have everything about them erased, and per day for all together', async () => {
    const { helper, holding, world } = played({ purse: ETHER });
    const got = [];
    for (let i = 0; i < 6; i++) got.push(await helper.pay(7, holding(i)));
    expect(got).toEqual([true, true, true, false, false, false]);
    // Somebody else is not held up by that.
    expect(await helper.pay(8, holding(10))).toBe(true);
    // Three a day are one every eight hours.
    world.later(8 * 3600_000 - 1000);
    expect(await helper.pay(7, holding(11))).toBe(false);
    world.later(1000);
    expect([await helper.pay(7, holding(11)), await helper.pay(7, holding(12))]).toEqual([true, false]);

    const many = played({ purse: ETHER });
    let given = 0;
    for (let i = 0; i < 400; i++) if (await many.helper.pay(1000 + i, many.holding(i))) given++;
    expect(given).toBe(166);
    expect(many.world.sent.reduce((sum, s) => sum + s.wei, 0n)).toBeLessThanOrEqual(ETHER / 500n);
    expect(new Set(many.world.said)).toEqual(new Set(['The gas helper has given all it may in one day']));
    many.world.later(86_399_999);
    expect(await many.helper.pay(5, many.holding(999))).toBe(false);
    many.world.later(1);
    expect(await many.helper.pay(5, many.holding(999))).toBe(true);
  });

  it('does not believe a wild price', async () => {
    const { helper, holding, world } = played({ gasPrice: 100n * GWEI });
    expect(await helper.pay(7, holding(1))).toBe(false);
    expect([world.sent, world.said]).toEqual([[], ['The gas helper pays nothing for now']]);
    // Twenty-five times the usual one is the most.
    world.gasPrice = 25n * USUAL;
    expect(await helper.pay(7, holding(2))).toBe(true);
    world.gasPrice += 1n;
    expect(await helper.pay(7, holding(3))).toBe(false);
  });

  it('says when it is empty and when it soon will be, and lets people ask again', async () => {
    const { helper, holding, world } = played({ purse: 12_000_000_000_000n * 11n });
    expect(await helper.pay(1, holding(1))).toBe(true);
    await new Promise((ok) => setTimeout(ok));
    expect(world.said).toEqual(['The gas helper has BNB for no more than ten people']);
    world.said.length = 0;
    world.fails = true;
    expect(await helper.pay(2, holding(2))).toBe(false);
    expect(world.said).toEqual(['The gas helper could not pay a fee']);
    world.fails = false;
    expect(await helper.pay(2, at(2))).toBe(true);
    // What did not go out does not count as given today.
    const poor = played({ purse: 0n });
    for (let i = 0; i < 300; i++) await poor.helper.pay(i, poor.holding(i));
    expect(new Set(poor.world.said)).toEqual(new Set(['The gas helper could not pay a fee']));
    // Plenty left: no word about it.
    const rich = played({ purse: ETHER });
    await rich.helper.pay(1, rich.holding(1));
    await new Promise((ok) => setTimeout(ok));
    // Nor when nobody can say what is left. The payment itself went out.
    rich.world.blind = true;
    expect(await rich.helper.pay(2, rich.holding(2))).toBe(true);
    await new Promise((ok) => setTimeout(ok));
    expect(rich.world.said).toEqual([]);
  });

  it('sends the next payment only when the last one stands on the chain', async () => {
    const { helper, holding, world } = played();
    world.holdBack = true;
    const first = helper.pay(1, holding(1));
    const second = helper.pay(2, holding(2));
    // Whoever asked first hears at once that it is on its way.
    expect(await first).toBe(true);
    await new Promise((ok) => setTimeout(ok, 5));
    expect(world.sent).toHaveLength(1);
    world.open.shift()!();
    expect(await second).toBe(true);
    expect(world.sent.map((s) => s.to)).toEqual([at(1), at(2)]);
  });
});
