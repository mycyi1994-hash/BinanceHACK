// What the bot keeps on its disk: that it is there again after a start, that nobody else can read it
// or slip something in, and that it is gone, also from older copies, when a person wants that.
import { createCipheriv, randomBytes, scryptSync } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, readlinkSync, renameSync, rmSync, statSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { Engine, type Reply } from '../src/bot/engine.js';
import type { Order } from '../src/bot/records.js';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { Sealer, Store, dataIn } from '../src/bot/store.js';
import { depositAccountFromSeed, keyringFromSeed, newSeed, payAddressOf, viewKeysOf } from '../src/core/account.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { MadeUpPrices } from '../src/core/prices.js';
import { chanceOf, seeds } from './chance.js';

const chain = chainOf(SNAPSHOT);
const text = (r: Reply[]) => r.map((x) => x.text).join('\n---\n');
const folders: string[] = [];
const newFile = () => {
  const dir = mkdtempSync(join(tmpdir(), 'store-'));
  folders.push(dir);
  return join(dir, 'store.json');
};
/** Everything that lies next to the data file, and all that can be read in it. */
const nextTo = (file: string) => readdirSync(dirname(file)).sort();
const allOf = (file: string) => nextTo(file).map((f) => readFileSync(join(dirname(file), f), 'utf8')).join();
const PHRASE = 'a phrase of twenty characters';
const key = new Sealer(PHRASE);

beforeAll(() => initSdkNode());
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});
afterAll(() => folders.forEach((d) => rmSync(d, { recursive: true, force: true })));

/** The bot writes less often to a slow disk. How slow this machine's is must not decide a test, so the test says how long writing takes. */
const writingTakes = (ms: number) => {
  let clock = 0;
  vi.spyOn(performance, 'now').mockImplementation(() => (clock += ms));
};

/** A file in which this person is known, in this language. */
const saved = (file: string, sealer?: Sealer, id = 77001) => {
  const store = new Store(file, sealer);
  store.meet(id);
  store.update(id, (u) => (u.lang = 'ko'));
  store.flush();
  return store;
};

