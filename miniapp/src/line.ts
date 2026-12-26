// Whether this phone has a line at all. The browser says when it goes, and is wrong about it now and
// then, above all behind a VPN. So it is only believed once a question to the app's own address got
// no answer either. As long as there is no line every screen says so at its top, and what could not
// be read is asked for again by itself once there is one.
import { aloud, bound, icon } from './marks';
import { t } from './state';

/** So long the app's own address has for an answer, and so often it is asked while there is no line (milliseconds). */
const ANSWER_MS = 4_000;
const AGAIN_MS = 4_000;
/** The browser knows of a line again, but the app's own address is still silent: after so many questions, a second apart, others are asked all the same. */
const PATIENT = 3;
/** As long as whatever leaves takes: the word on this strip, and a sheet. See `--t-change` in marks.css. */
export const LEAVE_MS = 250;

let gone = false;
let unsure = 0;
let next: ReturnType<typeof setTimeout> | undefined;
const waiting = new Set<{ live: () => boolean; ask: () => unknown }>();

export const lineIsGone = (): boolean => gone;

/** Runs `ask` whenever there is a line again, for as long as `live` says that somebody wants it. */
export function whenBack(live: () => boolean, ask: () => unknown): void {
  for (const x of waiting) if (!x.live()) waiting.delete(x);
  waiting.add({ live, ask });
}

/** What a screen says at its top as long as there is no line. */
export const cutNote = (): string => (gone ? `<p class="cut"><span>${icon('alert', 18)}${t().cut}</span></p>` : '');
/** The same on the screen that is there already. */
function draw(): void {
  const old = document.querySelector('.cut:not(.leaving)');
  if (gone && !old) {
    // A browser that keeps in its place what is being read would scroll by as much, and at the very top the strip would come to lie on the switch.
    if (window.scrollY < 24) window.scrollTo(0, 0);
    document.querySelector('.screen')?.insertAdjacentHTML('afterbegin', bound(cutNote()));
    document.querySelector('.cut')?.classList.add('new');
    aloud(t().cut);
  } else if (!gone && old) {
    old.classList.add('leaving');
    setTimeout(() => old.remove(), LEAVE_MS);
  }
}

/** Any answer will do, also a refusal. Nobody but the app's own server hears of the question. */
const answers = (): Promise<boolean> => fetch(location.pathname, { method: 'HEAD', cache: 'no-store', signal: AbortSignal.timeout(ANSWER_MS) }).then(() => true, () => false);

async function look(): Promise<void> {
  const there = await answers();
  const known = navigator.onLine;
  unsure = there || !known ? 0 : unsure + 1;
  const now = !there && (!known || (gone && unsure < PATIENT));
  clearTimeout(next);
  if (now) next = setTimeout(() => void look(), known ? 1_000 : AGAIN_MS);
  if (now === gone) return;
  gone = now;
  draw();
  if (!gone) for (const { live, ask } of [...waiting]) if (live()) ask();
}

/** From now on the line is watched. */
export function watchLine(): void {
  for (const e of ['offline', 'online']) window.addEventListener(e, () => void look());
  if (!navigator.onLine) void look();
}
