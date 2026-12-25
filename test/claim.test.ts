// Two copies of the bot and one data file: only one of them may work with it at a time.
import { existsSync, mkdtempSync, readFileSync, rmSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { claim } from '../src/bot/claim.js';
import { Store } from '../src/bot/store.js';

const folders: string[] = [];
const newFile = () => {
  const dir = mkdtempSync(join(tmpdir(), 'claim-'));
  folders.push(dir);
  return join(dir, 'deep', 'store.json');
};
const wait = (ms: number) => new Promise((ok) => setTimeout(ok, ms));
const ends: Array<() => void> = [];
const readSign = (file: string): string => {
  try {
    return readFileSync(`${file}.lock`, 'utf8');
  } catch {
    return '';
  }
};

/** A copy of the bot: whether it works with the file, and what it was told. Its time runs a hundred times as fast. */
function copy(file: string) {
  const it = { works: false, waited: 0, lost: 0, cutOff: false, end: () => {} };
  const begun = claim(file, { onWait: () => (it.waited += 1), onLost: () => (it.lost += 1), signMs: 30, silentMs: 120, lookMs: 5 }).then((release) => {
    it.works = true;
    it.cutOff = release.cutOff;
    it.end = release;
    ends.push(release);
  });
  return { it, begun };
}

afterEach(() => {
  for (const end of ends.splice(0)) end();
  for (const d of folders.splice(0)) rmSync(d, { recursive: true, force: true });
});

describe('the claim to a data file', () => {
  it('is given to one copy. The next one waits, says so once, and goes on when the first is done', async () => {
    const file = newFile();
    const [first, second] = [copy(file), copy(file)];
    await first.begun;
    // Much longer than the time after which a silent copy counts as gone.
    await wait(400);
    expect([first.it.works, first.it.waited, second.it.works, second.it.waited]).toEqual([true, 0, false, 1]);
    first.it.end();
    await second.begun;
    // The first one ended in order, however long that took.
    expect([second.it.works, second.it.cutOff, first.it.lost]).toEqual([true, false, 0]);
    second.it.end();
    expect(existsSync(`${file}.lock`)).toBe(false);
    // Whoever has given it up does not put its sign up again.
    await wait(100);
    expect(existsSync(`${file}.lock`)).toBe(false);
  });

  it('is taken over from a copy that was killed, but only after it has been silent for long enough', async () => {
    const file = newFile();
    const killed = copy(file);
    await killed.begun;
    killed.it.end();
    writeFileSync(`${file}.lock`, 'one that was killed');
    const began = performance.now();
    const next = copy(file);
    await next.begun;
    expect(performance.now() - began).toBeGreaterThan(110);
    expect(next.it.cutOff).toBe(true);
  });

  it('goes to only one of several that have waited for it', async () => {
    const file = newFile();
    const killed = copy(file);
    await killed.begun;
    killed.it.end();
    writeFileSync(`${file}.lock`, 'one that was killed');
    const copies = Array.from({ length: 6 }, () => copy(file));
    await Promise.race(copies.map((c) => c.begun));
    await wait(300);
    expect(copies.filter((c) => c.it.works)).toHaveLength(1);
    expect(copies.map((c) => c.it.lost)).toEqual(Array(6).fill(0));
  });

  it('is not taken from a copy whose machine has another time, as long as its sign moves on', async () => {
    const file = newFile();
    const elsewhere = copy(file);
    await elsewhere.begun;
    elsewhere.it.end();
    writeFileSync(`${file}.lock`, 'one with a wrong clock');
    let ticks = 0;
    const beat = () => utimesSync(`${file}.lock`, 1_000_000 + ticks, 1_000_000 + ticks++);
    beat();
    const beating = setInterval(beat, 30);
    const here = copy(file);
    await wait(400);
    expect(here.it.works).toBe(false);
    clearInterval(beating);
    // One that is ahead, and does not move any more, is gone all the same.
    utimesSync(`${file}.lock`, 9_000_000_000, 9_000_000_000);
    await here.begun;
  });

  it('is not believed at once: another one that waited may have found the old copy gone in the same moment', async () => {
    const file = newFile();
    const killed = copy(file);
    await killed.begun;
    killed.it.end();
    writeFileSync(`${file}.lock`, 'one that was killed');
    // It looks again after a tenth of a second, and not after a two-hundredth as above.
    let works = false;
    const begun = claim(file, { onLost: () => undefined, signMs: 30, silentMs: 60, lookMs: 100 }).then((release) => {
      works = true;
      ends.push(release);
    });
    while (['', 'one that was killed'].includes(readSign(file))) await wait(1);
    // It has put up its own sign, and the other one takes that for the old one's and puts up its own.
    writeFileSync(`${file}.lock`, 'the other one');
    const beating = setInterval(() => utimesSync(`${file}.lock`, new Date(), new Date()), 10);
    await wait(300);
    expect([works, readSign(file)]).toEqual([false, 'the other one']);
    clearInterval(beating);
    await begun;
  });

  it('is lost by a copy that gave no sign for too long. It is told, and leaves the sign of the other one alone', async () => {
    const file = newFile();
    const frozen = copy(file);
    await frozen.begun;
    writeFileSync(`${file}.lock`, 'the one that took over');
    await wait(100);
    expect(frozen.it.lost).toBe(1);
    frozen.it.end();
    expect(readFileSync(`${file}.lock`, 'utf8')).toBe('the one that took over');
  });

  it('lost while the program stood still: its old memory is not written over what the other one has learned', async () => {
    const file = newFile();
    const release = await claim(file, { onLost: () => undefined, signMs: 1e9 });
    ends.push(release);
    const old = new Store(file);
    old.mine = release.mine;
    old.meet(42);
    old.flush();
    // The other one, before this one gets to its next sign of life.
    writeFileSync(`${file}.lock`, 'another copy');
    writeFileSync(file, '{"users":{"77":{}},"orders":{}}');
    old.meet(43);
    expect(() => old.flush()).toThrow('another copy');
    expect(readFileSync(file, 'utf8')).toContain('"77"');
  });

  it('is renewed when somebody has tidied its sign away, and survives a disk that takes nothing', async () => {
    const file = newFile();
    const { it: at, begun } = copy(file);
    await begun;
    const [release] = ends.slice(-1) as Array<Awaited<ReturnType<typeof claim>>>;
    rmSync(`${file}.lock`);
    // Nobody else has it, so what there is to write down is written.
    expect(release.mine()).toBe(true);
    await wait(100);
    expect(existsSync(`${file}.lock`)).toBe(true);
    rmSync(join(file, '..'), { recursive: true });
    await wait(100);
    expect(at.lost).toBe(0);
  });

  it('says so when there is no place for it', async () => {
    const file = newFile();
    writeFileSync(join(file, '..', '..', 'deep'), 'a file where the folder should be');
    await expect(claim(file, { onLost: () => undefined })).rejects.toThrow(/EEXIST|ENOTDIR/);
  });
});