describe('what lies on the disk', () => {
  it('is there again after a start, and for this program only', () => {
    const file = join(dirname(newFile()), 'deep', 'store.json');
    saved(file);
    expect(statSync(file).mode & 0o777).toBe(0o600);
    const again = new Store(file);
    expect([again.user(77001).lang, again.notice]).toEqual(['ko', undefined]);
  });

  it('knows a person from the first moment, before anything else about them has changed', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    writingTakes(5);
    const file = newFile();
    new Store(file).meet(77001);
    await vi.advanceTimersByTimeAsync(1_000);
    expect(new Store(file).has(77001)).toBe(true);
  });

  it('gets every kind of change, one at a time: whatever is changed has to be there after the next start', () => {
    vi.useFakeTimers({ now: Date.UTC(2026, 11, 22) });
    const file = newFile();
    const store = new Store(file, key);
    const order = (id: string, createdAt = Date.now()): Order => ({ id, userId: 7, side: 'buy', symbol: 'PEPE', sellAmount: '5', expected: '1', status: 'pending', createdAt, expiresAt: createdAt + 1 });
    const read = () => dataIn(file, key).data;
    const changes: Array<[string, () => void, () => unknown, unknown]> = [
      ['a person', () => store.meet(7), () => '7' in read().users, true],
      ['something about them', () => store.update(7, (u) => (u.cash = 5)), () => read().users[7]?.cash, 5],
      ['an order', () => store.putOrder(order('one')), () => read().orders['one']?.status, 'pending'],
      ['what became of it', () => store.updateOrder('one', (o) => (o.status = 'cancelled')), () => read().orders['one']?.status, 'cancelled'],
      ['AnomaPay’s settings', () => store.keepSettings({ at: 1, chain }), () => (read().settings as { at?: number } | undefined)?.at, 1],
      ['how many trades there were', () => (store.count('trades'), store.stamp()), () => read().counts?.trades, 1],
      ['old orders that go', () => store.dropOldOrders(Date.now() + 8 * 86_400_000), () => read().orders['one'], undefined],
    ];
    for (const [what, change, look, there] of changes) {
      expect(look(), what).not.toEqual(there);
      change();
      vi.advanceTimersByTime(300);
      expect(look(), what).toEqual(there);
    }
    // All of these stand behind the whole, each in a line of its own. Of somebody who goes, no line is left.
    expect(readFileSync(file, 'utf8').split('\n')).toHaveLength(1 + changes.length);
    store.remove(7);
    expect([readFileSync(file, 'utf8').split('\n').length, read().users]).toEqual([1, {}]);
    expect(store.updateOrder('nobody’s', () => expect.unreachable())).toBeUndefined();
  });

  // Every file that stays open is one less that can be opened, until the bot can open none at all.
  it.runIf(existsSync('/proc/self/fd'))('is closed each time that it was written', () => {
    const file = newFile();
    const store = new Store(file);
    for (let id = 1; id <= 5; id++) (store.meet(id), store.flush());
    const open = readdirSync('/proc/self/fd').filter((n) => {
      try {
        return readlinkSync(`/proc/self/fd/${n}`).startsWith(file);
      } catch {
        return false;
      }
    });
    expect([existsSync(file), open]).toEqual([true, []]);
  });

  it('does not keep the program running, and is not written twice for one change', () => {
    const file = newFile();
    const store = new Store(file);
    const holding = () => process.getActiveResourcesInfo().filter((r) => r === 'Timeout').length;
    const before = holding();
    store.meet(77001);
    expect(holding()).toBe(before);
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const other = new Store(newFile());
    other.meet(77001);
    expect(vi.getTimerCount()).toBe(1);
    other.flush();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('is encrypted as a whole once there is a key, also what was written without', () => {
    const file = newFile();
    saved(file);
    expect(readFileSync(file, 'utf8')).toContain('77001');
    new Store(file, key);
    for (const f of [file, `${file}.bak`]) expect(Buffer.from(readFileSync(f, 'utf8'), 'base64').toString('latin1') + readFileSync(f, 'utf8')).not.toMatch(/77001|users/);
    expect(new Store(file, new Sealer(PHRASE)).user(77001).lang).toBe('ko');
  });

  it.each([['with a key', key], ['without one', undefined]])('may have grown to twenty megabytes, %s', (_, sealer) => {
    const file = newFile();
    const store = saved(file, sealer);
    store.update(77001, (u) => (u.trail = Array.from({ length: 200_000 }, (_, at) => ({ kind: 'trade' as const, at, paid: { symbol: 'USDT', amount: 10 }, got: { symbol: 'PEPE', amount: 1_063_000 } }))));
    store.flush();
    expect(statSync(file).size).toBeGreaterThan(20 * 2 ** 20);
    const again = new Store(file, sealer);
    expect([again.user(77001).trail!.length, again.notice]).toEqual([200_000, undefined]);
  });

  it('can be one from an earlier version, which knew less about a person', async () => {
    const file = newFile();
    const now = Date.UTC(2026, 11, 22, 3);
    // As the first version wrote it: no language, no clock, no profit line, no past, no alerts.
    const person = { id: 5, rules: { maxPerTrade: 50, maxPerDay: 300, stopLossPct: 10 }, cash: 20, positions: [{ symbol: 'PEPE', amount: 1_000_000, cost: 12 }], spent: { day: '2026-12-22', amount: 290 }, practice: { cash: 80, positions: [], spent: { day: '2026-12-22', amount: 20 } } };
    const account = { payAddress: 'x', depositAddress: `0x${'a'.repeat(40)}`, sealedViewKeys: 'x', createdAt: 1 };
    writeFileSync(file, JSON.stringify({ users: { 5: { ...person, account }, 6: person }, orders: { a: { id: 'a', userId: 5, side: 'buy', symbol: 'PEPE', sellAmount: '10', expected: '1', status: 'pending', createdAt: now, expiresAt: now + 60_000 } } }));
    const store = new Store(file);
    const engine = new Engine({ store, sealer: new Sealer(), chain, prices: new MadeUpPrices(), mode: 'live', appUrl: 'https://example.test', now: () => now });
    engine.see(5, 'en');
    for (const said of ['menu', 'balance', 'limits', 'alerts', 'plans', 'eye', 'deposit', 'withdraw', 'sell', 'buy 10 pepe', 'cancel', 'practice']) expect(text(await engine.onText(5, said)), said).not.toMatch(/undefined|NaN|null/);
    expect(text(await engine.onText(5, 'limits'))).toContain('Alert when a coin you bought rises: +50%');
    // PEPE is worth 9.4 now, which is more than ten percent below the 12 that were paid.
    expect((await engine.tick()).map((w) => [w.userId, /is down/.test(w.reply.text)])).toEqual([[5, true]]);
    expect(text(await engine.onText(6, 'balance'))).toContain('You have no account here yet');
    // What the limits say is what holds. A line that is new since then counts for this person too.
    expect(store.user(5).rules).toEqual({ maxPerTrade: 50, maxPerDay: 300, stopLossPct: 10, takeProfitPct: 50 });
    // What was bought today was kept as one sum. It is a list now, for real money and for practice.
    expect([store.user(5).spent, store.user(5).practice!.spent]).toEqual([[], []]);
  });

  it.each([['only the keys in it were encrypted', false], ['all of it was, with a salt that stood in the code', true]])('can be one of before December 23, 2026: %s', (_, whole) => {
    const first = scryptSync(PHRASE, 'anomapay-telegram-bot/data-key', 32);
    const seal = (plain: string) => {
      const once = randomBytes(12);
      const c = createCipheriv('aes-256-gcm', first, once);
      const body = Buffer.concat([c.update(plain, 'utf8'), c.final()]);
      return Buffer.concat([once, c.getAuthTag(), body]).toString('base64');
    };
    const file = newFile();
    const text = JSON.stringify({ users: { 5: { id: 5, rules: {}, cash: 20, positions: [], spent: { day: '', amount: 0 }, account: { payAddress: 'x', depositAddress: 'y', sealedViewKeys: seal('the keys'), createdAt: 1 } } }, orders: {} });
    writeFileSync(file, whole ? seal(text) : text);
    // Not with another key.
    expect(() => new Store(file, new Sealer('another phrase of twenty characters'))).toThrow(whole ? /DATA_KEY does not open it/ : /holds accounts and is not encrypted, although DATA_KEY is set/);
    const store = new Store(file, key);
    expect([store.user(5).cash, store.notice, key.open(store.user(5).account!.sealedViewKeys)]).toEqual([20, undefined, 'the keys']);
    // From now on it is as every other one: nothing of it lies there in the clear, and what was sealed is sealed as of today.
    expect(allOf(file)).not.toContain('sealedViewKeys');
    const own = vi.spyOn(key as unknown as { firstKey: () => Buffer }, 'firstKey');
    expect(key.open(new Store(file, key).user(5).account!.sealedViewKeys)).toBe('the keys');
    expect(own).not.toHaveBeenCalled();
  });

  it('of an earlier version opens for everybody, also when the keys of one account do not', () => {
    const file = newFile();
    const account = (sealedViewKeys: string) => ({ payAddress: 'x', depositAddress: 'y', sealedViewKeys, createdAt: 1 });
    const one = (id: number, sealed: string) => [id, { id, rules: {}, cash: id, positions: [], spent: [], account: account(sealed) }];
    // Of a file with a name it is known that they are as they should be. Such a one had none yet.
    writeFileSync(file, key.seal(JSON.stringify({ users: Object.fromEntries([one(5, 'x'), one(6, key.seal('the keys'))]), orders: {} })));
    const store = new Store(file, key);
    expect([store.user(5).cash, store.user(5).account!.sealedViewKeys, key.open(store.user(6).account!.sealedViewKeys)]).toEqual([5, 'x', 'the keys']);
  });

  it('is written a moment after a change, again every minute while the disk takes nothing, and whole once it does', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    writingTakes(5);
    const file = newFile();
    const store = saved(file);
    const kept = () => dataIn(file).data.users['77001']!.lang;
    store.update(77001, (u) => (u.lang = 'en'));
    expect(kept()).toBe('ko');
    await vi.advanceTimersByTimeAsync(1_000);
    expect(kept()).toBe('en');

    const told: unknown[] = [];
    store.onTrouble = (e) => void told.push(e);
    rmSync(dirname(file), { recursive: true });
    store.update(77001, (u) => (u.lang = 'ko'));
    await vi.advanceTimersByTimeAsync(1_000);
    expect(told).toHaveLength(1);
    await vi.advanceTimersByTimeAsync(2 * 60_000);
    expect(told).toHaveLength(3);
    // Nobody changes anything any more, and still nothing is lost.
    mkdirSync(dirname(file));
    await vi.advanceTimersByTimeAsync(60_000);
    expect([kept(), told.length]).toEqual(['ko', 3]);
  });

  it('says once that it is written again after the disk took nothing', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    writingTakes(5);
    const file = newFile();
    const store = saved(file);
    const told: string[] = [];
    Object.assign(store, { onTrouble: () => told.push('trouble'), onBetter: () => told.push('better') });
    rmSync(dirname(file), { recursive: true });
    store.update(77001, (u) => (u.lang = 'en'));
    await vi.advanceTimersByTimeAsync(125_000);
    expect(told.splice(0)).toEqual(['trouble', 'trouble', 'trouble']);
    mkdirSync(dirname(file));
    await vi.advanceTimersByTimeAsync(60_000);
    for (const lang of ['ko', 'en'] as const) store.update(77001, (u) => (u.lang = lang)), await vi.advanceTimersByTimeAsync(60_000);
    expect(told).toEqual(['better']);
  });

  it('is written again also after the disk would not even say how long the file is', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    writingTakes(5);
    const file = newFile();
    const store = saved(file);
    const told: string[] = [];
    Object.assign(store, { onTrouble: () => told.push('trouble'), onBetter: () => told.push('better') });
    // It leads to itself: whoever asks for it gets an error, and not that there is none.
    renameSync(file, `${file}.keep`);
    symlinkSync(file, file);
    store.update(77001, (u) => (u.lang = 'en'));
    await vi.advanceTimersByTimeAsync(1_000);
    rmSync(file);
    renameSync(`${file}.keep`, file);
    store.update(77001, (u) => (u.cash = 42));
    await vi.advanceTimersByTimeAsync(60_000);
    expect([told, dataIn(file).data.users['77001']]).toMatchObject([['trouble', 'better'], { lang: 'en', cash: 42 }]);
  });

  it('is written at once when somebody acts on it, and the copy next to it is as new as its last renewal', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const file = newFile();
    const store = saved(file);
    const lang = (f: string) => dataIn(f).data.users['77001']?.lang;
    store.update(77001, (u) => (u.lang = 'en'));
    expect(lang(file)).toBe('ko');
    store.settle();
    expect(lang(file)).toBe('en');
    // The copy is from the start, when nobody was there yet.
    expect(lang(`${file}.bak`)).toBeUndefined();
    store.copy();
    writeFileSync(file, '');
    expect(new Store(file).user(77001).lang).toBe('en');
    // What was changed a moment before the copy is made is in it, too.
    store.update(77001, (u) => (u.lang = 'ko'));
    store.copy();
    expect([lang(file), lang(`${file}.bak`)]).toEqual(['ko', 'ko']);
  });

  it('holds nothing any more of somebody who left, also when the bot was killed while it renewed the copy', () => {
    const file = newFile();
    saved(file);
    copyFileSync(file, `${file}.bak.tmp`);
    new Store(file).remove(77001);
    expect(nextTo(file)).toEqual(['store.json', 'store.json.bak']);
    expect(allOf(file)).not.toContain('77001');
  });

  it('tells from when it dates, so that what was done while nobody could tell the bot is known as such', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'], now: Date.UTC(2026, 11, 25, 8) });
    const MINUTE = 60_000;
    const file = newFile();
    const first = saved(file);
    const from = Date.now();
    // It has never been off. And a bot that keeps nothing knows nothing of it.
    for (const store of [first, new Store()]) expect(store.wasOff(from)).toBe(false);
    vi.setSystemTime(from + 180 * MINUTE);
    const next = new Store(file);
    // Half a minute before the end the phone may have had no answer any more.
    for (const [at, off] of [[-2, false], [-0.5, true], [0, true], [90, true], [180, true], [180.5, true], [182, false]] as const) expect(next.wasOff(from + at * MINUTE), `${at}`).toBe(off);
    // A bot that has nothing to do still writes down that it is there, so that this holds after a sudden end as well.
    vi.setSystemTime(from + 300 * MINUTE);
    next.stamp();
    vi.advanceTimersByTime(60_000);
    expect(dataIn(file).data.savedAt).toBeGreaterThanOrEqual(from + 300 * MINUTE);
    // An older copy that somebody has put back was written before that.
    copyFileSync(file, `${file}.old`);
    vi.setSystemTime(from + 1000 * MINUTE);
    next.flush();
    copyFileSync(`${file}.old`, file);
    vi.setSystemTime(from + 1001 * MINUTE);
    const back = new Store(file);
    expect([back.wasOff(from + 290 * MINUTE), back.wasOff(from + 500 * MINUTE), back.user(77001).lang]).toEqual([false, true, 'ko']);
    // An earlier version did not write down when it was.
    const { savedAt, ...before } = JSON.parse(readFileSync(file, 'utf8'));
    expect(savedAt).toBe(from + 1001 * MINUTE);
    writeFileSync(file, JSON.stringify(before));
    expect(new Store(file).wasOff(Date.now())).toBe(false);
  });

  it('may hold an entry that is none: everybody else is there all the same', () => {
    const file = newFile();
    saved(file);
    const data = JSON.parse(readFileSync(file, 'utf8'));
    const broken = [null, 'x', 5].map((practice, i) => ({ ...data.users['77001'], id: 3 + i, practice }));
    writeFileSync(file, JSON.stringify({ ...data, users: { 1: null, 2: 'x', ...Object.fromEntries(broken.map((u) => [u.id, u])), ...data.users } }));
    expect(new Store(file).users().map((u) => [u.id, u.practice])).toEqual([[3, undefined], [4, undefined], [5, undefined], [77001, undefined]]);
  });

  it('is written less often when writing takes long, so that the bot can answer in between', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    writingTakes(100);
    const sealer = new Sealer(PHRASE);
    const written = vi.spyOn(sealer, 'seal');
    const store = saved(newFile(), sealer);
    written.mockClear();
    for (let i = 0; i < 50; i++) {
      store.update(77001, (u) => (u.cash = i));
      await vi.advanceTimersByTimeAsync(100);
    }
    // Five seconds: with a tenth of a second for each writing it is busy for no more than half of one.
    expect(written.mock.calls.length).toBeGreaterThan(1);
    expect(written.mock.calls.length).toBeLessThanOrEqual(5);
  });
});

