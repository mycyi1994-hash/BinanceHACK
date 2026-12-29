// The parts of Telegram's mini app interface this app uses, each with an answer for an ordinary
// browser, where none of it exists. https://core.telegram.org/bots/webapps
import { HOME_PAGE, passOn } from '../../src/core/places';
import { byTelegram, login } from './opened';

type Callback<T> = (error: string | null, value?: T, canRestore?: boolean) => void;

/** Read from Telegram's own script. A client that knows nothing of it never calls back. */
export interface TelegramStorage {
  setItem(key: string, value: string, callback: Callback<boolean>): void;
  /** `canRestore`: an earlier installation left something here, see `restoreItem`. */
  getItem(key: string, callback: Callback<string | null>): void;
  removeItem(key: string, callback: Callback<boolean>): void;
  /** Asks the person whether it may come back. Only the secure storage has it. */
  restoreItem?(key: string, callback: Callback<string | null>): void;
}

interface TelegramWebApp {
  initData: string;
  /** For addresses at t.me. */
  openTelegramLink?(url: string): void;
  initDataUnsafe?: { user?: { id?: number; first_name?: string; username?: string; language_code?: string } };
  colorScheme?: 'light' | 'dark';
  platform?: string;
  isVersionAtLeast(version: string): boolean;
  ready(): void;
  expand(): void;
  close(): void;
  openLink(url: string): void;
  /** The window closes once the answer is `true`. */
  showScanQrPopup?(o: { text?: string }, read: (text: string) => boolean): void;
  closeScanQrPopup?(): void;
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
    /** Put into the page by the Telegram app that shows it. */
    TelegramWebviewProxy?: unknown;
  }
}

export const tg = globalThis.window?.Telegram?.WebApp;
/** The page is open inside Telegram, with Telegram's frame around it and Telegram's storage for keys. */
export const inTelegram = Boolean(tg?.initData);
/** A bot is behind this page, and Telegram has said who is here: inside Telegram, or in the phone's browser. Without one, nothing is sent to any. */
export const withBot = inTelegram || login !== undefined;
/** Telegram itself runs in a browser and shows this page inside its own. Safari keeps what such a page stores only until it is closed. */
export const inBrowserTelegram = inTelegram && window.top !== window.self;
/** Telegram opened the page, but its script did not come. The key may lie in Telegram's storage, out of reach. */
export const cutOff = byTelegram && !inTelegram;

/** Whose Telegram this is: the number that never changes, and a name to show. */
export const telegramUser = (): { id: string; name: string } | undefined => {
  const user = inTelegram ? tg?.initDataUnsafe?.user : (Object.fromEntries(new URLSearchParams(login)) as { id?: string; first_name?: string; username?: string });
  return user?.id ? { id: String(user.id), name: user.username ? `@${user.username}` : (user.first_name ?? '') } : undefined;
};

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
/**
 * What a browser can make felt, in milliseconds on, off, on. Only how something ended: whether a phone may answer every
 * touch is set in its system, and of that a page learns nothing. An iPhone's browser cannot do it at all.
 */
const PULSES: Record<string, number[]> = { success: [16, 90, 16], error: [24, 70, 24, 70, 24] };
/** Lets the hand feel it. */
export function buzz(kind: 'tap' | 'pick' | 'success' | 'error'): void {
  if (inTelegram) since('6.1', ({ HapticFeedback: h }) => (kind === 'tap' ? h.impactOccurred('light') : kind === 'pick' ? h.selectionChanged() : h.notificationOccurred(kind)));
  // Before anybody has touched the page it is not allowed to.
  else if (PULSES[kind] && 'vibrate' in navigator && navigator.userActivation?.hasBeenActive) navigator.vibrate(PULSES[kind]);
}

/** Back to the chat. `bot`: its name in Telegram, for the way there from a browser. */
export const closeApp = (bot?: string): void => (inTelegram ? tg!.close() : bot ? location.assign(`https://t.me/${bot}`) : undefined);

/** The bars around the page take its colour, Telegram's own and a browser's, so the app does not look framed. */
function paintFrame(): void {
  const colour = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name=theme-color]')) meta.content = colour;
  since('6.9', (t) => t.setHeaderColor(colour));
  since('6.1', (t) => t.setBackgroundColor(colour));
  since('7.10', (t) => t.setBottomBarColor(colour));
}

/** With whose eyes the app is looked at: one's own, those of others, or of others where an ordinary bot has left everything in the open. */
let eyes: 'others' | 'open' | undefined;
let apply = (): void => undefined;
export function lookWith(whose?: typeof eyes): void {
  if (eyes === whose) return;
  eyes = whose;
  apply();
}

/** Light or dark: Telegram's setting inside Telegram, the system's in a browser. Follows when it changes. */
export function followTheme(): void {
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  apply = () => {
    const root = document.documentElement;
    root.dataset.theme = eyes === 'others' || (!eyes && (inTelegram ? tg!.colorScheme === 'dark' : system.matches)) ? 'dark' : 'light';
    if (eyes) root.dataset.eyes = eyes;
    else delete root.dataset.eyes;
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

/** Hands the address of the web page to whatever this phone has for telling others. False: it has nothing, or did not open it. */
export async function shareWith(text: string): Promise<boolean> {
  if (inTelegram && tg!.openTelegramLink) {
    tg!.openTelegramLink(passOn(text));
    return true;
  }
  try {
    await navigator.share({ text, url: HOME_PAGE });
    return true;
  } catch (e) {
    // Closed again without a choice: that is no fault.
    return (e as Error | undefined)?.name === 'AbortError';
  }
}

/** Telegram on a phone has a window that reads QR codes. For a browser there is one of our own, see camera.ts. */
export const canScan = (): boolean => inTelegram && /^(ios|android)/.test(tg!.platform ?? '') && tg!.isVersionAtLeast('6.4') && Boolean(tg!.showScanQrPopup);
/** Opens it. `read` gets what stands in the first code that it sees. */
export const scanCode = (hint: string, read: (text: string) => void) =>
  since('6.4', (t) => {
    // Before 7.7 nobody says that the window was closed by hand, and Telegram's script opens no second one while it takes the first for open.
    t.closeScanQrPopup?.();
    t.showScanQrPopup?.({ text: hint }, (text) => (read(text), true));
  });

/** The places Telegram offers for keeping something on this phone, the better one first. Older apps have none. */
export function telegramStores(): Array<['secure' | 'device', TelegramStorage]> {
  if (!inTelegram || !tg?.isVersionAtLeast('9.0')) return [];
  const out: Array<['secure' | 'device', TelegramStorage]> = [];
  if (tg.SecureStorage) out.push(['secure', tg.SecureStorage]);
  if (tg.DeviceStorage) out.push(['device', tg.DeviceStorage]);
  return out;
}
