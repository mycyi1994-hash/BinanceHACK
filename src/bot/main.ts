// Starts the bot: Telegram on one side, the conversation engine on the other.
//   BOT_TOKEN          the token @BotFather gives (required)
//   MODE               practice (default: pretend money only) or live (real accounts, and pretend
//                      money for whoever wants to try first). Prices are real in both. Any other word
//                      stops the start.
//   MINIAPP_URL        public https address where this server is reachable (needed for the phone screens).
//                      On Railway it may be left out: the generated domain is used.
//   PORT               port of the mini app server (default 8787)
//   DATA_FILE          where people, their orders and the see-only keys are kept (default ./data/store.json)
//   DATA_KEY           encrypts that file (required in live mode): 32 random bytes in base64, or any
//                      phrase of 20 characters or more
//   GAS_FUNDER_KEY     optional, live: private key of an ordinary address holding a little BNB; it pays
//                      each new account's one-time approval gas (a fraction of a cent per account)
//   OPERATOR_CHAT_ID   optional: the Telegram number of whoever runs the bot (send it /id to learn
//                      yours). Gets a short message when something breaks, at most one an hour per
//                      kind of trouble, and never about whom.
//   TELEGRAM_API_ROOT  optional: where Telegram's Bot API answers, if you run a copy of its server
//   AI_ORDERS          optional, "on": sentences the built-in reader does not understand are sent to
//                      Claude to name the order (see src/bot/understand.ts); needs Anthropic credentials
import type { AddressInfo } from 'node:net';
import { fileURLToPath } from 'node:url';
import { GrammyError } from 'grammy';
import type { Hex } from 'viem';
import { privateKeyToAccount } from 'viem/accounts';
import { AnomaPayBackend, AnomaPayIndexer } from '../core/anomapay.js';
import { type Settings, NETWORK, SNAPSHOT, chainOf } from '../core/config.js';
import { CrowdReader } from '../core/crowd.js';
import { DexScreenerPrices } from '../core/market.js';
import { fetchRecord } from '../core/outside.js';
import { initSdkNode } from '../core/sdk-node.js';
import { Engine, type Word } from './engine.js';
import { Operator, anonymous } from './operator.js';
import { createMiniAppServer } from './server.js';
import { Sealer, Store } from './store.js';
import { createBot, setProfile } from './telegram.js';
import { createUnderstand } from './understand.js';
import { Watcher } from './watcher.js';

/** A setting that cannot be right ends the start, with a word on what is wrong instead of a page of program code. */
function stopHere(why: string): never {
  console.error(why);
  process.exit(1);
}

const env = process.env;
const token = env.BOT_TOKEN?.trim() ?? '';
if (!token) stopHere('BOT_TOKEN is missing. Create a bot with @BotFather in Telegram and set its token.');
const mode = env.MODE?.trim().toLowerCase() || 'practice';
// A slip of the finger must not leave people with pretend money who think it is real, or the other way round.
if (mode !== 'live' && mode !== 'practice') stopHere(`MODE is "${env.MODE}". It has to be "live" or "practice".`);
// Railway names the service's public domain itself (without the https:// in front).
const miniAppUrl = (env.MINIAPP_URL || (env.RAILWAY_PUBLIC_DOMAIN ? `https://${env.RAILWAY_PUBLIC_DOMAIN}` : '')).replace(/\/+$/, '') || undefined;
if (mode === 'live' && (!env.DATA_KEY || !miniAppUrl)) {
  stopHere(
    'Live mode needs DATA_KEY (to encrypt what is kept about people) and MINIAPP_URL (the public https address of this server; the phone signs every order there). ' +
      `Missing: ${[!env.DATA_KEY && 'DATA_KEY', !miniAppUrl && 'MINIAPP_URL'].filter(Boolean).join(', ')}.`,
  );
}

