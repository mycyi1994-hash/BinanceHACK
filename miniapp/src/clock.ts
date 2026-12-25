// What time it really is. The clock of a phone can be wrong by minutes or hours. On the screen that
// is a small matter, but a trade and the permission to move a deposit name the time until which they
// are good, and the chain turns down what is past it. So the server that this page came from is asked
// for the time when the app opens, and again when the phone's clock has jumped. It knows of the visit
// anyway; anybody else would learn from the question that somebody is about to do something.
//
// Every time that is written down here, or held against somebody else's, is `now()`.
import { inTime, pause } from '../../src/core/patience';
import { log } from './log';

/** How far this phone's clock is ahead of the true time (milliseconds), as far as that is known. */
let ahead = 0;
/** A page has a second clock that nobody can set. This is how far apart the two were when the time was asked for: not a number as long as nobody has asked. */
let apart = NaN;
let asking: Promise<void> | undefined;
/** Whether the server has answered since this page was opened. Not set as long as nobody has asked. */
let answered: boolean | undefined;
/** When the time is asked for again because nobody answered, on that second clock. */
let again = Infinity;

const gap = () => Date.now() - performance.now();
/** So much (milliseconds) is no mistake: two clocks are never quite the same. */
const NEAR = 2_000;

async function ask(): Promise<void> {
  const from = Date.now();
  // An address of its own each time, so that no copy answers that was made earlier on.
  const { headers } = await inTime(10_000, (signal) => fetch(`${location.pathname}?time=${Math.random()}`, { method: 'HEAD', cache: 'no-store', signal }));
  const to = Date.now();
  // The server names whole seconds.
  const said = Date.parse(headers.get('date') ?? '');
  answered = true;
  if (Number.isNaN(said)) return log('the answer names no time');
  // It looked at its clock somewhere between the question and the answer. If its time fits in there, this phone's clock is right.
  const right = said + 1000 > from - NEAR && said < to + NEAR;
  ahead = right ? 0 : Math.round((from + to) / 2 - said - 500);
  if (ahead) log(`the clock of this device is ${Math.abs(Math.round(ahead / 1000))} s ${ahead > 0 ? 'ahead' : 'behind'}`);
}

/** Holds this phone's clock against the server's. Without an answer, what was known before goes on counting. */
export function checkClock(): Promise<void> {
  apart = gap();
  again = Infinity;
  answered ??= false;
  asking ??= ask()
    .catch((e) => {
      log(`time not known: ${String(e)}`);
      again = performance.now() + 30_000;
    })
    .finally(() => (asking = undefined));
  return asking;
}

/** The time, in milliseconds since 1970. */
export function now(): number {
  // A jump: the phone has slept, or somebody has set its clock. Only the second matters, but from here the two look the same.
  if (Math.abs(gap() - apart) > NEAR || performance.now() > again) void checkClock();
  return Date.now() - ahead;
}

/** Waits for an answer that is on its way, `ms` at most: before something is signed that is good for a certain time only. */
export async function sureOfTime(ms = 3_000): Promise<void> {
  now();
  await Promise.race([asking, pause(ms)]);
}

/**
 * How long ago something was. A moment that seems to lie ahead was written down by a clock that was
 * wrong then. It counts as past by just as much, or it would stay new for hours.
 */
export const ago = (at: number): number => Math.abs(now() - at);

/**
 * Whether something lies at least so far back. On a phone that is an hour ahead, what was written
 * down before the page was opened looks an hour older until the server has said what time it is. So
 * until its first answer only what this page itself has lived through counts.
 */
export const isPast = (at: number, ms: number): boolean => ago(at) >= ms && (answered !== false || performance.now() >= ms);
