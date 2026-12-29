// Moving between screens. A screen is a function that draws itself; the ones to go back to are
// kept in a list. In a browser the list follows the browser's own back button; inside Telegram,
// Telegram's back arrow. One sheet at a time can lie on top, and going back closes it first.
import { LEAVE_MS, cutNote, whenBack } from './line';
import { log } from './log';
import { state, t } from './state';
import { askBeforeClosing, buzz, inTelegram, lookWith, showBack } from './telegram';
import { explain, raw } from './trouble';
import { type PillKind, bound, esc, fit, grow, icon } from './ui';

export type Screen = () => void | Promise<void>;
type Acts = Record<string, (value: string, button: HTMLElement) => unknown>;

/** One drawn screen. When it has been left, late answers write into it without any effect. */
export interface Page {
  root: HTMLElement;
  readonly live: boolean;
  el: <T extends HTMLElement = HTMLElement>(id: string) => T;
  /** Like `el`, for something that may not be there. */
  has: <T extends HTMLElement = HTMLElement>(id: string) => T | null;
  /**
   * Puts HTML into an element, unless that is what it holds already. So a screen can be worked out
   * anew as often as it likes: what did not change is not touched under somebody's finger.
   */
  fill: (id: string, html: string) => void;
  /** Takes a part out of sight, or brings it back. Whoever had pressed something in it goes on at the title. */
  hide: (id: string, yes: boolean) => void;
  /** Runs `fn` when that element is pressed. If it takes a while, the element waits, and if it fails, the person hears why. */
  on: (id: string, fn: (button: HTMLElement) => unknown) => void;
  /** The same for buttons that may be drawn later or anew: found by `data-do="name"` or their id. `data-with` is handed over. */
  acts: (handlers: Acts) => void;
}

const app = () => document.getElementById('app')!;
/** Each with how far down it had been read when the next one came. */
let stack: { screen: Screen; top: number }[] = [];
const fresh = (screen: Screen) => ({ screen, top: 0 });
let motion: 'forward' | 'back' | 'none' = 'none';
/** The browser has moved the screens itself already, following a finger that wiped back from the edge. Moved once more, they would come in twice. */
let wiped = false;
let locked = false;
let closeSheet: ((atOnce?: boolean) => void) | null = null;
/** The browser is on its way back through its own list; until it has arrived, or for as long as this runs, that list is left alone. */
let travelling: ReturnType<typeof setTimeout> | undefined;

// ---------- pressing ----------

/** After a change the finger may still be on its way to what was there before: a second tap must not hit the new thing. */
const SETTLE_MS = 300;
/** Nor may it take the focus away from the new thing, or mark a word of it. */
const letFall = (e: Event) => e.preventDefault();
let falling: ReturnType<typeof setTimeout> | undefined;
function settle(root: HTMLElement): void {
  root.style.pointerEvents = 'none';
  setTimeout(() => (root.style.pointerEvents = ''), SETTLE_MS);
  clearTimeout(falling);
  addEventListener('mousedown', letFall);
  falling = setTimeout(() => removeEventListener('mousedown', letFall), SETTLE_MS);
}

/** As long as the longest of what moves here takes: a screen that comes in. */
const COMES_MS = 350;
/** Until when something on the screen is on its way. */
let moving = 0;

/** Whoever is at no button and in no field is at the page itself, or at the frame that all screens stand in. */
const nowhere = (e: Element | null) => !e || e === document.body || e === app();

/** What a button does. It cannot be pressed again meanwhile, and a failure is said instead of swallowed. */
async function press(button: HTMLElement, work: () => unknown): Promise<void> {
  if (button.ariaBusy === 'true') return;
  try {
    const going = work();
    if (!(going instanceof Promise)) return;
    button.ariaBusy = 'true';
    await going;
  } catch (e) {
    log(`failed: ${raw(e)}`);
    buzz('error');
    toast(explain(e, state.lang), true);
  } finally {
    button.ariaBusy = null;
  }
}

/** Longer than for a whole screen: here the button stays where it is and only means something else. */
export const RETHINK_MS = 500;

