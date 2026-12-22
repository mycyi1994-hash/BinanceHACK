// Starts the bot: Telegram on one side, the conversation engine on the other.
//   BOT_TOKEN     the token @BotFather gives (required)
//   MODE          practice (default) or live
//   MINIAPP_URL   public https address where this server is reachable (needed for the phone screens)
//   PORT          port of the mini app server (default 8787)
//   DATA_FILE     where users and orders are kept (default ./data/store.json)
//   DATA_KEY      32 random bytes, base64: encrypts the see-only keys at rest (required in live mode)
import { ApiError, AnomaPayBackend } from '../core/anomapay.js';
import { type Settings, NETWORK, SNAPSHOT, chainOf } from '../core/config.js';
import { AnomaPayPrices, PracticePrices, type PriceSource } from '../core/prices.js';
import { Engine } from './engine.js';
import { createMiniAppServer } from './server.js';
import { Sealer, Store } from './store.js';
import { createBot } from './telegram.js';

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

const backend = new AnomaPayBackend();
let settings: Settings = SNAPSHOT;
let prices: PriceSource = new PracticePrices();
if (mode === 'live') {
  try {
    settings = await backend.settings();
  } catch (e) {
    console.error(e instanceof ApiError && e.regionBlocked ? 'AnomaPay does not serve the region this server runs in (HTTP 451). Run it from an allowed region.' : `Could not read AnomaPay settings: ${String(e)}`);
    process.exit(1);
  }
}
const chain = chainOf(settings, NETWORK);
if (mode === 'live') prices = new AnomaPayPrices(backend, NETWORK, (s) => chain.tokens.find((t) => t.symbol === s)?.address);

const store = new Store(env.DATA_FILE ?? './data/store.json');
const engine = new Engine({ store, sealer: new Sealer(env.DATA_KEY), chain, prices, mode, miniAppUrl: env.MINIAPP_URL });
const { bot, send } = createBot(token, engine);

// The watcher: looks at prices once a minute and speaks first when a stop line is reached.
setInterval(async () => {
  try {
    for (const { userId, reply } of await engine.checkStops()) await send(userId, [reply]);
  } catch (e) {
    console.error('watcher failed:', e);
  }
}, 60_000);

const port = Number(env.PORT ?? 8787);
createMiniAppServer({ engine, store, botToken: token, mode, staticDir: new URL('../../miniapp/dist', import.meta.url).pathname, send }).listen(port, () => {
  console.log(`mini app server on :${port}`);
});

console.log(`bot starting in ${mode} mode on ${chain.chain}`);
await bot.start();
