// The camera: turns the time forward one frame at a time, takes a picture when something has
// changed, and notes when each sentence begins. In front of it time never runs by itself, so a
// slow computer makes the same film as a fast one.
import { type ChildProcess, spawn } from 'node:child_process';
import { once } from 'node:events';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { ROOT, type Stage, type World } from '../walk/stage.js';
import type { Film, Ground } from './page.js';

export const DIR = `${ROOT}/film`;
/** Where the parts are kept. A draft has its own place: a quick look must not cost six minutes of filming. */
export const PARTS = `${DIR}/${process.argv.includes('--draft') ? 'draft' : 'parts'}`;
mkdirSync(PARTS, { recursive: true });

export interface Line {
  id: string;
  say: string;
  ko: string;
}
export const LINES: Line[] = JSON.parse(readFileSync(new URL('./lines.json', import.meta.url), 'utf8'));
const spoken = `${DIR}/voice/times.json`;
if (!existsSync(spoken)) {
  console.error('The voice comes first: scripts/film/speak.py');
  process.exit(2);
}
/** How long each line is, and when each of its words begins. */
export const TIMES: Record<string, { seconds: number; words: number[] }> = JSON.parse(readFileSync(spoken, 'utf8'));

/** What is written down about a part of the film: its length, and where its sentences begin. */
export interface Part {
  frames: number;
  fps: number;
  said: Array<{ id: string; at: number }>;
}

const word = (w: string) => w.toLowerCase().replace(/[^a-z0-9]/g, '');
const real = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Runs in the window before anything else: clocks and timers that move only when `__turn` is called. */
export const stopTheClocks = (start: number) => {
  const above = window.parent as any;
  let now: number = above !== window && above.__now ? above.__now() : start;
  const begun = now;
  let last = 0;
  const waiting = new Map<number, { at: number; every: number; fn: (...a: unknown[]) => void; args: unknown[] }>();
  const add = (fn: (...a: unknown[]) => void, ms: unknown, args: unknown[], again: boolean) => {
    const wait = Math.max(1, Number(ms) || 0);
    waiting.set(++last, { at: now + wait, every: again ? wait : 0, fn, args });
    return last;
  };
  const drop = (id: number) => void waiting.delete(id);
  const frame = window.requestAnimationFrame.bind(window);
  const Real = Date;
  class Held extends Real {
    constructor(...a: any[]) {
      super(...((a.length ? a : [now]) as [number]));
    }
    static override now = () => now;
  }
  Object.assign(window, {
    Date: Held,
    setTimeout: (fn: any, ms: unknown, ...args: unknown[]) => add(fn, ms, args, false),
    setInterval: (fn: any, ms: unknown, ...args: unknown[]) => add(fn, ms, args, true),
    clearTimeout: drop,
    clearInterval: drop,
    requestAnimationFrame: (fn: any) => add(() => fn(now - begun), 16, [], false),
    cancelAnimationFrame: drop,
    /** Done when what was changed last is really on the screen. */
    __drawn: () => new Promise<void>((ok) => void frame(() => frame(() => ok()))),
    __now: () => now,
    __turn: (ms: number) => {
      const end = now + ms;
      for (;;) {
        let next: number | undefined;
        for (const [id, t] of waiting) if (t.at <= end && (next === undefined || t.at < waiting.get(next)!.at)) next = id;
        if (next === undefined) break;
        const t = waiting.get(next)!;
        now = Math.max(now, t.at);
        if (t.every) t.at += t.every;
        else waiting.delete(next);
        t.fn(...t.args);
      }
      now = end;
    },
  });
  performance.now = () => now - begun;
};

export class Camera {
  /** The time in the story, which the bot and the app live by. Jumps are allowed. */
  story: number;
  /** How much faster than the film the story runs. */
  speed = 1;
  private at = 0;
  private frames = 0;
  private part = '';
  private said: Part['said'] = [];
  private pipe: ChildProcess | undefined;
  private picture: Buffer | undefined;
  private cdp: any;
  constructor(
    private page: any,
    readonly stage: Stage,
    readonly world: World,
    start: number,
    private o: { fps: number; scale: number; only: Set<string> },
  ) {
    this.story = start;
  }

  /** Calls something in the window, see page.ts. */
  film<K extends keyof Film>(name: K, ...args: Parameters<Film[K]>): Promise<Awaited<ReturnType<Film[K]>>> {
    return this.page.evaluate(([n, a]: [string, unknown[]]) => (window as any).film[n](...a), [name, args]);
  }
  cue = (name: string) => this.film('cue', name);

  // ---------- parts ----------

