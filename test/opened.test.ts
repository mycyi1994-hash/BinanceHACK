// Whether the page believes that Telegram has opened it. If it does, it speaks to the bot in the
// name of whoever signed the address, so a link alone must not be enough. And what becomes of the
// sign-in that Telegram adds to the address when it opens the phone's browser instead.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { linkTo } from '../src/core/links.js';

afterEach(() => vi.unstubAllGlobals());

/** Telegram's own script, as the app of this kind and age brings it. */
async function inside(app: object, around: object = {}): Promise<typeof import('../miniapp/src/telegram.js')> {
  vi.resetModules();
  const WebApp = { initData: 'user=1', platform: 'ios', showScanQrPopup: () => undefined, isVersionAtLeast: () => true, ...app };
  vi.stubGlobal('window', { external: {}, Telegram: { WebApp }, ...around });
  vi.stubGlobal('location', { hash: SIGNED, search: '' });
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
  vi.stubGlobal('location', { hash, search: '' });
  vi.stubGlobal('document', { querySelector: () => (script ? { content: 'https://telegram.org/js/telegram-web-app.js' } : null) });
  return (await import('../miniapp/src/opened.js')).byTelegram;
}

describe('the places that Telegram has for a key', () => {
  const [SecureStorage, DeviceStorage] = [{ name: 'secure' }, { name: 'device' }];
  /** Telegram's own question: is this app as new as that? */
  const asNewAs = (own: number) => ({ isVersionAtLeast: (asked: string) => own >= Number(asked) });

  it('are asked for where the app is new enough, the safer one first', async () => {
    const places = async (app: object) => (await inside(app)).telegramStores();
    expect(await places({ ...asNewAs(9), SecureStorage, DeviceStorage })).toEqual([['secure', SecureStorage], ['device', DeviceStorage]]);
    expect(await places({ ...asNewAs(9), DeviceStorage })).toEqual([['device', DeviceStorage]]);
    expect(await places({ ...asNewAs(9), SecureStorage })).toEqual([['secure', SecureStorage]]);
    expect(await places(asNewAs(9))).toEqual([]);
    // An older one has the names already, and answers none of them.
    expect(await places({ ...asNewAs(8), SecureStorage, DeviceStorage })).toEqual([]);
    // Its script lies in the page, but nobody has opened that inside Telegram.
    expect(await places({ ...asNewAs(9), initData: '', SecureStorage, DeviceStorage })).toEqual([]);
  });
});

describe('Telegram in a browser', () => {
  it('is told apart from its app: what such a page keeps is gone with the browser, and people are to know that', async () => {
    const frame = (inFrame: boolean) => { const self = {}; return { self, top: inFrame ? {} : self }; };
    const is = async (app: object, inFrame: boolean) => (await inside(app, frame(inFrame))).inBrowserTelegram;
    expect([await is({}, true), await is({}, false), await is({ initData: '' }, true)]).toEqual([true, false, false]);
  });
});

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

describe('a page that Telegram has opened in the phone’s browser', () => {
  const LOGIN = 'id=7&first_name=Mi+Na&username=mina&auth_date=1798200000&something_new=1&hash=' + 'ab'.repeat(32);
  /** What the browser of this window keeps until it is closed. */
  const drawer = (broken = false) => {
    const kept = new Map<string, string>();
    const or = <T>(work: () => T): T => {
      if (broken) throw new Error('The operation is insecure');
      return work();
    };
    return { getItem: (k: string) => or(() => kept.get(k) ?? null), setItem: (k: string, v: string) => or(() => void kept.set(k, v)), removeItem: (k: string) => or(() => void kept.delete(k)) };
  };
  async function arrive(search: string, { script = true, sessionStorage = drawer(), hash = '' } = {}) {
    vi.resetModules();
    const window: Record<string, unknown> = { external: {} };
    window.parent = window;
    let address = '';
    vi.stubGlobal('window', window);
    vi.stubGlobal('location', { hash, search, pathname: '/' });
    vi.stubGlobal('history', { state: null, replaceState: (_: unknown, __: string, to: string) => void (address = to) });
    vi.stubGlobal('sessionStorage', sessionStorage);
    vi.stubGlobal('document', { querySelector: () => (script ? { content: 'x' } : null) });
    return { ...(await import('../miniapp/src/opened.js')), address: () => address };
  }

  it('takes the sign-in out of the address, every field of it, and leaves what this app has written there', async () => {
    const page = await arrive(`?screen=trade&practice=1&${LOGIN}`);
    // Telegram signs all it sends. A field that is new one day must not get lost.
    expect(page.login).toBe(LOGIN);
    expect(page.address()).toBe('/?screen=trade&practice=1');
    expect((await arrive(`?${LOGIN}`)).address()).toBe('/');
  });

  it('is whole behind every link that the bot can write: none of its own fields is taken for one of Telegram’s', async () => {
    const own = [{}, { place: 'eye' as const }, { order: 'a1' }, { offer: { plan: 'p1' } }, { offer: { buy: 'PEPE', amount: 10 } }, { offer: { sell: 'PEPE', share: 50 } }];
    for (const link of own.flatMap((x) => [linkTo(x), linkTo({ ...x, practice: true })])) {
      const page = await arrive(`${link || '?'}${link && '&'}${LOGIN}`);
      expect([page.login, page.address()], link).toEqual([LOGIN, `/${link}`]);
    }
  });

  it('still knows it when it is loaded again, and not once it was refused', async () => {
    const sessionStorage = drawer();
    await arrive(`?${LOGIN}`, { sessionStorage });
    const again = await arrive('?screen=eye', { sessionStorage });
    expect([again.login, again.address()]).toEqual([LOGIN, '']);
    again.forgetLogin();
    expect((await arrive('', { sessionStorage })).login).toBeUndefined();
    // Another one takes its place.
    await arrive(`?${LOGIN}`, { sessionStorage });
    expect((await arrive(`?id=8&hash=${'cd'.repeat(32)}`, { sessionStorage })).login).toBe(`id=8&hash=${'cd'.repeat(32)}`);
  });

  it('does without one where there is none, or no bot behind the page, and where the browser keeps nothing', async () => {
    expect((await arrive('?screen=eye&id=7')).login).toBeUndefined();
    expect((await arrive(`?${LOGIN}`, { script: false })).login).toBeUndefined();
    const nothingKept = await arrive(`?${LOGIN}`, { sessionStorage: drawer(true) });
    expect(nothingKept.login).toBe(LOGIN);
    expect(() => nothingKept.forgetLogin()).not.toThrow();
  });

  it('knows whose Telegram it is, and the way back to the chat', async () => {
    const assign = vi.fn();
    await arrive(`?${LOGIN}`);
    vi.stubGlobal('location', { hash: '', search: `?${LOGIN}`, pathname: '/', assign });
    vi.resetModules();
    const app = await import('../miniapp/src/telegram.js');
    expect([app.withBot, app.inTelegram, app.telegramUser()]).toEqual([true, false, { id: '7', name: '@mina' }]);
    app.closeApp('AnomaEASYbot');
    expect(assign).toHaveBeenCalledWith('https://t.me/AnomaEASYbot');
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
