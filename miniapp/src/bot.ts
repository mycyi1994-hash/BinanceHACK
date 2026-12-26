// Talking to the bot's own server. Only where Telegram has said who is here (`withBot` in telegram.ts).
// Without a bot behind the app nothing here is called, unless a link asks for something of the bot's.
import { randomName } from '../../src/core/format';
import { inTime, pause } from '../../src/core/patience';
import { isBook } from '../../src/core/practice';
import { RULE_CHOICES, isRule } from '../../src/core/rules';
import { log } from './log';
import { forgetLogin, login } from './opened';
import type { Me } from './state';
import { tg, withBot } from './telegram';
import { type Problem, Trouble, raw } from './trouble';

/** After this the server counts as silent (milliseconds). It answers from memory, except where it asks for prices itself. */
const LIMIT = 15_000;

/** What to do when it turns out that another bot has opened this page. Set once, when the app starts. */
let foreign: () => void = () => undefined;
export const whenForeign = (fn: typeof foreign) => void (foreign = fn);

/** The bot's name in Telegram. Its server says it whenever it is asked who is here, also when it does not take the sign-in. */
let name: string | undefined;
export const botName = (): string | undefined => name;

/**
 * The bot's own server gave no answer. A phone knows best itself whether it is offline. As long as
 * it does not think so, "check your internet" would send its person looking in the wrong place.
 */
const silent = (e: unknown): unknown => (globalThis.navigator?.onLine === false ? e : new Trouble({ code: 'botDown', status: 503 }));

/** One question, and whatever comes back. Fails only when nothing does. */
export function api<T>(path: string, body?: unknown, limit = LIMIT): Promise<{ status: number; data: T }> {
  return inTime(limit, async (signal) => {
    const res = await fetch(path, {
      method: body === undefined ? 'GET' : 'POST',
      signal,
      headers: {
        ...(login ? { 'x-telegram-login': login } : { 'x-telegram-init-data': tg?.initData ?? '' }),
        // So that "every day at nine" and the dates in the chat are the person's own.
        'x-time-zone': Intl.DateTimeFormat().resolvedOptions().timeZone ?? '',
        ...(body === undefined ? {} : { 'content-type': 'application/json' }),
      },
      body: JSON.stringify(body),
      // What was said still arrives when the app is closed in the same moment.
      keepalive: body !== undefined,
    });
    const data: unknown = await res.json().catch(() => undefined);
    // The bot always answers in JSON. A page that says "all is well" comes from something in front of
    // it, for instance while a new version goes up, and must not count as the bot's yes.
    const real = typeof data === 'object' && data !== null;
    if (real && 'bot' in data && typeof data.bot === 'string') name = data.bot;
    if (real && isStranger(res.status, data)) forgetLogin();
    if (real && isForeign(data)) foreign();
    return { status: real || !res.ok ? res.status : 502, data: (real ? data : {}) as T };
  }).catch((e) => {
    log(`${path} -> no answer: ${raw(e)}`);
    throw silent(e);
  });
}

/** What the bot answers with when it does not do as asked. `text`: its reason, in the person's language. */
export interface No {
  error?: string;
  text?: string;
}

/** Telegram signs with the token of the bot that opens a page, and only that bot's server can check it. */
const isForeign = (no: No): boolean => no.error === 'bad-signature';
/** It does not take the sign-in, or no longer. The digits from the chat are another matter. */
const isStranger = (status: number, no: No): boolean => status === 401 && !REASONS[no.error ?? ''];

const REASONS: Record<string, Problem> = {
  'no-price': { code: 'noQuote' },
  'not-enough': { code: 'short' },
  'no-order': { code: 'orderGone' },
  'order-closed': { code: 'orderClosed' },
  'order-old': { code: 'orderOld' },
  'order-taken': { code: 'orderTaken' },
  'other-account': { code: 'otherAccount' },
  'not-practising': { code: 'practiceOver' },
  'not-traded': { code: 'untraded' },
  'not-fresh': { code: 'signedOut' },
  'wrong-code': { code: 'wrongDigits' },
  'no-code': { code: 'digitsOver' },
  'not-told': { code: 'digitsLost' },
};

/** Why there was no yes, as something a person can act on. */
export function problemOf(status: number, no: No): Problem {
  if (no.text) return { code: 'refused', text: no.text };
  if (isForeign(no)) return { code: 'otherBot' };
  // Telegram signs who is asking once, when the app is opened, and that is good for a day. In a browser somebody may have said no to it.
  if (isStranger(status, no)) return { code: withBot ? 'signedOut' : 'signedIn' };
  if (status === 429) return { code: 'tooMany' };
  return REASONS[no.error ?? ''] ?? { code: 'botDown', status };
}

/** For what is good to know but not needed: a bot that is slow or silent does not stand in the way. */
const SOON_MS = 4_000;
export const askSoon = <T>(path: string, body?: unknown): Promise<{ status: number; data: T } | undefined> =>
  Promise.race([api<T>(path, body).catch(() => undefined), new Promise<undefined>((ok) => setTimeout(() => ok(undefined), SOON_MS))]);

/** The same for a caller that needs a yes. */
export async function ask<T>(path: string, body?: unknown, limit?: number): Promise<T> {
  const { status, data } = await api<T & No>(path, body, limit);
  if (status !== 200) throw new Trouble(problemOf(status, data));
  return data;
}

/**
 * What the bot says about the person. It decides how the app opens and stands on the screen of the
 * settings, so only an answer of the right form is taken. A server of another version, or something
 * in front of it that says yes to everything, counts as silent: the app does without the bot then.
 */
export async function askMe(path: string, body?: unknown): Promise<Me> {
  const me = await ask<Me>(path, body);
  const right =
    ['practice', 'live'].includes(me.mode) &&
    [null, 'en', 'ko'].includes(me.lang) &&
    typeof me.practising === 'boolean' &&
    (me.payAddress === null || (typeof me.payAddress === 'string' && /^[a-z\d]+$/i.test(me.payAddress))) &&
    Object.keys(RULE_CHOICES).every((rule) => isRule(rule, me.rules?.[rule as keyof Me['rules']])) &&
    (me.practice === null || isBook(me.practice));
  if (!right) throw new Trouble({ code: 'botDown', status: 502 });
  return me;
}

/** Whether the bot itself has said no. After anything else it is not known whether it heard the question. */
export const saidNo = (e: unknown): boolean => e instanceof Trouble && !('status' in e.problem && e.problem.status >= 500);

/** A name for something that must happen only once. */
export const newName = (): string => randomName(12);

/**
 * Asks again as long as no answer comes, for about `ms` milliseconds. Whatever changes something at
 * the bot has to carry a name (`id`) for that: so the bot knows it for the same one, asked twice.
 */
export async function insist<T>(path: string, body: { id: string; [more: string]: unknown } | undefined, ms: number, limit?: number): Promise<T> {
  const until = performance.now() + ms;
  for (let rest = 500; ; rest *= 2) {
    try {
      return await ask<T>(path, body, limit);
    } catch (e) {
      if (saidNo(e) || performance.now() + rest > until) throw e;
      await pause(rest);
    }
  }
}