/**
 * A button that changes what it is for: "getting the price", "approve", "try again". Returns the
 * function that does so. Without `act` it only says something. After every change it rests for a
 * moment, so that a finger on its way to the old meaning does not hit the new one.
 */
export function changing(button: HTMLButtonElement): (text: string, kind: PillKind, act?: () => unknown) => void {
  let now: (() => unknown) | undefined;
  let rest: ReturnType<typeof setTimeout> | undefined;
  /** Whoever goes by keyboard was on it. A button that rests loses them, so they are brought back. */
  let here = false;
  button.addEventListener('click', () => now && void press(button, now));
  return (text, kind, act) => {
    now = act;
    here ||= document.activeElement === button;
    button.innerHTML = bound(esc(text));
    button.className = kind === 'main' ? 'pill' : `pill ${kind}`;
    button.disabled = true;
    // With nothing to do but wait, it shows that something is going on.
    button.toggleAttribute('data-busy', !act);
    clearTimeout(rest);
    if (!act) return;
    rest = setTimeout(() => {
      button.disabled = false;
      if (here && nowhere(document.activeElement)) button.focus({ preventScroll: true });
      here = false;
    }, RETHINK_MS);
  };
}

/** What finds a button again after it was drawn anew. */
function markOf(e: Node | null): string {
  if (!(e instanceof HTMLElement)) return '';
  if (e.id) return `#${CSS.escape(e.id)}`;
  return ['do', 'with', 'key', 'n', 'side'].map((name) => (e.dataset[name] === undefined ? '' : `[data-${name}="${CSS.escape(e.dataset[name])}"]`)).join('');
}

/**
 * Makes `old` say what `now` says, and touches nothing that is the same in both. So nobody loses their place when
 * a price changes: not the finger, not the keyboard, and not a screen reader, which would begin at the top again.
 * False when the two are built differently; then what is new takes the place of what is old.
 */
function takeOver(old: Node, now: Node): boolean {
  if (old.nodeName !== now.nodeName || old.childNodes.length !== now.childNodes.length || markOf(old) !== markOf(now)) return false;
  if (old instanceof Element && now instanceof Element) {
    // What a button is busy with goes on.
    for (const name of old.getAttributeNames()) if (name !== 'aria-busy' && !now.hasAttribute(name)) old.removeAttribute(name);
    for (const name of now.getAttributeNames()) if (old.getAttribute(name) !== now.getAttribute(name)) old.setAttribute(name, now.getAttribute(name)!);
  } else if (old.nodeValue !== now.nodeValue) old.nodeValue = now.nodeValue;
  const news = [...now.childNodes];
  return [...old.childNodes].every((x, i) => takeOver(x, news[i]!));
}

/** What now stands where `e` stood in `box`, whose children are about to be replaced by those of `next`. */
function inPlaceOf(e: Element, box: Element, next: Element): HTMLElement {
  if (e === box) return next as HTMLElement;
  const around = inPlaceOf(e.parentElement!, box, next);
  return (around.children[[...e.parentElement!.children].indexOf(e)] as HTMLElement | undefined) ?? around;
}

/** Puts what is new into `box`. Whoever had pressed something in it stays there, or goes on with what stands there now. */
function putInto(box: HTMLElement, next: HTMLElement): void {
  const here = box.contains(document.activeElement) ? document.activeElement! : undefined;
  const mark = markOf(here ?? null);
  // The button that was pressed may be gone, like one that shows the rest of a list.
  const instead = here && inPlaceOf(here, box, next);
  box.replaceChildren(...next.childNodes);
  const again = mark && box.querySelector<HTMLElement>(mark);
  if (again) again.focus({ preventScroll: true });
  else if (instead) readOut(instead === next ? box : instead);
}

/**
 * What the buttons of each screen and each sheet do. It is the whole document that listens for a press, and not the
 * screen: of whatever listens itself, Firefox tells a screen reader that everything in it can be clicked, each title and
 * each word.
 */
