// The place where the phone keeps its one key. Losing that key means losing the money, so every way
// in which a storage can let somebody down is played here: silent, full, lying, holding an older
// key, or holding one that only the person can bring back. What Telegram's storages answer was read
// from Telegram's own script.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { forget, keep, others as othersOf, recall, wake, wakeOthers } from '../miniapp/src/keys.js';
import type { TelegramStorage } from '../miniapp/src/telegram.js';

const { stores } = vi.hoisted(() => ({ stores: [] as Array<['secure' | 'device', TelegramStorage]> }));
vi.mock('../miniapp/src/telegram.js', () => ({ telegramStores: () => stores }));

class Drawer implements TelegramStorage {
  kept = new Map<string, string>();
  /** Left by an earlier installation. */
  asleep = new Map<string, string>();
  mood: 'well' | 'silent' | 'unsupported' | 'full' | 'lying' = 'well';
  /** Questions about this one get no answer, though all others do. */
  dumbAbout = '';
  written = 0;
  /** How often the person was asked whether something may come back. */
  asked = 0;

  private answer<T>(cb: (error: string | null, value?: T, more?: boolean) => void, value: () => T, more = false) {
    if (this.mood === 'silent') return;
    if (this.mood === 'unsupported') return cb('UNSUPPORTED');
    cb(null, value(), more);
  }
  getItem: TelegramStorage['getItem'] = (key, cb) => key !== this.dumbAbout && this.answer(cb, () => this.kept.get(key) ?? null, !this.kept.has(key) && this.asleep.has(key));
  setItem: TelegramStorage['setItem'] = (key, value, cb) => {
    // Telegram takes at most so much under one name.
    if (this.mood === 'full' || value.length > 4096) return cb('QUOTA_EXCEEDED');
    this.answer(cb, () => {
      this.written++;
      if (this.mood !== 'lying') this.kept.set(key, value);
      return true;
    });
  };
  removeItem: TelegramStorage['removeItem'] = (key, cb) => this.answer(cb, () => (this.kept.delete(key), true));
  restoreItem: NonNullable<TelegramStorage['restoreItem']> = (key, cb) =>
    this.answer(cb, () => {
      this.asked++;
      const value = this.asleep.get(key) ?? null;
      if (value) this.kept.set(key, value);
      this.asleep.delete(key);
      return value;
    });
}

const NAME = 'seed-v1';
const [A, B, C] = ['a', 'b', 'c'].map((x) => `0x${x.repeat(64)}`);
const fits = (x: string) => /^0x[0-9a-f]{64}$/.test(x);
const others = async (inUse = '') => (await othersOf(NAME, inUse, fits)).keys;

let browser: Map<string, string>;
let browserWorks: boolean;
let secure: Drawer;
let device: Drawer;

beforeEach(() => {
  vi.useFakeTimers();
  browser = new Map();
  browserWorks = true;
  const or = <T>(work: () => T): T => {
    if (!browserWorks) throw new Error('The operation is insecure');
    return work();
  };
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => or(() => browser.get(k) ?? null),
    setItem: (k: string, v: string) => or(() => void browser.set(k, v)),
    removeItem: (k: string) => or(() => void browser.delete(k)),
  });
  stores.length = 0;
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});
/** As a new Telegram has it: two storages of its own, and the browser's behind them. */
function telegram(): void {
  secure = new Drawer();
  device = new Drawer();
  stores.push(['secure', secure], ['device', device]);
}
/** Lets the time pass that a silent storage is waited for. */
const waited = async <T>(work: Promise<T>): Promise<T> => {
  const seen = work.catch((e: Error) => e);
  await vi.advanceTimersByTimeAsync(130_000);
  const got = await seen;
  if (got instanceof Error) throw got;
  return got as T;
};

