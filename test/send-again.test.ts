// "Send it again", pressed after a payment of which nobody knows how it ended. Whatever has become of the
// first one, and however often it is pressed, the money goes out once. The phone's real code, a bot that
// watches the account, and a world in which the line breaks at the worst moment (see storm.ts).
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import type { What } from '../miniapp/src/job.js';
import { units } from '../scripts/walk/anomapay.js';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { textOf, uncover } from '../src/core/html.js';
import { chanceOf } from './chance.js';
import { type Storm, storm } from './storm.js';

const MINUTE = 60_000;
const pay = { kind: 'send' as const, sent: { symbol: 'USDT', amount: 7 }, to: { kind: 'wallet' as const, address: `0x${'1'.repeat(40)}` as const } } satisfies What;
let world: Storm;
beforeAll(() => initSdkNode());
afterEach(() => world.end());

/** An account that a bot watches, with two hidden records of 30 and 60 USDT. From here on no line breaks but where a test says so. */
async function begin() {
  const w = (world = await storm(chanceOf(3), { wild: false }));
  const app = await w.openApp();
  /** Waits for something that takes its time. */
  const through = async (work: Promise<unknown>) => {
    let over = false;
    work.catch(() => undefined).finally(() => (over = true));
    for (let t = 0; !over && t < 10 * MINUTE; t += 1_000) await w.pass(1_000);
  };
  await w.pass(2_000);
  await through(app.me.run(() => app.link.linkBot()));
  for (const amount of [30, 60]) {
    w.fated.push({ line: 'fine', ms: 20_000 });
    w.arrives(amount);
    await through(app.deposit());
    await w.pass(3 * MINUTE);
  }
  const from = w.yeses.length;
  /** The one whose screen offers to send it again, as long as the app shows one. */
  const offered = () => app.me.run(() => {
    const j = app.job.job();
    return j?.what.kind === 'send' && j.end && !j.end.ok && j.end.pending ? j.id : undefined;
  });
  return {
    w, app, through, offered,
    /** Sends, or presses "Send it again" where that is offered. */
    send: (first?: string) => through(app.send('USDT', units(7, 18), pay.to, 7, first)),
    /** How often the money has gone out. */
    times: () => w.yeses.slice(from).filter((y) => y.what.kind === 'send').flatMap((y) => y.requests).filter((r) => r.end === 'completed').length,
    said: () => w.chat.map(({ reply }) => textOf(uncover(reply.text))).join('\n'),
  };
}
type Course = Awaited<ReturnType<typeof begin>>;

/** So long after the first one, what else there is to do before it is pressed. The first one's answer gets lost, and AnomaPay carries it out all the same. */
const COURSES: Array<[what: string, takes: number, before: (c: Course) => Promise<unknown>]> = [
  ['a minute later, while AnomaPay is still at the first one', 5 * MINUTE, ({ w }) => w.pass(MINUTE)],
  ['when its record is listed as used up, and what it has made is not listed yet', 30_000, async ({ w }) => {
    for (let t = 0; t < 180 && w.records.behind !== 'half'; t++) await w.pass(1_000);
    expect(w.records.behind).toBe('half');
  }],
  ['when all of the first one can be read, and the app has not looked since', 30_000, async ({ w }) => {
    for (let t = 0; t < 180 && w.records.behind !== 'half'; t++) await w.pass(1_000);
    for (let t = 0; t < 180 && w.records.behind; t++) await w.pass(1_000);
  }],
  ['after eleven minutes, when its record is not set aside any more', 20 * MINUTE, ({ w }) => w.pass(11 * MINUTE)],
  ['after eleven minutes, when a larger record has come in as well', 20 * MINUTE, async ({ w, app, through }) => {
    await w.pass(MINUTE);
    w.fated.push({ line: 'fine', ms: 20_000 });
    w.arrives(80);
    await through(app.deposit());
    await w.pass(10 * MINUTE);
  }],
];

describe('a payment that is sent again because nobody knows how it ended', { timeout: 120_000 }, () => {
  it.each(COURSES)('goes out once: %s', async (_, ms, before) => {
    const c = await begin();
    c.w.fated.push({ line: 'unheard', ms });
    await c.send();
    const first = c.offered();
    expect(first, 'it is offered').toBeDefined();
    await before(c);
    c.w.fated.push({ line: 'fine', ms: 30_000 });
    await c.send(first);
    // And once more, for good measure, as long as it is offered.
    const still = c.offered();
    if (still) await c.send(still);
    await c.w.pass(60 * MINUTE);
    expect(c.times()).toBe(1);
    expect([c.offered(), c.app.me.run(() => c.app.job.isOpen())]).toEqual([undefined, false]);
    expect(c.w.troubles).toEqual([]);
  });

  it('goes out once however often it is pressed, is not offered after that, and the chat never says that it did not go out', async () => {
    for (const lost of [1, 2]) {
      const c = await begin();
      for (let i = 0; i < lost; i++) c.w.fated.push({ line: 'lost' });
      c.w.fated.push({ line: 'fine', ms: 20_000 });
      await c.send();
      for (let i = 0; i < lost; i++) {
        await c.w.pass(MINUTE);
        await c.send(c.offered());
      }
      await c.w.pass(4 * MINUTE);
      expect([c.times(), c.offered(), c.app.me.run(() => c.app.job.openLike(pay))]).toEqual([1, undefined, undefined]);
      await c.w.pass(60 * MINUTE);
      expect(c.times()).toBe(1);
      expect(c.said()).not.toMatch(/did not go out|No sign of it/);
      if (lost === 1) c.w.end();
    }
  });
});