/** The gas helper's key, with or without 0x in front. A slip in it must not end in an error that shows the key. */
function funderOf(key: string | undefined) {
  if (!key?.trim()) return undefined;
  try {
    return privateKeyToAccount(key.trim().replace(/^(0x)?/i, '0x') as Hex);
  } catch {
    stopHere('GAS_FUNDER_KEY is not a private key. It has 64 digits from 0 to 9 and a to f, with or without 0x in front.');
  }
}
const gasFunder = funderOf(env.GAS_FUNDER_KEY);

/** What a class throws while it is being made is a word for whoever set the bot up. */
function made<T>(make: () => T): T {
  try {
    return make();
  } catch (e) {
    stopHere(e instanceof Error ? e.message : String(e));
  }
}
const sealer = made(() => new Sealer(env.DATA_KEY));
const store = made(() => new Store(env.DATA_FILE?.trim() || './data/store.json', env.DATA_KEY ? sealer : undefined));

// The server needs only AnomaPay's public settings (token list, contract addresses). If AnomaPay
// does not answer from where this server runs, the copy bundled with the code is used. Orders are
// not affected: the phone gets its own fresh settings and prices from AnomaPay when it signs.
const freshSettings = async (): Promise<Settings | undefined> => {
  try {
    return await new AnomaPayBackend().settings();
  } catch (e) {
    console.warn(`AnomaPay settings not readable from here (${String(e)}); going on with the copy at hand.`);
    return undefined;
  }
};
const chain = chainOf((mode === 'live' && (await freshSettings())) || SNAPSHOT, NETWORK);

let watcher: Watcher | undefined;
const prices = new DexScreenerPrices(chain);
const crowd = new CrowdReader(chain);
const engine = new Engine({
  store,
  sealer,
  chain,
  prices,
  mode,
  miniAppUrl,
  refresh: (userId) => watcher?.syncUser(userId) ?? Promise.resolve(),
  understand: env.AI_ORDERS?.trim().toLowerCase() === 'on' ? createUnderstand(chain) : undefined,
  crowd,
  lookUp: (hash, mine) => fetchRecord(hash, chain, mine),
});
const operator: Operator = new Operator(Number(env.OPERATOR_CHAT_ID) || undefined, (chatId, text) => bot.api.sendMessage(chatId, text));
const { bot, send, idle } = createBot(token, engine, store, { operator, miniAppUrl, apiRoot: env.TELEGRAM_API_ROOT || undefined, onHere: (userId) => watcher?.here(userId) });
store.onTrouble = (e) => operator.report('What the bot knows could not be saved', e);
// One forgotten promise somewhere must not end the bot for everybody.
process.on('unhandledRejection', (e) => operator.report('Something went wrong inside the bot', e));

if (mode === 'live') {
  await initSdkNode();
  watcher = new Watcher({
    store,
    sealer,
    engine,
    chain,
    indexer: new AnomaPayIndexer(),
    send,
    gasFunder,
    log: (line) => console.log(anonymous(line)),
    onTrouble: (what, e) => operator.report(what, e),
  });
}

const HALF_A_MINUTE = 30_000;
const TEN_MINUTES = 10 * 60_000;
const timers: Array<ReturnType<typeof setInterval>> = [];
/** Does `job` again and again, never twice at the same moment, and tells the operator when it breaks. */
function every(ms: number, what: string, job: () => Promise<void>): void {
  let busy = false;
  timers.push(
    setInterval(async () => {
      if (busy) return;
      busy = true;
      await job().catch((e) => operator.report(what, e));
      busy = false;
    }, ms),
  );
}

/** One message that cannot be delivered does not hold up the others, and it is said again in the next round. */
const sayAll = async (words: Word[]): Promise<void> =>
  void (await Promise.all(words.map(({ userId, reply, told }) => send(userId, [reply]).then(told, (e) => operator.report('A message could not be delivered', e)))));

/** Signs of life: when Telegram last answered, and when a round over prices and schedules was last finished. */
const life = { telegram: Date.now(), round: Date.now() };
bot.api.config.use(async (ask, method, payload, signal) => {
  const answer = await ask(method, payload, signal);
  if (answer.ok) life.telegram = Date.now();
  return answer;
});