const doing = new WeakMap<Element, Acts[]>();
function act(e: MouseEvent): void {
  const button = (e.target as HTMLElement).closest<HTMLElement>('[data-do], button[id]');
  for (let at: Element | null = button; at; at = at.parentElement)
    for (const handlers of doing.get(at) ?? []) {
      const fn = handlers[button!.dataset.do ?? button!.id];
      if (fn) void press(button!, () => fn(button!.dataset.with ?? '', button!));
    }
}

function pageOf(root: HTMLElement): Page {
  const has = <T extends HTMLElement>(id: string) => root.querySelector<T>(`#${id}`);
  const el = <T extends HTMLElement>(id: string) => {
    const found = has<T>(id);
    if (!found) throw new Error(`#${id} is not on this screen`);
    return found;
  };
  const filled = new WeakMap<HTMLElement, string>();
  return {
    root,
    get live() {
      return root.isConnected;
    },
    has,
    el,
    fill: (id, html) => {
      const box = has(id);
      if (!box || filled.get(box) === html) return;
      filled.set(box, html);
      const next = box.cloneNode() as HTMLElement;
      next.innerHTML = bound(html);
      if (!takeOver(box, next)) putInto(box, next);
      if ('fit' in box.dataset) fit(box);
    },
    hide: (id, yes) => {
      const box = el(id);
      const inside = yes && box.contains(document.activeElement);
      box.classList.toggle('gone', yes);
      if (inside) readOut(root.querySelector('h1'));
    },
    on: (id, fn) => {
      const button = has(id);
      button?.addEventListener('click', () => void press(button, () => fn(button)));
    },
    acts: (handlers) => {
      // The same listener again changes nothing.
      document.addEventListener('click', act);
      doing.set(root, [...(doing.get(root) ?? []), handlers]);
    },
  };
}

// ---------- drawing ----------

/** So long a screen reader gets to notice that the button it was on is gone. */
const NOTICED_MS = 250;
/**
 * Someone who cannot see a change hears the title of what is new. Not in the same moment: a screen reader that loses the
 * button it was on looks for a place by itself, finds the new title, and believes to have been there all along. It says
 * nothing then. So for a moment it is held by the frame that all screens stand in.
 */
export function readOut(title: HTMLElement | null): void {
  if (!title) return;
  // What can be reached by keyboard anyway stays so.
  if (title.tabIndex < 0) title.tabIndex = -1;
  const say = () => title.focus({ preventScroll: true });
  if (!nowhere(document.activeElement)) return say();
  const frame = app();
  // Only for that moment. Otherwise whatever is pressed on an iPhone would bring the listener here, to the beginning.
  frame.tabIndex = -1;
  frame.addEventListener('blur', () => frame.removeAttribute('tabindex'), { once: true });
  frame.focus({ preventScroll: true });
  // Whoever has gone somewhere meanwhile is left there.
  setTimeout(() => title.isConnected && nowhere(document.activeElement) && say(), NOTICED_MS);
}

/**
 * What stays at an edge lies over whatever is scrolled under it. The browser is told how much of the window that is,
 * so that it brings what one reaches by keyboard out from there. With the screen that ends, this ends, too.
 */
function keepClear(scrolls: HTMLElement, stays: HTMLElement | null, edge: 'top' | 'bottom'): void {
  if (!stays) return;
  const seen = new ResizeObserver(() => {
    const covers = getComputedStyle(stays).position === 'sticky' ? stays.offsetHeight + 6 : 0;
    scrolls.style.setProperty(`scroll-padding-${edge}`, covers ? `calc(${covers}px + ${scrolls === document.documentElement ? 'var(--inset)' : '0px'})` : '');
  });
  // In a low window it no longer stays, and may be as high as before.
  for (const box of [stays, scrolls]) seen.observe(box);
}

/**
 * A switch that is drawn anew glides from where it stood, like one that stays. Otherwise its thumb would be on the other
 * side at once, and nobody would see that it was moved.
 */
