// Whether the page believes that Telegram has opened it. If it does, it speaks to the bot in the
// name of whoever signed the address, so a link alone must not be enough.
import { afterEach, describe, expect, it, vi } from 'vitest';

afterEach(() => vi.unstubAllGlobals());

/** Telegram's own script, as the app of this kind and age brings it. */
async function inside(app: object): Promise<typeof import('../miniapp/src/telegram.js')> {
  vi.resetModules();
  const WebApp = { initData: 'user=1', platform: 'ios', showScanQrPopup: () => undefined, isVersionAtLeast: () => true, ...app };
  vi.stubGlobal('window', { external: {}, Telegram: { WebApp } });
  vi.stubGlobal('location', { hash: SIGNED });
  vi.stubGlobal('document', { querySelector: () => null });
  return import('../miniapp/src/telegram.js');
}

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

describe('the camera that reads a code', () => {
  it('is offered only where Telegram has one: on a phone, in an app that is new enough', async () => {
    const can = async (app: object) => (await inside(app)).canScan();
    expect([await can({}), await can({ platform: 'android' }), await can({ platform: 'android_x' })]).toEqual([true, true, true]);
    const without = [{ platform: 'tdesktop' }, { platform: 'macos' }, { platform: 'webk' }, { platform: undefined }, { isVersionAtLeast: (v: string) => v !== '6.4' }, { showScanQrPopup: undefined }, { initData: '' }];
    for (const app of without) expect(await can(app), JSON.stringify(app)).toBe(false);
  });

  it('is asked with a hint, gives back what it has read, and closes', async () => {
    const popup = vi.fn();
    const read = vi.fn();
    (await inside({ showScanQrPopup: popup })).scanCode('hold it there', read);
    const [asked, seen] = popup.mock.calls[0];
    expect(asked).toEqual({ text: 'hold it there' });
    expect([seen('0x12'), read.mock.calls]).toEqual([true, [['0x12']]]);
  });
});
