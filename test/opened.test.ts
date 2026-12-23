// Whether the page believes that Telegram has opened it. If it does, it speaks to the bot in the
// name of whoever signed the address, so a link alone must not be enough.
import { afterEach, describe, expect, it, vi } from 'vitest';

afterEach(() => vi.unstubAllGlobals());

const SIGNED = '#tgWebAppData=user%3D1%26hash%3Dab&tgWebAppVersion=9.1';

/** Opens the page in a window like this. `script`: this copy of the app belongs to a bot. */
async function open(around: object, { hash = SIGNED, script = true } = {}): Promise<boolean> {
  vi.resetModules();
  const window: Record<string, unknown> = { external: {}, ...around };
  window.parent ??= window;
  vi.stubGlobal('window', window);
  vi.stubGlobal('location', { hash });
  vi.stubGlobal('document', { querySelector: () => (script ? { content: 'https://telegram.org/js/telegram-web-app.js' } : null) });
  return (await import('../miniapp/src/opened.js')).byTelegram;
}

describe('a page with a sign-in in its address', () => {
  it.each([
    ['the app on a phone or a computer', { TelegramWebviewProxy: { postEvent: () => undefined } }],
    ['the old app for Windows phones', { external: { notify: () => undefined } }],
    ['Telegram in a browser, which shows it in a frame', { parent: {} }],
  ])('belongs to Telegram when Telegram is around it: %s', async (_, around) => {
    expect(await open(around)).toBe(true);
  });

  it('is a page like any other in a browser: somebody may have sent that link', async () => {
    expect(await open({})).toBe(false);
    expect(await open({ external: undefined })).toBe(false);
  });

  it('belongs to nobody without a sign-in, or when this copy of the app has no bot', async () => {
    const telegram = { TelegramWebviewProxy: {} };
    expect(await open(telegram, { hash: '' })).toBe(false);
    expect(await open(telegram, { hash: '#words=tgWebAppData' })).toBe(false);
    expect(await open(telegram, { script: false })).toBe(false);
  });
});
