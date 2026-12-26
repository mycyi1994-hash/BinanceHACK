// The four digits that connect a page in the browser with the chat it was opened from.
import { expect, it } from 'vitest';
import { Codes } from '../src/bot/codes.js';

const MINUTE = 60_000;
function setup() {
  let [now, next] = [0, 41];
  return { codes: new Codes(() => now, () => next++), pass: (ms: number) => (now += ms) };
}

it('has four digits, is good for ten minutes, and only the newest one is', () => {
  const { codes, pass } = setup();
  expect([codes.make(7), codes.make(7)]).toEqual(['0041', '0042']);
  expect([codes.check(7, '0041'), codes.check(7, '0042'), codes.check(8, '0042'), codes.check(7, undefined)]).toEqual(['wrong', 'right', 'none', 'none']);
  pass(10 * MINUTE);
  expect(codes.check(7, '0042')).toBe('right');
  pass(1);
  expect(codes.check(7, '0042')).toBe('none');
});

it('is good no more after three wrong ones, once it was used, and for whoever has asked for too many', () => {
  const { codes, pass } = setup();
  const digits = codes.make(7);
  expect(['1', '2', '3'].map((x) => codes.check(7, x))).toEqual(['wrong', 'wrong', 'none']);
  expect(codes.check(7, digits)).toBe('none');
  const used = codes.make(7);
  codes.drop(7);
  expect(codes.check(7, used)).toBe('none');
  // Five in an hour, and somebody else has five of their own.
  expect([1, 2, 3, 4].map(() => codes.make(7) !== undefined)).toEqual([true, true, true, false]);
  expect(codes.make(8)).toBeDefined();
  pass(60 * MINUTE);
  expect(codes.make(7)).toBeDefined();
});
