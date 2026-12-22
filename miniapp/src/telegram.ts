// The parts of Telegram's mini app interface this app uses.
// https://core.telegram.org/bots/webapps
type Callback<T> = (error: string | null, value?: T) => void;

interface TelegramStorage {
  setItem(key: string, value: string, callback?: Callback<boolean>): void;
  getItem(key: string, callback: Callback<string | null>): void;
}

interface TelegramWebApp {
  initData: string;
  isVersionAtLeast(version: string): boolean;
  ready(): void;
  expand(): void;
  close(): void;
  SecureStorage?: TelegramStorage;
  DeviceStorage?: TelegramStorage;
}

declare global {
  interface Window {
    Telegram?: { WebApp?: TelegramWebApp };
  }
}

export const tg = window.Telegram?.WebApp;
/** False when the page is opened in an ordinary browser: preview only, nothing is sent to the bot. */
export const inTelegram = Boolean(tg?.initData);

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

export async function api<T>(path: string, body?: unknown): Promise<{ status: number; data: T }> {
  const res = await fetch(path, {
    method: body === undefined ? 'GET' : 'POST',
    headers: { 'x-telegram-init-data': tg?.initData ?? '', ...(body === undefined ? {} : { 'content-type': 'application/json' }) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  return { status: res.status, data: (await res.json().catch(() => ({}))) as T };
}
