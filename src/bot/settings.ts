// What whoever runs the bot has set, read from the environment and checked before anything starts.
//   BOT_TOKEN          the token @BotFather gives (required)
//   MODE               practice (default: pretend money only) or live (real accounts, and pretend
//                      money for whoever wants to try first). Prices are real in both.
//   PUBLIC_URL         public https address where this server is reachable (needed for the phone screens).
//                      On Railway it may be left out: the generated domain is used.
//   MINI_APP           off (default): the phone screens open in the phone's browser, and @BotFather has to know
//                      their address (/setdomain). on: they open inside Telegram. Telegram's terms allow that
//                      only to apps on the TON blockchain, and this one is on BNB Chain. See HOSTING.md.
//   PORT               port of the web server (default 8787)
//   DATA_FILE          where people, their orders and the view-only keys are kept (default ./data/store.json)
//   DATA_KEY           encrypts that file (required in live mode): 32 random bytes in base64, or any
//                      phrase of 20 characters or more
//   GAS_FUNDER_KEY     optional, live: private key of an ordinary address with a few dollars of BNB; the bot
//                      then offers to pay the one network fee of a new deposit address (see gas.ts)
//   OPERATOR_CHAT_ID   optional: the Telegram number of whoever runs the bot (send it /id to learn
//                      yours). Gets a short message when something breaks, at most one an hour per
//                      kind of trouble, and never about whom.
//   TELEGRAM_API_ROOT  optional: where Telegram's Bot API answers, if you run a copy of its server
//   AI_ORDERS          optional, "on": Claude may be asked about sentences the built-in reader does
//                      not understand, if the person agrees (see understand.ts); needs Anthropic credentials
import type { Hex, PrivateKeyAccount } from 'viem';
import { privateKeyToAccount } from 'viem/accounts';

export interface BotSettings {
  token: string;
  mode: 'practice' | 'live';
  appUrl?: string;
  miniApp: boolean;
  port: number;
  dataFile: string;
  dataKey?: string;
  gasFunder?: PrivateKeyAccount;
  operatorChatId?: number;
  telegramRoot?: string;
  aiOrders: boolean;
}

const isAddress = (text: string, ...schemes: string[]): boolean => URL.canParse(text) && schemes.includes(new URL(text).protocol) && !/[?#]/.test(text);

/** Throws when something cannot be right, with one line for each: what is wrong, and what belongs there. */
export function readSettings(env: Record<string, string | undefined>): BotSettings {
  /** Left empty counts as not set. */
  const get = (name: string): string | undefined => env[name]?.trim() || undefined;
  const wrong: string[] = [];

  const token = get('BOT_TOKEN') ?? '';
  if (!token) wrong.push('BOT_TOKEN is missing. Create a bot with @BotFather in Telegram and set its token.');
  else if (!/^\d+:\S+$/.test(token)) wrong.push('BOT_TOKEN is not the token of a bot. @BotFather gives it in the form 123456789:ABC…');

  // A slip of the finger must not leave people with pretend money who think it is real, or the other way round.
  const mode = get('MODE')?.toLowerCase() ?? 'practice';
  if (mode !== 'live' && mode !== 'practice') wrong.push(`MODE is "${get('MODE')}". It has to be "live" or "practice".`);

  // Railway names the service's public domain itself, without the https:// in front.
  const railway = get('RAILWAY_PUBLIC_DOMAIN');
  const appUrl = (get('PUBLIC_URL') ?? (railway && `https://${railway}`))?.replace(/\/+$/, '');
  if (appUrl && (!isAddress(appUrl, 'https:') || new URL(appUrl).pathname !== '/')) wrong.push(`PUBLIC_URL is "${appUrl}". It has to be the public address of this server and begin with https://, with nothing behind the name. Telegram finds no phone screens at any other address.`);

  const inside = get('MINI_APP')?.toLowerCase() ?? 'off';
  if (inside !== 'on' && inside !== 'off') wrong.push(`MINI_APP is "${get('MINI_APP')}". It has to be "on" or "off".`);

  const dataKey = get('DATA_KEY');
  const missing = [!dataKey && 'DATA_KEY', !appUrl && 'PUBLIC_URL'].filter(Boolean);
  if (mode === 'live' && missing.length) {
    wrong.push(`Live mode needs DATA_KEY (to encrypt what is kept about people) and PUBLIC_URL (the public https address of this server; the phone signs every order there). Missing: ${missing.join(', ')}.`);
  }

  const port = get('PORT') ?? '8787';
  if (!/^\d{1,5}$/.test(port) || Number(port) > 65_535) wrong.push(`PORT is "${port}". It has to be a number up to 65535.`);

  const operator = get('OPERATOR_CHAT_ID');
  if (operator && !/^-?\d+$/.test(operator)) wrong.push(`OPERATOR_CHAT_ID is "${operator}". It has to be a number, not a name. Send the bot /id to learn yours.`);

  const telegramRoot = get('TELEGRAM_API_ROOT')?.replace(/\/+$/, '');
  if (telegramRoot && !isAddress(telegramRoot, 'https:', 'http:')) wrong.push(`TELEGRAM_API_ROOT is "${telegramRoot}". It has to be the address of a Bot API server, or be left out.`);

  const ai = get('AI_ORDERS')?.toLowerCase() ?? 'off';
  if (ai !== 'on' && ai !== 'off') wrong.push(`AI_ORDERS is "${get('AI_ORDERS')}". It has to be "on" or "off".`);

  let gasFunder: PrivateKeyAccount | undefined;
  try {
    // With or without 0x in front.
    const key = get('GAS_FUNDER_KEY')?.replace(/^(0x)?/i, '0x');
    gasFunder = key ? privateKeyToAccount(key as Hex) : undefined;
  } catch {
    // The key itself is not repeated.
    wrong.push('GAS_FUNDER_KEY is not a private key. It has 64 digits from 0 to 9 and a to f, with or without 0x in front.');
  }

  if (wrong.length) throw new Error(wrong.join('\n'));
  return {
    token,
    mode: mode as BotSettings['mode'],
    appUrl,
    miniApp: inside === 'on',
    port: Number(port),
    dataFile: get('DATA_FILE') ?? './data/store.json',
    dataKey,
    gasFunder,
    operatorChatId: operator ? Number(operator) : undefined,
    telegramRoot,
    aiOrders: ai === 'on',
  };
}
