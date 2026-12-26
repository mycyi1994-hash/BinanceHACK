// Whoever has signed in may send this server anything. Here somebody does: requests of all kinds, with
// parts that are missing, too long, of the wrong kind or somebody else's. The server must have an answer to
// each, must not tell this person anything about another one, nor change anything of theirs, and what it
// keeps has to make sense afterwards.
import { beforeAll, describe, expect, it } from 'vitest';
import type { Reply } from '../src/bot/engine.js';
import { type PhoneRequest, phoneApi } from '../src/bot/phone-api.js';
import type { UserRecord } from '../src/bot/records.js';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { depositAccountFromSeed, keyringFromSeed, newSeed, payAddressOf, viewKeysOf } from '../src/core/account.js';
import { tailOf } from '../src/core/format.js';
import { isRule } from '../src/core/rules.js';
import { type Chance, chanceOf, seeds } from './chance.js';
import { chatOf } from './played-chat.js';
import { refusedBy } from './telegram-rules.js';

beforeAll(() => initSdkNode());

const accountOf = () => {
  const seed = newSeed();
  const keyring = keyringFromSeed(seed);
  return { payAddress: payAddressOf(keyring), depositAddress: depositAccountFromSeed(seed).address, viewKeys: viewKeysOf(keyring) };
};

/** Things that nobody would send who means well. */
const ODD: unknown[] = [
  null, true, false, 0, -1, 1e-30, 1e21, 1.5, '', ' ', '0', 'NaN', '__proto__', 'constructor', [], [[]], {}, { symbol: 'USDT' }, { symbol: 'USDT', amount: -5 }, { symbol: 'PEPE', amount: 1e30 }, { symbol: '<b>', amount: 1 },
  { symbol: '__proto__', amount: 1 }, 'x'.repeat(5_000), ['a', 1, null], `0x${'ab'.repeat(32)}`, `0x${'ab'.repeat(20)}`, '<script>', '\u0000', '가'.repeat(100), { toString: 1 }, { length: -1 },
];

/** A request that could be meant, with some of its parts replaced. `theirs`: names of orders that belong to somebody else. */
function requestOf(c: Chance, path: string, mine: string[], theirs: string[], accounts: Array<ReturnType<typeof accountOf>>): { id: string; body: Record<string, unknown> } {
  const leg = (symbol: string) => ({ symbol, amount: c.pick([1, 10, 250_000]) });
  const account = c.pick(accounts);
  const step = {
    id: c.pick(['a', 'b', 'c', 'try-1']), state: c.pick(['handed', 'going', 'done', 'failed', 'unknown', 'lost']), of: c.pick([tailOf(accounts[0]!.payAddress), tailOf(account.payAddress)]),
    paid: leg('USDT'), got: leg(c.pick(['PEPE', 'TSLAB'])), leaves: 10.05, ago: c.pick([0, 5_000, 1e12]), hash: `0x${'cd'.repeat(32)}`, reason: 'fee-rose', open: c.some(0.5), instead: ['a', 'b'],
  };
  const all: Record<string, unknown> = {
    ...step, ...account, order: c.pick([...mine, ...theirs, 'none']), rules: { maxPerTrade: c.pick([5, 100, null, -1, 'x']), stopLossPct: c.pick([10, 200]), nonsense: 1 }, lang: c.pick(['en', 'ko', 'fr']), covered: c.some(0.5),
    drop: 'x', code: '1234', replace: c.some(0.5), backedUp: c.some(0.5), spend: 10, practice: c.some(0.6), less: c.pick([...mine, ...theirs]), plan: 'p', buy: 'PEPE', sell: 'PEPE', share: c.pick([50, 100, 0, 1e9]), amount: c.pick([1, 10, 1e6]),
    symbol: c.pick(['PEPE', 'USDT', 'TSLAB', 'GONE']), do: c.pick(['on', 'off', 'top', 'skip', 'trade', 'trade', 'send']), side: c.pick(['buy', 'sell', 'both']), weeks: c.pick([1, 5, 6, -1, 0.5]), arrived: c.some(0.5),
  };
  // Of an offer only one kind at a time makes sense.
  if (path.endsWith('/offer') && c.some(0.7)) for (const k of c.pick([['less', 'plan', 'sell'], ['less', 'plan', 'buy'], ['plan', 'buy', 'sell']])) delete all[k];
  for (const k of Object.keys(all)) if (c.some(0.1)) c.some(0.4) ? delete all[k] : (all[k] = c.pick(ODD));
  // As it comes out of a request.
  return { id: c.pick([...mine, ...mine, ...theirs, 'none', '__proto__']), body: JSON.parse(JSON.stringify(all)) as Record<string, unknown> };
}