describe('what has changed', () => {
  const people = (count: number, file = newFile(), sealer?: Sealer) => {
    const store = new Store(file, sealer);
    for (let id = 1; id <= count; id++) store.meet(id);
    store.flush();
    return { file, store };
  };
  const linesOf = (file: string) => readFileSync(file, 'utf8').split('\n');
  const change = (store: Store, id: number, cash: number) => (store.update(id, (u) => (u.cash = cash)), store.settle());

  it('is written behind all the rest, which stays as it is, however many people there are', () => {
    for (const sealer of [undefined, key]) {
      const { file, store } = people(500, newFile(), sealer);
      const [before, size] = [readFileSync(file, 'utf8'), statSync(file).size];
      change(store, 7, 12);
      const after = readFileSync(file, 'utf8');
      expect([after.startsWith(before), statSync(file).size - size < 1000, size > 40_000]).toEqual([true, true, true]);
      expect([dataIn(file, sealer).data.users[7]!.cash, new Store(file, sealer).user(7).cash]).toEqual([12, 12]);
      // After a start it is one again.
      expect(linesOf(file)).toHaveLength(1);
    }
  });

  it('is there up to the moment in which the power went, wherever in the last line that was', () => {
    for (const sealer of [undefined, key]) {
      const { file, store } = people(3, newFile(), sealer);
      change(store, 1, 10);
      const good = readFileSync(file);
      change(store, 1, 20);
      const all = readFileSync(file);
      for (const at of [good.length, good.length + 1, good.length + 2, good.length + 45, all.length - 8, all.length - 4, all.length]) {
        writeFileSync(file, all.subarray(0, at));
        const again = new Store(file, sealer);
        expect([again.user(1).cash, again.notice], `${at - good.length} of ${all.length - good.length}`).toEqual([at === all.length ? 20 : 10, undefined]);
      }
    }
  });

  it('is told of, and the file is put aside, when a line in the middle of it is damaged', () => {
    for (const sealer of [undefined, key]) {
      const { file, store } = people(3, newFile(), sealer);
      for (const cash of [10, 20, 30, 40]) change(store, 1, cash);
      const lines = linesOf(file);
      lines[2] = lines[2]!.replace(/.{9}$/, '');
      writeFileSync(file, lines.join('\n'));
      const again = new Store(file, sealer);
      expect([again.user(1).cash, again.notice]).toEqual([10, expect.stringMatching(/^store\.json is damaged near its end\..* 3 later changes could not be read/)]);
      expect(nextTo(file)).toEqual(['store.json', 'store.json.bak', expect.stringMatching(/^store\.json\.damaged-/)]);
    }
  });

  it('is not followed when it belongs to another file, or stands in another order', () => {
    const [one, other] = [people(2, newFile(), key), people(2, newFile(), key)];
    for (const { store } of [one, other]) for (const cash of [10, 20]) change(store, 1, cash);
    const [mine, theirs] = [linesOf(one.file), linesOf(other.file)];
    for (const lines of [[mine[0], theirs[1]], [mine[0], mine[2], mine[1]], [mine[0], mine[2]]]) {
      writeFileSync(one.file, lines.join('\n'));
      expect(dataIn(one.file, key).data.users[1]!.cash).toBe(0);
    }
  });

  it('is written together with everything once the file has grown by its own length, or was put back from somewhere', () => {
    const { file, store } = people(5);
    const whole = () => linesOf(file).length === 1;
    const old = readFileSync(file);
    change(store, 1, 1);
    expect(whole()).toBe(false);
    writeFileSync(file, old);
    change(store, 2, 2);
    expect([whole(), dataIn(file).data.users[1]!.cash, dataIn(file).data.users[2]!.cash]).toEqual([true, 1, 2]);
    rmSync(file);
    change(store, 3, 3);
    expect([whole(), dataIn(file).data.users[1]!.cash]).toEqual([true, 1]);
    // A megabyte in any case, so that a small file is not written anew all the time.
    const note = 'x'.repeat(300_000);
    const lines = Array.from({ length: 6 }, (_, i) => (store.update(4, (u) => (u.tz = `${note}${i}`)), store.settle(), linesOf(file).length));
    expect(lines).toEqual([2, 3, 4, 5, 1, 2]);
    expect(new Store(file).user(4).tz).toBe(`${note}5`);
  });

  it('is not forgotten when the new file is lost in the last moment', () => {
    const { file, store } = people(3);
    store.onTrouble = () => undefined;
    store.update(1, (u) => (u.cash = 5));
    // All of it is written, and before it takes the old one's place it is gone.
    const clock = vi.spyOn(performance, 'now').mockImplementation(() => (rmSync(`${file}.tmp`, { force: true }), 0));
    expect(() => store.flush()).toThrow(/ENOENT/);
    clock.mockRestore();
    expect(dataIn(file).data.users[1]!.cash).toBe(0);
    store.update(2, (u) => (u.cash = 6));
    store.settle();
    expect([1, 2].map((id) => dataIn(file).data.users[id]!.cash)).toEqual([5, 6]);
  });

  it.each(seeds(6))('is there again after a start, whatever has happened, and in whatever order (%i)', (seed) => {
    const c = chanceOf(seed);
    const { file, store } = people(4, newFile(), c.some(0.5) ? key : undefined);
    const sealer = readFileSync(file, 'utf8').startsWith('{') ? undefined : key;
    let now = 1e12;
    for (let i = 0; i < 400; i++) {
      const id = c.whole(1, 8);
      const orders = Object.keys((store as unknown as { data: { orders: object } }).data.orders);
      const act = c.pick(['meet', 'update', 'update', 'touch', 'order', 'order', 'became', 'old', 'remove', 'drop', 'settings', 'count', 'stamp', 'copy', 'flush'] as const);
      now += c.whole(0, 3_600_000);
      if (act === 'meet') store.meet(id);
      if (act === 'update') store.update(id, (u) => Object.assign(u, c.pick([{ cash: i }, { lang: 'ko' as const }, { tz: undefined }, { alerts: [] }])));
      if (act === 'touch') store.touch(id, (u) => (u.syncedAt = i));
      if (act === 'order') store.putOrder({ id: `o${i}`, userId: id, side: 'buy', symbol: 'PEPE', sellAmount: '5', expected: '1', status: 'pending', createdAt: now, expiresAt: now + 1 });
      if (act === 'became' && orders.length) store.updateOrder(c.pick(orders), (o) => (o.status = 'cancelled'));
      if (act === 'old' && c.some(0.2)) store.dropOldOrders(now);
      if (act === 'remove') store.remove(id);
      if (act === 'drop') store.dropAccount(id);
      if (act === 'settings') store.keepSettings({ at: i, chain: { ...chain, tokens: [] } });
      if (act === 'count') store.count('trades');
      if (act === 'stamp') store.stamp();
      if (act === 'copy') store.copy();
      if (act === 'flush') store.flush();
      if (c.some(0.3)) store.settle();
    }
    store.stamp();
    store.settle();
    const { id, savedAt, ...there } = dataIn(file, sealer).data;
    expect([typeof id, typeof savedAt]).toEqual(['string', 'number']);
    expect(there).toEqual(JSON.parse(JSON.stringify((store as unknown as { data: object }).data)));
  });
});

