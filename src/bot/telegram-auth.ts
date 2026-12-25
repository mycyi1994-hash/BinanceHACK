// Who is asking? Telegram says so in two ways, each signed with the bot's token, and only a server
// that has the token can check it:
//   the start data of a Mini App, that is of a page which opens inside Telegram
//     https://core.telegram.org/bots/webapps#validating-data-received-via-the-mini-app
//   what Telegram adds to the address of any other page when somebody has pressed a button of the bot
//   and agreed to sign in there
//     https://core.telegram.org/widgets/login-legacy#checking-authorization
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

export interface TelegramUser {
  id: number;
  first_name?: string;
  language_code?: string;
}

export type SignInCheck = { ok: true; user: TelegramUser; authDate: number } | { ok: false; reason: 'malformed' | 'bad-signature' | 'expired' | 'no-user' };

const keyOfApp = (botToken: string): Buffer => createHmac('sha256', 'WebAppData').update(botToken).digest();
const keyOfPage = (botToken: string): Buffer => createHash('sha256').update(botToken).digest();

const signatureOf = (params: URLSearchParams, key: Buffer): Buffer => {
  const lines = [...params.entries()].filter(([k]) => k !== 'hash').sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)).map(([k, v]) => `${k}=${v}`);
  return createHmac('sha256', key).update(lines.join('\n')).digest();
};

/** Whoever has somebody's sign-in can speak for them here. So it is good for a day only. */
const GOOD_FOR_S = 24 * 3600;

function check(signIn: string, key: Buffer, userIn: (params: URLSearchParams) => unknown): SignInCheck {
  const params = new URLSearchParams(signIn);
  const hash = params.get('hash');
  if (!hash || !/^[0-9a-f]{64}$/.test(hash)) return { ok: false, reason: 'malformed' };
  if (!timingSafeEqual(signatureOf(params, key), Buffer.from(hash, 'hex'))) return { ok: false, reason: 'bad-signature' };
  const authDate = Number(params.get('auth_date'));
  if (!Number.isFinite(authDate) || Date.now() / 1000 - authDate > GOOD_FOR_S) return { ok: false, reason: 'expired' };
  try {
    const user = userIn(params) as TelegramUser | null;
    if (!user || !Number.isSafeInteger(user.id) || user.id <= 0) return { ok: false, reason: 'no-user' };
    return { ok: true, user, authDate };
  } catch {
    return { ok: false, reason: 'no-user' };
  }
}

/** The start data of a Mini App. */
export const verifyInitData = (initData: string, botToken: string): SignInCheck => check(initData, keyOfApp(botToken), (params) => JSON.parse(params.get('user') ?? 'null'));
/** What stood in the address of a page, all of it: Telegram signs every field it sends. It does not say which language somebody speaks. */
export const verifyLogin = (login: string, botToken: string): SignInCheck => check(login, keyOfPage(botToken), (params) => ({ id: Number(params.get('id')), first_name: params.get('first_name') ?? undefined }));

const now = () => Math.floor(Date.now() / 1000);
const signed = (fields: Record<string, string>, key: Buffer): string => {
  const params = new URLSearchParams(fields);
  params.set('hash', signatureOf(params, key).toString('hex'));
  return params.toString();
};
/** Both signed the way Telegram signs them. Only the tests, the walks and the proof about the server use these. */
export const signInitData = (user: TelegramUser, botToken: string, authDate = now()): string => signed({ auth_date: String(authDate), user: JSON.stringify(user) }, keyOfApp(botToken));
export const signLogin = ({ id, ...user }: { id: number; first_name?: string; username?: string }, botToken: string, authDate = now()): string => signed({ id: String(id), ...user, auth_date: String(authDate) }, keyOfPage(botToken));
