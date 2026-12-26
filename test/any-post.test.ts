// What has happened to somebody's money is told, once and in the order in which it happened, whatever
// Telegram does meanwhile: it takes nothing for a while, people block the bot and come back, and the bot
// itself is stopped, or killed in the middle of a sentence.
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, expect, it, vi } from 'vitest';
import { Post } from '../src/bot/post.js';
import type { Reply } from '../src/bot/reply.js';
import { Store } from '../src/bot/store.js';
import { chanceOf, seeds } from './chance.js';

const MINUTE = 60_000;
let folder: string | undefined;
/** What has changed is written down a moment later, and by then the folder must not be gone. */
const stores: Store[] = [];
const storeIn = (file: string): Store => {
  const store = new Store(file);
  stores.push(store);
  return store;
};
afterEach(() => {
  vi.useRealTimers();
  for (const store of stores.splice(0)) store.settle();
  if (folder) rmSync(folder, { recursive: true, force: true });
});

it.each(seeds(60))('news reaches everybody once and in order, whatever Telegram does (%i)', async (seed) => {
  vi.useFakeTimers({ toFake: ['Date', 'performance'], now: Date.UTC(2026, 11, 26, 9) });
  const c = chanceOf(seed);
  folder = mkdtempSync(join(tmpdir(), 'any-post-'));
  const file = join(folder, 'store.json');
  const people = [1, 2, 3];
  const chats = new Map(people.map((id) => [id, [] as string[]]));
  const happened = new Map(people.map((id) => [id, [] as string[]]));
  const blocking = new Set<number>();
  /** The bot was killed after Telegram had taken these and before it could note that. They may stand there twice. */
  const maybeTwice = new Set<string>();
  let [fails, dies] = [0, false];
  let count = 0;

  let store = storeIn(file);
  const announce = async (id: number, reply: Reply, _first: boolean, wanted: () => boolean): Promise<boolean> => {
    const mine = store;
    // On its way for a moment, in which something else may happen.
    for (let i = c.whole(0, 3); i > 0; i--) await Promise.resolve();
    if (!wanted()) return false;
    if (blocking.has(id)) {
      mine.update(id, (u) => (u.blocked = true));
      return false;
    }
    if (c.some(fails)) throw new Error('Telegram did not take it');
    const name = /#\d+#/.exec(reply.text)![0];
    chats.get(id)!.push(name);
    if (!dies) return true;
    maybeTwice.add(name);
    return new Promise<boolean>(() => undefined);
  };
  const begin = () => new Post(store, announce, (e) => { if (!/did not take it/.test(String(e))) throw e; });
  let post = begin();
  /** Lets everything run that can. */
  const settle = async () => { for (let i = 0; i < 60; i++) await Promise.resolve(); };
  for (const id of people) store.meet(id);

  for (let i = 0; i < 120; i++) {
    const id = c.pick(people);
    const p = c.next();
    if (p < 0.35) {
      const some = Array.from({ length: c.whole(1, 3) }, () => `#${++count}#`);
      // No more are kept than twenty.
      if ((store.user(id).unsaid?.length ?? 0) + some.length <= 20) {
        happened.get(id)!.push(...some);
        post.tell(id, some.map((name) => ({ text: `<b>${name}</b>` })));
      }
    } else if (p < 0.55) vi.advanceTimersByTime(c.whole(1, 15) * MINUTE);
    else if (p < 0.7) post.round();
    else if (p < 0.78) fails = c.pick([0, 0, 0.3, 1]);
    else if (p < 0.86) blocking.has(id) ? blocking.delete(id) : blocking.add(id);
    else if (p < 0.94) {
      // Somebody writes. Then they have not blocked it.
      blocking.delete(id);
      store.update(id, (u) => (u.blocked = undefined));
      post.here(id);
    } else {
      dies = c.some(0.5);
      if (dies) post.round();
      await settle();
      dies = false;
      store.flush();
      store = storeIn(file);
      post = begin();
    }
    if (c.some(0.8)) await settle();
  }

  // Telegram is well again, and everybody writes.
  fails = 0;
  blocking.clear();
  for (const id of people) {
    store.update(id, (u) => (u.blocked = undefined));
    post.here(id);
  }
  for (let i = 0; i < 4; i++) {
    await settle();
    vi.advanceTimersByTime(11 * MINUTE);
    post.round();
  }
  await settle();
  for (const id of people) {
    const [read, should] = [chats.get(id)!, happened.get(id)!];
    // Once each, but for those that nobody could note, and none before an earlier one.
    const twice = read.filter((name, i) => read.indexOf(name) !== i);
    expect(twice.filter((name) => !maybeTwice.has(name)), 'told twice').toEqual([]);
    expect(read.filter((name, i) => read.indexOf(name) === i)).toEqual(should);
    expect(store.user(id).unsaid).toBeUndefined();
  }
});
