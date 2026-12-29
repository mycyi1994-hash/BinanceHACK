import { encodeQR } from 'qr';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { codeIn, hasCamera, readCode } from '../miniapp/src/camera';
import { keyringFromSeed, newSeed, payAddressOf } from '../src/core/account.js';

/** A photo of a code, `one` points to a square: on white or, as many wallets draw it at night, light on black. Nothing to read for an empty text. */
function photo(text: string, { one = 6, night = false, turned = false } = {}) {
  const rows = text ? encodeQR(text, 'raw', { border: 4 }) : Array.from({ length: 40 }, () => Array<boolean>(40).fill(false));
  const side = rows.length * one;
  const data = new Uint8ClampedArray(side * side * 4).fill(255);
  for (let i = 0; i < side * side; i++) {
    const at = turned ? side * side - 1 - i : i;
    const dark = rows[Math.floor(at / side / one)]![Math.floor((at % side) / one)]! !== night;
    data.fill(dark ? 25 : 235, i * 4, i * 4 + 3);
  }
  return { width: side, height: side, data };
}
const OPEN = '0x351dB0712D096262A4700cea34EdaE7354aa1c96';
const hidden = payAddressOf(keyringFromSeed(newSeed()));

describe('a code in a picture', () => {
  it('is read, whichever address it is, on white, on black and upside down', () => {
    for (const address of [OPEN, hidden, `ethereum:${OPEN}@56`]) expect([photo(address), photo(address, { night: true }), photo(address, { turned: true })].map(codeIn), address).toEqual([address, address, address]);
  });
  it('is not there: that is no fault', () => {
    expect(codeIn(photo(''))).toBe('');
  });
});

describe('the camera', () => {
  /** What it sees, what was asked of it, and which part of its picture was looked at. */
  let sees = '';
  let asked: unknown[] = [];
  let looked: number[][] = [];
  let tracks: Array<{ stop: () => void; on: boolean; readyState: 'live' | 'ended' }> = [];
  /** What its pictures are looked at with. */
  const pen = { drawImage: (_: unknown, ...at: number[]) => looked.push(at), getImageData: () => photo(sees) };
  const paper = (gives: object | null) => vi.stubGlobal('document', { createElement: () => ({ getContext: () => gives }) });
  let allow: () => void = () => {};
  const film = (width: number, height: number) => ({ videoWidth: width, videoHeight: height, play: async () => {}, srcObject: null }) as unknown as HTMLVideoElement;

  beforeEach(() => {
    [sees, asked, looked, tracks] = ['', [], [], []];
    vi.useFakeTimers();
    paper(pen);
    vi.stubGlobal('navigator', {
      mediaDevices: {
        enumerateDevices: async () => [{ kind: 'audioinput' }, { kind: 'videoinput' }],
        getUserMedia: async (wish: unknown) => {
          asked.push(wish);
          await new Promise<void>((ok) => (allow = ok));
          const track = { on: true, readyState: 'live' as 'live' | 'ended', stop: () => void (track.on = false) };
          tracks.push(track);
          return { getTracks: () => [track] };
        },
      },
    });
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('is there or not, and nobody is asked for that', async () => {
    expect([await hasCamera(), asked.length]).toEqual([true, 0]);
    vi.stubGlobal('navigator', { mediaDevices: { enumerateDevices: async () => [{ kind: 'audioinput' }] } });
    expect(await hasCamera()).toBe(false);
    // A page that did not come over https has no such thing at all.
    vi.stubGlobal('navigator', {});
    expect(await hasCamera()).toBe(false);
  });

  it('hands over the first code that comes into sight, once, and is off', async () => {
    const read = vi.fn();
    const first = readCode(film(1280, 720), () => true, read);
    await vi.advanceTimersByTimeAsync(0);
    allow();
    await vi.advanceTimersByTimeAsync(1000);
    expect([asked, read.mock.calls, tracks.map((x) => x.on)]).toEqual([[{ video: expect.objectContaining({ facingMode: 'environment' }) }], [], [true]]);
    sees = hidden;
    await vi.advanceTimersByTimeAsync(1000);
    await first;
    expect([read.mock.calls, tracks.map((x) => x.on)]).toEqual([[[hidden]], [false]]);
    // What the window shows is the middle, and only that was looked at, also with the phone upright.
    expect(looked.at(-1)!.slice(0, 4)).toEqual([280, 0, 720, 720]);
    const upright = readCode(film(720, 1280), () => true, read);
    await vi.advanceTimersByTimeAsync(0);
    allow();
    await upright;
    expect(looked.at(-1)!.slice(0, 4)).toEqual([0, 280, 720, 720]);
  });

  it('goes off when nobody waits any more, also where it was allowed only after that', async () => {
    const read = vi.fn();
    let open = true;
    const early = readCode(film(1280, 720), () => open, read);
    await vi.advanceTimersByTimeAsync(0);
    allow();
    await vi.advanceTimersByTimeAsync(0);
    open = false;
    sees = OPEN;
    await vi.advanceTimersByTimeAsync(200);
    await early;
    const [closed, before] = [tracks[0]!.on, looked.length];
    const late = readCode(film(1280, 720), () => open, read);
    await vi.advanceTimersByTimeAsync(0);
    allow();
    await late;
    expect([closed, tracks[1]!.on, looked.length - before, read.mock.calls]).toEqual([false, false, 0, []]);
  });

  it('may be refused, and whoever asked hears of it', async () => {
    vi.stubGlobal('navigator', { mediaDevices: { getUserMedia: async () => { throw new DOMException('Permission denied', 'NotAllowedError'); } } });
    await expect(readCode(film(1280, 720), () => true, () => {})).rejects.toThrow('Permission denied');
  });

  it('goes off when anything is wrong with it, at once or later, and whoever asked hears of it', async () => {
    let looks = 0;
    const wrong: Record<string, () => void> = {
      'nothing to look at the pictures with': () => paper(null),
      'no memory for one more picture': () => paper({ ...pen, getImageData: () => { if (looks++ < 3) return photo(''); throw new RangeError('no memory for one more picture'); } }),
      // Whoever holds the phone has withdrawn the permission, or another app needs it.
      'the camera was taken away': () => void setTimeout(() => (tracks.at(-1)!.readyState = 'ended'), 500),
    };
    for (const [what, happens] of Object.entries(wrong)) {
      paper(pen);
      happens();
      const over = expect(readCode(film(1280, 720), () => true, () => {}), what).rejects.toThrow(what);
      await vi.advanceTimersByTimeAsync(0);
      allow();
      await vi.advanceTimersByTimeAsync(1000);
      await over;
    }
    expect(tracks.map((x) => x.on)).toEqual([false, false, false]);
  });
});
