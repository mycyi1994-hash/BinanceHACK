// Where this phone keeps the one key that can move the money. Telegram offers two places of its
// own: the phone's secure storage, and a plainer one on the device. A browser has one.
//
// Losing this key means losing the money. So three rules:
//  1. What was written is read back before it counts as kept.
//  2. A place that gives no answer is not an empty place. The two are told apart, and nothing is
//     written over what could not be looked at.
//  3. Another key that lies there already is put aside, never simply overwritten.
import { inTime } from '../../src/core/patience';
import { memory } from './memory';
import { type TelegramStorage, telegramStores } from './telegram';

export type Kept = 'secure' | 'device' | 'browser';

/** A storage answers at once or not at all. Bringing something back waits for the person's yes. */
const LIMIT = { ask: 5_000, person: 120_000 };
/** How many keys that were replaced are kept aside. */
const ASIDE = 5;

interface Place {
  kind: Kept;
  /** Fails when no answer comes. `asleep`: something lies there that only the person can bring back. */
  get(name: string): Promise<{ value: string | null; asleep: boolean }>;
  set(name: string, value: string): Promise<void>;
  drop(name: string): Promise<void>;
  wake?(name: string): Promise<string | null>;
}

const answered = <T>(ms: number, run: (cb: (error: string | null, value?: T, more?: boolean) => void) => void) =>
  inTime(ms, () => new Promise<{ value?: T; more?: boolean }>((resolve, reject) => run((error, value, more) => (error ? reject(new Error(error)) : resolve({ value, more })))));

const telegramPlace = (kind: Kept, store: TelegramStorage): Place => ({
  kind,
  async get(name) {
    const { value, more } = await answered<string | null>(LIMIT.ask, (cb) => store.getItem(name, cb)).catch((e: Error) => {
      // An answer too: this Telegram app has no such storage, so nothing can lie there.
      if (e.message === 'UNSUPPORTED') return { value: null, more: false };
      throw e;
    });
    return { value: value || null, asleep: !value && more === true };
  },
  async set(name, value) {
    if (!(await answered<boolean>(LIMIT.ask, (cb) => store.setItem(name, value, cb))).value) throw new Error('not kept');
  },
  drop: (name) => answered<boolean>(LIMIT.ask, (cb) => store.removeItem(name, cb)).then(() => undefined),
  wake: store.restoreItem && (async (name) => (await answered<string | null>(LIMIT.person, (cb) => store.restoreItem!(name, cb))).value || null),
});

const browserPlace: Place = {
  kind: 'browser',
  get: async (name) => ({ value: localStorage.getItem(name), asleep: false }),
  set: async (name, value) => localStorage.setItem(name, value),
  drop: async (name) => localStorage.removeItem(name),
};

/** The best place first. */
const places = (): Place[] => [...telegramStores().map(([kind, store]) => telegramPlace(kind, store)), browserPlace];

/** Names next to the key's own: in which place it lies, and the keys that it replaced. */
const where = (name: string) => `${name}-in`;
const before = (name: string) => `${name}-before`;

export interface Found {
  value?: string;
  kept?: Kept;
  /** Places that did not answer. The key may well lie in one of them. */
  silent: Kept[];
  /** An earlier installation left it on this phone, and Telegram can bring it back if the person agrees. */
  asleep: boolean;
}

/** Looks for a key. `fits` says what one looks like. */
export async function recall(name: string, fits: (value: string) => boolean): Promise<Found> {
  const noted = memory.get(where(name));
  const all = places();
  // All are asked at once, so that a phone whose storages stay silent waits once and not three times.
  const answers = all.map((place) => ({ place, answer: place.get(name).catch(() => undefined) }));
  const found: Found = { silent: [], asleep: false };
  for (const { place, answer } of answers.sort((a, b) => Number(b.place.kind === noted) - Number(a.place.kind === noted))) {
    const got = await answer;
    if (got?.value && fits(got.value)) return { ...found, value: got.value, kept: place.kind };
    if (got) found.asleep ||= got.asleep;
    else {
      found.silent.push(place.kind);
      // It is known to lie here. What another place still holds would be an older one.
      if (place.kind === noted) return found;
    }
  }
  return found;
}

const listOf = (text: string | null): string[] => {
  try {
    const list: unknown = JSON.parse(text ?? '[]');
    return Array.isArray(list) ? list.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
};

/** Writes and reads back: only what comes back the same is kept. */
async function putSafely(place: Place, name: string, value: string): Promise<boolean> {
  try {
    await place.set(name, value);
    return (await place.get(name)).value === value;
  } catch {
    return false;
  }
}

/**
 * Keeps a key in the best place that takes it and gives it back. Fails when no place does: then
 * nothing may be told to have an account.
 */
export async function keep(name: string, value: string): Promise<Kept> {
  let kept: Kept | undefined;
  for (const place of places()) {
    const there = await place.get(name).catch(() => undefined);
    // Not to be looked at, or asleep: something may lie there that writing would destroy.
    if (!there || there.asleep) continue;
    if (there.value && there.value !== value) {
      const aside = listOf((await place.get(before(name)).catch(() => undefined))?.value ?? null);
      const list = [there.value, ...aside.filter((x) => x !== there.value && x !== value)].slice(0, ASIDE);
      if (!(await putSafely(place, before(name), JSON.stringify(list)))) continue;
    }
    if (kept) {
      // It already lies in a better place. One left here could be taken for the right one later.
      if (there.value) await place.drop(name).catch(() => undefined);
    } else if (there.value === value || (await putSafely(place, name, value))) {
      kept = place.kind;
      memory.set(where(name), kept);
    }
  }
  if (!kept) throw new Error('no place keeps the key');
  // A browser throws out what pages stored when space gets short, unless asked not to.
  if (kept === 'browser') void globalThis.navigator?.storage?.persist?.().catch(() => undefined);
  return kept;
}

/** Keys on this phone other than the one in use: replaced ones, and any left lying in another place. */
export async function others(name: string, inUse: string, fits: (value: string) => boolean): Promise<string[]> {
  const found = await Promise.all(
    places().map(async (place) => {
      const [own, aside] = await Promise.all([place.get(name).catch(() => undefined), place.get(before(name)).catch(() => undefined)]);
      return [own?.value ?? '', ...listOf(aside?.value ?? null)];
    }),
  );
  return [...new Set(found.flat())].filter((x) => x !== inUse && fits(x));
}

/** Lets Telegram ask the person whether the key of an earlier installation may come back. */
export async function wake(name: string, fits: (value: string) => boolean): Promise<{ value: string; kept: Kept } | undefined> {
  for (const place of places()) {
    const value = await place.wake?.(name).catch(() => null);
    if (!value || !fits(value)) continue;
    memory.set(where(name), place.kind);
    return { value, kept: place.kind };
  }
  return undefined;
}

/** Takes the key off this phone for good. The ones that were put aside stay. */
export async function forget(name: string): Promise<void> {
  for (const place of places()) {
    await place.drop(name).catch(() => undefined);
    if ((await place.get(name)).value) throw new Error('the key is still there');
  }
  memory.drop(where(name));
}