describe('a file that cannot be read', () => {
  const damage = (file: string) => {
    const good = readFileSync(file, 'utf8');
    const bad = good.startsWith('{') ? good.slice(0, 20) : `${good.slice(0, 80)}AAAA${good.slice(84)}`;
    writeFileSync(file, bad);
    return bad;
  };

  it.each([['with a key', key], ['without one', undefined]])('is put aside and never written over, and the bot goes on with the copy from the last start, %s', async (_, sealer) => {
    const file = newFile();
    saved(file, sealer);
    new Store(file, sealer);
    const [first, store] = [damage(file), new Store(file, sealer)];
    expect(store.user(77001).lang).toBe('ko');
    expect(store.notice).toMatch(/^store\.json is damaged\. I went on with the copy next to it, .* kept as store\.json\.damaged-/);
    const second = damage(file);
    // They are told apart by the time.
    await new Promise((ok) => setTimeout(ok, 5));
    new Store(file, sealer);
    const aside = nextTo(file).filter((f) => f.includes('.damaged-'));
    expect(aside).toHaveLength(2);
    expect(aside.map((f) => readFileSync(join(dirname(file), f), 'utf8'))).toEqual([first, second]);
  });

  it('may also be gone while its copy is there', () => {
    const file = newFile();
    saved(file);
    new Store(file);
    rmSync(file);
    const store = new Store(file);
    expect(store.user(77001).lang).toBe('ko');
    expect(store.notice).toBe('store.json is gone. I went on with the copy next to it, which is a day old at most, so what people told me since is lost.');
    expect(nextTo(file)).toEqual(['store.json', 'store.json.bak']);
  });

  const other = new Sealer('another phrase, just as long');
  class ShortOfMemory extends Sealer {
    override open(): string {
      throw new RangeError('Array buffer allocation failed');
    }
  }
  const withAccount = JSON.stringify({ users: { 5: { id: 5, account: { payAddress: 'theirs', depositAddress: '0x', sealedViewKeys: '', createdAt: 1 } } }, orders: {} });
  /** The same account, but slipped in as a change behind a harmless beginning. */
  const inALine = [{ users: {}, orders: {}, id: 'aa' }, { of: 'aa', no: 1, savedAt: 1, users: JSON.parse(withAccount).users, orders: {}, counts: {} }].map((x) => JSON.stringify(x)).join('\n');
  /** What lies there at the start, the key set at the start, and what the bot says. It must not begin with an empty memory, which would then be written over all this. */
  it.each<[string, (file: string) => void, Sealer | undefined, RegExp]>([
    ['the file and its copy are damaged', (f) => [f, `${f}.bak`].forEach(damage), undefined, /store\.json cannot be read: .* The copy .* does not help either: .* give DATA_FILE another name to start with an empty memory/],
    ['the file is gone and its copy damaged', (f) => (rmSync(f), damage(`${f}.bak`)), undefined, /store\.json is gone\. The copy .* does not help either/],
    ['they were saved with another key', (f) => void new Store(f, key), other, /cannot be read: DATA_KEY does not open it, or a part of it is missing\. .* Set the DATA_KEY they were saved with/],
    ['they were saved with a key, and none is set', (f) => void new Store(f, key), undefined, /is encrypted, and DATA_KEY is missing/],
    ['it is a file of something else', (f) => [f, `${f}.bak`].forEach((x) => writeFileSync(x, '{"name":"something else"}')), undefined, /it is not a file of this bot/],
    ['a part of it is missing', (f) => (writeFileSync(f, '{"users":{}}'), writeFileSync(`${f}.bak`, '{"orders":{}}')), undefined, /it is not a file of this bot.*it is not a file of this bot/],
    ['the machine cannot hold it', (f) => void new Store(f, key), new ShortOfMemory(PHRASE), /^Array buffer allocation failed$/],
    ['the disk does not hand it out', (f) => (rmSync(f), mkdirSync(f)), undefined, /^Nothing can be kept in .*store\.json \(DATA_FILE\): EISDIR/],
    // Somebody who can write here but does not know the key could have everybody's money sent to an address of theirs.
    ['it holds accounts in the clear, although a key is set', (f) => writeFileSync(f, withAccount), key, /holds accounts and is not encrypted, although DATA_KEY is set/],
    ['one of its lines holds an account in the clear, although a key is set', (f) => writeFileSync(f, inALine), key, /holds accounts and is not encrypted/],
    ['its copy holds accounts in the clear, although a key is set', (f) => (rmSync(f), writeFileSync(`${f}.bak`, withAccount)), key, /holds accounts and is not encrypted/],
  ])('stops the start and stays as it is when %s', (_, before, sealer, said) => {
    const file = newFile();
    saved(file);
    new Store(file);
    before(file);
    const state = () => nextTo(file).map((f) => [f, statSync(join(dirname(file), f)).isDirectory() || readFileSync(join(dirname(file), f), 'utf8')]);
    const found = state();
    expect(() => new Store(file, sealer)).toThrow(said);
    expect(state()).toEqual(found);
  });
});

