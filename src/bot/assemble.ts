// Puts the parts of the bot together, and says what it does by the clock. Nothing in here starts the bot or
// ends it: main.ts does. So a test can have all of it, with stand-ins for what is outside.
import type { Hex } from 'viem';
import { AnomaPayBackend, AnomaPayIndexer } from '../core/anomapay.js';
import { type LiveChain, NETWORK, SNAPSHOT, cashToken, chainOf, keptSettings, listedAt } from '../core/config.js';
import { CrowdReader } from '../core/crowd.js';
import { DexScreenerPrices } from '../core/market.js';
import { behind, foundIn, marksIn } from '../core/outside.js';
import { clockTrouble } from './clock.js';
import { Engine } from './engine.js';
import { GasHelper, overNodes } from './gas.js';
import { Operator, anonymous, reasonOf } from './operator.js';
import { Post } from './post.js';
import { Pulse } from './pulse.js';
import { renewal, watchContracts } from './renew.js';
import { phoneServer } from './server.js';
import type { BotSettings } from './settings.js';
import { Sealer, Store } from './store.js';
import { createBot } from './telegram.js';
import { createUnderstand } from './understand.js';
import { Watcher } from './watcher.js';

const HALF_A_MINUTE = 30_000;
/** Somebody may be looking at their phone and waiting for their money. It asks the bot, and not a node. */
const QUARTER_MINUTE = 15_000;
const TEN_MINUTES = 10 * 60_000;
const HOUR = 3600_000;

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
const silenceOf = (who: string) => `No answer from ${who} for ten minutes`;

/** What was there before the bot itself: what it knows, how that is sealed, what was counted on the chain, and where the built phone screens lie. */
interface Ground {
  store: Store;
  sealer: Sealer;
  counts?: { read: () => unknown; write: (what: unknown) => void };
  inBuild: (path: string) => string;
}

export function assemble({ token, mode, appUrl, miniApp, gasFunder, operatorChatId, telegramRoot, aiOrders }: BotSettings, { store, sealer, counts, inBuild }: Ground) {
  /** Everything looks at this one, and `renewal` keeps it up to date. */
  const chain: LiveChain = { ...(keptSettings(store.settings) ?? chainOf(SNAPSHOT, NETWORK)) };
  // These parts need each other. Whatever one of them wants of another is asked for in a function, and when that is called, all of them are there.
  const operator: Operator = new Operator(operatorChatId, (chatId, text) => bot.api.sendMessage(chatId, text), Date.now, () => store.user(operatorChatId!).lang);
  const trouble = (what: string) => (e: unknown) => operator.report(what, e);
  /** How far this server's clock is ahead of the time that Telegram has put on the last message. */
  let ahead: number | undefined;
  const prices = new DexScreenerPrices(chain);
  const crowd = new CrowdReader(chain, {
    keep: counts,
    onTime: (block) => {
      operator.lasting('The clock of this server is wrong', clockTrouble(block, Date.now(), ahead), 'The clock of this server is right again');
    },
  });
  const helper = aiOrders ? createUnderstand(chain, trouble('Claude, the helper for sentences, does not answer')) : undefined;
  /** Whether AnomaPay's list of coins could be read the last time. */
  const list = { read: false };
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
    hearsOfCoins: () => list.read,
    oldList: () => (list.read ? undefined : listedAt(store.settings)),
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
  const anomaPay = new AnomaPayBackend();
  /** What a transaction has made, by AnomaPay's own node. AnomaPay knows these accounts anyway. A public node would learn from the questions which transactions belong to one person, their deposit among them. */
  const marksOf = async (hash: string) => marksIn(await anomaPay.receipt(chain.chain, hash), chain.protocolAdapterAddress);
  /** Looks after the hidden accounts. With pretend money alone there are none. */
  const watcher: Watcher | undefined = mode === 'practice' ? undefined : new Watcher({ store, sealer, engine, chain, indexer: new AnomaPayIndexer(), marksOf, post, onTrouble: (what, why) => operator.report(what, why), log: (line) => console.log(anonymous(line)) });

  const pulse = new Pulse(mode === 'live' ? [TELEGRAM, PRICES, ACCOUNTS, NODES] : [TELEGRAM, PRICES], (what, e) => operator.report(what, e));
  pulse.onBack = (who, minutes) => operator.over(silenceOf(who), `There are answers again from ${who}`, `It was silent for ${minutes < 120 ? `${minutes} minutes` : `${Math.round(minutes / 60)} hours`}. What waited goes out by itself, you need not do anything.`, who === TELEGRAM);
  bot.api.config.use(async (ask, method, payload, signal) => {
    const said = await ask(method, payload, signal);
    if (said.ok) {
      pulse.answered(TELEGRAM);
      if (method === 'sendMessage') ahead = Date.now() - (said.result as { date: number }).date * 1000;
    }
    return said;
  });

  byTheClock({ list, chain, crowd, engine, operator, post, prices, pulse, store, watcher });

  const gas = watcher && gasFunder && new GasHelper(overNodes(gasFunder, cashToken(chain).address as Hex), (what, why) => operator.report(what, why));
  /** Answers the phone screens. */
  const answer = phoneServer({
    engine,
    store,
    botToken: token,
    mode,
    staticDir: inBuild(''),
    tell: (userId, replies) => post.tell(userId, replies),
    say: (userId, reply) => post.atOnce(userId, reply),
    botName: () => (bot.isInited() ? bot.botInfo.username : undefined),
    onHere: (userId) => watcher?.here(userId),
    onTrouble: (what, e) => operator.report(what, e),
    onChanged: (userId) => watcher?.soon(userId),
    arrived: (userId, proof) => watcher?.lyingAt(userId, proof),
    addressesFor: (userId, proof) => watcher?.addressesFor(userId, proof),
    payGas: gas && ((userId, address) => gas.pay(userId, address)),
    health: () => pulse.health(),
  });

  return { chain, engine, bot, post, pulse, operator, trouble, helper, idle, moved, answer };
}

