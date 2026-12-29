// The small files beside the one with what the bot knows: what they are good for, and that no trouble with them ever stops anything.
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { countsIn, farewellIn } from '../src/bot/beside.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { CrowdReader } from '../src/core/crowd.js';
import { nodes } from './counted.js';

const HEAD = 140_980_500;
const T0 = Date.UTC(2026, 11, 26, 7);
let folder: string;
beforeEach(() => void (folder = mkdtempSync(join(tmpdir(), 'beside-'))));
afterEach(() => rmSync(folder, { recursive: true, force: true }));

describe('the file with what was counted on the chain', () => {
  it('spares a new start the past: only what is new is asked for', async () => {
    let head = HEAD;
    const at = (block: number) => T0 + (block - HEAD) * 450;
    const chain = nodes({ head: () => head, at, total: (block) => 8 * Math.floor(block / 30_000) });
    const bot = () => new CrowdReader(chainOf(SNAPSHOT), { fetchFn: chain.fetchFn, nodes: [{ url: 'http://one', most: 50 }], closer: Infinity, now: () => at(head), keep: countsIn(join(folder, 'store.json.counts')) });
    const first = await bot().read();
    const all = chain.asked.splice(0).flatMap((a) => a.blocks).length;
    head += 2_000;
    const second = await bot().read();
    expect(second.slice(0, -1)).toEqual(first.slice(0, -1));
    expect([all > 300, chain.asked.flatMap((a) => a.blocks).length < 10]).toEqual([true, true]);
    // Nothing half-written stays beside it.
    expect(readdirSync(folder)).toEqual(['store.json.counts']);
  });

  it('is no trouble when it is gone, damaged, or cannot be written', () => {
    const file = join(folder, 'x.counts');
    expect(countsIn(file).read()).toBeUndefined();
    writeFileSync(file, '{"of":"half');
    expect(countsIn(file).read()).toBeUndefined();
    countsIn(file).write({ known: [1] });
    expect(JSON.parse(readFileSync(file, 'utf8'))).toEqual({ known: [1] });
    // A folder lies where the file belongs, or there is no folder at all.
    mkdirSync(join(folder, 'y.counts'));
    for (const place of [join(folder, 'y.counts'), join(folder, 'none', 'x.counts')]) expect(() => countsIn(place).write({})).not.toThrow();
  });
});

describe('the file with why the bot could not start', () => {
  it('lets the same reason be told once an hour, another one at once, and forgets it after a good start', () => {
    const file = join(folder, 'store.json.farewell');
    const { isNew, told, forget } = farewellIn(file);
    expect(isNew('a wrong key')).toBe(true);
    told('a wrong key');
    expect([isNew('a wrong key'), isNew('a full disk')]).toEqual([false, true]);
    const hourAgo = new Date(Date.now() - 3_700_000);
    utimesSync(file, hourAgo, hourAgo);
    expect(isNew('a wrong key')).toBe(true);
    told('a wrong key');
    forget();
    expect([isNew('a wrong key'), readdirSync(folder)]).toEqual([true, []]);
    forget();
  });

  it('is told each time where nothing can be written', () => {
    const { isNew, told, forget } = farewellIn(join(folder, 'none', 'x.farewell'));
    told('a full disk');
    forget();
    expect(isNew('a full disk')).toBe(true);
  });
});