function glide(old: Element[], root: HTMLElement): void {
  const moved = old.flatMap((was) => {
    const now = root.querySelector(markOf(was));
    if (!now || now.isEqualNode(was)) return [];
    const goal = now.cloneNode(true);
    takeOver(now, was);
    // The press that has drawn all of this anew ends with the switch that was pressed. Taken along, it would never end, and this one would take no other.
    now.removeAttribute('aria-busy');
    return [{ now, goal }];
  });
  if (!moved.length) return;
  // Only from a place that the browser has worked out can something move. It must do so once, when all of them are back.
  void root.clientWidth;
  for (const { now, goal } of moved) takeOver(now, goal);
  moving = performance.now() + COMES_MS;
}

/** Draws a screen in place of the present one. */
export function show(html: string, className = ''): Page {
  closeSheet?.(true);
  lookWith();
  const root = document.createElement('div');
  root.className = `screen ${className} ${motion === 'none' || wiped ? '' : motion}`;
  root.innerHTML = bound(cutNote() + html);
  const switches = [...app().querySelectorAll('.seg[id], [role=switch]')];
  app().replaceChildren(root);
  glide(switches, root);
  root.querySelectorAll<HTMLElement>('h1:not(.quiet, .slogan)').forEach(fit);
  keepClear(document.documentElement, root.querySelector('.foot.stick'), 'bottom');
  if (motion !== 'none') {
    settle(root);
    moving = performance.now() + COMES_MS;
    // A new screen begins at its top, and whoever goes back comes to where they were: once the screen has put in what it holds, or it is too short for that.
    const top = motion === 'back' ? (stack.at(-1)?.top ?? 0) : 0;
    queueMicrotask(() => window.scrollTo(0, top));
  }
  motion = 'none';
  wiped = false;
  const page = pageOf(root);
  page.on('back', back);
  readOut(root.querySelector<HTMLElement>('h1'));
  return page;
}

/**
 * Draws the present screen anew because something in it has changed by itself. Not while a sheet
 * lies on it: that would vanish from under somebody's finger. And not while something on it moves:
 * that would be at its goal at once. Then nothing comes back.
 */
export function anew(draw: () => Page): Page | undefined {
  if (closeSheet || performance.now() < moving) return undefined;
  const mark = markOf(document.activeElement);
  const page = draw();
  // Whoever goes by keyboard stays where they were, instead of at the title.
  if (mark) page.root.querySelector<HTMLElement>(mark)?.focus({ preventScroll: true });
  return page;
}

/**
 * Runs `work` again and again while the screen is open and looked at, and never twice at the same
 * time. It returns the pause until the next time. What comes back runs it without that pause, and so
 * does a line that is there again.
 */
export function repeat(page: Page, work: () => Promise<number>): () => Promise<void> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let last = Promise.resolve();
  const turn = () =>
    (last = last.then(async () => {
      clearTimeout(timer);
      if (!page.live) return;
      const next = document.hidden
        ? 1000
        : await work().catch((e) => {
            log(`failed: ${raw(e)}`);
            return 15_000;
          });
      timer = setTimeout(turn, next);
    }));
  void turn();
  whenBack(() => page.live, turn);
  return turn;
}

/** Whether another screen lies under the present one. */
export const hasBelow = () => stack.length > 1;
/** Whether a screen should draw its own way back. */
export const needsArrow = () => !inTelegram && hasBelow() && !locked;

/** Far longer than a browser needs, also a slow one. What arrives later would be taken for a press on its back button. */
const TRAVEL_MS = 3000;
/** How many steps into the app the browser's own list says one is. */
const depth = (): number => (history.state as { depth?: number } | null)?.depth ?? 0;

function follow(): void {
  showBack(!locked && (stack.length > 1 || closeSheet !== null));
  if (inTelegram || travelling) return;
  const want = stack.length - 1 + (closeSheet ? 1 : 0);
  const have = depth();
  if (want < have) {
    travelling = setTimeout(() => (travelling = undefined), TRAVEL_MS);
    history.go(want - have);
  }
  for (let depth = have + 1; depth <= want; depth++) history.pushState({ depth }, '');
}

/** The screen after which there is no other one. */
let last: Screen | undefined;
/** Shows a screen for good. Whatever was still going on can draw nothing over it. */
export function end(screen: Screen): void {
  last = screen;
  draw('none');
}