describe('what a person wants gone', () => {
  const HER = 77001;
  const newAccount = () => {
    const seed = newSeed();
    return { payAddress: payAddressOf(keyringFromSeed(seed)), depositAddress: depositAccountFromSeed(seed).address, viewKeys: viewKeysOf(keyringFromSeed(seed)) };
  };
  /** A bot that has been running for a while: with an account, an order, a copy from its last start and a damaged file put aside. */
  async function running() {
    const file = newFile();
    const open = () => {
      const store = new Store(file);
      return { store, engine: new Engine({ store, sealer: key, chain, prices: new MadeUpPrices(), mode: 'live', appUrl: 'https://example.test' }) };
    };
    const first = open();
    for (const id of [HER, 88002]) first.engine.see(id, 'en');
    const account = newAccount();
    first.engine.onAccount(HER, account);
    first.store.update(HER, (u) => Object.assign(u, { cash: 100, syncedAt: 1 }));
    const [card] = await first.engine.onText(HER, 'buy 10 pepe');
    const order = new URL(card.buttons![0][0].webApp!).searchParams.get('order')!;
    first.store.flush();
    copyFileSync(file, `${file}.damaged-2026-12-01`);
    const { store, engine } = open();
    for (const trace of [String(HER), order, account.payAddress, account.depositAddress]) expect(allOf(file).split(trace).length, trace).toBeGreaterThan(3);
    return { file, store, engine, account, order };
  }

  it('is gone from the file and from every older copy at once', async () => {
    const { file, engine, account, order } = await running();
    const [ask] = await engine.onText(HER, '/forget');
    expect(text(await engine.onButton(HER, ask.buttons![0][0].data!))).toContain('I know nothing about you any more');
    for (const trace of [String(HER), order, account.payAddress, account.depositAddress]) expect(allOf(file)).not.toContain(trace);
    expect(allOf(file)).toContain('88002');
    expect(nextTo(file)).toEqual(['store.json', 'store.json.bak']);
  });

  it('is gone, and after that the copy is again the one from the last start', async () => {
    const { file, store, engine } = await running();
    await engine.onButton(HER, 'forget:yes');
    store.meet(99003);
    store.flush();
    const copy = readFileSync(`${file}.bak`, 'utf8');
    expect([copy.includes('88002'), copy.includes('99003'), readFileSync(file, 'utf8').includes('99003')]).toEqual([true, false, true]);
  });

  it('is of an account: all that was read or heard of it, and its orders. The rest stays, and so does everybody else’s', async () => {
    const { store, engine } = await running();
    engine.onAccount(88002, newAccount());
    for (const id of [HER, 88002]) {
      await engine.onStart(id, 'practice');
      await engine.onText(id, 'buy 5 pepe');
      store.update(id, (u) => {
        u.practising = false;
        const amount = { symbol: 'USDT', amount: 5 };
        Object.assign(u, { cash: 40, positions: [{ symbol: 'PEPE', amount: 5, cost: 1 }], trail: [{ kind: 'in', at: 1, got: amount }], syncedAt: 1, waitingTold: '5.0000', going: [{ id: 'a', at: 1, state: 'done', since: 1, got: amount }], waitForCrowd: true });
        u.alerts = [{ id: 'x', symbol: 'PEPE', above: true, price: 1, createdAt: 1 } as never];
      });
      await engine.onText(id, 'buy 10 pepe');
    }
    const [hers, his] = [HER, 88002].map((id) => structuredClone(store.user(id)));
    const his2 = store.pending(88002).length;
    expect(store.pending(HER).map((o) => o.practice === true).sort()).toEqual([false, false, true]);
    expect(store.dropAccount(HER)).toBe(true);
    const { account: _1, trail: _2, syncedAt: _3, waitingTold: _4, going: _5, waitForCrowd: _6, ...rest } = hers;
    expect(JSON.parse(JSON.stringify(store.user(HER)))).toEqual(JSON.parse(JSON.stringify({ ...rest, cash: 0, positions: [] })));
    expect(store.pending(HER).map((o) => o.practice)).toEqual([true]);
    expect([store.user(88002), store.pending(88002).length]).toEqual([his, his2]);
  });

  it('so are the keys and addresses of an account that is no longer watched, or that gave way to another one', async () => {
    const off = await running();
    expect(text(off.engine.stopWatching(HER))).toContain('I deleted its view-only keys');
    const swapped = await running();
    const next = newAccount();
    swapped.engine.onAccount(HER, next, { swap: true });
    for (const { file, account, order } of [off, swapped]) {
      for (const trace of [order, account.payAddress, account.depositAddress]) expect(allOf(file)).not.toContain(trace);
      expect(allOf(file)).toContain(String(HER));
    }
    swapped.store.flush();
    expect(new Store(swapped.file).user(HER).account?.payAddress).toBe(next.payAddress);
  });

  it('is not called gone while the disk does not take the change, and goes as soon as it does', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const { file, store, engine, account } = await running();
    store.onTrouble = () => undefined;
    // The place where the new file is put together is taken.
    mkdirSync(`${file}.tmp`);
    expect(text(engine.stopWatching(HER))).toContain('an older copy is still there. I try again every minute');
    expect(text(await engine.onButton(HER, 'forget:yes'))).toMatch(/Forgotten, but not yet erased.*I try again every minute/s);
    expect(store.has(HER)).toBe(false);
    rmSync(`${file}.tmp`, { recursive: true });
    expect(allOf(file)).toContain(account.payAddress);
    await vi.advanceTimersByTimeAsync(60_000);
    expect(allOf(file)).not.toContain(account.payAddress);
    expect(existsSync(`${file}.damaged-2026-12-01`)).toBe(false);
  });

  it('nor while only the copy next to the file still holds it', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const { file, store, engine, account } = await running();
    const told: string[] = [];
    Object.assign(store, { onTrouble: () => told.push('trouble'), onBetter: () => told.push('better') });
    store.copy();
    // The file itself can be written, and its copy cannot.
    renameSync(`${file}.bak`, `${file}.keep`);
    mkdirSync(`${file}.bak`);
    expect(text(await engine.onButton(HER, 'forget:yes'))).toMatch(/Forgotten, but not yet erased/);
    expect(readFileSync(file, 'utf8')).not.toContain(account.payAddress);
    rmSync(`${file}.bak`, { recursive: true });
    renameSync(`${file}.keep`, `${file}.bak`);
    await vi.advanceTimersByTimeAsync(60_000);
    expect(allOf(file)).not.toContain(account.payAddress);
    expect(told).toEqual(['trouble', 'better']);
  });
});
