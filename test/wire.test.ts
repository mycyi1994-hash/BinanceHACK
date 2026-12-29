// What goes out to other people's servers, to the letter. They are not to be had in a test, and a
// stand-in takes whatever it is given. So a name or a path that is written otherwise one day would go
// unnoticed until somebody's trade fails.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import Anthropic from '@anthropic-ai/sdk';
import { describe, expect, it } from 'vitest';
import { createUnderstand } from '../src/bot/understand.js';
import { AnomaPayBackend, AnomaPayIndexer, ApiError, BACKEND_URL, INDEXER_URL } from '../src/core/anomapay.js';
import { type Settings, CASH_SYMBOL, SNAPSHOT, chainOf, tradableTokens } from '../src/core/config.js';
import { PRICE_URL } from '../src/core/market.js';
import { ADDRESS_NODES, PAST_NODE, RECORD_NODES } from '../src/core/nodes.js';
import { TOPICS } from '../src/core/questions.js';

/** Notes what is asked, and gives the same answer to everything. */
function wire(said: string, status = 200) {
  const asked: Array<Record<string, unknown>> = [];
  const fetchFn = (async (url: string, { method, headers, body }: RequestInit) => {
    asked.push({ ask: `${method} ${url}`, ...(Object.keys(headers ?? {}).length && { headers }), ...(body !== undefined && { body: JSON.parse(String(body)) }) });
    return new Response(said, { status });
  }) as unknown as typeof fetch;
  return { asked, fetchFn };
}

const JSON_BODY = { 'Content-Type': 'application/json' };
/** One record that is used up and one that is made, with the names that Anoma's library gives them. */
const parameters = {
  resources: [
    { consumed: { resource: { isEphemeral: false, nkCommitment: 'nk', quantity: 5n, valueRef: 'v' }, witnessData: { aNameInside: 1n } } },
    { created: { resource: { logicRef: 'l', randSeed: 'r', Capital: 'first' }, forCalls: [{ callName: 'c' }] } },
  ],
} as never;
/** AnomaPay wants the parts of a record written like_this, and everything around them left as it is. */
const written = {
  resources: [
    { consumed: { resource: { is_ephemeral: false, nk_commitment: 'nk', quantity: '5', value_ref: 'v' }, witnessData: { aNameInside: '1' } } },
    { created: { resource: { logic_ref: 'l', rand_seed: 'r', capital: 'first' }, forCalls: [{ callName: 'c' }] } },
  ],
};

// Each line below is as AnomaPay's own app asks it (its code of 2026-12-22, still the one in use on 2026-12-25).
describe('what goes out to AnomaPay, to the letter', () => {
  it('goes to its two servers', () => expect([BACKEND_URL, INDEXER_URL]).toEqual(['https://pay.v2.prod.heliax.app', 'https://galileo.v2.prod.heliax.app']));

  it('asks the one that prices, proves and submits', async () => {
    const answer = { quotes: [], baseFee: '1', estimatedTotalSeconds: 30, requestId: 'r-1' };
    const { asked, fetchFn } = wire(JSON.stringify(answer));
    const pay = new AnomaPayBackend('https://pay', fetchFn);
    await pay.settings();
    await pay.swapQuote('bsc', { sellToken: '0xAa', buyToken: '0xBb', sellAmount: 10n ** 19n, taker: '0xCc' });
    await pay.estimateFee('bsc', '0xAa', parameters);
    await pay.estimateDuration('bsc', parameters);
    expect(await pay.submit('bsc', parameters)).toEqual(answer);
    await pay.result('r-1');
    await pay.receipt('bsc', '0xfeed');
    expect(asked).toEqual([
      { ask: 'GET https://pay/configuration/all' },
      { ask: 'GET https://pay/swap/bsc/quote?sell_token=0xAa&buy_token=0xBb&sell_amount=10000000000000000000&taker_address=0xcc' },
      { ask: 'POST https://pay/transactions/bsc/estimate-fee', headers: JSON_BODY, body: { feeToken: '0xAa', transaction: written } },
      { ask: 'POST https://pay/transactions/bsc/estimate-duration', headers: JSON_BODY, body: written },
      { ask: 'POST https://pay/transactions/bsc', headers: JSON_BODY, body: written },
      { ask: 'GET https://pay/transactions/r-1' },
      { ask: 'GET https://pay/transactions/receipt/bsc/0xfeed' },
    ]);
  });

  it('calls a transaction as the chain does, however the one that keeps the records writes it: without the 0x no node knows which one is meant', async () => {
    const listed = (...hashes: string[]) => JSON.stringify({ resources: [{ chain: 56, resources: hashes.map((transaction_hash) => ({ resource_payload: { blob: 'aa' }, transaction_hash, transaction_timestamp: 1 })) }] });
    const records = await new AnomaPayIndexer('https://find', wire(listed('AB12', '0xAb12', '')).fetchFn).records('0xsecret');
    expect(records.map((r) => r.transactionHash)).toEqual(['0xab12', '0xab12', '']);
  });

  it('asks the one that keeps the records', async () => {
    const { asked, fetchFn } = wire('[]');
    const records = new AnomaPayIndexer('https://find', fetchFn);
    await records.addKeys('0xpublic', '0xsecret');
    await records.syncStatus('0xsecret');
    await records.spent(['ab', 'cd']);
    const { asked: other, fetchFn: lists } = wire('{"resources":[]}');
    await new AnomaPayIndexer('https://find', lists).records('0xsecret');
    expect([...asked, ...other]).toEqual([
      { ask: 'POST https://find/add_key', headers: JSON_BODY, body: { public_key: '0xpublic', secret_key: '0xsecret' } },
      { ask: 'GET https://find/sync-status', headers: { 'x-discovery-key': '0xsecret' } },
      { ask: 'POST https://find/nullifying-transactions', headers: JSON_BODY, body: { nullifiers: ['ab', 'cd'] } },
      { ask: 'GET https://find/tags', headers: { 'x-discovery-key': '0xsecret' } },
    ]);
  });

  it('takes a plain word for an answer where nothing is read out of it', async () => {
    expect(await new AnomaPayIndexer('https://find', wire('added').fetchFn).addKeys('0xp', '0xs')).toBe('added');
  });
});

