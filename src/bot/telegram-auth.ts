// Checks that a request from the mini app really comes from Telegram and from which user.
// Telegram signs the mini app's start data with the bot token:
// https://core.telegram.org/bots/webapps#validating-data-received-via-the-mini-app
import { createHmac, timingSafeEqual } from 'node:crypto';

export interface TelegramUser {
  id: number;
  first_name?: string;
  language_code?: string;
}

export type InitDataCheck = { ok: true; user: TelegramUser; authDate: number } | { ok: false; reason: 'malformed' | 'bad-signature' | 'expired' | 'no-user' };

function secretKey(botToken: string): Buffer {
  return createHmac('sha256', 'WebAppData').update(botToken).digest();
}

function checkString(params: URLSearchParams): string {
  return [...params.entries()]
    .filter(([k]) => k !== 'hash')
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([k, v]) => `${k}=${v}`)
    .join('\n');
}

/** Whoever has somebody's start data can speak for them here. So it is good for a day only. */
const GOOD_FOR_S = 24 * 3600;

export function verifyInitData(initData: string, botToken: string): InitDataCheck {
  const params = new URLSearchParams(initData);
  const hash = params.get('hash');
  if (!hash || !/^[0-9a-f]{64}$/.test(hash)) return { ok: false, reason: 'malformed' };
  const expected = createHmac('sha256', secretKey(botToken)).update(checkString(params)).digest();
  if (!timingSafeEqual(expected, Buffer.from(hash, 'hex'))) return { ok: false, reason: 'bad-signature' };
  const authDate = Number(params.get('auth_date'));
  if (!Number.isFinite(authDate) || Date.now() / 1000 - authDate > GOOD_FOR_S) return { ok: false, reason: 'expired' };
  try {
    const user = JSON.parse(params.get('user') ?? 'null') as TelegramUser | null;
    if (!user || typeof user.id !== 'number') return { ok: false, reason: 'no-user' };
    return { ok: true, user, authDate };
  } catch {
    return { ok: false, reason: 'no-user' };
  }
}

/** Makes start data signed the way Telegram signs it. Only the tests, the walks and the proof about the server use it. */
export function signInitData(user: TelegramUser, botToken: string, authDate = Math.floor(Date.now() / 1000)): string {
  const params = new URLSearchParams({ auth_date: String(authDate), user: JSON.stringify(user) });
  params.set('hash', createHmac('sha256', secretKey(botToken)).update(checkString(params)).digest('hex'));
  return params.toString();
}
