// What whoever runs the bot can set: what is taken as it is, and what is refused with a word on why.
import { describe, expect, it } from 'vitest';
import { readSettings } from '../src/bot/settings.js';

const TOKEN = '123456:played';
const LIVE = { BOT_TOKEN: TOKEN, MODE: 'live', DATA_KEY: 'a phrase of twenty characters', PUBLIC_URL: 'https://bot.example' };
/** What is said about these settings, one line for each that cannot be right. */
const said = (env: Record<string, string>): string[] => {
  try {
    readSettings({ BOT_TOKEN: TOKEN, ...env });
    return [];
  } catch (e) {
    return (e as Error).message.split('\n');
  }
};

describe('the settings of the bot', () => {
  it('need nothing but a token to try it, and what is left empty counts as not set', () => {
    // The phone screens open in the browser: Telegram's terms leave a bot alone that brings no Mini App.
    const plain = { token: TOKEN, mode: 'practice', appUrl: undefined, miniApp: false, port: 8787, dataFile: './data/store.json', dataKey: undefined, gasFunder: undefined, operatorChatId: undefined, telegramRoot: undefined, aiOrders: false };
    expect(readSettings({ BOT_TOKEN: TOKEN })).toEqual(plain);
    expect(readSettings({ BOT_TOKEN: ` ${TOKEN}\n`, MODE: '', PUBLIC_URL: ' ', MINI_APP: '', PORT: '', DATA_FILE: '', DATA_KEY: '', GAS_FUNDER_KEY: '', OPERATOR_CHAT_ID: '', TELEGRAM_API_ROOT: '', AI_ORDERS: '' })).toEqual(plain);
  });

  it('are taken without what surrounds them', () => {
    const set = readSettings({ ...LIVE, MODE: ' Live ', PUBLIC_URL: ' https://bot.example// ', MINI_APP: 'On', PORT: '80', DATA_FILE: ' /data/x.json ', OPERATOR_CHAT_ID: ' 42 ', TELEGRAM_API_ROOT: 'http://127.0.0.1:81/', AI_ORDERS: 'ON', GAS_FUNDER_KEY: '11'.repeat(32) });
    expect(set).toMatchObject({ mode: 'live', appUrl: 'https://bot.example', miniApp: true, port: 80, dataFile: '/data/x.json', operatorChatId: 42, telegramRoot: 'http://127.0.0.1:81', aiOrders: true });
    // A key may come with or without 0x in front.
    expect(readSettings({ BOT_TOKEN: TOKEN, GAS_FUNDER_KEY: `0x${'11'.repeat(32)}` }).gasFunder!.address).toBe(set.gasFunder!.address);
  });

  it('take the address that Railway gives, unless there is another one', () => {
    const railway = { BOT_TOKEN: TOKEN, RAILWAY_PUBLIC_DOMAIN: 'x.up.railway.app' };
    expect(readSettings(railway).appUrl).toBe('https://x.up.railway.app');
    expect(readSettings({ ...railway, PUBLIC_URL: 'https://bot.example' }).appUrl).toBe('https://bot.example');
  });

  it.each<[Record<string, string>, RegExp]>([
    [{ BOT_TOKEN: '' }, /^BOT_TOKEN is missing/],
    [{ BOT_TOKEN: '@AnomaEASYbot' }, /^BOT_TOKEN is not the token of a bot(?!.*AnomaEASY)/],
    [{ MODE: 'pratice' }, /^MODE is "pratice"\. It has to be "live" or "practice"/],
    [{ ...LIVE, DATA_KEY: '' }, /Missing: DATA_KEY\.$/],
    [{ ...LIVE, PUBLIC_URL: '' }, /Missing: PUBLIC_URL\.$/],
    [{ ...LIVE, PUBLIC_URL: '', DATA_KEY: '' }, /Missing: DATA_KEY, PUBLIC_URL\.$/],
    // Telegram opens none of these, and then Start would get no answer at all.
    [{ PUBLIC_URL: 'http://bot.example' }, /^PUBLIC_URL is "http:\/\/bot\.example"\. It has to .* begin with https:/],
    [{ PUBLIC_URL: 'bot.example' }, /^PUBLIC_URL is "bot\.example"/],
    [{ PUBLIC_URL: 'yes' }, /^PUBLIC_URL is "yes"/],
    [{ PUBLIC_URL: 'https://bot.example/?a=1' }, /^PUBLIC_URL is/],
    // The phone screens are at the root of this server and nowhere else.
    [{ PUBLIC_URL: 'https://bot.example/app' }, /^PUBLIC_URL is "https:\/\/bot\.example\/app"\. .* with nothing behind the name/],
    [{ MINI_APP: 'yes' }, /^MINI_APP is "yes"\. It has to be "on" or "off"/],
    [{ PORT: 'web' }, /^PORT is "web"/],
    [{ PORT: '65536' }, /^PORT is "65536"/],
    [{ OPERATOR_CHAT_ID: '@somebody' }, /^OPERATOR_CHAT_ID is "@somebody"\. It has to be a number/],
    [{ TELEGRAM_API_ROOT: 'telegram' }, /^TELEGRAM_API_ROOT is "telegram"/],
    [{ AI_ORDERS: 'yes' }, /^AI_ORDERS is "yes"\. It has to be "on" or "off"/],
    // The key is not repeated.
    [{ GAS_FUNDER_KEY: '0x12ab34cd' }, /^GAS_FUNDER_KEY is not a private key(?!.*12ab)/],
  ])('refuse %j', (env, why) => {
    const lines = said(env);
    expect(lines).toHaveLength(1);
    expect(lines[0]).toMatch(why);
  });

  it('name everything that is wrong at once', () => {
    expect(said({ BOT_TOKEN: '', MODE: 'x', PORT: 'x' }).map((line) => line.split(' ')[0])).toEqual(['BOT_TOKEN', 'MODE', 'PORT']);
  });

  it('allow a group for the reports', () => {
    expect(readSettings({ BOT_TOKEN: TOKEN, OPERATOR_CHAT_ID: '-1001234' }).operatorChatId).toBe(-1001234);
  });
});