type Parts = { list: { read: boolean }; chain: LiveChain; crowd: CrowdReader; engine: Engine; operator: Operator; post: Post; prices: DexScreenerPrices; pulse: Pulse; store: Store; watcher?: Watcher };

function byTheClock({ list, chain, crowd, engine, operator, post, prices, pulse, store, watcher }: Parts): void {
  // The bot speaks first when a stop or profit line or a price alert was reached, or a scheduled
  // buy is due. It never trades.
  pulse.every(HALF_A_MINUTE, 'Prices and schedules could not be checked', async () => {
    post.say(await engine.tick());
    if (!prices.troubledSince) pulse.answered(PRICES);
    for (const who of pulse.newlySilent()) if (who !== TELEGRAM) operator.report(silenceOf(who), `${WAITS[who]} You need not do anything. I tell you when it is over.`);
  });
  // How many others put money in is counted by the clock and never because somebody asks: a public node
  // does not learn that anybody did, or when.
  crowd.read().catch((e) => console.warn(`others not counted yet: ${reasonOf(e)}`));
  /** So many rounds in a row found no count at all. The last one made is good for an hour. */
  let uncounted = 0;
  pulse.every(TEN_MINUTES, 'How many others put money in could not be looked after', async () => {
    const counted = await crowd.read().then(() => true, (e) => (uncounted || console.warn(`others not counted: ${reasonOf(e)}`), false));
    uncounted = counted ? 0 : uncounted + 1;
    const why = 'No public node tells how much lies in AnomaPay. Until one does, I go by time and amount alone and call nobody hard to link. You need not do anything. I tell you when it is over.';
    operator.lasting('How many others put money in cannot be counted', uncounted > 1 ? why : undefined, 'How many others put money in is counted again');
    const untold = crowd.untoldSince(0);
    const who = 'Only one public node knows that of the last weeks, and it does not say it. Until it does, I count only those I know of. Where that does not decide it, I say that I cannot tell. You need not do anything. I tell you when it is over.';
    operator.lasting('No public node tells who put money in', untold !== undefined && Date.now() - untold > HOUR ? who : undefined, 'It is known again who put money in');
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
    pulse.every(QUARTER_MINUTE, 'Deposit addresses could not be read', async () => {
      if (await eyes.lookAtDeposits()) pulse.answered(NODES);
    });
    const settings = async () => {
      try {
        const now = await new AnomaPayBackend().settings();
        list.read = true;
        return now;
      } catch (e) {
        list.read = false;
        throw e;
      }
    };
    const renew = renewal(chain, settings, (what, why) => operator.report(what, why), {
      keep: (now) => store.keepSettings({ at: Date.now(), chain: { ...now } }),
      over: (what) => operator.over(what, 'AnomaPay’s settings are in order again'),
    });
    void renew();
    pulse.every(6 * HOUR, 'AnomaPay’s settings could not be renewed', renew);
    pulse.every(HOUR, 'AnomaPay’s contracts could not be looked at', watchContracts(() => behind(chain), operator));
    // While it has BNB Chain switched off, nobody can trade. The chat must not go on saying so for hours after it is back. And whoever waits for a new coin
    // wants to hear of it soon. While the list cannot be read, nobody is offered to wait for one, so one line that broke must not decide that for hours.
    const isUrgent = () => !chain.enabled || !list.read || store.users().some((u) => u.wanted?.length);
    pulse.every(TEN_MINUTES, 'AnomaPay’s settings could not be renewed', async () => void (isUrgent() && (await renew())));
  }
}