describe('the key on this phone', () => {
  it('lies in the best place there is, and is found again there', async () => {
    telegram();
    expect(await keep(NAME, A)).toBe('secure');
    expect([secure.kept.get(NAME), device.kept.size, browser.get(NAME)]).toEqual([A, 0, undefined]);
    expect(await recall(NAME, fits)).toMatchObject({ value: A, kept: 'secure', silent: [], asleep: false });
    // In an ordinary browser there is one place. Its name is the one the first version used.
    stores.length = 0;
    expect(await keep(NAME, B)).toBe('browser');
    expect(browser.get(NAME)).toBe(B);
  });

  it('goes to the next place when one is full, says yes and keeps nothing, or is not there', async () => {
    for (const mood of ['full', 'lying', 'unsupported'] as const) {
      stores.length = 0;
      telegram();
      secure.mood = mood;
      expect(await keep(NAME, A), mood).toBe('device');
      expect((await recall(NAME, fits)).kept, mood).toBe('device');
    }
    device.mood = 'lying';
    browserWorks = false;
    // Then nobody may be told that they have an account.
    await expect(keep(NAME, B)).rejects.toThrow('no place keeps the key');
    // What lay there before is still there.
    expect((await recall(NAME, fits)).value).toBe(A);
  });

  it('is never called missing while a place gives no answer', async () => {
    telegram();
    await keep(NAME, A);
    secure.mood = 'silent';
    expect(await waited(recall(NAME, fits))).toEqual({ silent: ['secure'], asleep: false });
    // An empty phone is one where every place has said so. "I have no such storage" says so too.
    secure.mood = 'well';
    secure.kept.clear();
    device.mood = 'unsupported';
    expect(await recall(NAME, fits)).toEqual({ silent: [], asleep: false });
  });

  it('may have others next to it, as long as a place gives no answer', async () => {
    telegram();
    await keep(NAME, A);
    await keep(NAME, B);
    expect(await othersOf(NAME, B, fits)).toEqual({ keys: [A], asleep: false, silent: false });
    secure.mood = 'silent';
    expect(await waited(othersOf(NAME, B, fits))).toEqual({ keys: [], asleep: false, silent: true });
    // "I have no such storage" is an answer.
    secure.mood = 'unsupported';
    expect(await othersOf(NAME, B, fits)).toMatchObject({ silent: false });
  });

  it('waits once for silent places, not once for each', async () => {
    telegram();
    secure.mood = device.mood = 'silent';
    browser.set(NAME, A);
    const found = recall(NAME, fits);
    await vi.advanceTimersByTimeAsync(5_100);
    expect(await found).toMatchObject({ value: A, kept: 'browser', silent: ['secure', 'device'] });
    // Nor when a key is to be kept: somebody has pressed "Open an account" and looks at a wheel.
    const kept = keep(NAME, B);
    await vi.advanceTimersByTimeAsync(5_100);
    expect(await kept).toBe('browser');
  });

  it('is the one that was kept last, also when an older one lies in a better place', async () => {
    telegram();
    secure.mood = 'silent';
    expect(await waited(keep(NAME, B))).toBe('device');
    // The better place wakes up again, with a key from before.
    secure.mood = 'well';
    secure.kept.set(NAME, A);
    expect(await recall(NAME, fits)).toMatchObject({ value: B, kept: 'device' });
    // And while the right place is silent, the older key is not taken for the right one.
    device.mood = 'silent';
    expect((await waited(recall(NAME, fits))).value).toBeUndefined();
    // Once the best place has it again, no other copy is left that could be taken for it later.
    device.mood = 'well';
    expect(await keep(NAME, C)).toBe('secure');
    expect(device.kept.has(NAME)).toBe(false);
    expect((await others(C)).sort()).toEqual([A, B]);
  });

  it('is put aside when another takes its place, and nothing that cannot be looked at is written over', async () => {
    telegram();
    await keep(NAME, A);
    await keep(NAME, B);
    await keep(NAME, C);
    expect(await others(C)).toEqual([B, A]);
    // Going back to one of them puts the present one aside.
    await keep(NAME, A);
    expect(await others(A)).toEqual([C, B]);

    secure.asleep.set('other', A);
    secure.mood = 'silent';
    const before = secure.written;
    expect(await waited(keep(NAME, B))).toBe('device');
    expect(secure.written).toBe(before);
  });

  it('is never thrown out to make room: with a hundred accounts, a hundred keys are there', async () => {
    const keys = Array.from({ length: 100 }, (_, i) => `0x${i.toString(16).padStart(64, '0')}`);
    for (const key of keys) await keep(NAME, key);
    expect(await others(keys[99])).toEqual(keys.slice(0, 99).reverse());
    // Telegram's storage holds about sixty under one name. The next ones go to the next place.
    telegram();
    browser.clear();
    const kept = [];
    for (const key of keys) kept.push(await keep(NAME, key));
    expect([kept[50], kept[70], (await recall(NAME, fits)).value]).toEqual(['secure', 'device', keys[99]]);
    expect((await others(keys[99])).sort()).toEqual(keys.slice(0, 99));
  });

  it('is not lost when the list of the others gives no answer, or lies there from an earlier installation', async () => {
    telegram();
    for (const key of [A, B, C]) await keep(NAME, key);
    const D = `0x${'d'.repeat(64)}`;
    secure.dumbAbout = `${NAME}-before`;
    expect(await waited(keep(NAME, D))).toBe('device');
    secure.dumbAbout = '';
    expect((await recall(NAME, fits)).value).toBe(D);
    expect((await others(D)).sort()).toEqual([A, B, C]);

    // The app is installed again. Everything in the safest place is asleep now, the rest is gone.
    secure.asleep = secure.kept;
    secure.kept = new Map();
    device.kept.clear();
    browser.clear();
    expect(await wake(NAME, fits)).toEqual({ value: C, kept: 'secure' });
    expect(await othersOf(NAME, C, fits)).toEqual({ keys: [], asleep: true, silent: false });
    // A further account does not write over what sleeps there.
    expect(await keep(NAME, D)).toBe('device');
    await wakeOthers(NAME);
    const awake = await othersOf(NAME, D, fits);
    expect([awake.keys.sort(), awake.asleep]).toEqual([[A, B, C], false]);
    // Nobody is asked about what is not there: once for the key, once for the list.
    await wakeOthers(NAME);
    expect(secure.asked).toBe(2);
    expect(await recall(NAME, fits)).toMatchObject({ value: D, kept: 'device' });
  });

  it('is still there when going back to it fails halfway', async () => {
    telegram();
    await keep(NAME, A);
    await keep(NAME, B);
    // The list can be written, the key itself cannot, and there is no other place.
    stores.length = 1;
    browserWorks = false;
    const set = secure.setItem;
    secure.setItem = (key, value, cb) => (key === NAME ? cb('FAILED') : set(key, value, cb));
    await expect(keep(NAME, A)).rejects.toThrow('no place keeps the key');
    expect([(await recall(NAME, fits)).value, await others(B)]).toEqual([B, [A]]);
  });

  it('of an earlier installation comes back only when the person says yes, and is not written over before', async () => {
    telegram();
    secure.asleep.set(NAME, A);
    expect(await recall(NAME, fits)).toEqual({ silent: [], asleep: true });
    expect(await keep(NAME, B)).toBe('device');
    expect(secure.asleep.get(NAME)).toBe(A);
    expect(await wake(NAME, fits)).toEqual({ value: A, kept: 'secure' });
    expect(await recall(NAME, fits)).toMatchObject({ value: A, kept: 'secure' });
    // The other one is still there.
    expect(await others(A)).toEqual([B]);
  });

  it('is only what looks like one', async () => {
    browser.set(NAME, 'undefined');
    browser.set(`${NAME}-before`, '{"not":"a list"}');
    expect(await recall(NAME, fits)).toEqual({ silent: [], asleep: false });
    expect(await others()).toEqual([]);
  });

  it('can be taken off the phone, and it is said when that did not work', async () => {
    telegram();
    await keep(NAME, A);
    await keep(NAME, B);
    expect(browser.get(`${NAME}-in`)).toBe('secure');
    await forget(NAME, B);
    expect((await recall(NAME, fits)).value).toBeUndefined();
    // Nor does a note say any more that one lies there: nobody is to be told later that it cannot be found.
    expect(browser.has(`${NAME}-in`)).toBe(false);
    // The one that was put aside belongs to another account.
    expect(await others()).toEqual([A]);
    await keep(NAME, C);
    secure.removeItem = (_key, cb) => cb('FAILED');
    await expect(forget(NAME, C)).rejects.toThrow('still there');
  });

  it('is taken off everywhere, also from the list of the others, and no other key with it', async () => {
    telegram();
    await keep(NAME, A);
    await keep(NAME, B);
    // Going back to the first leaves it in the list as well. The better place was silent, and an older one lies there.
    await keep(NAME, A);
    secure.mood = 'silent';
    expect(await waited(keep(NAME, C))).toBe('device');
    secure.mood = 'well';
    expect(secure.kept.get(NAME)).toBe(A);
    await forget(NAME, C);
    expect((await others()).sort()).toEqual([A, B]);
    await forget(NAME, A);
    expect([await others(), JSON.stringify([...secure.kept, ...device.kept, ...browser]).includes(A)]).toEqual([[B], false]);
    // The only copy of another key, in the place where the one in use usually lies.
    await keep(NAME, C);
    await forget(NAME, C);
    secure.kept.clear();
    secure.kept.set(NAME, A);
    device.kept.set(NAME, C);
    await forget(NAME, C);
    expect(await others()).toEqual([A]);
  });

  it('is touched nowhere unless every place answers', async () => {
    telegram();
    await keep(NAME, A);
    device.mood = 'silent';
    await expect(waited(forget(NAME, A))).rejects.toThrow();
    device.mood = 'well';
    expect(await recall(NAME, fits)).toMatchObject({ value: A, kept: 'secure' });
  });
});
