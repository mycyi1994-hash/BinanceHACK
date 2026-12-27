// Where this phone keeps the one key that can move the money. Telegram offers two places of its
// own: the phone's secure storage, and a plainer one on the device. A browser has one.
//
// Losing this key means losing the money. So four rules:
//  1. What was written is read back before it counts as kept.
//  2. A place that gives no answer is not an empty place. The two are told apart, and nothing is
//     written over what could not be looked at.
//  3. Another key that lies there already is put aside, never simply overwritten.
//  4. No key is ever thrown out to make room. Only a person can take one off this phone, and then
//     that one and no other.
import { inTime } from '../../src/core/patience';
import { memory } from './memory';
import { type TelegramStorage, telegramStores } from './telegram';

export type Kept = 'secure' | 'device' | 'browser';

/** A storage answers at once or not at all. Bringing something back waits for the person's yes. */
const LIMIT = { ask: 5_000, person: 120_000 };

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

interface Found {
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
  // All are asked at once here as well, so that storages which stay silent cost one wait.
  const asked = places().map((place) => ({ place, answer: place.get(name).catch(() => undefined) }));
  for (const { place, answer } of asked) {
    const there = await answer;
    // Not to be looked at, or asleep: something may lie there that writing would destroy.
    if (!there || there.asleep) continue;
    if (there.value && there.value !== value) {
      const list = await place.get(before(name)).catch(() => undefined);
      if (!list || list.asleep) continue;
      // However many there are. When no more fit in here, the next place takes the new one.
      const aside = [there.value, ...listOf(list.value).filter((x) => x !== there.value)];
      if (!(await putSafely(place, before(name), JSON.stringify(aside)))) continue;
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

/** The key that opened here so far is laid with those that were put aside: from now on another one opens, which lies elsewhere. */
export async function setAside(name: string): Promise<void> {
  for (const place of places()) {
    const { value } = await place.get(name);
    if (!value) continue;
    const list = await place.get(before(name));
    const aside = [value, ...listOf(list.value).filter((x) => x !== value)];
    // It goes from here only once it is certain to lie there.
    if (list.asleep || !(await putSafely(place, before(name), JSON.stringify(aside)))) throw new Error('no place for the key that was in use');
    await place.drop(name);
  }
  memory.drop(where(name));
}

/** Everything that lies under these names, place by place. */
const lying = (name: string) => places().flatMap((place) => [name, before(name)].map((n) => ({ place, name: n, got: place.get(n) })));

/**
 * Keys on this phone other than the one in use: replaced ones, and any left lying in another place.
 * `asleep`: an earlier installation left more, which only the person can bring back. `silent`: a place
 * did not answer, so there may be more than these.
 */
export async function others(name: string, inUse: string, fits: (value: string) => boolean): Promise<{ keys: string[]; asleep: boolean; silent: boolean }> {
  const found = await Promise.all(
    lying(name).map(async ({ name: n, got }) => ({ n, ...(await got.then((x) => ({ ...x, silent: false }), () => ({ value: null, asleep: false, silent: true }))) })),
  );
  const keys = found.flatMap(({ n, value }) => (n === name ? [value ?? ''] : listOf(value)));
  return { keys: [...new Set(keys)].filter((x) => x !== inUse && fits(x)), asleep: found.some((x) => x.asleep), silent: found.some((x) => x.silent) };
}

/** Lets Telegram ask the person whether those may come back. The key in use stays the one in use. */
export async function wakeOthers(name: string): Promise<void> {
  for (const { place, name: n, got } of lying(name)) if ((await got.catch(() => undefined))?.asleep) await place.wake?.(n).catch(() => null);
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

/** Takes one key off this phone for good, wherever it lies. Any other stays. */
export async function forget(name: string, value: string): Promise<void> {
  // Everything has to answer before the first place is touched. Otherwise the key could be gone from there already, and be said to be still on the phone.
  const found = await Promise.all(lying(name).map(async ({ place, name: n, got }) => ({ place, n, value: (await got).value })));
  for (const { place, n, value: there } of found) {
    const rest = n === name ? [] : listOf(there).filter((x) => x !== value);
    if (n === name ? there !== value : !listOf(there).includes(value)) continue;
    if (rest.length) await place.set(n, JSON.stringify(rest)).catch(() => undefined);
    else await place.drop(n).catch(() => undefined);
    if ((await place.get(n)).value?.includes(value)) throw new Error('the key is still there');
  }
  memory.drop(where(name));
}
