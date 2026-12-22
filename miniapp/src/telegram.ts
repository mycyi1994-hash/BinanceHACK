// The parts of Telegram's mini app interface this app uses, each with an answer for an ordinary
// browser, where none of it exists. https://core.telegram.org/bots/webapps
type Callback<T> = (error: string | null, value?: T) => void;

interface TelegramStorage {
  setItem(key: string, value: string, callback?: Callback<boolean>): void;
  getItem(key: string, callback: Callback<string | null>): void;
}

interface TelegramWebApp {
  initData: string;
  initDataUnsafe?: { user?: { language_code?: string } };
  colorScheme?: 'light' | 'dark';
  isVersionAtLeast(version: string): boolean;
  ready(): void;
  expand(): void;
  close(): void;
  openLink(url: string): void;
  onEvent(event: string, fn: () => void): void;
  setHeaderColor(color: string): void;
  setBackgroundColor(color: string): void;
  setBottomBarColor(color: string): void;
  enableClosingConfirmation(): void;
  disableClosingConfirmation(): void;
  disableVerticalSwipes(): void;
  BackButton: { show(): void; hide(): void; onClick(fn: () => void): void };
  HapticFeedback: { impactOccurred(style: 'light'): void; notificationOccurred(type: 'success' | 'error' | 'warning'): void; selectionChanged(): void };
  SecureStorage?: TelegramStorage;
  DeviceStorage?: TelegramStorage;
}

declare global {
  interface Window {
    Telegram?: { WebApp?: TelegramWebApp };
  }
}

export const tg = globalThis.window?.Telegram?.WebApp;
/** False when the page is opened in an ordinary browser: there is no bot behind it, and nothing is sent to one. */
export const inTelegram = Boolean(tg?.initData);

/** Runs something only where Telegram knows it: older apps refuse newer calls. */
function since(version: string, run: (app: TelegramWebApp) => void): void {
  if (!inTelegram || !tg?.isVersionAtLeast(version)) return;
  try {
    run(tg);
  } catch {
    // A convenience of the frame around the page. The page works without it.
  }
}

// ---------- the frame around the page ----------

export function openFrame(onBack: () => void): void {
  if (!inTelegram) return;
  document.documentElement.dataset.in = 'telegram';
  tg!.ready();
  tg!.expand();
  // Scrolling a list must not close the whole app.
  since('7.7', (t) => t.disableVerticalSwipes());
  since('6.1', (t) => t.BackButton.onClick(onBack));
}

export const showBack = (yes: boolean) => since('6.1', (t) => (yes ? t.BackButton.show() : t.BackButton.hide()));
export const askBeforeClosing = (yes: boolean) => since('6.2', (t) => (yes ? t.enableClosingConfirmation() : t.disableClosingConfirmation()));
export const buzz = (kind: 'tap' | 'pick' | 'success' | 'error') =>
  since('6.1', ({ HapticFeedback: h }) => (kind === 'tap' ? h.impactOccurred('light') : kind === 'pick' ? h.selectionChanged() : h.notificationOccurred(kind)));

/** Back to the chat. */
export const closeApp = () => tg?.close();

/** Telegram's own bars take the page's colour, so the app does not look framed. */
function paintFrame(): void {
  const colour = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  since('6.9', (t) => t.setHeaderColor(colour));
  since('6.1', (t) => t.setBackgroundColor(colour));
  since('7.10', (t) => t.setBottomBarColor(colour));
}

/** Light or dark: Telegram's setting inside Telegram, the system's in a browser. Follows when it changes. */
export function followTheme(): void {
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const apply = () => {
    document.documentElement.dataset.theme = (inTelegram ? tg!.colorScheme === 'dark' : system.matches) ? 'dark' : 'light';
    paintFrame();
  };
  apply();
  if (inTelegram) tg!.onEvent('themeChanged', apply);
  else system.addEventListener('change', apply);
}

export const languageTag = () => tg?.initDataUnsafe?.user?.language_code ?? navigator.language;

export function openLink(url: string): void {
  if (inTelegram) tg!.openLink(url);
  else window.open(url, '_blank', 'noopener,noreferrer');
}

// ---------- keeping the key ----------

export type Kept = 'secure' | 'device' | 'browser';

const call = <T>(run: (cb: Callback<T>) => void) =>
  new Promise<T | undefined>((resolve, reject) => {
    try {
      run((error, value) => (error ? reject(new Error(error)) : resolve(value)));
    } catch (e) {
      reject(e);
    }
  });

function stores(): Array<[Kept, TelegramStorage]> {
  if (!inTelegram || !tg?.isVersionAtLeast('9.0')) return [];
  const out: Array<[Kept, TelegramStorage]> = [];
  if (tg.SecureStorage) out.push(['secure', tg.SecureStorage]);
  if (tg.DeviceStorage) out.push(['device', tg.DeviceStorage]);
  return out;
}

/** Keeps a secret on this device: the phone's secure storage first, then plainer storage. */
export async function keep(key: string, value: string): Promise<Kept> {
  for (const [kind, store] of stores()) {
    try {
      if (await call<boolean>((cb) => store.setItem(key, value, cb))) return kind;
    } catch {
      // Not available on this Telegram app (for example on a desktop): try the next one.
    }
  }
  localStorage.setItem(key, value);
  return 'browser';
}

export async function recall(key: string): Promise<{ value: string; kept: Kept } | null> {
  for (const [kind, store] of stores()) {
    try {
      const value = await call<string | null>((cb) => store.getItem(key, cb));
      if (value) return { value, kept: kind };
    } catch {
      // Try the next one.
    }
  }
  const value = localStorage.getItem(key);
  return value ? { value, kept: 'browser' } : null;
}

// ---------- the bot server ----------

export async function api<T>(path: string, body?: unknown): Promise<{ status: number; data: T }> {
  const res = await fetch(path, {
    method: body === undefined ? 'GET' : 'POST',
    headers: {
      'x-telegram-init-data': tg?.initData ?? '',
      // So that "every day at nine" and the dates in the chat are the person's own.
      'x-time-zone': Intl.DateTimeFormat().resolvedOptions().timeZone ?? '',
      ...(body === undefined ? {} : { 'content-type': 'application/json' }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  return { status: res.status, data: (await res.json().catch(() => ({}))) as T };
}
