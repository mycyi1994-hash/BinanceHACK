// Can the bot's server move anybody's money? This tries.
//
//   npm run prove:server
//
// It runs the project's own parts, with nothing left out and nothing sent anywhere: the phone's
// wallet, the bot, its web server, its data file. A phone opens an account and trades. Then an
// intruder gets everything the server was sent, remembers and wrote down, with the server's own
// passwords, and tries to take the money. Secrets are never printed.
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { type AddressInfo, connect, createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  type Parameters,
  type UserKeyring,
  AUTH_SIGNATURE_DOMAIN,
  KeyPair,
  NullifierKeyPair,
  TransferBuilder,
  calculateValueRefFromAuth,
  decodePayAddress,
  getUserPublicKeysFromKeyring,
} from '@anomaorg/anoma-app-sdk';
import { ActionTree, AuthoritySignature, AuthorityVerifyingKey, Ciphertext, NullifierKey, PublicKey, Resource, SecretKey } from '@anomaorg/arm-bindings';
import { type Hex, bytesToHex, hexToBytes } from 'viem';
import { privateKeyToAccount } from 'viem/accounts';
import { Wallet } from '../miniapp/src/wallet';
import { Engine } from '../src/bot/engine.js';
import type { ViewKeys } from '../src/bot/records.js';
import { createMiniAppServer } from '../src/bot/server.js';
import { Sealer, Store } from '../src/bot/store.js';
import { Watcher } from '../src/bot/watcher.js';
import { depositAccountFromSeed, keyringFromSeed, newSeed, toChainConfig } from '../src/core/account.js';
import type { AnomaPayIndexer, IndexedRecord } from '../src/core/anomapay.js';
import { seedToWords } from '../src/core/backup.js';
import { balancesOf, loadAccount } from '../src/core/balance.js';
import { SNAPSHOT, cashToken, chainOf, exactUnits, toUnits } from '../src/core/config.js';
import { tailOf } from '../src/core/format.js';
import { PracticePrices } from '../src/core/prices.js';
import { initSdkNode } from '../src/core/sdk-node.js';
import { signInitData } from '../src/core/telegram-auth.js';
import { transferRequestBuilder } from '../src/core/transfer.js';
import { inReadme } from './walk/report.js';

type Bytes = Uint8Array<ArrayBuffer>;
const random = () => crypto.getRandomValues(new Uint8Array(32));
const same = (a: Uint8Array, b: Uint8Array) => Buffer.from(a).equals(Buffer.from(b));

let [made, failed] = [0, 0];
const part = (n: number, title: string) => console.log(`\n${n}. ${title}`);
const check = (what: string, ok: boolean) => {
  made++;
  if (!ok) failed++;
  console.log(`   ${ok ? 'ok  ' : 'FAIL'} ${what}`);
};
const note = (what: string) => console.log(`        ${what}`);

console.log("Can the bot's server move anybody's money? This runs the real parts of the project, offline, and tries.");

await initSdkNode();
const chain = chainOf(SNAPSHOT);
const network = toChainConfig(chain);
const usdt = cashToken(chain);
const folder = mkdtempSync(join(tmpdir(), 'prove-server-'));
process.on('exit', () => rmSync(folder, { recursive: true, force: true }));

// ---------- the bot's server, as src/bot/main.ts starts it ----------

const DATA_KEY = Buffer.from(random()).toString('base64');
const BOT_TOKEN = `123456789:${Buffer.from(random()).toString('base64url')}`;
const USER = 712_345_678;
const file = join(folder, 'store.json');
const sealer = new Sealer(DATA_KEY);
const store = new Store(file, sealer);
const engine = new Engine({ store, sealer, chain, prices: new PracticePrices(), mode: 'live', miniAppUrl: 'https://bot.example' });

/** AnomaPay's reading server, played by a list: what it holds for this account. */
const held: IndexedRecord[] = [];
const indexer = { records: async () => [...held], spent: async () => [], syncStatus: async () => [{ chain_id: chain.chainId, synced: true }], addKeys: async () => undefined } as unknown as AnomaPayIndexer;
const watcher = new Watcher({ store, sealer, engine, chain, indexer, send: async () => undefined });
const web = createMiniAppServer({ engine, store, botToken: BOT_TOKEN, mode: 'live', staticDir: folder, send: async () => undefined });
await new Promise<void>((ok) => web.listen(0, '127.0.0.1', ok));

