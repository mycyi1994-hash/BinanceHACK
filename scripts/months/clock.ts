// Time that skips whatever nobody is working in. Every timer of the program under test is kept here, and
// when nothing is left to do, the clock jumps to the next one. Work itself takes as long as it takes. So a
// month passes in minutes, and nothing times out that would not have timed out in reality.
//
// Has to be loaded and installed before anything that looks at a clock.
import http from 'node:http';
import { createRequire, syncBuiltinESMExports } from 'node:module';

const realNow = performance.now.bind(performance);
const RealDate = Date;
const began = realNow();
const START = Number(process.env.MONTHS_NOW ?? RealDate.now());
let skipped = 0;

/** Milliseconds that never run backwards, as performance.now() gives them. */
const steady = () => realNow() + skipped;
export const now = (): number => Math.floor(START + (realNow() - began) + skipped);

class ShownDate extends RealDate {
  constructor(...a: unknown[]) {
    super(...((a.length ? a : [now()]) as [number]));
  }
  static override now = now;
}

// ---------- timers: a heap, the earliest first ----------
class Timer {
  dead = false;
  constructor(public at: number, readonly no: number, public run: () => void, readonly every?: number) {}
  ref() { return this; }
  unref() { return this; }
  hasRef() { return true; }
  refresh() { return this; }
  close() { clear(this); return this; }
  [Symbol.toPrimitive]() { return this.no; }
}
const heap: Timer[] = [];
const byNo = new Map<number, Timer>();
let count = 0;
const before = (a: Timer, b: Timer) => a.at < b.at || (a.at === b.at && a.no < b.no);
function push(t: Timer): void {
  let i = heap.push(t) - 1;
  for (let up = (i - 1) >> 1; i > 0 && before(heap[i], heap[up]); i = up, up = (i - 1) >> 1) [heap[i], heap[up]] = [heap[up], heap[i]];
}
function pop(): void {
  const last = heap.pop();
  if (!heap.length || !last) return;
  heap[0] = last;
  for (let i = 0; ; ) {
    const [l, r] = [2 * i + 1, 2 * i + 2];
    let least = i;
    if (l < heap.length && before(heap[l], heap[least])) least = l;
    if (r < heap.length && before(heap[r], heap[least])) least = r;
    if (least === i) return;
    [heap[i], heap[least]] = [heap[least], heap[i]];
    i = least;
  }
}
function add(ms: unknown, run: () => void, every = false): Timer {
  const wait = Math.max(1, Math.min(2 ** 31 - 1, Number(ms) || 0));
  const t = new Timer(steady() + wait, ++count, run, every ? wait : undefined);
  byNo.set(t.no, t);
  push(t);
  return t;
}
const { clearTimeout: realClear } = globalThis;
function clear(t: unknown): void {
  const it = t instanceof Timer ? t : byNo.get(Number(t));
  if (it) (it.dead = true), byNo.delete(it.no);
  // Made before this clock was installed.
  else if (t && typeof t === 'object') realClear(t as NodeJS.Timeout);
}

// ---------- who is still working ----------
let open = 0;
let held = 0;
/** Somebody holds a line open on purpose, such as Telegram while there is no news: nobody has to wait for that. Returns what ends it. */
export function hold(): () => void {
  held++;
  let on = true;
  return () => void (on && ((on = false), held--));
}
const ask = http.request;
/** Every request this process makes over a line is work that has to be waited for. */
function request(this: unknown, ...a: unknown[]): http.ClientRequest {
  const req = (ask as (...x: unknown[]) => http.ClientRequest)(...a);
  open++;
  let on = true;
  const end = () => void (on && ((on = false), open--));
  req.once('close', end);
  req.once('error', end);
  req.once('response', (res) => void res.once('close', end).once('end', end));
  return req;
}

// ---------- the clock itself ----------
/** Turns of the event loop without anything to do before the clock may jump. More of them while the program starts: it loads files then. */
let calm = 40;
export const settled = (): void => void (calm = 4);
const turn = () => new Promise<void>((ok) => void setImmediate(ok));

/** Makes time pass, until the program ends. */
export async function run(): Promise<never> {
  for (let quiet = 0; ; ) {
    await turn();
    while (heap[0]?.dead) pop();
    const next = heap[0];
    if (next && next.at <= steady()) {
      pop();
      if (next.every) {
        next.at = steady() + next.every;
        push(next);
      } else byNo.delete(next.no);
      next.run();
      quiet = 0;
      continue;
    }
    if (open - held > 0) {
      quiet = 0;
      continue;
    }
    if (++quiet < calm || !next) continue;
    skipped += Math.max(0, next.at - steady());
    quiet = 0;
  }
}

export function install(): void {
  type Job = (...a: unknown[]) => void;
  const set = (f: Job, ms?: number, ...a: unknown[]) => add(ms, () => f(...a));
  const every = (f: Job, ms?: number, ...a: unknown[]) => add(ms, () => f(...a), true);
  const timers = { setTimeout: set, setInterval: every, clearTimeout: clear, clearInterval: clear };
  Object.assign(globalThis, { Date: ShownDate, ...timers });
  Object.defineProperty(performance, 'now', { value: steady, configurable: true, writable: true });
  const load = createRequire(import.meta.url);
  const later = (ms?: number, value?: unknown, { signal }: { signal?: AbortSignal } = {}) =>
    new Promise((ok, no) => {
      if (signal?.aborted) return no(signal.reason);
      const t = add(ms, () => ok(value));
      signal?.addEventListener('abort', () => (clear(t), no(signal.reason)), { once: true });
    });
  Object.assign(load('node:timers/promises'), { setTimeout: later });
  Object.assign(load('node:timers'), timers);
  Object.assign(load('node:http'), { request });
  syncBuiltinESMExports();
}

/** For the stand-ins: does something so many milliseconds from now, or at that time. */
export const after = (ms: number, run: () => void): void => void add(ms, run);
export const at = (time: number, run: () => void): void => after(time - now(), run);
export const sleep = (ms: number): Promise<void> => new Promise((ok) => after(ms, ok));
