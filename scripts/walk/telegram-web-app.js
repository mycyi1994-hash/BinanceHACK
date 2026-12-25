// A stand-in for https://telegram.org/js/telegram-web-app.js, for the walks, the pictures and the
// film. Like the real one it reads who opened the page from the address and keeps that for a reload.
// What the app asks of Telegram is written down in window.__telegram, so that a walk can look at it.
//
// The answers of the two storages follow the real script (read on 2026-12-22): the callback gets an
// error or null first, then the value, and as a third word whether something could be brought back.
(() => {
  const asked = window.__walk?.telegram ?? {};
  const params = new URLSearchParams(location.hash.slice(1));
  const kept = JSON.parse(sessionStorage.getItem('__telegram__initParams') ?? '{}');
  for (const name of ['tgWebAppData', 'tgWebAppVersion', 'tgWebAppPlatform']) if (params.get(name)) kept[name] = params.get(name);
  sessionStorage.setItem('__telegram__initParams', JSON.stringify(kept));

  const { tgWebAppData: initData = '', tgWebAppVersion: version = '6.0', tgWebAppPlatform: platform = 'unknown' } = kept;
  const user = JSON.parse(new URLSearchParams(initData).get('user') ?? 'null') ?? undefined;
  const seen = { back: false, closed: 0, links: [], asksBeforeClosing: false, colours: {}, taps: [], scanning: undefined };
  const on = {};
  const onBack = [];

  const newer = (a, b) => {
    const [x, y] = [a, b].map((v) => v.split('.').map(Number));
    return x[0] !== y[0] ? x[0] > y[0] : (x[1] ?? 0) >= (y[1] ?? 0);
  };
  const since = (v, name, run) => (...args) => {
    if (!newer(version, v)) throw new Error('WebAppMethodUnsupported');
    return run(...args);
  };

  /** `asked[name]`: undefined, 'silent' (never answers), 'broken', 'asleep' (an earlier installation left something), or 'withheld' (that, and it does not come back). */
  const storage = (name) => {
    const drawer = `telegram-${name}`;
    const all = () => JSON.parse(localStorage.getItem(drawer) ?? '{}');
    const put = (next) => localStorage.setItem(drawer, JSON.stringify(next));
    /** What this installation wrote itself, or got back. */
    const wake = (key) => sessionStorage.setItem(`${drawer}-awake-${key}`, 'yes');
    const answer = (callback, run) => {
      if (asked[name] === 'silent') return;
      setTimeout(() => (asked[name] === 'broken' ? callback?.('UNKNOWN_ERROR') : run()), 5);
    };
    return {
      setItem: since('9.0', name, (key, value, callback) => answer(callback, () => {
        put({ ...all(), [key]: value });
        wake(key);
        callback?.(null, true);
      })),
      getItem: since('9.0', name, (key, callback) => answer(callback, () => {
        const value = all()[key] ?? null;
        const asleep = ['asleep', 'withheld'].includes(asked[name]) && value !== null && !sessionStorage.getItem(`${drawer}-awake-${key}`);
        callback?.(null, asleep ? null : value, asleep);
      })),
      removeItem: since('9.0', name, (key, callback) => answer(callback, () => {
        const { [key]: _, ...rest } = all();
        put(rest);
        callback?.(null, true);
      })),
      ...(name === 'secure' ? { restoreItem: since('9.0', name, (key, callback) => answer(callback, () => (asked[name] === 'withheld' ? callback?.('NOT_RESTORED') : (wake(key), callback?.(null, all()[key] ?? null))))) } : {}),
    };
  };

  /** How high the page may be, as Telegram says it. Until it has, that is the whole window. */
  const high = (height) => ['height', 'stable-height'].forEach((name) => document.documentElement.style.setProperty(`--tg-viewport-${name}`, height));
  high('100vh');

  window.__telegram = Object.assign(seen, { high: (px) => high(`${px}px`), pressBack: () => onBack.forEach((fn) => fn()), say: (event) => (on[event] ?? []).forEach((fn) => fn()) });
  window.Telegram = {
    WebApp: {
      initData, initDataUnsafe: { user }, version, platform,
      colorScheme: matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
      isVersionAtLeast: (v) => newer(version, v),
      ready() {},
      expand() {},
      close: () => void seen.closed++,
      openLink: (url) => void seen.links.push(url),
      // The window stays open until the page says that it has what it wanted: __telegram.show(code) holds one in front of it.
      // Before 7.7 Telegram did not say that somebody had closed it by hand, and the script opens no second one.
      showScanQrPopup: since('6.4', 'scanning', ({ text }, read) => {
        if (seen.scanning !== undefined) throw new Error('WebAppScanQrPopupOpened');
        seen.scanning = text;
        seen.show = (code) => void (read(code) === true && (seen.scanning = undefined));
      }),
      closeScanQrPopup: since('6.4', 'scanning', () => void (seen.scanning = undefined)),
      onEvent: (event, fn) => void (on[event] ??= []).push(fn),
      setHeaderColor: since('6.1', 'setHeaderColor', (c) => void (seen.colours.header = c)),
      setBackgroundColor: since('6.1', 'setBackgroundColor', (c) => void (seen.colours.ground = c)),
      setBottomBarColor: since('7.10', 'setBottomBarColor', (c) => void (seen.colours.foot = c)),
      enableClosingConfirmation: since('6.2', 'closing', () => void (seen.asksBeforeClosing = true)),
      disableClosingConfirmation: since('6.2', 'closing', () => void (seen.asksBeforeClosing = false)),
      disableVerticalSwipes: since('7.7', 'swipes', () => {}),
      BackButton: { show: () => void (seen.back = true), hide: () => void (seen.back = false), onClick: (fn) => void onBack.push(fn) },
      HapticFeedback: { impactOccurred: () => void seen.taps.push('tap'), notificationOccurred: (kind) => void seen.taps.push(kind), selectionChanged: () => void seen.taps.push('pick') },
      SecureStorage: storage('secure'),
      DeviceStorage: storage('device'),
    },
  };
})();