/** Stands on the line between phone and server and writes down every byte the phone sends. */
const line: Buffer[] = [];
const wire = createServer((phone) => {
  const server = connect((web.address() as AddressInfo).port, '127.0.0.1');
  phone.on('data', (bytes) => line.push(bytes as Buffer));
  phone.on('error', () => server.destroy());
  server.on('error', () => phone.destroy());
  phone.pipe(server).pipe(phone);
});
await new Promise<void>((ok) => wire.listen(0, '127.0.0.1', ok));

/** The one way the phone talks to the server (miniapp/src/telegram.ts, `api`). */
async function api(path: string, body?: unknown): Promise<{ status: number; data: Record<string, unknown> }> {
  const res = await fetch(`http://127.0.0.1:${(wire.address() as AddressInfo).port}${path}`, {
    method: body === undefined ? 'GET' : 'POST',
    headers: {
      'x-telegram-init-data': signInitData({ id: USER, first_name: 'Someone', language_code: 'en' }, BOT_TOKEN),
      'x-time-zone': 'Asia/Seoul',
      'content-type': 'application/json',
      connection: 'close',
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  return { status: res.status, data: (await res.json()) as Record<string, unknown> };
}

// ---------- 1 ----------

part(1, 'A phone opens an account and trades');
const seed = newSeed();
const phone = new Wallet(seed);
await api('/api/me');
const opened = await api('/api/account', { ...phone.forServer(), replace: false });
check('The phone makes its keys and tells the server two addresses and its see-only keys', opened.status === 200 && store.user(USER).account?.payAddress === phone.payAddress);

/** A hidden record as it stands on the chain: encrypted for the account's own key. */
const maker = (await TransferBuilder.init(chain.transferLogicVerifyingKey)).client;
function hiddenRecord(amount: string): Hex {
  const r = maker.createTransferResource({ forwarderAddress: network.forwarderAddress, quantity: toUnits(amount, usdt.decimals), receiverPublicKeys: getUserPublicKeysFromKeyring(phone.keyring), token: usdt.address as Hex }).encode();
  const number = (n: bigint, bytes: number) => Buffer.from(Array.from({ length: bytes }, (_, i) => Number((n >> BigInt(8 * i)) & 0xffn)));
  const digest = (s: string) => Buffer.from(s, 'base64');
  const address = (hex: string) => Buffer.concat([number(20n, 8), Buffer.from(hexToBytes(hex as Hex))]);
  const plain = Buffer.concat([digest(r.logicRef), digest(r.labelRef), number(BigInt(r.quantity), 16), digest(r.valueRef), number(r.isEphemeral ? 1n : 0n, 1), digest(r.nonce), digest(r.nkCommitment), digest(r.randSeed), address(network.forwarderAddress), address(usdt.address)]);
  return bytesToHex(Ciphertext.encrypt(new Uint8Array(plain), new PublicKey(phone.keyring.encryptionKeyPair.publicKey), SecretKey.random()).inner());
}
held.push({ payload: hiddenRecord('25'), transactionHash: bytesToHex(random()), transactionTimestamp: Math.floor(Date.now() / 1000), chainId: chain.chainId });
await watcher.syncUser(USER);
check('25 USDT arrive in the hidden account, and the server sees them', store.user(USER).cash === 25);

await engine.onText(USER, 'buy 10 PEPE');
const [order] = store.pending(USER);
const approve = await api(`/api/order/${order.id}/approve`, {});
check('An order is typed in the chat. The server cannot approve it: it answers "signed-on-the-phone"', approve.status === 409 && approve.data.error === 'signed-on-the-phone' && store.order(order.id)?.status === 'pending');
const step = { id: 'the-first-try', of: tailOf(phone.payAddress), ago: 0, paid: { symbol: 'USDT', amount: 10 }, got: { symbol: 'PEPE', amount: 2_300_000 }, leaves: 10.05 };
const taken = await api(`/api/order/${order.id}/take`, step);
const again = await api(`/api/order/${order.id}/take`, { ...step, id: 'another-try' });
await api(`/api/order/${order.id}/result`, { ...step, state: 'going' });
await api(`/api/order/${order.id}/result`, { ...step, state: 'done', hash: bytesToHex(random()) });
check('The phone takes the order, signs it itself and only reports how it went. Nobody can take it twice', taken.status === 200 && again.data.error === 'order-taken' && store.order(order.id)?.status === 'filled');

// ---------- 2 ----------

part(2, 'An intruder takes the whole server');
wire.close();
web.close();
const saved = store.user(USER).account!;
const viewKeys = JSON.parse(new Sealer(DATA_KEY).open(saved.sealedViewKeys)) as { [K in keyof ViewKeys]: Hex };
const { unspent } = await loadAccount(indexer, { ...viewKeys, payAddress: saved.payAddress }, chain);

/** Every text and every run of bytes that can be reached from these objects. */
function everythingIn(...roots: unknown[]): string[] {
  const seen = new Set<unknown>();
  const out: string[] = [];
  const walk = (x: unknown): void => {
    if (typeof x === 'string') out.push(x);
    else if (x instanceof Uint8Array) out.push(Buffer.from(x).toString('hex'));
    else if (x && typeof x === 'object' && !seen.has(x)) {
      seen.add(x);
      for (const value of x instanceof Map ? [...x.keys(), ...x.values()] : x instanceof Set ? x : Object.values(x)) walk(value);
    }
  };
  roots.forEach(walk);
  return out;
}
const wasSent = Buffer.concat(line).toString('latin1');
store.flush();
const onDisk = readFileSync(file, 'utf8');
const readable = new Sealer(DATA_KEY).open(onDisk);
const loot = [wasSent, onDisk, readable, DATA_KEY, BOT_TOKEN, ...everythingIn(store, engine, sealer, watcher, held, viewKeys, unspent, decodePayAddress(saved.payAddress))].join('\n');
note(`They get every byte the phone ever sent (${wasSent.length}), all that the server remembers,`);
note('its data file, its passwords, and all that those passwords open.');

const spellings = (secret: Uint8Array | string) => (typeof secret === 'string' ? [secret, secret.split(' ').slice(0, 3).join(' ')] : (['hex', 'base64', 'base64url', 'latin1'] as const).map((how) => Buffer.from(secret).toString(how).replace(/=+$/, '')));
const isIn = (text: string, secret: Uint8Array | string) => spellings(secret).some((form) => text.toLowerCase().includes(form.toLowerCase()));
check('The search works: it finds the see-only keys', isIn(loot, hexToBytes(viewKeys.nullifierKey)) && isIn(loot, hexToBytes(viewKeys.encryptionPrivateKey)));
check('It does not find the key that signs payments', !isIn(loot, phone.keyring.authorityKeyPair.privateKey));
check('It does not find the secret that all keys are made from, nor the 24 backup words', !isIn(loot, seed) && !isIn(loot, seedToWords(seed)));

const told = (text: string) => [String(USER), saved.payAddress, saved.depositAddress, 'PEPE'].filter((x) => text.includes(x)).length;
check('The data file alone, without its password, says nothing: no person, no address, no trade', told(onDisk) === 0 && told(readable) === 4);

// ---------- 3 ----------

part(3, 'What the intruder can do: look');
check(`They read the balance: ${Number(exactUnits(balancesOf(unspent, chain).get('USDT') ?? 0n, usdt.decimals))} USDT. That is what the server is for`, balancesOf(unspent, chain).get('USDT') === toUnits('25', usdt.decimals));

// ---------- 4 ----------

part(4, 'What the intruder cannot do: pay');
const owner = decodePayAddress(saved.payAddress);
const intruder = privateKeyToAccount(bytesToHex(random())).address;

/** With the official toolkit: a finished request that sends the money to the intruder, signed with `key`, in the name of `name`. */
async function request(key: Uint8Array, name: Uint8Array = owner.authorityPublicKey): Promise<Parameters> {
  const pair = (secret: Hex, open: Uint8Array) => new KeyPair(hexToBytes(secret) as Bytes, open as Bytes);
  const keyring = {
    authorityKeyPair: new KeyPair(key as Bytes, name as Bytes),
    encryptionKeyPair: pair(viewKeys.encryptionPrivateKey, owner.encryptionPublicKey),
    discoveryKeyPair: pair(viewKeys.discoveryPrivateKey, owner.discoveryPublicKey),
    nullifierKeyPair: new NullifierKeyPair(hexToBytes(viewKeys.nullifierKey) as Bytes, owner.nullifierKeyCommitment as Bytes),
  } as UserKeyring;
  const build = await transferRequestBuilder({ chain, token: usdt, amount: toUnits('24', usdt.decimals), to: { kind: 'wallet', address: intruder }, resources: unspent, keyring });
  return build(toUnits('0.03', usdt.decimals));
}

/**
 * The two things AnomaPay's proof checks before a hidden record may be spent, done here with the
 * toolkit's own functions: the key named in the request is the one the record belongs to (checks
 * "h" in the audit report by Informal Systems, 19 December 2025), and that key signed exactly
 * this request (check "i").
 */
function judge({ resources }: Parameters): 'passes' | 'wrong owner' | 'wrong signature' {
  const bytes = (base64: string) => new Uint8Array(Buffer.from(base64, 'base64'));
  const publicKey = (written: string) => PublicKey.fromBase64(written).toBytes();
  const tags = resources.map((r) => ('consumed' in r ? Resource.decode(r.consumed.resource).nullifier(new NullifierKey(bytes(r.consumed.nullifierKey))) : Resource.decode(r.created.resource).commitment()));
  const message = new ActionTree(tags).root().toBytes();
  for (const r of resources) {
    if (!('consumed' in r) || r.consumed.resource.isEphemeral) continue;
    const w = (r.consumed.witnessData as { TokenTransferPersistent: { senderAuthorizationSignature: string; senderAuthorizationVerifyingKey: string; senderEncryptionPublicKey: string } }).TokenTransferPersistent;
    const signer = new AuthorityVerifyingKey(publicKey(w.senderAuthorizationVerifyingKey));
    if (!same(calculateValueRefFromAuth(signer, bytesToHex(publicKey(w.senderEncryptionPublicKey))).toBytes(), bytes(r.consumed.resource.valueRef))) return 'wrong owner';
    try {
      signer.verify(AUTH_SIGNATURE_DOMAIN, message, AuthoritySignature.fromBytes(bytes(w.senderAuthorizationSignature)));
    } catch {
      return 'wrong signature';
    }
  }
  return 'passes';
}

check('A request that sends the money away passes when the phone signs it (so the check works)', judge(await request(phone.keyring.authorityKeyPair.privateKey)) === 'passes');
const keys: Array<[string, Uint8Array]> = [
  ...(['encryptionPrivateKey', 'nullifierKey', 'discoveryPrivateKey'] as const).map((k): [string, Uint8Array] => [k, hexToBytes(viewKeys[k])]),
  ['the data password', new Uint8Array(Buffer.from(DATA_KEY, 'base64'))],
];
const answers = await Promise.all(keys.map(async ([, key]) => judge(await request(key))));
check(`Signed with each of the ${keys.length} keys they have: refused, wrong signature`, answers.every((a) => a === 'wrong signature'));
const own = keyringFromSeed(newSeed()).authorityKeyPair;
check('Signed with a key of their own: refused, the money does not belong to that key', judge(await request(own.privateKey, own.publicKey)) === 'wrong owner');

/** Every stretch of 32 bytes in this text, whether written as hex or as base64. */
function stretches(text: string): Bytes[] {
  const out = new Map<string, Bytes>();
  const cut = (bytes: Buffer) => {
    for (let i = 0; i + 32 <= bytes.length; i++) out.set(bytes.toString('hex', i, i + 32), new Uint8Array(bytes.subarray(i, i + 32)));
  };
  for (const [hex] of text.matchAll(/[0-9a-f]{64,}/gi)) cut(Buffer.from(hex, 'hex'));
  for (const [base64] of text.matchAll(/[\w+/-]{43,}/g)) cut(Buffer.from(base64, 'base64'));
  return [...out.values()];
}
/** Does this open the hidden account or the deposit address, as the key itself or as the secret behind it? */
function opens(guess: Bytes): boolean {
  try {
    const key = privateKeyToAccount(bytesToHex(guess));
    const open = hexToBytes(key.publicKey);
    const short = new Uint8Array([2 + (open[64] & 1), ...open.subarray(1, 33)]);
    return same(short, owner.authorityPublicKey) || key.address === saved.depositAddress || same(keyringFromSeed(guess).authorityKeyPair.publicKey, owner.authorityPublicKey) || depositAccountFromSeed(guess).address === saved.depositAddress;
  } catch {
    return false; // Not a number that can be a key.
  }
}
const guesses = stretches(loot);
check(`Every stretch of 32 bytes in all they took (${guesses.length}), tried as each key and as the secret: none fits`, guesses.length > 300 && !guesses.some(opens));
check('The same attempt on what the phone keeps succeeds at once (so the attempt works)', [seed, phone.keyring.authorityKeyPair.privateKey].every((secret) => stretches(bytesToHex(secret)).some(opens)));

// ---------- the end ----------

if (inReadme('prove:server') !== made) check(`The README gives the right number of checks: there ${inReadme('prove:server')}, here ${made}`, false);
console.log(failed ? `\n${failed} check(s) FAILED: something the server has can move money, or this run is broken.` : '\nThe server can look. It cannot pay.');
console.log(`
What this does not show
- AnomaPay's own servers make the proof, and they are not part of this run. The two checks in
  part 4 are the ones the audit report of AnomaPay lists, done with Anoma's official toolkit.
- The page on the phone comes from the bot's server. Someone who took the server over could show a
  changed page to whoever opens the bot after that, and rob that person. What they cannot do is
  empty all accounts at once while nobody opens anything, as happened to bots that can sign.`);
process.exit(failed ? 1 : 0);
