// What the scripts that check something share: one printed line for each check, how a walk through
// the screens runs, and how they end.
import { AsyncLocalStorage } from 'node:async_hooks';
import { mkdirSync, readFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { bound } from '../../miniapp/src/marks.js';
import type { World } from './stage.js';
import { STUCK, inChromium, inFirefox, watching } from './windows.js';

const shotsAt = process.argv.indexOf('--shots');
const SHOTS = shotsAt > 0 ? process.argv[shotsAt + 1] : undefined;
if (SHOTS) mkdirSync(SHOTS, { recursive: true });

export const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));
/** What stands on the screen, in one line. The signs on the coins are left out, as they are for a screen reader. Only Chromium tells of the gap between two sentences where a line ends between them. */
export const text = async (p: any, sel = '#app'): Promise<string> => {
  const said = (await p.locator(sel).innerText()).replace(/[\p{Extended_Pictographic}\u2060]/gu, '').replace(/\s+/g, ' ').trim();
  return !inChromium ? said.replace(/(\p{L}[.!?])(?=[\p{Lu}\p{Script=Hangul}\d])/gu, '$1 ') : said;
};

const LOOKS = readFileSync(new URL('./looks.js', import.meta.url), 'utf8');
/** Until everything that moves once has arrived. What turns for ever is not waited for. */
const RESTS = `Promise.race([
  Promise.allSettled(document.getAnimations().filter((a) => a.effect.getTiming().iterations !== Infinity).map((a) => a.finished)),
  new Promise((ok) => setTimeout(ok, 3000)),
]).then(() => undefined)`;
/** Lets everything that has just begun to move arrive at once. An observer is told of it one frame later. */
const ENDS = `new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(() => { for (const a of document.getAnimations()) if (a.effect.getTiming().iterations !== Infinity) a.finish(); ok(); }))))`;
/** Scrolls to a place in the screen that is open, or in the sheet above it, and tells where it has come to. */
const scroll = (to: string) => `(() => { const s = document.querySelector('.over .inner') ?? document.scrollingElement, at = s.scrollTop; s.scrollTo({ top: ${to}, behavior: 'instant' }); return s.scrollTop; })()`;
/** Words that belong together and may come to stand on two lines, because the place that wrote them forgot `bound`. */
async function unbound(p: any): Promise<string[]> {
  const written: string = await p.evaluate(`[...document.querySelectorAll('#app, #page, #toast, body > .over')].map((e) => e.innerHTML).join('<hr>').replaceAll('&nbsp;', '\u00a0').replaceAll('<!---->', '')`);
  const [is, should] = [written, bound(written)].map((html) => html.split(/<[^>]*>/));
  return is.flatMap((text, i) => (text === should[i] ? [] : [`unbound: “${text.slice(0, 80)}”`]));
}
/** How a button and all that is in it looks, once whatever is changing in it has arrived. */
const FACE = `function () {
  this.getAnimations({ subtree: true }).forEach((a) => a.effect.getTiming().iterations === Infinity || a.finish());
  const of = (e, part) => { const s = getComputedStyle(e, part); return [s.backgroundColor, s.backgroundImage, s.color, s.opacity, s.transform, s.scale, s.translate, s.filter, s.boxShadow, s.textDecorationLine].join(); };
  return [this, ...this.querySelectorAll('*')].map((e) => of(e) + of(e, '::before') + of(e, '::after')).join('|');
}`;
/** One session for each window, and it stays: one that is closed takes with it what the browser plays for the others, such as a finger (see 'a lock on the account'). */
const sessions = new WeakMap<object, Promise<any>>();
const toolsOf = (p: any): Promise<any> => {
  const session = sessions.get(p) ?? p.context().newCDPSession(p);
  sessions.set(p, session);
  return session;
};
/** Buttons that look the same under a finger as without one: whoever presses them does not know whether they have been heard. */
async function mute(p: any): Promise<string[]> {
  if (!inChromium) return [];
  const cdp = await toolsOf(p);
  await cdp.send('DOM.enable');
  await cdp.send('CSS.enable');
  const { root } = await cdp.send('DOM.getDocument', { depth: 0 });
  const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: 'button:not(:disabled), a[href], summary' });
  const found: string[] = [];
  for (const nodeId of nodeIds) {
    const { object } = await cdp.send('DOM.resolveNode', { nodeId });
    const ask = async (code: string) => (await cdp.send('Runtime.callFunctionOn', { objectId: object.objectId, functionDeclaration: code, returnByValue: true })).result.value;
    // One that has answered once need not be pressed again when the page has only been scrolled.
    const name = await ask('function () { if (this.pressed) return ""; this.pressed = true; return !this.closest("[inert]") && this.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && this.getClientRects().length ? (this.id ? "#" + this.id : this.className || this.localName) + " “" + (this.innerText || this.ariaLabel || "").replace(/\\s+/g, " ").trim().slice(0, 24) + "”" : ""; }');
    if (!name) continue;
    const was = await ask(FACE);
    await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: ['active'] });
    const is = await ask(FACE);
    await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: [] });
    // Nothing of it may still be fading when the next one looks.
    await ask(FACE);
    if (was !== is) continue;
    found.push(`mute: ${name} looks the same when it is pressed`);
    // The second look, see `measure`, has to press it once more.
    await ask('function () { this.pressed = false; }');
  }
  return found;
}
/**
 * What a person would stumble over on the screen that is open: too faint, too small, cut off and so on. `down`: also in
 * what one only sees after scrolling. An answer from outside may come in the middle of it, and then something is caught
 * half way from one look to the other. What is gone a moment later was nothing to stumble over.
 */