/** Through Anthropic's own library, which adds what it adds. */
it('asks Claude in the way its interface wants it, with the sentence and the public list of coins and nothing else', async () => {
  const order = { action: 'buy', symbol: 'PEPE', spend_usdt: 30, sell_percent: null, topic: null };
  const said = { id: 'm', type: 'message', role: 'assistant', model: 'x', content: [{ type: 'text', text: JSON.stringify(order) }], stop_reason: 'end_turn', usage: { input_tokens: 1, output_tokens: 1 } };
  const asked: Array<{ ask: string; headers: Headers; body: any }> = [];
  const fetchFn = (async (url: string, { method, headers, body }: RequestInit) => {
    asked.push({ ask: `${method} ${url}`, headers: new Headers(headers), body: body && JSON.parse(String(body)) });
    return new Response(JSON.stringify(said), { headers: { 'content-type': 'application/json' } });
  }) as unknown as typeof fetch;
  const chain = chainOf(SNAPSHOT);
  const trouble: unknown[] = [];
  const { read, check } = createUnderstand(chain, (e) => trouble.push(e), new Anthropic({ apiKey: 'none', baseURL: 'https://claude', fetch: fetchFn }));
  expect(await read('thirty bucks of the frog')).toMatchObject({ kind: 'buy', spend: '30', token: { symbol: 'PEPE' } });
  await check();
  expect([trouble, asked.map((a) => a.ask)]).toEqual([[], ['POST https://claude/v1/messages', `GET https://claude/v1/models/${asked[0].body.model}`]]);
  expect(asked[0].headers.get('anthropic-beta')!.split(',')).toContain('server-side-fallback-2026-07-01');

  const { system, ...body } = asked[0].body;
  const either = (type: string) => ({ anyOf: [{ type }, { type: 'null' }] });
  expect(body).toEqual({
    model: expect.stringMatching(/^claude-[a-z]+-\d+(-\d+)?$/),
    max_tokens: 2048,
    messages: [{ role: 'user', content: 'thirty bucks of the frog' }],
    fallbacks: 'default',
    output_config: {
      effort: 'low',
      format: {
        type: 'json_schema',
        schema: {
          type: 'object',
          additionalProperties: false,
          required: ['action', 'symbol', 'spend_usdt', 'sell_percent', 'topic'],
          properties: {
            action: { enum: ['buy', 'sell', 'balance', 'eye', 'deposit', 'withdraw', 'rules', 'alerts', 'plans', 'tokens', 'help', 'question', 'none'] },
            symbol: either('string'),
            spend_usdt: either('number'),
            sell_percent: either('number'),
            topic: { anyOf: [{ enum: [...TOPICS] }, { type: 'null' }] },
          },
        },
      },
    },
  });
  const [what, coins] = system.split('\n\nTradable tokens (symbol — name):\n');
  expect(what).toMatch(/^You read one chat message sent to a Telegram trading bot and name what the person wants\. /);
  // Every action that the answer may name is explained.
  for (const action of body.output_config.format.schema.properties.action.enum) expect(what).toMatch(new RegExp(`^- ${action}: `, 'm'));
  expect(coins.split('\n')).toEqual(tradableTokens(chain).filter((t) => t.symbol !== CASH_SYMBOL).map((t) => `${t.symbol} — ${t.name}`));
});

