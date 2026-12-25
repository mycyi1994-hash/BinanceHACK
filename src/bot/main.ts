// Starts the bot: Telegram on one side, the conversation engine on the other. What can be set is
// listed in settings.ts.
import { existsSync } from 'node:fs';
import { type RequestListener, createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { fileURLToPath } from 'node:url';
import type { Hex } from 'viem';
import { AnomaPayBackend, AnomaPayIndexer } from '../core/anomapay.js';
import { type ChainSettings, NETWORK, SNAPSHOT, cashToken, chainOf, keptSettings } from '../core/config.js';
import { CrowdReader } from '../core/crowd.js';
import { DexScreenerPrices } from '../core/market.js';
import { foundIn } from '../core/outside.js';
import { inTime, pause } from '../core/patience.js';
import { claim } from './claim.js';
import { clockTrouble } from './clock.js';
import { Engine } from './engine.js';
import { GasHelper, overNodes } from './gas.js';
import { listen } from './listen.js';
import { Operator, anonymous, farewell, reasonOf } from './operator.js';
import { Post } from './post.js';
import { Pulse } from './pulse.js';
import { renewal } from './renew.js';
import { initSdkNode } from './sdk-node.js';
import { phoneServer, startingUp } from './server.js';
import { readSettings } from './settings.js';
import { Sealer, Store } from './store.js';
import { createBot, setProfile } from './telegram.js';
import { createUnderstand } from './understand.js';
import { Watcher } from './watcher.js';

const HALF_A_MINUTE = 30_000;
const TEN_MINUTES = 10 * 60_000;
const HOUR = 3600_000;

/** Says in the chat of whoever runs the bot why it ends. There once the settings are read. */
let lastWord = async (_why: string): Promise<unknown> => undefined;
/** What cannot work ends the start, with a word on what is wrong instead of a page of program code. */
async function stopHere(why: unknown): Promise<never> {
  const text = why instanceof Error ? why.message : String(why);
  console.error(text);
  await lastWord(anonymous(text)).catch(() => undefined);
  process.exit(1);
}
/** The bot goes on elsewhere, so there is nothing to tell. */
function giveWay(): never {
  console.error('Another copy of this bot has taken over, because this one gave no sign of life. This one ends.');
  process.exit(1);
}
async function made<T>(make: () => T): Promise<T> {
  try {
    return make();
  } catch (e) {
    return stopHere(e);
  }
}
/** Writes down what the bot knows. False: the disk does not take it. There once it knows something. */
let written = (): boolean => true;
// Whatever nobody has reckoned with ends it as well, but not without a word.
process.on('uncaughtException', (e) => {
  written();
  void stopHere(e);
});

const { token, mode, appUrl, miniApp, port, dataFile, dataKey, gasFunder, operatorChatId, telegramRoot, aiOrders } = await made(() => readSettings(process.env));
if (operatorChatId !== undefined) {
  // Without the bot's own way to Telegram: that may be what has failed, or is not there yet.
  lastWord = (why) => inTime(5_000, (signal) => fetch(`${telegramRoot ?? 'https://api.telegram.org'}/bot${token}/sendMessage`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ chat_id: operatorChatId, text: farewell(why) }), signal }));
}
const sealer = await made(() => new Sealer(dataKey));
const inBuild = (path: string) => fileURLToPath(new URL(`../../miniapp/dist/${path}`, import.meta.url));
if (appUrl && !existsSync(inBuild('index.html'))) console.error('The phone screens are not built yet, so no button of this bot opens anything. Run this once and start the bot again: npm run miniapp:build');

// The host stops the old copy of the bot when a new one goes up. What was begun is finished first,
// and what the bot knows is written down. `finish` is there once there is something to finish.
let finish = async (): Promise<boolean> => true;
for (const order of ['SIGTERM', 'SIGINT']) process.once(order, () => void finish().then((well) => process.exit(well ? 0 : 1)));

