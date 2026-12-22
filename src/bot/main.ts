// Starts the bot: Telegram on one side, the conversation engine on the other.
//   BOT_TOKEN          the token @BotFather gives (required)
//   MODE               practice (default) or live
//   MINIAPP_URL        public https address where this server is reachable (needed for the phone screens).
//                      On Railway it may be left out: the generated domain is used.
//   PORT               port of the mini app server (default 8787)
//   DATA_FILE          where users and orders are kept (default ./data/store.json)
//   DATA_KEY           encrypts the see-only keys at rest (required in live mode): 32 random bytes in
//                      base64, or any phrase of 20 characters or more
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
  miniAppUrl,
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
  onChanged: (userId, awaiting) => watcher?.soon(userId, awaiting),
  onGasAsked: async (userId) => (await watcher?.checkDeposit(userId))?.gasSent ?? false,
}).listen(port, () => {
  console.log(`mini app server on :${port}`);
});

// What people read before they press Start, and the command menu. Set one after another: sent
// at the same moment, Telegram kept the texts but lost the menu. Failing here must not stop the bot.
try {
  await bot.api.setMyCommands([{ command: 'start', description: '처음 화면' }]);
  await bot.api.setMyShortDescription('AnomaPay 안에서 사고파는 트레이딩 봇. 누가 샀는지 체인에 남지 않고, 서명 열쇠는 폰에만 있습니다.');
  await bot.api.setMyDescription(
    'AnomaPay 안에서 코인을 사고파는 봇입니다.\n\n' +
      '· 누가 샀는지 체인에 남지 않습니다\n' +
      '· 돈을 옮기는 서명 열쇠는 폰에만 있습니다. 봇은 잔고를 볼 수만 있습니다\n' +
      '· 정해 둔 손절선에 닿으면 봇이 먼저 묻습니다. 혼자 팔지 않습니다\n\n' +
      '아래 시작을 누르세요.',
  );
} catch (e) {
  console.warn(`bot profile texts not set: ${String(e)}`);
}

console.log(`bot starting in ${mode} mode on ${chain.chain}${miniAppUrl ? `, phone screens at ${miniAppUrl}` : ''}`);
try {
  await bot.start();
} catch (e) {
  console.error(e instanceof GrammyError && e.error_code === 401 ? 'Telegram rejected BOT_TOKEN. Copy the token again from @BotFather.' : `The bot stopped: ${String(e)}`);
  process.exit(1);
}