export async function measure(p: any, down = true): Promise<string[]> {
  const found = await look(p, down);
  if (!found.length) return found;
  await pause(600);
  const plain = (x: string) => x.replace(/\d+/g, '0');
  const still = new Set((await look(p, down)).map(plain));
  return found.filter((x) => still.has(plain(x)));
}
async function look(p: any, down: boolean): Promise<string[]> {
  // Before its first frame a thing still stands where its movement begins, which nobody ever sees.
  await p.evaluate(RESTS);
  // Only after a key does a browser draw the ring around what has the keyboard.
  await p.keyboard.press('Shift');
  const found = new Set<string>([...(await p.evaluate(LOOKS)), ...(await unbound(p)), ...(await mute(p))]);
  if (!down) return [...found];
  const first: number = await p.evaluate(scroll('at'));
  for (let at = first, last = -1; at !== last; ) {
    last = at;
    at = await p.evaluate(scroll('at + s.clientHeight * 0.7'));
    // What comes into sight there may only now begin to move.
    if (at !== last) await p.evaluate(ENDS);
    if (at !== last) for (const x of await p.evaluate(LOOKS)) found.add(x);
  }
  await p.evaluate(scroll(String(first)));
  return [...found];
}
/**
 * Puts wide letters into every address that stands on the screen. Each run has other addresses, and one in a thousand
 * is as wide as these: so whether they fit would be found out by whoever has such a one.
 */
export const WIDEST = `for (const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); w.nextNode(); ) {
  const said = w.currentNode.data.replace(/0x[0-9a-fA-F]{4}(…\\u2060?)[0-9a-fA-F]{4}/g, '0xDA4D$1DA4D').replace(/(?<![\\w-])[\\w-]{4}(…\\u2060?)[\\w-]{4}(?![\\w-])/g, 'QmG4$1QmG4');
  if (said !== w.currentNode.data) w.currentNode.data = said;
}`;

let looked = 0;
const faults: string[] = [];
/** Measures the screen that is open, and with `--shots` keeps a picture of it. */
export async function shot(p: any, name: string, down = true): Promise<void> {
  // Whatever moves has come to rest.
  await p.waitForTimeout(450);
  looked++;
  faults.push(...(await measure(p, down)).map((x) => `${name}: ${x}`));
  if (SHOTS) await p.screenshot({ path: `${SHOTS}/${name}.png` });
}
/** A picture is there to be seen. Its browser may change to another size of it meanwhile, and gives this up then. */
export const drawn = (img: any): Promise<void> =>
  img.evaluate(async (i: HTMLImageElement) => {
    for (let tries = 0; ; tries++) {
      try {
        return await i.decode();
      } catch (e) {
        if (tries === 9) throw e;
        await new Promise((ok) => setTimeout(ok, 200));
      }
    }
  });
export async function until(is: () => boolean | Promise<boolean>, ms = 15_000): Promise<boolean> {
  for (const end = Date.now() + ms; Date.now() < end; await pause(100)) if (await is()) return true;
  return false;
}

/** What the checks of an act have come to. Acts run side by side, so each has its own. */
interface Tally {
  passed: number;
  failed: number;
  /** Its browser was stuck. */
  stuck: number;
}
const all: Tally = { passed: 0, failed: 0, stuck: 0 };
const ofTheAct = new AsyncLocalStorage<Tally>();
const tally = (): Tally => ofTheAct.getStore() ?? all;
/** The walk ends with this number when nothing has failed, but the browser was stuck in one of its acts: it has to be walked once more. */
const AGAIN = 75;
/** So many acts at most are run a second time. */
const MOST_AGAIN = 3;
export const check = (label: string, ok: boolean, detail = '') => {
  tally()[ok ? 'passed' : 'failed']++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}${detail ? `: ${detail.slice(0, 200)}` : ''}`);
};

/** How many checks a command makes, as the README has it. A number that nobody looks after is soon a wrong one. */
export const inReadme = (command: string): number =>
  Number(new RegExp(`\`npm run ${command}\`[^|]*?\\b(\\d+) checks`).exec(readFileSync(new URL('../../README.md', import.meta.url), 'utf8'))?.[1]);

