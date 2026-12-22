// Starts the bot: Telegram on one side, the conversation engine on the other.
//   BOT_TOKEN          the token @BotFather gives (required)
//   MODE               practice (default) or live
//   MINIAPP_URL        public https address where this server is reachable (needed for the phone screens)
//   PORT               port of the mini app server (default 8787)
//   DATA_FILE          where users and orders are kept (default ./data/store.json)
//   DATA_KEY           32 random bytes, base64: encrypts the see-only keys at rest (required in live mode)
//   GAS_FUNDER_KEY     optional, live: private key of an ordinary address holding a little BNB; it pays
//                      each new account's one-time approval gas (a fraction of a cent per account)
//   AI_ORDERS          optional, "on": sentences the built-in reader does not understand are sent to
//                      Claude to name the order (see src/bot/understand.ts); needs Anthropic credentials
import { GrammyError } from 'grammy';
import { privateKeyToAccount } from 'viem/accounts';
import { AnomaPayBackend, AnomaPayIndexer } from '../core/anomapay.js';
import { type Settings, NETWORK, SNAPSHOT, chainOf } from '../core/config.js';
import { DexScreenerPrices } from '../core/market.js';
import { PracticePrices, type PriceSource } from '../core/prices.js';
import { initSdkNode } from '../core/sdk-node.js';
import { Engine } from './engine.js';
import { createMiniAppServer } from './server.js';
import { Sealer, Store } from './store.js';
import { createBot } from './telegram.js';
import { createUnderstand } from './understand.js';
import { Watcher } from './watcher.js';

const env = process.env;
const token = env.BOT_TOKEN;
if (!token) {
  console.error('BOT_TOKEN is missing. Create a bot with @BotFather in Telegram and set its token.');
  process.exit(1);
}
const mode = env.MODE === 'live' ? 'live' : 'practice';
if (mode === 'live' && (!env.DATA_KEY || !env.MINIAPP_URL)) {
  console.error('Live mode needs DATA_KEY (to encrypt see-only keys) and MINIAPP_URL (the phone signs every order).');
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
const prices: PriceSource = mode === 'live' ? new DexScreenerPrices(chain) : new PracticePrices();

const store = new Store(env.DATA_FILE ?? './data/store.json');
const sealer = new Sealer(env.DATA_KEY);
let watcher: Watcher | undefined;
const engine = new Engine({
  store,
  sealer,
  chain,
  prices,
  mode,
  miniAppUrl: env.MINIAPP_URL,
  refresh: (userId) => watcher?.syncUser(userId) ?? Promise.resolve(),
  understand: env.AI_ORDERS === 'on' ? createUnderstand(chain) : undefined,
});
const { bot, send } = createBot(token, engine);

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
    log: (line) => console.log(line),
  });
}

// The watcher: every half minute it reads balances and prices, and speaks first when money
// arrived or a stop line was reached. It never trades.
let busy = false;
setInterval(async () => {
  if (busy) return;
  busy = true;
  try {
    if (watcher) await watcher.tick();
    else for (const { userId, reply } of await engine.checkStops()) await send(userId, [reply]);
  } catch (e) {
    console.error('watcher failed:', e);
  } finally {
    busy = false;
  }
}, 30_000);

const port = Number(env.PORT ?? 8787);
createMiniAppServer({
  engine,
  store,
  botToken: token,
  mode,
  staticDir: new URL('../../miniapp/dist', import.meta.url).pathname,
  send,
  onChanged: (userId) => watcher?.soon(userId),
  onGasAsked: async (userId) => (await watcher?.checkDeposit(userId))?.gasSent ?? false,
}).listen(port, () => {
  console.log(`mini app server on :${port}`);
});

console.log(`bot starting in ${mode} mode on ${chain.chain}`);
try {
  await bot.start();
} catch (e) {
  console.error(e instanceof GrammyError && e.error_code === 401 ? 'Telegram rejected BOT_TOKEN. Copy the token again from @BotFather.' : `The bot stopped: ${String(e)}`);
  process.exit(1);
}
