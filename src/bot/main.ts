// Starts the bot: Telegram on one side, the conversation engine on the other.
//   BOT_TOKEN          the token @BotFather gives (required)
//   MODE               practice (default: pretend money only) or live (real accounts, and pretend
//                      money for whoever wants to try first). Prices are real in both.
//   MINIAPP_URL        public https address where this server is reachable (needed for the phone screens).
//                      On Railway it may be left out: the generated domain is used.
//   PORT               port of the mini app server (default 8787)
//   DATA_FILE          where users and orders are kept (default ./data/store.json)
//   DATA_KEY           encrypts the see-only keys at rest (required in live mode): 32 random bytes in
//                      base64, or any phrase of 20 characters or more
//   GAS_FUNDER_KEY     optional, live: private key of an ordinary address holding a little BNB; it pays
//                      each new account's one-time approval gas (a fraction of a cent per account)
//   OPERATOR_CHAT_ID   optional: the Telegram number of whoever runs the bot (send it /id to learn
//                      yours). Gets a short message when something breaks, at most one an hour per
//                      kind of trouble, and never about whom.
//   AI_ORDERS          optional, "on": sentences the built-in reader does not understand are sent to
//                      Claude to name the order (see src/bot/understand.ts); needs Anthropic credentials
import { GrammyError } from 'grammy';
import { privateKeyToAccount } from 'viem/accounts';
import { AnomaPayBackend, AnomaPayIndexer } from '../core/anomapay.js';
import { type Settings, NETWORK, SNAPSHOT, chainOf } from '../core/config.js';
import { CrowdReader } from '../core/crowd.js';
import { DexScreenerPrices } from '../core/market.js';
import { fetchRecord } from '../core/outside.js';
import { initSdkNode } from '../core/sdk-node.js';
import { Engine } from './engine.js';
import { Operator, anonymous } from './operator.js';
import { createMiniAppServer } from './server.js';
import { Sealer, Store } from './store.js';
import { createBot, setProfile } from './telegram.js';
import { createUnderstand } from './understand.js';
import { Watcher } from './watcher.js';

const env = process.env;
const token = env.BOT_TOKEN;
if (!token) {
  console.error('BOT_TOKEN is missing. Create a bot with @BotFather in Telegram and set its token.');
  process.exit(1);
}
const mode = env.MODE === 'live' ? 'live' : 'practice';
// Railway names the service's public domain itself (without the https:// in front).
const miniAppUrl = (env.MINIAPP_URL || (env.RAILWAY_PUBLIC_DOMAIN ? `https://${env.RAILWAY_PUBLIC_DOMAIN}` : '')).replace(/\/+$/, '') || undefined;
if (mode === 'live' && (!env.DATA_KEY || !miniAppUrl)) {
  console.error(
    'Live mode needs DATA_KEY (to encrypt see-only keys) and MINIAPP_URL (the public https address of this server; the phone signs every order there). ' +
      `Missing: ${[!env.DATA_KEY && 'DATA_KEY', !miniAppUrl && 'MINIAPP_URL'].filter(Boolean).join(', ')}.`,
  );
  process.exit(1);
}

// The server needs only AnomaPay's public settings (token list, contract addresses). If AnomaPay
// does not answer from where this server runs, the copy bundled with the code is used. Orders are
// not affected: the phone gets its own fresh settings and prices from AnomaPay when it signs.
let settings: Settings = SNAPSHOT;
if (mode === 'live') {
  try {
    settings = await new AnomaPayBackend().settings();
  } catch (e) {
    console.warn(`AnomaPay settings not readable from here (${String(e)}); using the bundled copy.`);
  }
}
const chain = chainOf(settings, NETWORK);

const store = new Store(env.DATA_FILE ?? './data/store.json');
const sealer = new Sealer(env.DATA_KEY);
let watcher: Watcher | undefined;
const engine = new Engine({
  store,
  sealer,
  chain,
  prices: new DexScreenerPrices(chain),
  mode,
  miniAppUrl,
  refresh: (userId) => watcher?.syncUser(userId) ?? Promise.resolve(),
  understand: env.AI_ORDERS === 'on' ? createUnderstand(chain) : undefined,
  crowd: new CrowdReader(chain.protocolAdapterAddress),
  lookUp: (hash, mine) => fetchRecord(hash, chain, mine),
});
const operator: Operator = new Operator(Number(env.OPERATOR_CHAT_ID) || undefined, (chatId, text) => bot.api.sendMessage(chatId, text));
const { bot, send } = createBot(token, engine, store, { operator });

if (mode === 'live') {
  await initSdkNode();
  watcher = new Watcher({
    store,
    sealer,
    engine,
    chain,
    indexer: new AnomaPayIndexer(),
    send,
    gasFunder: env.GAS_FUNDER_KEY ? privateKeyToAccount(env.GAS_FUNDER_KEY as `0x${string}`) : undefined,
    log: (line) => console.log(anonymous(line)),
  });
}

/** Does `job` again every half minute, never twice at the same moment, and tells the operator when it breaks. */
function everyHalfMinute(what: string, job: () => Promise<void>): void {
  let busy = false;
  setInterval(async () => {
    if (busy) return;
    busy = true;
    await job().catch((e) => operator.report(what, e));
    busy = false;
  }, 30_000);
}

// The bot speaks first when a stop or profit line or a price alert was reached, or a scheduled
// buy is due. It never trades. One message that cannot be delivered does not hold up the others.
everyHalfMinute('Prices and schedules could not be checked', async () => {
  for (const { userId, reply } of await engine.tick()) await send(userId, [reply]).catch((e) => operator.report('A message could not be delivered', e));
});

if (watcher) {
  const eyes = watcher;
  let lastRead = Date.now();
  everyHalfMinute('Accounts could not be read', async () => {
    const { read, unread } = await eyes.tick();
    if (read > 0 || unread === 0) lastRead = Date.now();
    // One missed round is normal: the reading server may be catching up with the chain.
    else if (Date.now() - lastRead > 10 * 60_000) operator.report('No account could be read for ten minutes', "AnomaPay's reading server did not answer for any of them.");
  });
}

const port = Number(env.PORT ?? 8787);
createMiniAppServer({
  engine,
  store,
  botToken: token,
  mode,
  staticDir: new URL('../../miniapp/dist', import.meta.url).pathname,
  send,
  onChanged: (userId, awaiting) => watcher?.soon(userId, awaiting),
  onGasAsked: async (userId) => (await watcher?.checkDeposit(userId))?.gasSent ?? false,
}).listen(port, () => {
  console.log(`mini app server on :${port}`);
});

// Failing here must not stop the bot.
await setProfile(bot, miniAppUrl).catch((e) => console.warn(`bot profile texts not set: ${String(e)}`));

console.log(`bot starting in ${mode} mode on ${chain.chain}${miniAppUrl ? `, phone screens at ${miniAppUrl}` : ''}`);
try {
  await bot.start();
} catch (e) {
  console.error(e instanceof GrammyError && e.error_code === 401 ? 'Telegram rejected BOT_TOKEN. Copy the token again from @BotFather.' : `The bot stopped: ${String(e)}`);
  process.exit(1);
}