/** What does not make sense in what the bot keeps about somebody. */
function nonsenseIn(u: UserRecord): string | undefined {
  for (const [name, m] of Object.entries({ real: u, pretend: u.practice })) {
    if (!m) continue;
    if (!(m.cash >= -1e-9 && m.cash < 1e21)) return `${name}: cash ${m.cash}`;
    const bad = m.positions.find((p) => !(p.amount > 0) || !Number.isFinite(p.amount) || !(p.cost >= -1e-9));
    if (bad) return `${name}: ${JSON.stringify(bad)}`;
    if (m.spent.some((s) => !(s.amount >= -1e-9 && s.amount < 1e21))) return `${name}: spent ${JSON.stringify(m.spent)}`;
  }
  const rule = Object.entries(u.rules).find(([name, value]) => !isRule(name, value));
  return rule ? `rule ${JSON.stringify(rule)}` : undefined;
}

describe('whatever somebody sends the server', () => {
  it.each(seeds(8))('there is an answer to it, about nobody else, and nothing else has changed (%i)', { timeout: 60_000 }, async (seed) => {
    const c = chanceOf(seed);
    // Person 7 has an account, some money and orders. Person 8 is the one who sends all of this.
    const w = await chatOf('en', { random: c.next });
    const told: Array<{ to: number; replies: Reply[] }> = [];
    const theirs = [await w.order('buy 10 pepe'), await w.order('buy 5 tesla')];
    const accounts = [accountOf(), accountOf()];
    const api = phoneApi({ engine: w.engine, store: w.store, mode: 'live', tell: (to, replies) => void told.push({ to, replies }), say: async (to, reply) => !!told.push({ to, replies: [reply] }), botName: () => 'AnomaEASYbot', payGas: async (_, address) => address !== w.store.user(7).account!.depositAddress });
    w.engine.see(8, 'en');
    w.engine.onAccount(8, accounts[0]!);
    const seven = () => JSON.stringify([w.store.user(7), theirs.map((id) => w.store.order(id))]);
    const [before, account] = [seven(), w.store.user(7).account!];
    /** What would give person 7 away in an answer to person 8. */
    const secrets = [account.payAddress, account.depositAddress, ...theirs];
    const mine: string[] = [];
    const paths = Object.keys(api);
    const good: Record<string, number> = {};

    for (let i = 0; i < 400; i++) {
      const path = c.pick(paths);
      const { id, body } = requestOf(c, path, mine.length ? mine : ['none'], theirs, accounts);
      const q: PhoneRequest = { userId: 8, body, id, languageTag: c.pick(['en', 'ko-KR', undefined]), zone: c.pick(['Asia/Seoul', 'UTC', undefined]), byLogin: c.some(0.5), signedAgo: c.pick([0, 1_000, 5 * 3600_000]) };
      const what = `${path} ${id} ${JSON.stringify(body).slice(0, 900)}`;
      let answer: Awaited<ReturnType<(typeof api)[string]>>;
      try {
        answer = await api[path]!(q);
      } catch (e) {
        throw new Error(`${what}\n${String((e as Error).stack)}`);
      }
      const [status, data] = answer;
      expect([200, 400, 401, 404, 409, 429, 503], what).toContain(status);
      good[path] = (good[path] ?? 0) + Number(status === 200);
      const said = JSON.stringify([data, told]);
      // What this person has sent themselves may come back to them.
      for (const secret of secrets) if (!JSON.stringify([id, body]).includes(secret)) expect(said, `${secret} in the answer to ${what}`).not.toContain(secret);
      expect(told.every(({ to }) => to === 8), what).toBe(true);
      for (const r of told.flatMap(({ replies }) => replies)) expect(refusedBy(r), `${what}\n${r.text}`).toBeUndefined();
      told.length = 0;
      expect(seven(), `person 7 after ${what}`).toBe(before);
      expect(nonsenseIn(w.store.user(8)), what).toBeUndefined();
      const made = status === 200 && path === 'POST /api/offer' ? (data as { id: string }).id : undefined;
      if (made) mine.push(made);
      if (c.some(0.1)) w.wait(c.pick([1_000, 60_000, 3600_000]));
      if (c.some(0.03)) {
        const order = await w.engine.onText(8, c.pick(['buy 10 pepe', 'sell half pepe', 'practice', 'leave practice']));
        const found = order.flatMap((r) => (r.buttons ?? []).flat()).map((b) => /[?&]order=([\w-]+)/.exec(b.webApp ?? '')?.[1]).find(Boolean);
        if (found) mine.push(found);
      }
    }
    // Among all of that there was something of nearly every kind that made sense.
    expect(Object.values(good).filter((n) => n > 0).length, JSON.stringify(good)).toBeGreaterThan(9);
  });
});