// The bot speaks first when a stop or profit line or a price alert was reached, or a scheduled
// buy is due. It never trades.
every(HALF_A_MINUTE, 'Prices and schedules could not be checked', async () => {
  await sayAll(await engine.tick());
  life.round = Date.now();
  if (prices.troubledSince && Date.now() - prices.troubledSince > TEN_MINUTES) operator.report('No prices for ten minutes', 'The price list (DexScreener) does not answer in full. Alerts, stop lines and orders wait for it.');
});
// Hidden records are counted by the clock and never because somebody asks: a public node does not
// learn that anybody did, or when.
crowd.read().catch((e) => console.warn(`hidden records not counted yet: ${String(e)}`));
every(TEN_MINUTES, 'Hidden records could not be counted', async () => {
  await crowd.read();
  await sayAll(engine.moments());
});

if (watcher) {
  const eyes = watcher;
  let lastRead = Date.now();
  every(HALF_A_MINUTE, 'Accounts could not be read', async () => {
    const { read, unread } = await eyes.tick();
    if (read > 0 || unread === 0) lastRead = Date.now();
    // One missed round is normal: the reading server may be catching up with the chain.
    else if (Date.now() - lastRead > TEN_MINUTES) operator.report('No account could be read for ten minutes', "AnomaPay's reading server did not answer for any of them.");
  });
}

// AnomaPay adds coins and changes its contracts from time to time.
if (mode === 'live') {
  every(6 * 3600_000, 'AnomaPay settings could not be read', async () => {
    const settings = await freshSettings();
    if (settings) Object.assign(chain, chainOf(settings, NETWORK));
  });
}

const port = Number(env.PORT || 8787);
const server = createMiniAppServer({
  engine,
  store,
  botToken: token,
  mode,
  staticDir: fileURLToPath(new URL('../../miniapp/dist', import.meta.url)),
  send,
  onHere: (userId) => watcher?.here(userId),
  onTrouble: (what, e) => operator.report(what, e),
  onChanged: (userId) => watcher?.soon(userId),
  onGasAsked: async (userId) => (await watcher?.checkDeposit(userId))?.gasSent ?? false,
  healthy: () => Date.now() - Math.min(life.telegram, life.round) < TEN_MINUTES,
}).listen(port, () => {
  console.log(`mini app server on :${(server.address() as AddressInfo).port}`);
});

// Failing here must not stop the bot.
await setProfile(bot, miniAppUrl, fileURLToPath(new URL('../../miniapp/dist/logo.jpg', import.meta.url))).catch((e) => console.warn(`bot profile not set in full: ${String(e)}`));

// The host stops the old copy of the bot when a new one goes up. What was begun is finished first,
// and what the bot knows is written down.
let stopping = false;
const stop = async (): Promise<void> => {
  if (stopping) return;
  stopping = true;
  store.flush();
  for (const t of timers) clearInterval(t);
  server.close();
  const patience = new Promise((ok) => setTimeout(ok, 8_000));
  await Promise.race([bot.stop().then(idle).catch(() => undefined), patience]);
  store.flush();
  process.exit(0);
};
process.on('SIGTERM', () => void stop());
process.on('SIGINT', () => void stop());

console.log(`bot starting in ${mode} mode on ${chain.chain}${miniAppUrl ? `, phone screens at ${miniAppUrl}` : ''}`);
const codeOf = (e: unknown) => (e instanceof GrammyError ? e.error_code : 0);
for (let tries = 0; !stopping; tries++) {
  try {
    await bot.start();
    break;
  } catch (e) {
    // Told to stop while it was waiting for Telegram: `stop` above finishes the work and ends the process.
    if (stopping) break;
    // 409: the old copy is still listening. It is on its way out, so wait for it.
    if (codeOf(e) === 409 && tries < 20) {
      console.warn('Another copy of this bot is still running. Waiting for it to stop.');
      await new Promise((ok) => setTimeout(ok, 3_000));
      continue;
    }
    console.error(codeOf(e) === 401 ? 'Telegram rejected BOT_TOKEN. Copy the token again from @BotFather.' : `The bot stopped: ${String(e)}`);
    store.flush();
    process.exit(1);
  }
}