/** What to show when a screen itself could not be drawn. Set once, when the app starts. */
let broken: (e: unknown) => void = () => undefined;
export const whenBroken = (fn: typeof broken) => void (broken = fn);

function draw(how: typeof motion): void {
  if (last) stack = [fresh(last)];
  motion = how;
  closeSheet?.(true);
  follow();
  const { screen } = stack.at(-1)!;
  const failed = (e: unknown) => {
    log(`failed: ${raw(e)}`);
    // Not when the person has gone on to another screen in the meantime.
    if (stack.at(-1)?.screen === screen) broken(e);
  };
  try {
    const going = screen();
    if (going instanceof Promise) going.catch(failed);
  } catch (e) {
    failed(e);
  }
}

export function go(screen: Screen): void {
  const here = stack.at(-1);
  if (here) here.top = window.scrollY;
  stack.push(fresh(screen));
  draw('forward');
}
export function back(): void {
  if (locked) return;
  if (closeSheet) return closeSheet(wiped);
  if (stack.length < 2) return;
  stack.pop();
  draw('back');
}
/** Back over so many screens at once, to the one that they came from. */
export function backOver(n: number): void {
  stack.splice(Math.max(1, stack.length - n));
  draw('back');
}
/** Takes the place of the present screen: there is no way back to that one. */
export function turnInto(screen: Screen, how: typeof motion = 'forward'): void {
  stack.splice(-1, 1, fresh(screen));
  draw(how);
}
/** Starts over: `base` is home, `screen` lies on top of it. */
export function restart(base: Screen, screen?: Screen, how: typeof motion = 'back'): void {
  stack = [base, ...(screen ? [screen] : [])].map(fresh);
  draw(how);
}
/** Draws the present screen again, for example in the other language. */
export const redraw = () => draw('none');

/** While money is being handed over, the screen cannot be left by accident. */
export function lock(yes: boolean): void {
  if (locked === yes) return;
  locked = yes;
  askBeforeClosing(yes);
  follow();
}

if (globalThis.window) {
  // Left to itself, the browser would scroll a new screen to where an old one in its list had been.
  history.scrollRestoration = 'manual';
  window.addEventListener('popstate', (e) => {
    if (inTelegram) return;
    if (travelling) {
      clearTimeout(travelling);
      travelling = undefined;
      return follow();
    }
    const at = depth();
    const want = stack.length - 1 + (closeSheet ? 1 : 0);
    if (at === want) return;
    // The browser's back button was pressed: do what the arrow does, or stay if it is locked.
    wiped = e.hasUAVisualTransition;
    if (at < want && !locked) back();
    wiped = false;
    follow();
  });
  window.addEventListener('beforeunload', (e) => {
    if (locked) e.preventDefault();
  });
}

// ---------- the sheet ----------

/** Pulled down by its upper edge, a sheet follows the finger. Far or fast enough, and it is gone. */
function pullable(edge: HTMLElement, sheet: HTMLElement, close: () => void): void {
  let from: { y: number; at: number } | undefined;
  let far = 0;
  edge.addEventListener('pointerdown', (e) => {
    from = { y: e.clientY, at: e.timeStamp };
    far = 0;
    edge.setPointerCapture(e.pointerId);
    sheet.style.transition = 'none';
  });
  edge.addEventListener('pointermove', (e) => {
    if (!from) return;
    far = Math.max(0, e.clientY - from.y);
    sheet.style.translate = `0 ${far}px`;
  });
  const letGo = (e: PointerEvent) => {
    if (!from) return;
    const speed = far / Math.max(1, e.timeStamp - from.at);
    from = undefined;
    sheet.style.transition = '';
    if (far > 90 || (far > 20 && speed > 0.6)) return close();
    sheet.style.translate = '';
  };
  edge.addEventListener('pointerup', letGo);
  edge.addEventListener('pointercancel', letGo);
}