// The web server comes first: it also tells the host that all is well, and a host may keep the old
// copy of the bot running until it hears that from the new one.
let answer: RequestListener = startingUp(inBuild(''));
const web = createServer({ headersTimeout: 10_000, requestTimeout: 30_000 }, (req, res) => answer(req, res));
await new Promise<void>((ok, no) => web.once('error', no).listen(port, ok)).catch((e) => stopHere(e.code === 'EADDRINUSE' ? `PORT ${port} is in use by another program.` : `No web server on PORT ${port}: ${e.message}`));
console.log(`web server on :${(web.address() as AddressInfo).port}`);

// The old copy is still at its last messages, and writes down what it learned from them. Only then
// is the file read.
const release = await claim(dataFile, {
  onWait: () => console.warn('Another copy of this bot is still running, or was cut off a moment ago. This one waits until it has stopped, or has given no sign of life for 12 seconds.'),
  onLost: giveWay,
}).catch((e) => stopHere(`Nothing can be kept in ${dataFile} (DATA_FILE): ${e instanceof Error ? e.message : String(e)}`));
process.on('exit', release);
const store = await made(() => new Store(dataFile, dataKey ? sealer : undefined));
store.mine = release.mine;

/** Everything looks at this one, and `renewal` keeps it up to date. */
const chain: ChainSettings = { ...(keptSettings(store.settings) ?? chainOf(SNAPSHOT, NETWORK)) };

let watcher: Watcher | undefined;
/** How far this server's clock is ahead of the time that Telegram has put on the last message. */
let ahead: number | undefined;
const prices = new DexScreenerPrices(chain);
const crowd = new CrowdReader(chain, {
  onTime: (block) => {
    operator.lasting('The clock of this server is wrong', clockTrouble(block, Date.now(), ahead), 'The clock of this server is right again');
  },
});
const operator: Operator = new Operator(operatorChatId, (chatId, text) => bot.api.sendMessage(chatId, text), Date.now, () => store.user(operatorChatId!).lang);
const trouble = (what: string) => (e: unknown) => operator.report(what, e);
const helper = aiOrders ? createUnderstand(chain, trouble('Claude, the helper for sentences, does not answer')) : undefined;
const engine = new Engine({
  store,
  sealer,
  chain,
  prices,
  mode,
  appUrl,
  refresh: (userId) => watcher?.syncUser(userId) ?? Promise.resolve(),
  understand: helper?.read,
  crowd,
  lookUp: foundIn,
  onTrouble: (what, why) => operator.report(what, why),
});
const { bot, announce, idle, moved } = createBot(token, engine, store, {
  operator,
  appUrl,
  miniApp,
  apiRoot: telegramRoot,
  onHere: (userId) => {
    watcher?.here(userId);
    post.here(userId);
  },
});
// Once or twice is over before anybody could look: Telegram was slow, or a line broke.
const post = new Post(store, announce, (e, times) => operator.report('A message could not be delivered yet. It is tried again', e, times > 2));
store.onTrouble = trouble('What the bot knows could not be saved');
store.onBetter = () => operator.over('What the bot knows could not be saved', 'What the bot knows is saved again');
// One forgotten promise somewhere must not end the bot for everybody, and neither must a connection that could not be taken.
process.on('unhandledRejection', trouble('Something went wrong inside the bot'));
web.on('error', trouble('The web server has trouble'));

if (mode === 'live') {
  await initSdkNode();
  watcher = new Watcher({ store, sealer, engine, chain, indexer: new AnomaPayIndexer(), post, onTrouble: (what, why) => operator.report(what, why), log: (line) => console.log(anonymous(line)) });
}

