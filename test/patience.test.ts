// What happens when a server does not answer at all, or answers with half of what was asked for.
// A phone that loses its connection gets no error: the question just hangs.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AnomaPayBackend, AnomaPayIndexer } from '../src/core/anomapay.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { CrowdReader, type Mark, crowdOf } from '../src/core/crowd.js';
import { DexScreenerPrices } from '../src/core/market.js';
import { foundIn } from '../src/core/outside.js';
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
    expect(await ends(foundIn(`0x${'1'.repeat(64)}`, [], silent().fetchFn), 60_000)).toBeInstanceOf(Error);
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

describe('a server that says "fine" and something else', () => {
  afterEach(() => void vi.useRealTimers());
  const says = (data: unknown) => new AnomaPayBackend('http://a', (async () => (typeof data === 'string' ? new Response(data) : answer(data))) as typeof fetch);
  const inTrouble = { name: 'ApiError', status: 502 };
  const parameters = { resources: [] } as never;
  const odd = ['<h1>Back soon</h1>', null, {}, [], 7];

  it('has named no fee', async () => {
    for (const data of [...odd, { baseFee: null }, { baseFee: -5 }, { baseFee: '-5', percentageFee: '0' }, { baseFee: '0.5', percentageFee: '0' }, { baseFee: '1e18' }, { baseFee: 1.5 }, { baseFee: '7', percentageFee: 'x' }, { baseFee: '9'.repeat(79) }]) {
      await expect(says(data).estimateFee('bsc', '0x1', parameters), JSON.stringify(data)).rejects.toMatchObject(inTrouble);
    }
    // The larger of the two counts. A share that is not mentioned is none.
    expect(await says({ baseFee: '7', percentageFee: '9' }).estimateFee('bsc', '0x1', parameters)).toBe(9n);
    expect(await says({ baseFee: '70', percentageFee: 9 }).estimateFee('bsc', '0x1', parameters)).toBe(70n);
    expect(await says({ baseFee: '70' }).estimateFee('bsc', '0x1', parameters)).toBe(70n);
  });

  it('has named no price, and an empty entry among the others is none', async () => {
    const q = { sellToken: '0x1', buyToken: '0x2', sellAmount: 5n, taker: '0xAB' };
    for (const data of [...odd, { quotes: 'none' }, { quotes: null }]) await expect(says(data).swapQuote('bsc', q), JSON.stringify(data)).rejects.toMatchObject(inTrouble);
    expect(await says({ quotes: [null, { provider: 'a' }] }).swapQuote('bsc', q)).toEqual({ quotes: [{ provider: 'a' }] });
    expect(await says({ quotes: [] }).swapQuote('bsc', q)).toEqual({ quotes: [] });
  });

  it('has said nothing about a request either, so it is still on its way', async () => {
    for (const data of [...odd, { status: 5 }]) {
      const heard: string[] = [];
      await expect(says(data).waitFor('r-1', 0, 1, (s) => heard.push(s)), JSON.stringify(data)).rejects.toMatchObject({ name: 'PendingError', requestId: 'r-1', last: undefined });
      expect(heard).toEqual([]);
    }
  });

  it('has not said how long it will take', async () => {
    for (const data of [...odd, { estimatedTotalSeconds: 0 }, { estimatedTotalSeconds: 0.4 }, { estimatedTotalSeconds: -5 }, { estimatedTotalSeconds: 1e6 }, { estimatedTotalSeconds: 'soon' }]) await expect(says(data).estimateDuration('bsc', parameters), JSON.stringify(data)).rejects.toThrow('No duration estimate');
    expect(await says({ estimatedTotalSeconds: 41.6 }).estimateDuration('bsc', parameters)).toBe(42);
  });

  it('is asked about no more than a thousand used records at a time, like by the official app', async () => {
    const asked: number[] = [];
    const indexer = new AnomaPayIndexer('http://i', (async (_: string, o: RequestInit) => (asked.push(JSON.parse(String(o.body)).nullifiers.length), answer([]))) as unknown as typeof fetch);
    await indexer.spent(Array.from({ length: 2001 }, (_, i) => `0x${i}`));
    expect(asked).toEqual([1000, 1000, 1]);
  });

  it('has shown no records, not named the used ones, and not said how far it is', async () => {
    const reads = (data: unknown) => new AnomaPayIndexer('http://i', (async () => (typeof data === 'string' ? new Response(data) : answer(data))) as typeof fetch);
    const all = [{ chain: 56, resources: [{ resource_payload: { blob: 'AB' }, transaction_hash: '0x1', transaction_timestamp: 5 }] }];
    for (const data of [...odd, { resources: 'none' }, { resources: [null] }, { resources: [{ chain: 56 }] }, { resources: [{ chain: 56, resources: [{}] }] }]) {
      await expect(reads(data).records('0x1'), JSON.stringify(data)).rejects.toMatchObject(inTrouble);
    }
    expect(await reads({ resources: all }).records('0x1')).toEqual([{ payload: '0xab', transactionHash: '0x1', transactionTimestamp: 5, chainId: 56 }]);
    // For the other two, an empty list is an answer.
    for (const data of [...odd.filter((x) => !Array.isArray(x)), [null], [{}], [{ chain_id: 56, nullifiers: [null] }], [{ chain_id: 56, nullifiers: [{}] }]]) {
      await expect(reads(data).spent(['0x1']), JSON.stringify(data)).rejects.toMatchObject(inTrouble);
    }
    expect(await reads([{ chain_id: 56, nullifiers: [{ tag: '0xAB', timestamp: 7 }] }, { chain_id: 1, nullifiers: [] }]).spent(['0x1'])).toEqual([{ tag: '0xab', timestamp: 7 }]);
    for (const data of [...odd.filter((x) => !Array.isArray(x)), [null]]) await expect(reads(data).syncStatus('0x1'), JSON.stringify(data)).rejects.toMatchObject(inTrouble);
    expect(await reads([{ chain_id: 56, synced: true, delay: 0 }]).syncStatus('0x1')).toEqual([{ chain_id: 56, synced: true }]);
  });

  it('is asked less often while it does not know, and every two seconds as soon as it does', async () => {
    vi.useFakeTimers();
    const askedInAMinute = async (data: unknown) => {
      let asked = 0;
      const backend = new AnomaPayBackend('http://a', (async () => (asked++, answer(data))) as typeof fetch);
      const end = backend.waitFor('r-1', 60_000, 2000).catch(() => undefined);
      await vi.advanceTimersByTimeAsync(60_000);
      const n = asked;
      await vi.advanceTimersByTimeAsync(60_000);
      await end;
      return n;
    };
    // At 0, 4, 12, 27, 42 and 57 seconds.
    expect(await askedInAMinute({ error: 'x' })).toBe(6);
    expect(await askedInAMinute({ status: 'Pending' })).toBe(31);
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