describe('a no from AnomaPay', () => {
  it('counts by its number, whatever comes along with it: often it is a page, put up by something in front of the server', async () => {
    for (const [said, body] of [['{"message":"service not available in your region"}', { message: 'service not available in your region' }], ['<h1>Not here</h1>', null], ['', null]] as const) {
      const pay = new AnomaPayBackend('https://pay', wire(said, 451).fetchFn);
      for (const no of [pay.settings(), pay.submit('bsc', parameters)]) {
        const e = await no.then(() => undefined, (x: unknown) => x);
        expect(e, said).toBeInstanceOf(ApiError);
        expect(e, said).toMatchObject({ name: 'ApiError', status: 451, regionBlocked: true, body });
      }
    }
    expect(await new AnomaPayBackend('https://pay', wire('{}', 500).fetchFn).settings().catch((e: ApiError) => e.regionBlocked)).toBe(false);
  });
});

it('finds BNB Chain among the networks wherever it stands, and only where it is switched on', () => {
  const bsc = chainOf(SNAPSHOT);
  const other = { ...bsc, chain: 'elsewhere', chainId: 1 };
  expect(chainOf({ configurations: [other, bsc] } satisfies Settings)).toBe(bsc);
  expect(chainOf({ configurations: [bsc, other] } satisfies Settings, 'elsewhere')).toBe(other);
  for (const configurations of [[], [other], [other, { ...bsc, enabled: false }]]) expect(() => chainOf({ configurations })).toThrow('"bsc"');
});

it('names no server but these in all of the code, for each of them hears something about somebody', () => {
  const ASKED = {
    // Only inside Telegram, see telegram.ts.
    'miniapp/index.html': ['telegram.org'],
    'src/bot/main.ts': ['api.telegram.org'],
    'src/core/anomapay.ts': ['galileo.v2.prod.heliax.app', 'pay.v2.prod.heliax.app'],
    'src/core/market.ts': ['api.dexscreener.com'],
    'src/core/nodes.ts': ['bnb-mainnet.g.alchemy.com', 'bsc-dataseed.bnbchain.org', 'bsc-dataseed1.binance.org', 'bsc-rpc.publicnode.com', 'bsc.api.pocket.network', 'bsc.rpc.sentio.xyz'],
  };
  /** Only named in buttons and links, so they hear of nobody who does not press one. The last one is the name of a format. */
  const LINKED = ['anomapay.app', 'bscscan.com', 'dexscreener.com', 'github.com', 'mycyi1994-hash.github.io', 't.me', 'www.w3.org'];
  const folder = fileURLToPath(new URL('..', import.meta.url));
  const found: Record<string, string[]> = {};
  const files = ['src', 'miniapp/src'].flatMap((d) => (readdirSync(join(folder, d), { recursive: true }) as string[]).map((f) => `${d}/${f}`)).filter((f) => f.endsWith('.ts'));
  for (const file of ['miniapp/index.html', ...files]) {
    const code = readFileSync(join(folder, file), 'utf8').replace(/\/\*[^]*?\*\/|<!--[^]*?-->/g, '').replace(/^\s*\/\/.*$/gm, '');
    const names = [...code.matchAll(/(?:https?|wss?):\/\/([a-z\d-]+(?:\.[a-z\d-]+)+)/g)].map(([, name]) => name!);
    const asked = [...new Set(names)].filter((name) => !LINKED.includes(name)).sort();
    if (asked.length) found[file] = asked;
  }
  expect(found).toEqual(ASKED);
  expect([PRICE_URL, BACKEND_URL, INDEXER_URL, PAST_NODE, ...ADDRESS_NODES, ...RECORD_NODES].map((url) => new URL(url).hostname).sort()).toEqual(Object.values(ASKED).flat().filter((name) => !name.endsWith('telegram.org')).sort());
});
