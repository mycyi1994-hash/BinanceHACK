// Starts the bot: Telegram on one side, the conversation engine on the other. What can be set is
// listed in settings.ts.
import { existsSync } from 'node:fs';
import type { RequestListener } from 'node:http';
import type { AddressInfo } from 'node:net';
import { fileURLToPath } from 'node:url';
import { inTime, pause } from '../core/patience.js';
import { assemble } from './assemble.js';
import { countsIn, farewellIn } from './beside.js';
import { claim } from './claim.js';
import { listen } from './listen.js';
import { anonymous, farewell, reasonOf } from './operator.js';
import { setProfile } from './profile.js';
import { initSdkNode } from './sdk-node.js';
import { startingUp, webServer } from './server.js';
import { readSettings } from './settings.js';
import { Sealer, Store } from './store.js';

/** Says in the chat of whoever runs the bot why it ends, unless that was told lately. There once the settings are read. */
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

const settings = await made(() => readSettings(process.env));
const { token, mode, appUrl, miniApp, port, dataFile, dataKey, operatorChatId, telegramRoot } = settings;
const farewells = farewellIn(`${dataFile}.farewell`);
if (operatorChatId !== undefined) {
  // Without the bot's own way to Telegram: that may be what has failed, or is not there yet.
  const say = (why: string) => inTime(5_000, (signal) => fetch(`${telegramRoot ?? 'https://api.telegram.org'}/bot${token}/sendMessage`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ chat_id: operatorChatId, text: farewell(why) }), signal }));
  lastWord = async (why) => {
    if (farewells.isNew(why) && (await say(why)).ok) farewells.told(why);
  };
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
const web = webServer((req, res) => answer(req, res));
await new Promise<void>((ok, no) => web.once('error', no).listen(port, ok)).catch((e: NodeJS.ErrnoException) => stopHere(e.code === 'EADDRINUSE' ? `PORT ${port} is in use by another program.` : `No web server on PORT ${port}: ${e.message}`));
console.log(`web server on :${(web.address() as AddressInfo).port}`);

// The old copy is still at its last messages, and writes down what it learned from them. Only then
// is the file read.
const release = await claim(dataFile, {
  onWait: () => console.warn('Another copy of this bot is still running, or was cut off a moment ago. This one waits until it has stopped, or has given no sign of life for 12 seconds.'),
  onLost: giveWay,
}).catch((e) => stopHere(`Nothing can be kept in ${dataFile} (DATA_FILE): ${e instanceof Error ? e.message : String(e)}`));
process.on('exit', release);
const store = await made(() => new Store(dataFile, dataKey ? sealer : undefined));
// The file may be another copy's from one moment to the next. Then this one ends right there, instead of telling whoever runs the bot that nothing can be saved.
store.mine = () => release.mine() || giveWay();

if (mode === 'live') await initSdkNode();
const { chain, engine, bot, post, pulse, operator, trouble, helper, idle, moved, answer: answerPhones } = assemble(settings, { store, sealer, counts: countsIn(`${dataFile}.counts`), inBuild });
answer = answerPhones;
store.onTrouble = trouble('What the bot knows could not be saved');
store.onBetter = () => operator.over('What the bot knows could not be saved', 'What the bot knows is saved again');
// One forgotten promise somewhere must not end the bot for everybody, and neither must a connection that could not be taken.
process.on('unhandledRejection', trouble('Something went wrong inside the bot'));
web.on('error', trouble('The web server has trouble'));

/** Does this now, and again every hour until it has gone well. Whoever runs the bot hears of it once, and once more when it is done. */
const insist = (what: string, done: string, job: () => Promise<void>) =>
  pulse.until(3600_000, async () => {
    const why = await job().then(() => undefined, reasonOf);
    operator.lasting(what, why, done);
    return why === undefined;
  });
const ending = new AbortController();
const listening = listen(bot, {
  stop: ending.signal,
  onReady: () => {
    console.log(`Telegram answers. The bot is here: https://t.me/${bot.botInfo.username}`);
    farewells.forget();
    void operator.greet(release.cutOff, store.users().length, engine.totals().accounts);
    if (store.notice) operator.report('The data file could not be read', store.notice);
    void helper?.check();
    insist('The bot’s page in Telegram is not set in full yet', 'The bot’s page in Telegram is set in full now', () => setProfile(bot, miniApp ? appUrl : undefined, inBuild('logo.jpg')));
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