/** Whom the bot depends on, and what waits while they do not answer. That Telegram is silent cannot be told in Telegram: the log says so. */
const TELEGRAM = 'Telegram';
const PRICES = 'the price list (DexScreener)';
const ACCOUNTS = "AnomaPay's reading server";
const NODES = 'the public nodes of BNB Chain';
const WAITS: Record<string, string> = {
  [PRICES]: 'Alerts, stop lines and orders wait for it.',
  [ACCOUNTS]: 'What comes in and goes out is told once it answers again.',
  [NODES]: 'Money at a deposit address is told once they answer again.',
};
const pulse = new Pulse(mode === 'live' ? [TELEGRAM, PRICES, ACCOUNTS, NODES] : [TELEGRAM, PRICES], (what, e) => operator.report(what, e));
const silenceOf = (who: string) => `No answer from ${who} for ten minutes`;
pulse.onBack = (who, minutes) => operator.over(silenceOf(who), `There are answers again from ${who}`, `It was silent for ${minutes < 120 ? `${minutes} minutes` : `${Math.round(minutes / 60)} hours`}. What waited goes out by itself, you need not do anything.`, who === TELEGRAM);
bot.api.config.use(async (ask, method, payload, signal) => {
  const said = await ask(method, payload, signal);
  if (said.ok) {
    pulse.answered(TELEGRAM);
    if (method === 'sendMessage') ahead = Date.now() - (said.result as { date: number }).date * 1000;
  }
  return said;
});

// The bot speaks first when a stop or profit line or a price alert was reached, or a scheduled
// buy is due. It never trades.
pulse.every(HALF_A_MINUTE, 'Prices and schedules could not be checked', async () => {
  post.say(await engine.tick());
  if (!prices.troubledSince) pulse.answered(PRICES);
  for (const who of pulse.newlySilent()) if (who !== TELEGRAM) operator.report(silenceOf(who), `${WAITS[who]} You need not do anything. I tell you when it is over.`);
});
// Hidden records are counted by the clock and never because somebody asks: a public node does not
// learn that anybody did, or when.
crowd.read().catch((e) => console.warn(`hidden records not counted yet: ${reasonOf(e)}`));
/** So many rounds in a row found no count at all. The last one made is good for an hour. */
let uncounted = 0;
pulse.every(TEN_MINUTES, 'Hidden records could not be looked after', async () => {
  const counted = await crowd.read().then(() => true, (e) => (uncounted || console.warn(`hidden records not counted: ${reasonOf(e)}`), false));
  uncounted = counted ? 0 : uncounted + 1;
  const why = 'No public node tells how many there are. Until one does, I go by time and amount alone and call nobody hard to link. You need not do anything. I tell you when it is over.';
  operator.lasting('Hidden records cannot be counted', uncounted > 1 ? why : undefined, 'Hidden records are counted again');
  post.say(engine.moments());
});
pulse.every(HALF_A_MINUTE, 'What waits for its chat could not be tried again', async () => post.round());
pulse.every(HOUR, 'Old orders could not be taken out', async () => store.dropOldOrders(Date.now()));
// Also when nothing happens: after a sudden end the file tells until when the bot was there.
pulse.every(TEN_MINUTES, 'What the bot knows could not be saved', async () => store.stamp());
pulse.every(24 * HOUR, 'The copy of the data file could not be renewed', async () => {
  store.copy();
  // One line a day, so that the log shows that all was well. How many trades there were is not for the host: of three people that would be somebody's day.
  console.log(`${new Date().toISOString().slice(0, 10)}: ${store.users().length} people, ${engine.totals().accounts} accounts, ${Math.round(process.memoryUsage().rss / 2 ** 20)} MB of memory`);
});