/** Something small on top of a screen. Closes by its cross, by pulling it down, a tap beside it, Escape or going back. `name` is plain text. */
export function sheet(html: string, name: string, className = ''): Page & { close: () => void } {
  closeSheet?.(true);
  const before = document.activeElement as HTMLElement | null;
  const mark = markOf(before);
  const root = document.createElement('div');
  root.className = 'over';
  root.innerHTML = `<div class="shade"></div><div class="sheet ${className}" role="dialog" aria-modal="true" aria-label="${esc(name)}" tabindex="-1"><div class="grab"></div><button id="closesheet" class="round shut" aria-label="${t().close}">${icon('x', 20)}</button><div class="inner">${bound(html)}</div></div>`;
  settle(root);
  // On a computer the bar for scrolling goes meanwhile, and what lies below must not move over into its room.
  document.documentElement.style.setProperty('--bar', `${window.innerWidth - document.documentElement.clientWidth}px`);
  document.body.append(root);
  app().inert = true;
  const close = (atOnce = false) => {
    if (closeSheet !== close) return;
    closeSheet = null;
    document.removeEventListener('keydown', onKey);
    app().inert = false;
    if (atOnce) root.remove();
    else {
      // It is on its way out: nothing in it can be pressed or read any more.
      root.inert = true;
      root.classList.add('leaving');
      setTimeout(() => root.remove(), LEAVE_MS);
    }
    // Back to where one was. The screen below may have been drawn anew meanwhile, or that button is gone for good.
    const there = !nowhere(before) && before?.isConnected ? before : mark ? app().querySelector<HTMLElement>(mark) : null;
    if (there) there.focus({ preventScroll: true });
    else readOut(app().querySelector('h1'));
    follow();
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') close();
  };
  closeSheet = close;
  document.addEventListener('keydown', onKey);
  const page = pageOf(root);
  const box = root.querySelector<HTMLElement>('.sheet')!;
  page.on('closesheet', () => close());
  root.querySelector('.shade')!.addEventListener('click', () => close());
  pullable(root.querySelector<HTMLElement>('.grab')!, box, close);
  const inner = root.querySelector<HTMLElement>('.inner')!;
  keepClear(inner, inner.querySelector('.stays, :scope > h2:first-child'), 'top');
  keepClear(inner, inner.querySelector('.foot.stick'), 'bottom');
  box.focus({ preventScroll: true });
  follow();
  return { ...page, get live() { return root.isConnected && !root.inert; }, close };
}

// ---------- the toast ----------

let toastTimer: ReturnType<typeof setTimeout> | undefined;
/** One line at the upper edge that goes away by itself (HTML). `long`: a sentence, such as why something failed. */
export function toast(html: string, long = false): void {
  // In the page from the start, or a screen reader would not notice that something is said here.
  const box = document.getElementById('toast');
  if (!box) return;
  box.innerHTML = bound(html);
  box.classList.add('up');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    box.classList.remove('up');
    // Not before it has faded out.
    toastTimer = setTimeout(() => (box.textContent = ''), 300);
  }, long ? 7000 : 3200);
}

/** Copies a text and says so. Where a page may not do that at all, the text is shown to be copied by hand. */
export async function copyText(text: string, said = t().copied): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    if (!copyMarked(text)) return copyByHand(text);
  }
  toast(`${icon('check', 18, true)} ${said}`);
}

/**
 * The way from before pages had a clipboard, which many a browser inside another app still lets through: what is marked in
 * a field is copied. An address that is typed off, or marked but for its last letter, is money gone.
 */
function copyMarked(text: string): boolean {
  const before = document.activeElement as HTMLElement | null;
  const field = document.createElement('textarea');
  field.className = 'marked';
  // Or a phone brings up its keyboard.
  field.readOnly = true;
  field.value = text;
  document.body.append(field);
  field.focus({ preventScroll: true });
  field.setSelectionRange(0, text.length);
  const done = document.execCommand('copy');
  field.remove();
  before?.focus({ preventScroll: true });
  return done;
}

function copyByHand(text: string): void {
  const s = sheet(`<h2>${t().copyByHand}</h2><textarea id="byhand" class="field" rows="5" readonly>${esc(text)}</textarea>`, t().copyByHand);
  const field = s.el<HTMLTextAreaElement>('byhand');
  grow(field);
  field.select();
}
