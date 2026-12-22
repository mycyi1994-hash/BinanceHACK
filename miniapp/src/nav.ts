// Moving between screens. A screen is a function that draws itself; the ones to go back to are
// kept in a list. In a browser the list follows the browser's own back button; inside Telegram,
// Telegram's back arrow. One sheet at a time can lie on top, and going back closes it first.
import { t } from './state';
import { askBeforeClosing, inTelegram, showBack } from './telegram';
import { esc, icon } from './ui';

export type Screen = () => void | Promise<void>;

/** One drawn screen. When it has been left, late answers write into it without any effect. */
export interface Page {
  root: HTMLElement;
  readonly live: boolean;
  el: <T extends HTMLElement = HTMLElement>(id: string) => T;
  /** Like `el`, for something that may not be there. */
  has: (id: string) => HTMLElement | null;
  /** Runs `fn` when that element is pressed. */
  on: (id: string, fn: (e: MouseEvent) => void) => void;
  /** The same for everything marked `data-do="name"`, also what is drawn later. `data-with` is handed over. */
  acts: (handlers: Record<string, (value: string, button: HTMLElement) => void>) => void;
}

const app = () => document.getElementById('app')!;
let stack: Screen[] = [];
let motion: 'forward' | 'back' | 'none' = 'none';
let locked = false;
let closeSheet: (() => void) | null = null;
/** The browser is on its way back through its own list; until it has arrived, that list is left alone. */
let travelling = false;

function pageOf(root: HTMLElement): Page {
  const has = (id: string) => root.querySelector<HTMLElement>(`#${id}`);
  return {
    root,
    get live() {
      return root.isConnected;
    },
    has,
    el: <T extends HTMLElement>(id: string) => {
      const found = has(id);
      if (!found) throw new Error(`#${id} is not on this screen`);
      return found as T;
    },
    on: (id, fn) => has(id)?.addEventListener('click', fn),
    acts: (handlers) =>
      root.addEventListener('click', (e) => {
        const button = (e.target as HTMLElement).closest<HTMLElement>('[data-do]');
        if (button) handlers[button.dataset.do!]?.(button.dataset.with ?? '', button);
      }),
  };
}

/** Draws a screen in place of the present one. */
export function show(html: string, className = ''): Page {
  closeSheet?.();
  const root = document.createElement('div');
  root.className = `screen ${className} ${motion}`;
  root.innerHTML = html;
  motion = 'none';
  app().replaceChildren(root);
  window.scrollTo(0, 0);
  const page = pageOf(root);
  page.on('back', back);
  // Someone who cannot see the change hears the new screen's title.
  const title = root.querySelector<HTMLElement>('h1');
  if (title) {
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
  }
  return page;
}

/** Runs `work` again and again while the screen is open and looked at. It returns the pause until the next time. */
export function repeat(page: Page, work: () => Promise<number>): void {
  const turn = async () => {
    if (!page.live) return;
    setTimeout(turn, document.hidden ? 1000 : await work().catch(() => 15_000));
  };
  void turn();
}

export const atHome = () => stack.length <= 1;
/** Whether a screen should draw its own way back. */
export const needsArrow = () => !inTelegram && stack.length > 1 && !locked;

function follow(): void {
  showBack(!locked && (stack.length > 1 || closeSheet !== null));
  if (inTelegram || travelling) return;
  const want = stack.length - 1 + (closeSheet ? 1 : 0);
  const have: number = history.state?.depth ?? 0;
  if (want < have) {
    travelling = true;
    setTimeout(() => (travelling = false), 1000);
    history.go(want - have);
  }
  for (let depth = have + 1; depth <= want; depth++) history.pushState({ depth }, '');
}

function draw(how: typeof motion): void {
  motion = how;
  closeSheet?.();
  follow();
  void stack.at(-1)!();
}

export function go(screen: Screen): void {
  stack.push(screen);
  draw('forward');
}
export function back(): void {
  if (locked) return;
  if (closeSheet) return closeSheet();
  if (stack.length < 2) return;
  stack.pop();
  draw('back');
}
/** Takes the place of the present screen: there is no way back to that one. */
export function turnInto(screen: Screen, how: typeof motion = 'forward'): void {
  stack.splice(-1, 1, screen);
  draw(how);
}
/** Starts over: `base` is home, `screen` lies on top of it. */
export function restart(base: Screen, screen?: Screen, how: typeof motion = 'back'): void {
  stack = screen ? [base, screen] : [base];
  draw(how);
}
/** Draws the present screen again, for example in the other language. */
export const redraw = () => draw('none');

/** While money is being handed over, the screen cannot be left by accident. */
export function lock(yes: boolean): void {
  locked = yes;
  askBeforeClosing(yes);
  follow();
}

if (globalThis.window) {
  window.addEventListener('popstate', () => {
    if (inTelegram) return;
    if (travelling) {
      travelling = false;
      return follow();
    }
    const at: number = history.state?.depth ?? 0;
    const want = stack.length - 1 + (closeSheet ? 1 : 0);
    if (at === want) return;
    // The browser's back button was pressed: do what the arrow does, or stay if it is locked.
    if (at < want && !locked) back();
    follow();
  });
  window.addEventListener('beforeunload', (e) => {
    if (locked) e.preventDefault();
  });
}

// ---------- the sheet ----------

/** Something small on top of a screen. Closes by its cross, a tap beside it, Escape or going back. */
export function sheet(html: string, name: string): Page & { close: () => void } {
  closeSheet?.();
  const before = document.activeElement as HTMLElement | null;
  const root = document.createElement('div');
  root.className = 'over';
  root.innerHTML = `<div class="shade"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(name)}" tabindex="-1"><button id="closesheet" class="round shut" aria-label="${t().close}">${icon('x', 22)}</button>${html}</div>`;
  document.body.append(root);
  app().inert = true;
  const close = () => {
    if (closeSheet !== close) return;
    closeSheet = null;
    document.removeEventListener('keydown', onKey);
    root.remove();
    app().inert = false;
    before?.focus({ preventScroll: true });
    follow();
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') close();
  };
  closeSheet = close;
  document.addEventListener('keydown', onKey);
  const page = pageOf(root);
  page.on('closesheet', close);
  root.querySelector('.shade')!.addEventListener('click', close);
  root.querySelector<HTMLElement>('.sheet')!.focus({ preventScroll: true });
  follow();
  return { ...page, get live() { return root.isConnected; }, close };
}

// ---------- the toast ----------

let toastTimer: ReturnType<typeof setTimeout> | undefined;
/** One line at the bottom that goes away by itself. */
export function toast(text: string): void {
  let box = document.getElementById('toast');
  if (!box) {
    box = document.createElement('div');
    box.id = 'toast';
    box.setAttribute('role', 'status');
    document.body.append(box);
  }
  box.innerHTML = text;
  box.classList.add('up');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove('up'), 3200);
}

/** Copies a text and says so. Some in-app browsers refuse the clipboard: then the text is shown to be selected by hand. */
export async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
    toast(`${icon('check', 18, 3)} ${t().copied}`);
  } catch {
    const s = sheet(`<h2>${t().copyByHand}</h2><textarea id="byhand" class="field" rows="5" readonly>${esc(text)}</textarea>`, t().copy);
    s.el<HTMLTextAreaElement>('byhand').select();
  }
}
