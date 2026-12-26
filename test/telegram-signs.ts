// Telegram's side of a sign-in, made from its documentation and not with the code that checks it.
//   https://core.telegram.org/bots/webapps#validating-data-received-via-the-mini-app
//   https://core.telegram.org/widgets/login-legacy#checking-authorization
import { createHash, createHmac } from 'node:crypto';

interface Person {
  id: number;
  first_name?: string;
  username?: string;
  language_code?: string;
}

const now = () => Math.floor(Date.now() / 1000);

function sealed(fields: Record<string, string>, key: Buffer): string {
  const lines = Object.keys(fields).sort().map((name) => `${name}=${fields[name]}`).join('\n');
  return new URLSearchParams({ ...fields, hash: createHmac('sha256', key).update(lines).digest('hex') }).toString();
}

/** The start data of a Mini App. `at`: when it was signed, in seconds. */
export const signInitData = (user: Person, botToken: string, at = now()): string =>
  sealed({ auth_date: String(at), user: JSON.stringify(user) }, createHmac('sha256', 'WebAppData').update(botToken).digest());

/** What stands in the address of a page that a button of the bot has opened. */
export const signLogin = ({ id, ...user }: Omit<Person, 'language_code'>, botToken: string, at = now()): string =>
  sealed({ id: String(id), ...user, auth_date: String(at) }, createHash('sha256').update(botToken).digest());
