// What the bot asks besides Telegram: AnomaPay's two servers, the nodes of BNB Chain and the list of prices.
// The records in the hidden accounts are really encrypted, and opened by the bot's own code.
import { KeyPair, TransferBuilder, attachNullifiers, decodePayAddress, deserializeResourcesPayload } from '@anomaorg/anoma-app-sdk';
import { type EncodedResource, NullifierKey } from '@anomaorg/arm-bindings';
import { type Hex, bytesToHex, decodeFunctionData, encodeFunctionResult, hexToBytes, keccak256, parseAbi, stringToHex } from 'viem';
import { initSdkNode } from '../../src/bot/sdk-node.js';
import { depositAccountFromSeed, keyringFromSeed, payAddressOf, viewKeysOf } from '../../src/core/account.js';
import { SNAPSHOT, chainOf, toUnits, tokenCalled } from '../../src/core/config.js';
import { plain } from '../../src/core/format.js';
import { TRANSFER } from '../../src/core/nodes.js';
import { CHECKED_WITH } from '../../src/core/outside.js';
import { MADE_UP_PRICES } from '../../src/core/prices.js';
import { sealed, slipOf } from '../walk/seal.js';
import { now, sleep } from './clock.js';
import { type Hidden, type Trouble, type Who, type World, note, troubled } from './world.js';

const chain = chainOf(SNAPSHOT);
const HOSTS: Record<string, Who> = {
  'api.dexscreener.com': 'prices', 'galileo.v2.prod.heliax.app': 'accounts', 'pay.v2.prod.heliax.app': 'settings',
  'bsc-rpc.publicnode.com': 'nodes', 'bsc-dataseed.bnbchain.org': 'nodes', 'bsc-dataseed1.binance.org': 'nodes', 'bsc.rpc.sentio.xyz': 'nodes', 'bsc.api.pocket.network': 'nodes',
};
const BLOCK_MS = 450;
const FIRST_BLOCK = 75_000_000;
const TOGETHER = parseAbi(['function aggregate((address target, bytes callData)[] calls) returns (uint256 blockNumber, bytes[] returnData)']);
const word = (n: bigint | number): string => BigInt(n).toString(16).padStart(64, '0');
/** By how much a coin moves in a day, roughly. */
const WILD: Record<string, number> = { token: 0.08, bstock: 0.02, stock: 0.02, vault: 0.03 };
const bytes = (hex: string) => hexToBytes(hex as Hex) as Uint8Array<ArrayBuffer>;