if (watcher) {
  const eyes = watcher;
  pulse.every(HALF_A_MINUTE, 'Accounts could not be read', async () => {
    await eyes.tick();
    if (eyes.answers) pulse.answered(ACCOUNTS);
    const { short } = eyes;
    // Whoever runs the bot knows already that there is no use in it at the moment.
    if (short && pulse.silent().includes(ACCOUNTS)) return;
    operator.lasting('AnomaPay’s reading server does not show all of an account', short ? 'It shows less than it did before, or what a trade brought and not what was paid for it. The chat goes on showing what was read last. If it stays that way for a day, the smaller picture is taken for the truth.' : undefined, 'AnomaPay’s reading server shows all of every account again');
  });
  // A round of its own: nodes that are slow to answer do not keep anybody's hidden account waiting.
  pulse.every(HALF_A_MINUTE, 'Deposit addresses could not be read', async () => {
    if (await eyes.lookAtDeposits()) pulse.answered(NODES);
  });
  const renew = renewal(chain, () => new AnomaPayBackend().settings(), (what, why) => operator.report(what, why), {
    keep: (now) => store.keepSettings({ at: Date.now(), chain: { ...now } }),
    over: (what) => operator.over(what, 'AnomaPay’s settings are in order again'),
  });
  void renew();
  pulse.every(6 * HOUR, 'AnomaPay’s settings could not be renewed', renew);
  // While it has BNB Chain switched off, nobody can trade. The chat must not go on saying so for hours after it is back.
  pulse.every(TEN_MINUTES, 'AnomaPay’s settings could not be renewed', async () => void (chain.enabled || (await renew())));
}

const gas = watcher && gasFunder && new GasHelper(overNodes(gasFunder, cashToken(chain).address as Hex), (what, why) => operator.report(what, why));
answer = phoneServer({
  engine,
  store,
  botToken: token,
  mode,
  staticDir: inBuild(''),
  tell: (userId, replies) => post.tell(userId, replies),
  say: (userId, reply) => post.say([{ userId, about: 'code', reply, told: () => undefined }]),
  botName: () => (bot.isInited() ? bot.botInfo.username : undefined),
  onHere: (userId) => watcher?.here(userId),
  onTrouble: (what, e) => operator.report(what, e),
  onChanged: (userId) => watcher?.soon(userId),
  payGas: gas && ((userId, address) => gas.pay(userId, address)),
  health: () => pulse.health(),
});

/** Does this now, and again every hour until it has gone well. Whoever runs the bot hears of it once, and once more when it is done. */
const insist = (what: string, done: string, job: () => Promise<void>) =>
  pulse.until(HOUR, async () => {
    const why = await job().then(() => undefined, reasonOf);
    operator.lasting(what, why, done);
    return why === undefined;
  });
/** For a bot that has none yet. It is part of what is built. */
const picture = inBuild('logo.jpg');
const ending = new AbortController();
const listening = listen(bot, {
  stop: ending.signal,
  onReady: () => {
    console.log(`Telegram answers. The bot is here: https://t.me/${bot.botInfo.username}`);
    void operator.greet(release.cutOff, store.users().length, engine.totals().accounts);
    if (store.notice) operator.report('The data file could not be read', store.notice);
    void helper?.check();
    insist('The bot’s page in Telegram is not set in full yet', 'The bot’s page in Telegram is set in full now', () => setProfile(bot, miniApp ? appUrl : undefined, existsSync(picture) ? picture : undefined));
    insist('The button next to the message box still opens an old address in some chats', 'The button next to the message box opens the new address in every chat now', moved);
  },
  onTrouble: trouble('A message could not be answered'),
  onTwin: () => operator.report('A second program uses this bot’s token', 'Telegram gives each message to only one of them. Stop the other one, or get a new token from @BotFather.'),
  log: (line) => console.warn(anonymous(line)),
});
console.log(`bot starting in ${mode} mode on ${chain.chain}${appUrl ? `, phone screens at ${appUrl}` : ''}`);
if (!dataKey) console.warn(`Without DATA_KEY, ${dataFile} is not encrypted: whoever can read this disk sees the Telegram numbers of the people who try the bot.`);

written = () => {
  try {
    store.flush();
    return true;
  } catch (e) {
    operator.report('What the bot knows could not be saved', e);
    return false;
  }
};
finish = async () => {
  written();
  pulse.stop();
  web.close();
  ending.abort();
  await Promise.race([listening.then(idle).then(() => post.idle()).catch(() => undefined), pause(8_000)]);
  return written();
};

await listening.catch((e) => {
  written();
  return stopHere(e);
});