  async begin(part: string): Promise<void> {
    if (!this.cdp) {
      this.cdp = await this.page.context().newCDPSession(this.page);
      // Whoever takes the picture has to be told its size once more.
      await this.cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 810, deviceScaleFactor: this.o.scale, mobile: false });
    }
    [this.part, this.at, this.frames, this.said] = [part, 0, 0, []];
    if (!this.o.only.has(part)) return;
    this.pipe = spawn(
      'ffmpeg',
      ['-y', '-v', 'error', '-f', 'image2pipe', '-c:v', 'png', '-framerate', String(this.o.fps), '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'fast', '-crf', '15', '-g', '60', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv', '-video_track_timescale', '30000', `${PARTS}/${part}.mp4`],
      { stdio: ['pipe', 'inherit', 'inherit'] },
    );
  }
  async end(): Promise<void> {
    if (!this.pipe) return;
    this.pipe.stdin!.end();
    await once(this.pipe, 'close');
    this.pipe = undefined;
    const part: Part = { frames: this.frames, fps: this.o.fps, said: this.said };
    writeFileSync(`${PARTS}/${this.part}.json`, JSON.stringify(part));
    console.log(`${this.part.padEnd(9)} ${this.at.toFixed(1)} s`);
  }

  // ---------- time ----------

  private async step(seconds: number): Promise<boolean> {
    this.story += seconds * 1000 * this.speed;
    return this.film('step', seconds * 1000, seconds * 1000 * this.speed);
  }
  private async shoot(changed: boolean): Promise<void> {
    if (changed || !this.picture) {
      // An answer from a server comes when it likes. If it has just put something new on the
      // screen, that begins with this picture and does not run ahead of it.
      do await this.page.evaluate(() => (window as any).__drawn());
      while (await this.film('hold'));
      this.picture = Buffer.from((await this.cdp.send('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true })).data, 'base64');
    }
    if (!this.pipe!.stdin!.write(this.picture)) await once(this.pipe!.stdin!, 'drain');
    this.frames++;
  }
  /** Lets this many seconds of the film go by. */
  async run(seconds: number): Promise<void> {
    if (!this.pipe) {
      // Not in small steps because of the pictures, but because one thing sets off the next.
      for (let left = seconds; left >= 0; left -= 0.1) {
        await this.step(Math.max(0, Math.min(0.1, left)));
        await real(8);
      }
      return;
    }
    const end = this.at + seconds;
    // What a cue has just set off begins here, not one frame later.
    let changed = await this.step(0);
    while (this.at < end - 1e-6) {
      const frame = this.frames / this.o.fps;
      const next = Math.min(end, Math.max(frame, this.at));
      if (next > this.at) changed = (await this.step(next - this.at)) || changed;
      this.at = next;
      if (this.at < frame - 1e-6) continue;
      await this.shoot(changed);
      changed = false;
    }
    if (changed) this.picture = undefined;
  }
  /** Lets time go by in the story, but not in the film. */
  async skip(seconds: number): Promise<void> {
    for (let left = seconds; left > 0; left -= 0.5) {
      this.story += Math.min(0.5, left) * 1000;
      await this.film('turn', Math.min(0.5, left) * 1000);
      await real(12);
    }
  }
  /** Lets days go by while the app is closed. */
  async leap(seconds: number): Promise<void> {
    await this.film('shut');
    this.story += seconds * 1000;
    await this.film('turn', seconds * 1000);
  }
  /** Waits until something is there, without a picture of the waiting. */
  async until(selector: string, inApp = true): Promise<void> {
    for (let i = 0; i < 1000; i++) {
      if (await this.film('there', selector, inApp)) return;
      this.story += 10;
      await this.film('turn', 10);
      await real(15);
    }
    const seen = await this.film('text', inApp);
    throw new Error(`${this.part}: ${selector} never came. There is: ${seen}\n${this.world.errors.join('\n')}`);
  }

  // ---------- the voice ----------

  /** Starts a line. `to` lets time go by until a word of it begins, `end` until it is over. */
  say(id: string) {
    const line = LINES.find((l) => l.id === id)!;
    const { words, seconds } = TIMES[id];
    const list = line.say.split(/\s+/).map(word);
    const begun = this.at;
    this.said.push({ id, at: begun });
    let gone = 0;
    const to = async (at: number) => {
      const wait = this.pipe ? begun + at - this.at : at - gone;
      gone = Math.max(gone, at);
      if (wait > 0) await this.run(wait);
    };
    return {
      to: (w: string, early = 0) => {
        const i = list.indexOf(word(w));
        if (i < 0) throw new Error(`"${w}" is not in ${id}`);
        return to(Math.max(0, words[i] - early));
      },
      end: (rest = 0.35) => to(seconds + rest),
    };
  }

  // ---------- hands ----------

  /** Moves the phone, so that the point (x, y) of its own 390 × 764 lies at (toX, toY) of the picture. */
  look = (scale: number, x: number, y: number, toX: number, toY: number, seconds = 0.8) => this.film('look', scale, x, y, toX, toY, seconds * 1000);

  /** A finger comes, presses, and only then does the thing happen. */
  async tap(selector: string, o: { inApp?: boolean; then?: () => unknown; stay?: boolean } = {}): Promise<void> {
    const inApp = o.inApp ?? true;
    const { x, y } = await this.film('where', selector, inApp);
    await this.film('finger', x, y, 420);
    await this.run(0.46);
    await this.film('press', true);
    await this.run(0.13);
    if (o.then) await o.then();
    else await this.film('click', selector, inApp);
    await this.run(0.1);
    await this.film('press', false);
    if (!o.stay) await this.film('lift');
  }
  async type(selector: string, text: string, each = 0.05): Promise<void> {
    for (let i = 1; i <= text.length; i++) {
      await this.film('write', selector, text.slice(0, i));
      await this.run(each);
    }
  }
  /** Opens the app behind the chat, where nobody sees it load. */
  async load(address: string, ready: string): Promise<void> {
    await this.film('load', address);
    await this.until(ready);
  }
  slide = (up: boolean) => this.film('toggle', '#mini', 'shown', up);
  /** A wall of glass passes, and behind it is the ground of the next scene. */
  async wipe(on: Ground): Promise<void> {
    await this.film('wipe', on);
    await this.run(0.48);
  }
}