/** `onPrices`: told what the bot has just heard of prices. */
export async function outside(w: World, rnd: () => number, onPrices: (now: Record<string, number>) => void) {
  await initSdkNode();
  const { client } = await TransferBuilder.init(chain.transferLogicVerifyingKey);
  const byFinder = new Map<string, Hidden>();
  const byDeposit = new Map<string, Hidden>();
  const know = (h: Hidden) => (byFinder.set(h.finder, h), byDeposit.set(h.depositAddress.toLowerCase(), h));
  for (const p of w.people) for (const h of [...p.old, ...(p.account ? [p.account] : [])]) know(h);
  const finders = new Map<string, string>();
  const finderOf = (secret: string): string => finders.get(secret) ?? finders.set(secret, bytesToHex(KeyPair.derivePublicKey(bytes(secret)))).get(secret)!;

  // ---------- the hidden accounts ----------
  function open(seed: string): Hidden {
    const ring = keyringFromSeed(bytes(seed));
    const h: Hidden = { seed, payAddress: payAddressOf(ring), depositAddress: depositAccountFromSeed(bytes(seed)).address, finder: viewKeysOf(ring).discoveryPublicKey, records: [], has: [], waiting: 0 };
    know(h);
    return h;
  }
  /** What the account gives, and what it gets for it, in one transaction. Returns its hash. */
  async function step(h: Hidden, gives: [string, number] | undefined, gets: [string, number] | undefined, at: number): Promise<string> {
    const hash = keccak256(stringToHex(`${h.finder} ${at} ${rnd()}`));
    const made: Array<[string, number]> = [];
    if (gives) {
      const [symbol, amount] = gives;
      const mine = h.has.filter((r) => r.symbol === symbol);
      const left = mine.reduce((n, r) => n + r.amount, 0) - amount;
      if (left < -1e-9 * amount) throw new Error(`${left} ${symbol} left`);
      for (const r of mine) w.marks.set(r.tag, { hash, at: Math.floor(at / 1000) });
      h.has = h.has.filter((r) => r.symbol !== symbol);
      if (left > amount * 1e-9) made.push([symbol, left]);
    }
    if (gets) made.push(gets);
    const view = viewKeysOf(keyringFromSeed(bytes(h.seed)));
    const to = decodePayAddress(h.payAddress);
    const [forwarder, nullifierKey] = [chain.forwarderAddress as Hex, new NullifierKey(bytes(view.nullifierKey))];
    for (const [symbol, amount] of made) {
      const { address, decimals } = tokenCalled(chain, symbol)!;
      const token = address as Hex;
      const r = client.createTransferResource({ forwarderAddress: forwarder, quantity: toUnits(plain(amount), decimals), receiverPublicKeys: to, token });
      const blob = sealed(r.encode() as EncodedResource, { forwarder, token }, to.encryptionPublicKey);
      const [mine] = attachNullifiers(await deserializeResourcesPayload(bytes(view.encryptionPrivateKey), [{ payload: blob, transactionHash: hash, transactionTimestamp: 0, chainId: chain.chainId }]), nullifierKey);
      h.records.push({ blob, hash, at: Math.floor(at / 1000), tag: mine.nullifierHex, mark: r.commitment().toHex() });
      h.has.push({ symbol, amount, tag: mine.nullifierHex });
    }
    return hash;
  }

  // ---------- prices ----------
  for (const t of chain.tokens) w.prices.of[t.symbol] ??= MADE_UP_PRICES[t.symbol] ?? 1;
  function prices(): Record<string, number> {
    const days = (now() - w.prices.at) / 86_400_000;
    if (days <= 0) return w.prices.of;
    for (const t of chain.tokens) {
      // Prices drift back to where they came from. A sum of two throws is round enough, and stays within bounds.
      const pull = Math.log((MADE_UP_PRICES[t.symbol] ?? 1) / w.prices.of[t.symbol]) * days * 0.05;
      w.prices.of[t.symbol] *= Math.exp((rnd() + rnd() - 1) * 2.4 * (/^USD/.test(t.symbol) ? 0.0005 : (WILD[t.kind] ?? 0.05)) * Math.sqrt(days) + pull);
    }
    w.prices.at = now();
    return w.prices.of;
  }

  // ---------- answers ----------
  const json = (x: unknown, status = 200) => new Response(JSON.stringify(x), { status, headers: { 'content-type': 'application/json' } });
  function pairs(addresses: string[], times: number): Response {
    const all = prices();
    const asked = addresses.flatMap((address) => chain.tokens.find((x) => x.address.toLowerCase() === address.toLowerCase()) ?? []);
    onPrices(Object.fromEntries(asked.map((t) => [t.symbol, all[t.symbol]])));
    return json(asked.flatMap((t) => [1, 0.4].map((share, i) => ({ chainId: 'bsc', url: `https://dexscreener.com/bsc/${t.address}`, pairAddress: `0x${String(i + 1).repeat(4)}${t.address.slice(6)}`, baseToken: { address: t.address, symbol: t.symbol }, priceUsd: String(all[t.symbol] * times), priceChange: { h1: 0.4, h24: 2.2 }, liquidity: { usd: 1e6 * share } }))));
  }

  /** What was listed for a key the last time, and of how many records. It is the same for days. */
  const lists = new Map<string, { of: number; is: string }>();
  function accounts(path: string, init: RequestInit | undefined, empty: boolean): Response {
    const key = new Headers(init?.headers).get('x-discovery-key');
    const body = init?.body ? JSON.parse(String(init.body)) : undefined;
    if (path === '/add_key') return w.handed.add(body.secret_key), json({ status: 'ok' });
    if (path === '/nullifying-transactions') {
      const nullifiers = empty ? [] : body.nullifiers.flatMap((tag: string) => (w.marks.has(tag) ? [{ tag, transaction_hash: w.marks.get(tag)!.hash, timestamp: w.marks.get(tag)!.at }] : []));
      return json([{ chain_id: chain.chainId, nullifiers }]);
    }
    if (!key || !w.handed.has(key)) return json({ error: 'Unauthorized' }, 401);
    if (path === '/sync-status') return json([{ chain_id: chain.chainId, synced: true, delay: 0 }]);
    // A record is listed some seconds after it was made.
    const there = empty ? [] : (byFinder.get(finderOf(key))?.records ?? []).filter((r) => r.at * 1000 < now() - 6_000);
    let list = lists.get(key);
    if (list?.of !== there.length) {
      const resources = there.map((r) => ({ resource_payload: { blob: r.blob }, transaction_hash: r.hash, transaction_timestamp: r.at }));
      lists.set(key, (list = { of: there.length, is: JSON.stringify({ resources: [{ chain: chain.chainId, resources }] }) }));
    }
    return new Response(list.is, { headers: { 'content-type': 'application/json' } });
  }

  const timeOf = (block: number) => w.started + (block - FIRST_BLOCK) * BLOCK_MS;
  /** How often others have put something into AnomaPay by a block: every sixteen hours somebody 10 USDT, and in between somebody 1. */
  const timesBy = (block: number) => [0, 0.5].map((later) => Math.floor((timeOf(block) - w.started) / (16 * 3600_000) + later) + 1000) as [tens: number, ones: number];
  /** Who it was, from one block to another: each time another address. As the coin has written it down. */
  const paidIn = ({ address, topics, fromBlock, toBlock }: { address: string; topics: Array<string | null>; fromBlock: string; toBlock: string }) =>
    timesBy(Number(toBlock)).flatMap((n, kind) => {
      const before = timesBy(Number(fromBlock) - 1)[kind]!;
      return Array.from({ length: n - before }, (_, i) => ({ address, topics: [topics[0], `0x${(0x10000 * (kind + 1) + before + i).toString(16).padEnd(40, 'c').padStart(64, '0')}`, topics[2]], data: `0x${word(BigInt([10, 1][kind]!) * 10n ** 18n)}` }));
    });
  /** Every third machine behind that address turns down a thousand blocks at once. */
  let searches = 0;
  /** How much lies there. */
  const potAt = (block: number) => {
    const [tens, ones] = timesBy(block);
    return 50_000 + 10 * tens + ones;
  };
  /** How many hidden records there are: each time adds eight. */
  const countAt = (block: number) => 8 * timesBy(block).reduce((n, times) => n + times, 0);
  function node(q: { id: number; method: string; params: any[] }, behindMs: number): object {
    const say = (result: unknown) => ({ jsonrpc: '2.0', id: q.id, result });
    const refuse = (message: string) => ({ jsonrpc: '2.0', id: q.id, error: { code: -32602, message } });
    // Never by itself does the bot ask a public node about one transaction, for it would learn which of them belong together. Only
    // where somebody has it look up their last trade, and nobody here does.
    if (/transaction/i.test(q.method)) note('stand-in', { why: `a public node was asked for ${q.method}` });
    if (q.method === 'eth_getLogs' && q.params[0].topics[0] === TRANSFER) {
      const [{ fromBlock, toBlock }] = q.params;
      return Number(toBlock) - Number(fromBlock) >= 500 && searches++ % 3 === 0 ? refuse('invalid argument 0: block range exceeds maximum 500') : say(paidIn(q.params[0]));
    }
    if (q.method !== 'eth_call') return say(q.method === 'eth_chainId' ? '0x38' : '0x0');
    const data: string = q.params[0].data;
    const head = FIRST_BLOCK + Math.floor((now() - behindMs - w.started) / BLOCK_MS);
    if (data.startsWith('0x82ad56cb')) {
      // Multicall3's aggregate3: the time first, and then how much lies at each address.
      const whom = [...data.matchAll(/70a08231(?:0{24})([0-9a-f]{40})/g)].map((m) => `0x${m[1]}`);
      const said = [Math.floor(timeOf(head) / 1000), ...whom.map((a) => BigInt(Math.round((byDeposit.get(a)?.waiting ?? 0) * 1e6)) * 10n ** 12n)];
      const N = said.length;
      return say(`0x${word(32)}${word(N)}${said.map((_, i) => word(32 * N + i * 128)).join('')}${said.map((x) => word(1) + word(64) + word(32) + word(x)).join('')}`);
    }
    const block = q.params[1] === 'latest' ? head : Number(q.params[1]);
    const parts = decodeFunctionData({ abi: TOGETHER, data: data as Hex }).args[0].map(({ target, callData }): Hex => {
      if (callData.startsWith('0x0f28c97d')) return `0x${word(Math.floor(timeOf(block) / 1000))}`;
      if (callData.startsWith('0xc44956d1')) return `0x${word(countAt(block))}`;
      if (callData.startsWith('0xaaf10f42')) return `0x${word(BigInt(CHECKED_WITH[target.toLowerCase() === chain.protocolAdapterAddress.toLowerCase() ? 0 : 1]!))}`;
      if (callData.startsWith('0x5c975abb')) return `0x${word(0)}`;
      return `0x${word(BigInt(potAt(block)) * 10n ** 18n)}`;
    });
    return say(encodeFunctionResult({ abi: TOGETHER, result: [BigInt(block), parts] }));
  }

  const answers: Record<Exclude<Who, 'telegram'>, (url: URL, init: RequestInit | undefined, t: Trouble | undefined) => Response> = {
    prices: (url, _, t) => pairs(url.pathname.split('/').at(-1)!.split(','), t?.how === 'times' ? t.n! : 1),
    accounts: (url, init, t) => accounts(url.pathname, init, t?.how === 'empty'),
    settings: (url) => {
      const [, hash] = /^\/transactions\/receipt\/[^/]+\/(0x[\da-f]{64})$/.exec(url.pathname) ?? [];
      return json(hash ? slipOf(chain.protocolAdapterAddress, [...byFinder.values()].flatMap((h) => h.records.filter((r) => r.hash === hash).map((r) => r.mark))) : SNAPSHOT);
    },
    nodes: (_, init, t) => {
      const q = JSON.parse(String(init!.body));
      const behind = t?.how === 'behind' ? t.n! * 1000 : 0;
      return json(Array.isArray(q) ? q.map((x) => node(x, behind)) : node(q, behind));
    },
  };
  /** Takes the place of `fetch` for the bot. */
  async function fetchFn(input: string | URL | Request, init?: RequestInit): Promise<Response> {
    const url = new URL(input instanceof Request ? input.url : String(input));
    const who = HOSTS[url.hostname];
    if (!who || who === 'telegram') throw new Error(`Nobody stands in for ${url.host}`);
    const { signal } = init ?? {};
    const given = signal && new Promise<never>((_, no) => (signal.aborted ? no(signal.reason) : signal.addEventListener('abort', () => no(signal.reason), { once: true })));
    given?.catch(() => undefined);
    const wait = (ms: number) => (given ? Promise.race([sleep(ms), given]) : sleep(ms));
    const t = troubled(w, who);
    if (t?.how === 'down') {
      await wait(20);
      throw Object.assign(new TypeError('fetch failed'), { cause: Object.assign(new Error('connect ECONNREFUSED 203.0.113.7:443'), { code: 'ECONNREFUSED' }) });
    }
    await wait(t?.how === 'slow' ? t.n! * 1000 : 60 + rnd() * 300);
    if (t?.how === 'gone') return new Response('<!doctype html><title>Just a moment...</title>', { status: 502 });
    if (t?.how === 'flood') return json({ error: 'Too Many Requests' }, 429);
    return answers[who](url, init, t);
  }
  return { fetchFn: fetchFn as typeof fetch, open, step, prices };
}
export type Outside = Awaited<ReturnType<typeof outside>>;
