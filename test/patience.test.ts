// What happens when a server does not answer at all, or answers with half of what was asked for.
// A phone that loses its connection gets no error: the question just hangs.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AnomaPayBackend, AnomaPayIndexer } from '../src/core/anomapay.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { CrowdReader, type Mark, crowdOf } from '../src/core/crowd.js';
import { DexScreenerPrices } from '../src/core/market.js';
import { fetchRecord } from '../src/core/outside.js';
import { NoAnswer, inTime } from '../src/core/patience.js';
import { nodes } from './counted.js';

const chain = chainOf(SNAPSHOT);
const answer = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status });
/** Never answers, but notices when it is called off. */
function silent() {
  const signals: AbortSignal[] = [];
  const fetchFn = ((_url: unknown, init?: RequestInit) => (init?.signal && signals.push(init.signal), new Promise<Response>(() => {}))) as typeof fetch;
  return { fetchFn, signals };
}
/** Lets time pass until the promise has ended, one way or the other. */
async function ends<T>(work: Promise<T>, within: number): Promise<T | Error> {
  const end = work.catch((e: Error) => e);
  await vi.advanceTimersByTimeAsync(within);
  return Promise.race([end, Promise.resolve(new Error('still waiting'))]);
}

describe('a server that never answers', () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());

  it('is given up on, and the question is called off', async () => {
    const { fetchFn, signals } = silent();
    const backend = new AnomaPayBackend('http://a', fetchFn);
    const parameters = { resources: [] } as never;
    expect(await ends(backend.settings(), 20_000)).toBeInstanceOf(NoAnswer);
    expect(await ends(backend.estimateFee('bsc', '0x1', parameters), 30_000)).toBeInstanceOf(NoAnswer);
    expect(await ends(backend.submit('bsc', parameters), 45_000)).toBeInstanceOf(NoAnswer);
    expect(await ends(new AnomaPayIndexer('http://i', fetchFn).records('0x1'), 20_000)).toBeInstanceOf(NoAnswer);
    expect(signals).toHaveLength(4);
    expect(signals.every((s) => s.aborted)).toBe(true);
  });

  it('is not waited for longer than the whole wait was meant to take', async () => {
    const { fetchFn } = silent();
    expect(await ends(new AnomaPayBackend('http://a', fetchFn).waitFor('r-1', 10_000, 2000), 25_000)).toMatchObject({ name: 'PendingError', requestId: 'r-1' });
  });

  it('is left for the next one where there are several', async () => {
    const good = nodes({ head: () => 9_000, at: (block) => block * 450, total: () => 16 });
    const half = ((url: string, init: { body: string }) => (url === 'http://deaf' ? new Promise(() => {}) : good.fetchFn(url, init as RequestInit))) as unknown as typeof fetch;
    const reader = new CrowdReader(chain, { fetchFn: half, nodes: [{ url: 'http://deaf', most: 50 }, { url: 'http://good', most: 50 }], now: () => 0 });
    const marks = await ends(reader.read(), 30_000);
    expect(marks).toBeInstanceOf(Array);
    expect(crowdOf(marks as Mark[]).total).toBe(16);
    expect(await ends(fetchRecord(`0x${'1'.repeat(64)}`, chain, [], silent().fetchFn), 60_000)).toBeInstanceOf(Error);
  });

  it('stops the clock once an answer is there', async () => {
    expect(await inTime(1000, async () => 7)).toBe(7);
    await expect(inTime(1000, async () => Promise.reject(new Error('no')))).rejects.toThrow('no');
    expect(vi.getTimerCount()).toBe(0);
  });

  it('is also called off when somebody else says so, before it began or while it runs, and leaves nobody listening', async () => {
    const calledOff = (signal: AbortSignal) => new Promise<never>((_, no) => (signal.aborted ? no(new Error('off')) : signal.addEventListener('abort', () => no(new Error('off')))));
    await expect(inTime(1000, calledOff, AbortSignal.abort())).rejects.toThrow('off');
    const stop = new AbortController();
    const [on, off] = [vi.spyOn(stop.signal, 'addEventListener'), vi.spyOn(stop.signal, 'removeEventListener')];
    for (let i = 0; i < 3; i++) await inTime(1000, async () => i, stop.signal);
    expect(off.mock.calls).toEqual(on.mock.calls);
    expect(on).toHaveBeenCalledTimes(3);
    const running = inTime(1000, calledOff, stop.signal);
    stop.abort();
    await expect(running).rejects.toThrow('off');
  });
});

describe('prices', () => {
  it('keeps those that came when the question about the others failed', async () => {
    const symbols = chain.tokens.filter((t) => t.swapProviders.length > 0).map((t) => t.symbol);
    let calls = 0;
    const flaky = (async (url: string) => {
      // The list is asked for in parts. One of them is lost on the way.
      if (++calls === 1) throw new TypeError('Failed to fetch');
      const addresses = decodeURIComponent(String(url)).match(/0x[0-9a-f]{40}/gi) ?? [];
      return answer(addresses.map((address) => ({ chainId: 'bsc', baseToken: { address }, quoteToken: { address: '0x55d398326f99059fF775485246999027B3197955' }, priceUsd: '2', liquidity: { usd: 1e6 }, priceChange: { h24: 1 } })));
    }) as unknown as typeof fetch;
    const prices = await new DexScreenerPrices(chain, flaky).prices(symbols);
    expect(calls).toBeGreaterThan(1);
    expect(Object.keys(prices).length).toBeGreaterThan(1);
  });
});