export function asTheReadmeSays(command: string): void {
  // Fewer things can be asked of the other engines, and of a part. And whatever was broken off was not asked to its end.
  if (!inChromium || all.stuck || all.failed || command.startsWith('part of')) return;
  const made = all.passed;
  if (inReadme(command) !== made) check('the README gives the right number of checks', false, `there ${inReadme(command)}, here ${made}`);
}

/** Whether anything has failed so far. */
export const hasFailed = (): boolean => all.failed > 0;

/** Prints the result and ends the program: 1 if anything failed. */
export function conclude(more = ''): never {
  const { passed, failed, stuck } = all;
  console.log(`\n${failed ? `${failed} check(s) FAILED` : stuck ? `nothing failed, but the browser stood still in ${stuck} act(s): once more, please` : 'all checks passed'} (${passed})${more}`);
  process.exit(failed ? 1 : stuck ? AGAIN : 0);
}

/**
 * Runs all acts of the walk `command` side by side, but not more of them at once than this machine can carry, or
 * whatever has to be there in time comes late. On a machine that does other work besides it is late all the same. So an
 * act in which something has failed is run once more when all others are over, alone. What fails then has failed. What
 * does not is named in the last line. Then it ends the program.
 * `anew`: before the second time, whatever the first one has left behind goes.
 * `after`: looks at all of it once more, and may add a word to the last line. It is told whether every act has run.
 */
export async function perform(command: string, acts: Record<string, () => Promise<void>>, worlds: World[], close: () => Promise<void>, { anew, after = () => '' }: { anew?: () => void; after?: (all: boolean) => string } = {}): Promise<never> {
  const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7);
  const chosen = Object.entries(acts).filter(([name]) => !only || name.includes(only));
  if (!chosen.length) check(`an act with "${only}" in its name`, false, Object.keys(acts).join(', '));
  const run = async ([name, act]: [string, () => Promise<void>]): Promise<Tally> => {
    const own: Tally = { passed: 0, failed: 0, stuck: 0 };
    await ofTheAct.run(own, () => watching(act, (e, showed) => {
      const itself = showed.includes(STUCK);
      own[itself ? 'stuck' : 'failed']++;
      const line = /scripts\/walk-[\w-]+\.ts:\d+/.exec((e as Error)?.stack ?? '')?.[0];
      console.log(`${itself ? 'STUCK' : 'FAIL'} ${name} stopped${line ? ` at ${line}` : ''}: ${String(e).slice(0, 600)}`);
      showed.forEach((what, i) => console.log(`     its window ${i + 1} showed: ${what}`));
    }, SHOTS ? (page, no) => page.screenshot({ path: `${SHOTS}/stopped-${name.replace(/\W+/g, '-')}-${no}.png`, timeout: 5_000 }) : undefined));
    return own;
  };
  const count = (own: Tally) => (Object.keys(all) as Array<keyof Tally>).forEach((what) => (all[what] += own[what]));
  const late: typeof chosen = [];
  const next = async (): Promise<void> => {
    const act = chosen.shift();
    if (!act) return;
    const own = await run(act);
    if (own.failed || own.stuck) late.push(act);
    else count(own);
    return next();
  };
  // WebKit takes several times as much memory, and GitHub stops a machine that runs out of it. Firefox all but stops a window that is not in front.
  await Promise.all(Array.from({ length: inChromium ? 2 * availableParallelism() : inFirefox ? 1 : 3 }, next));
  const second: string[] = [];
  // Where much has failed, the machine is not what is wrong.
  for (const act of late.length > MOST_AGAIN ? [] : late) {
    console.log(`once more, alone: ${act[0]}`);
    anew?.();
    const own = await run(act);
    count(own);
    if (!own.failed && !own.stuck) second.push(act[0]);
  }
  if (late.length > MOST_AGAIN) all.failed += late.length;
  if (looked) check('every screen that was measured: nothing cut off, torn, in the way, too faint, or too small for a finger', !faults.length, `${looked} screens`);
  for (const fault of faults) console.log(`     ${fault}`);
  const more = after(!only);
  if (!only) asTheReadmeSays(command);
  // It is no check of its own that the README would count, but whoever reads "all checks passed" must be able to believe it.
  const errors = worlds.flatMap((w) => w.errors);
  if (errors.length) check('no browser has complained of anything', false, `${errors.length} times`);
  for (const error of errors) console.log(`     ${error}`);
  await close();
  conclude(`${more} | browser errors: ${errors.length || 'none'}${second.length ? ` | at the second try: ${second.join(', ')}` : ''}`);
}
