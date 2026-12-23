// Talking to the bot's own server. Only inside Telegram: in an ordinary browser there is no bot
// behind the app, and nothing here is called.
import { inTime } from '../../src/core/patience';
import { tg } from './telegram';
import { type Problem, Trouble } from './trouble';

/** After this the server counts as silent (milliseconds). It answers from memory, except where it asks for prices itself. */
const LIMIT = 15_000;

/** One question, and whatever comes back. Fails only when nothing does. */
export function api<T>(path: string, body?: unknown): Promise<{ status: number; data: T }> {
  return inTime(LIMIT, async (signal) => {
    const res = await fetch(path, {
      method: body === undefined ? 'GET' : 'POST',
      signal,
      headers: {
        'x-telegram-init-data': tg?.initData ?? '',
        // So that "every day at nine" and the dates in the chat are the person's own.
        'x-time-zone': Intl.DateTimeFormat().resolvedOptions().timeZone ?? '',
        ...(body === undefined ? {} : { 'content-type': 'application/json' }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      // What was said still arrives when the app is closed in the same moment.
      keepalive: body !== undefined,
    });
    return { status: res.status, data: ((await res.json().catch(() => null)) ?? {}) as T };
  });
}

/** What the bot answers with when it does not do as asked. `text`: its reason, in the person's language. */
export interface No {
  error?: string;
  text?: string;
}

const REASONS: Record<string, Problem> = {
  'no-price': { code: 'noQuote' },
  'not-enough': { code: 'short' },
  'no-order': { code: 'orderGone' },
  'not-practising': { code: 'practiceOver' },
};

/** Why there was no yes, as something a person can act on. */
export function problemOf(status: number, no: No): Problem {
  if (no.text) return { code: 'refused', text: no.text };
  // Telegram signs who is asking once, when the app is opened, and that is good for a day.
  if (status === 401) return { code: 'signedOut' };
  if (status === 429) return { code: 'tooMany' };
  return REASONS[no.error ?? ''] ?? { code: 'botDown', status };
}

/** For what is good to know but not needed: a bot that is slow or silent does not stand in the way. */
export const askSoon = <T>(path: string, body?: unknown, ms = 4_000): Promise<{ status: number; data: T } | undefined> =>
  Promise.race([api<T>(path, body).catch(() => undefined), new Promise<undefined>((ok) => setTimeout(() => ok(undefined), ms))]);

/** The same for a caller that needs a yes. */
export async function ask<T>(path: string, body?: unknown): Promise<T> {
  const { status, data } = await api<T & No>(path, body);
  if (status !== 200) throw new Trouble(problemOf(status, data));
  return data;
}
