import { expect, it } from 'vitest';
import { Lately } from '../src/bot/lately.js';

it('remembers one thing about each person, and only for a while', () => {
  let now = 1_000;
  const lately = new Lately<string>(100, () => now);
  lately.note(1, 'one');
  now += 60;
  lately.note(2, 'two');
  expect([lately.of(1), lately.of(2), lately.of(3)]).toEqual(['one', 'two', undefined]);
  now += 40;
  expect(lately.of(1)).toBe('one');
  now += 1;
  expect([lately.of(1), lately.of(2)]).toEqual([undefined, 'two']);
  // The newest word counts, and its time starts anew.
  lately.note(2, 'two again');
  now += 99;
  expect(lately.of(2)).toBe('two again');
  lately.drop(2);
  expect(lately.of(2)).toBeUndefined();
});

it('does not keep what is over', () => {
  let now = 0;
  const lately = new Lately<string>(100, () => now);
  const kept = () => (lately as unknown as { kept: Map<number, unknown> }).kept.size;
  for (let id = 0; id < 50; id++) {
    lately.note(id, 'x');
    now += 10;
  }
  expect(kept()).toBe(11);
  // Whoever says something again stands at the end of the line, not where they stood first.
  lately.note(39, 'again');
  now += 60;
  lately.note(50, 'x');
  expect(lately.of(39)).toBe('again');
  expect(kept()).toBe(6);
});
