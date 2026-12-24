// Everything the bot says, in both languages. Texts use Telegram's HTML; anything that comes from
// a person or from outside goes through `esc` first. `ko` must have every text `en` has: the
// compiler checks it.
// What the bot may say by itself, without having been asked, says in its first line what has
// happened, and puts coins and amounts below that under a cover: it may pop up on a locked phone.
// The answer to a press or a message comes without the covers (see telegram.ts).
// Words: the app is "the wallet". Whoever looks on is "a stranger", those who hide a person are
// "other users". In Korean the bot says 저, and 내 only where the reader speaks: on buttons.
import type { Coin } from '../core/coins.js';
import { coinLabel, coinOf, quantity } from '../core/coins.js';
import { cash, held, percent, price } from '../core/format.js';
import { cover, esc } from '../core/html.js';
import { type Level, stepsIn } from '../core/hiding.js';
import type { Lang } from '../core/lang.js';
import type { PlanTime } from '../core/schedule.js';
import { type Found, type Link, type Verdict, sideOf } from '../core/trail.js';
import { widthOf } from './reply.js';

/** What stands where a stranger would look for a name. */
export const BAR = '██████████';
/** Behind three words, so that both fit on one line of a phone. */
const BAR_AFTER_WORDS = '██████';

const USDT = (n: number) => `${cash(n)} USDT`;
const title = (c: Coin) => esc(c.shelf === 'stock' ? `${c.name} (${c.symbol})` : c.short === c.name ? c.short : `${c.name} (${c.short})`);
const some = (n: number, c: Coin) => esc(quantity(n, c));
/** A coin's name on a button that has to hold more than the name. */
const onButton = (c: Coin) => (widthOf(coinLabel(c)) > 12 ? c.short : coinLabel(c));
/** The first three of them by name. How many more there are is said behind it. */
const someOf = (coins: Coin[]) => coins.slice(0, 3).map((c) => esc(coinLabel(c))).join(', ');
/** What somebody has: never rounded up, or typing the number that is shown would be too much. */
const have = (n: number) => `${held.cash(n)} USDT`;
/** Hidden records of others, said in what people do. */
const countOf = (records: number) => Math.max(1, stepsIn(records)).toLocaleString('en-US');
const stepsEn = (records: number) => `about ${countOf(records) === '1' ? 'one deposit, payment or trade' : `${countOf(records)} deposits, payments and trades`}`;
/** The time between two steps, in words. */
const gapEn = (minutes: number) => {
  const [n, unit] = minutes < 90 ? [Math.max(1, minutes), 'minute'] : minutes < 2880 ? [Math.round(minutes / 60), 'hour'] : [Math.round(minutes / 1440), 'day'];
  return `${n} ${unit}${n > 1 ? 's' : ''}`;
};
const gapKo = (minutes: number) => (minutes < 90 ? `${Math.max(1, minutes)}분` : minutes < 2880 ? `${Math.round(minutes / 60)}시간` : `${Math.round(minutes / 1440)}일`);
const pad = (n: number) => String(n).padStart(2, '0');
/** Where an answer rests on money of which nobody knows what was at its other end: which way it went. */
const unsureWay = ({ unsure, level }: Found) => (level === 'hard' || !unsure.length ? undefined : unsure.length > 1 ? 'both' : unsure[0]);
/** A sentence may begin with "a coin that is not on the list". */
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
/** How large a change is, without its sign. */
const size = (change: number) => percent(Math.abs(change)).replace('+', '');
/** Whether a sentence gives away how much it was, or which coin, in whichever language it was written. */
const tells = (sentence: string, { symbol }: Coin) =>
  /\d/.test(sentence) || (['en', 'ko'] as const).flatMap((lang) => [symbol, coinOf(symbol, lang).short, coinOf(symbol, lang).name]).some((name) => sentence.toLowerCase().includes(name.toLowerCase()));
/** What was taken out of the memory still lies on a disk that takes no changes. */
const NOT_ERASED: Record<Lang, string> = {
  en: 'My disk does not take the change at the moment, so an older copy still lies there. I try again every minute until it is gone.',
  ko: '지금 제 디스크에 쓸 수가 없어서 예전 사본이 아직 남아 있습니다. 지워질 때까지 1분마다 다시 해 보겠습니다.',
};
/** What to do when somebody else knows the words of an account. `old`: they may be those of an earlier one. */
const MOVE_AWAY: Record<Lang, (old?: boolean) => string> = {
  en: (old) => `1. Open a new account in the wallet’s settings.\n2. Open ${old ? 'the old one' : 'this one'} again, also in the settings.\n3. Press “Send”, choose “My other account on this phone” and send everything, coin by coin.`,
  ko: (old) => `1. 지갑 설정에서 새 계좌를 만드세요.\n2. 설정에서 ${old ? '전에 쓰던' : '이'} 계좌를 다시 여세요.\n3. “보내기”를 누르고 “이 폰의 내 다른 계좌”를 골라, 코인을 하나씩 전부 보내세요.`,
};

const DAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DAYS_KO = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
const ordinal = (n: number) => `${n}${n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th'}`;

export function dateText(at: number, zone: string, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'ko' ? 'ko-KR' : 'en-US', { timeZone: zone, month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(at);
}

/**
 * A moment on the person's own clock. Only the phone can tell which one that is. Until it has, the
 * text says UTC, and Telegram puts the reader's own time in its place.
 */
export const momentText = (at: number, zone: string | undefined, lang: Lang): string =>
  zone ? dateText(at, zone, lang) : `<tg-time unix="${Math.floor(at / 1000)}" format="Dt">${dateText(at, 'UTC', lang)} UTC</tg-time>`;

/** A time zone as people call it: "Eastern Standard Time", not "America/New_York". */
export const zoneName = (at: number, zone: string, lang: Lang): string =>
  new Intl.DateTimeFormat(lang === 'ko' ? 'ko-KR' : 'en-US', { timeZone: zone, timeZoneName: 'long' }).formatToParts(at).find((p) => p.type === 'timeZoneName')!.value;

/** What was given in a trade, and what came back. */
export interface RecordLine {
  paid: string;
  got: string;
}
const swapOf = ({ paid, got }: RecordLine) => `${cap(esc(paid))} → ${esc(got)}`;

const en = {
  // ---------- buttons ----------
  // Words only. The one picture on a button is that of a coin, or the 🧪 of practice.
  b: {
    tryIt: '🧪 Try it with pretend money',
    openReal: 'Open a real account',
    otherLang: '한국어',
    buy: 'Buy', sell: 'Sell', balance: 'Balance', eye: 'What others see', alerts: 'Price alerts', plans: 'Scheduled buys',
    add: 'Add money', out: 'Send', more: 'More', settings: 'Settings', help: 'Help', wallet: 'Open my wallet', menu: '← Menu', back: '← Back',
    practiceOn: '🧪 Practice', practiceOff: 'Leave practice', topUp: '+100 pretend USDT',
    approve: 'Approve', approveOnPhone: 'Approve in my wallet', cancel: 'Cancel', again: 'Try again',
    words: 'Write down my 24 words', moveIn: 'Move it into my hidden account', openDeposit: 'Open the deposit screen', openSend: 'Open the send screen',
    eyeOnPhone: 'Open in my wallet', search: 'Find my address', publicRecord: 'Public record',
    sellAll: 'Sell all', sellHalf: 'Sell half', keep: 'Keep it', skip: 'Skip this time', buyNow: 'Buy now', onceMore: 'Buy once more', stopPlan: 'Stop these buys',
    alertMe: 'Alert me instead', newAlert: '+ New alert', newPlan: '+ New scheduled buy',
    memes: 'Memecoins', stocks: 'Stocks', coins: 'Coins', all: 'All', most: 'Nearly all', tradeList: 'What can I trade?',
    changeLimit: 'Change my limits', lines: 'When a coin falls or rises', perTrade: 'Per buy', perDay: 'Per day', fall: 'When it falls', rise: 'When it rises', noLimit: 'No limit', off: 'Off',
    cover: 'Cover amounts', uncover: 'Show amounts openly',
    waitCrowd: 'Tell me when I am better hidden', stopWaiting: 'Stop waiting', keepSome: 'Sell nearly all instead',
    wasMe: 'It was me', notMe: 'That was not me', forget: 'Delete everything', myData: 'Delete my data', yes: 'Yes, that is right', no: 'No',
    claudeNow: 'Ask Claude', claudeNo: 'No, thanks', claudeOn: 'Let Claude help', claudeOff: 'Stop asking Claude',
  },
  /** On a button that offers the amount that does fit. */
  buyFor: (n: number) => `Buy for ${USDT(n)}`,
  planFor: (n: number) => `Schedule ${USDT(n)}`,
  practiceTag: '🧪 <i>Practice</i>\n\n',

  // ---------- first contact ----------
  start: (practiceOnly: boolean) =>
    '<b>Everyone sees the trade. Not who made it.</b>\n\n' +
    'You trade on BNB Chain inside AnomaPay, a private payment system. An ordinary trading bot puts your wallet address into the public record. This one does not.\n\n' +
    '• Memecoins, stock tokens, gold\n' +
    '• I tell you how well you are hidden\n' +
    '• I watch prices and speak first\n' +
    '• Nothing moves until you approve it' +
    (practiceOnly ? '\n\n<i>This copy of the bot runs in practice mode only.</i>' : ''),
  noAccount: 'You have no account here yet. Open a real one, or try it with pretend money first.',
  practiceOn: (money: number) =>
    '🧪 <b>Practice is on</b>\n\n' +
    `You have ${held.cash(money)} pretend USDT. Prices are real, the money is not, and nothing is really bought or sold.\n\n` +
    'Tap a coin to buy it, or type <code>buy 10 PEPE</code>.',
  practiceToppedUp: (money: number) => `You now have ${held.cash(money)} pretend USDT.`,
  practiceOff: 'Practice is off. Your practice money stays where it is: send <code>practice</code> to go back.',
  accountOpen:
    '✅ <b>Your account is open (step 1 of 3)</b>\n\n' +
    'The key that moves money is on this phone and nowhere else. I hold view-only keys. They show me everything that happens in this account, so I can warn you in time, but I can never spend your money.\n\n' +
    '<b>Next:</b> write down your 24 words. If you lose this phone, they are the only way back to your money. Then put in a little USDT.',
  accountHere:
    '✅ <b>I am now watching this account</b>\n\n' +
    'It is the one that is open in your wallet. I hold view-only keys. They show me everything that happens in it, so I can warn you in time, but I can never spend your money.\n\n' +
    'If this was not you, somebody else is using your Telegram: look at the list of devices in Telegram’s settings.',
  accountChanged:
    '🔄 <b>Did you switch accounts?</b>\n\n' +
    'I am now watching the one that was just opened in your wallet. It has a deposit address of its own. The old account and its money are still there: its 24 words open it.\n\n' +
    'If this was not you, somebody else is using your Telegram: look at the list of devices in Telegram’s settings.',
  languageSet: 'English from now on.',

  // ---------- menu and help ----------
  menu: '<b>What would you like to do?</b>\n\nTap a button, or just type:\n<code>buy 10 PEPE</code>\n<code>sell half PEPE</code>\n<code>alert BNB above 1000</code>\n<code>buy 5 BNB every day at 9</code>',
  more: (practice: boolean) => `<b>More</b>\n\nThe settings hold your limits and when I speak first.${practice ? '' : ' Practice runs on pretend money.'}`,
  help: (claude: string) =>
    '<b>What you can type</b>\n\n' +
    '<code>buy 10 PEPE</code>: for 10 USDT\n' +
    '<code>sell half PEPE</code>\n' +
    '<code>alert BNB above 1000</code>\n' +
    '<code>buy 5 BNB every day at 9</code>\n\n' +
    'Or just a word: <code>balance</code>, <code>others see</code>, <code>deposit</code>, <code>send</code>, <code>limits</code>, <code>coins</code>, <code>practice</code>\n\n' +
    'I can only look and ask. An order goes out when you approve it in your wallet.\n\n' +
    'Telegram keeps chats with bots on its servers, so it could read this one.' +
    claude +
    '\n\n<i>Unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. The bot takes no fee; AnomaPay does.</i>',
  unclear: 'I did not understand that.\n\nTry <code>buy 10 PEPE</code>, <code>sell all PEPE</code> or <code>balance</code>.',
  noToken: (word?: string) => `${word ? `“${esc(word)}” is not` : 'That is not'} on AnomaPay’s list, so it cannot be traded there.`,
  notTradable: (word: string) => `${esc(word)} can be held and sent inside AnomaPay, but not traded there right now.`,
  cashToken: 'USDT is the money you trade with. Which coin would you like to buy or sell?',
  noAmount: 'How much? For example <code>buy 10 PEPE</code> spends 10 USDT, and <code>alert PEPE -10%</code> waits for a 10% fall.',
  oneAtATime: 'One order at a time, please: one coin, bought with USDT or sold for USDT.\n\nFor example <code>sell all PEPE</code>, and when that is done <code>buy 20 Tesla</code>.',
  onlyUsdt: 'All amounts are in USDT. One USDT is about one dollar, so <code>buy 10 PEPE</code> spends about 10 dollars.',
  onlyTimes:
    'I can ask you to buy one coin for a fixed amount, every day, every week or every month (from the 1st to the 28th). Nothing else runs on a schedule.\n\n' +
    '<code>buy 5 BNB every day at 9</code>\n<code>buy 20 Tesla every Monday at 8pm</code>\n<code>buy 50 gold every month on the 15th</code>',
  alone: 'I never trade by myself. I can tell you when a price is reached, and then you decide. Type for example <code>alert BNB above 1000</code>.',
  notAlone: 'I never trade by myself. I tell you as soon as the price is there, and then you decide.',
  unsure: (what: string) => `<b>Did I read that right?</b>\n\n${what}`,
  wish: {
    buy: (c: Coin, n: number) => `Buy ${title(c)} for ${USDT(n)}`,
    sell: (c: Coin, share: number) => `Sell ${share >= 1 ? 'all' : `${Number((share * 100).toFixed(1))}%`} of your ${title(c)}`,
  },
  oddWords: (odd: string[]) => `\n\nWords I do not know: ${odd.slice(0, 5).map((x) => `“${esc(x.slice(0, 30))}”`).join(', ')}`,
  readByClaude: '\n\n<i>I could not read your sentence, so Claude read it for me.</i>',
  claudeToo: '\n\n<i>I asked Claude as well. That did not help.</i>',
  claudeAsk: '\n\nMay I ask Claude, an AI made by Anthropic, when I cannot read a sentence? Only that sentence goes there, exactly as you typed it, without your name or account. You can change this under Help.',
  claudeOn: (again: boolean) => `From now on I ask Claude when I cannot read a sentence.${again ? ' Please type yours again.' : ''}`,
  claudeOff: 'All right. Nothing you type goes to Claude.',
  helpClaude: (on: boolean): string =>
    `\n\n<blockquote expandable><b>${on ? 'A sentence I cannot read goes to Claude' : 'May a sentence I cannot read go to Claude?'}</b>\n` +
    `Claude is an AI made by Anthropic. ${on ? 'Only that sentence goes there' : 'If you allow it, only that sentence goes there'}, just as you typed it, without your name or account. What looks like secret words, a key or an address never does.</blockquote>`,
  nothingOpen: 'No order is waiting, so nothing will be traded.\n\nPrice alerts and scheduled buys can be stopped in their lists.',
  tooLate: 'It is already on its way and cannot be stopped. I will tell you here when it is done.',
  thanks: 'You are welcome.',
  secret: (what: 'words' | 'key', deleted: boolean, several: boolean) =>
    `🔒 <b>That looked like ${what === 'words' ? 'secret words' : 'a secret key'}. ${deleted ? 'I deleted your message' : 'Please delete your message'}${several ? 's' : ''}${deleted ? '' : ' now'}</b>\n\n` +
    `I kept nothing. But chats with bots pass through Telegram’s servers, so ${what === 'words' ? 'they' : 'it'} may no longer be secret.${what === 'key' ? '\n\nIf it was only the number of a transaction, all is well.' : ''}\n\n` +
    `<b>If ${what === 'words' ? 'they belong' : 'it belongs'} to an account of yours, move your money to a new one:</b>\n${MOVE_AWAY.en(true)}\n\n` +
    'Type such a secret only in the wallet itself. I never ask for it.',
  maybeWords:
    'I did not understand that. Try <code>buy 10 PEPE</code> or <code>balance</code>.\n\n' +
    'If these were secret words of an account, delete your message now and type them only in the wallet itself. I passed nothing on.',
  oldButton: 'That button no longer works.',
  tooFast: 'That was a lot at once. Please try again in a few seconds.',
  onlyText: 'I can only read text. Type for example <code>buy 10 PEPE</code>, or tap Menu.',
  yourId: (id: number) => `Your Telegram ID is <code>${id}</code>. If you run this bot, put it into OPERATOR_CHAT_ID to be told when something breaks.`,

  // ---------- choosing ----------
  list: (memes: string, stocks: string, coins: string) =>
    `<b>What you can trade</b>\n\n<b>Memecoins</b>\n${memes}\n\n<b>Binance stock tokens</b>\n${stocks}\n\n<b>Coins</b>\n${coins}\n\nYou buy and sell everything with USDT on BNB Chain.`,
  pickCoin: (n: number | undefined) => `<b>What would you like to buy${n === undefined ? '' : ` for ${USDT(n)}`}?</b>`,
  pickAlertCoin: '🔔 <b>Which coin should I watch?</b>',
  pickAlertLine: (c: Coin, px: number) => `${c.emoji} <b>${title(c)}</b>\nPrice now ${price(px)} USDT\n\nHow far must it move before I tell you? Tap one, or type a price or a percentage.`,
  pickPlanCoin: '🗓️ <b>What would you like to buy regularly?</b>',
  pickPlanAmount: (c: Coin) => `${c.emoji} <b>${title(c)}</b>\n\nHow much each time? Tap an amount, or type your own.`,
  pickPlanEvery: (c: Coin, n: number) => `${c.emoji} <b>${USDT(n)} of ${title(c)}</b>\n\nHow often should I ask? For another time, type for example <code>buy ${cash(n)} ${esc(c.short)} every Friday at 21:30</code>.`,
  pickAmount: (c: Coin, px: number | undefined, money: number) =>
    `${c.emoji} <b>${title(c)}</b>\n${px === undefined ? '' : `Price now ${price(px)} USDT\n`}You have ${have(money)} to spend\n\nHow much would you like to spend? Tap an amount, or type your own. Round ones are common, so they stand out less.`,
  dayUsedUp: (c: Coin, limit: number, spent: number) => `${c.emoji} <b>${title(c)}</b>\n\nYour limit is ${USDT(limit)} per day, and you have spent ${USDT(spent)} today. You can buy again tomorrow, or change the limit.`,
  pickSell: (share: number | undefined) => `<b>What would you like to sell${share === undefined ? '' : share >= 1 ? ' all of' : ` ${Number((share * 100).toFixed(1))}% of`}?</b>`,
  nothingToSell: 'You have nothing to sell yet.',
  noneTraded: 'What you have cannot be sold through me right now: it is not on my list of the coins that AnomaPay trades. It stays in your account. Your wallet has the newest list.',
  pickShare: (c: Coin, held: number, value: number | undefined) =>
    `${c.emoji} <b>${title(c)}</b>\nYou have ${some(held, c)}${value === undefined ? '' : `, worth ${USDT(value)}`}\n\nHow much would you like to sell? Tap one, or type for example 30%.\n\nExactly what you bought, or half of it, is easy to recognise, so I round the amount. Only “All” stays exact: to hide better, choose “Nearly all”.`,
  notHeld: (c: Coin) => `You have no ${title(c)}.`,

  // ---------- orders ----------
  buyCard: (c: Coin, spend: number, expected: number, px: number, onPhone: boolean) =>
    `<b>Buy ${title(c)} with ${USDT(spend)}</b>\n\n${c.emoji} about ${some(expected, c)}\nPrice ${price(px)} USDT\n\nNothing is bought until you approve${onPhone ? ' in your wallet' : ''}. You have 3 minutes, and the price is checked again when you approve.`,
  sellCard: (c: Coin, units: number, share: number, expected: number, change: number | undefined, onPhone: boolean) =>
    `<b>Sell ${share >= 1 ? 'all' : `${Math.round(share * 100)}% of`} your ${title(c)}</b>\n\n${c.emoji} ${some(units, c)}${share >= 1 ? '' : ' (rounded)'}\n💵 about ${USDT(expected)}${change === undefined ? '' : `\n${percent(change)} compared with what you paid`}\n\nNothing is sold until you approve${onPhone ? ' in your wallet' : ''}. You have 3 minutes, and the price is checked again when you approve.`,
  paused: 'AnomaPay has paused its service on BNB Chain for now. Your money is where it was. Please try again later.',
  noPrice: (c: Coin, since?: string) => (since ? `I have had no price for ${title(c)} since ${since}. Please try again later.` : `I could not get a price for ${title(c)} just now. Please try again in a moment.`),
  tooLittle: (money: number, want: number) => `You have ${have(money)} to spend, and this order needs ${USDT(want)}.`,
  overTrade: (limit: number, want: number) => `Your limit is ${USDT(limit)} per buy, and this one is ${USDT(want)}.`,
  overDay: (limit: number, spent: number, total: number) => `Your limit is ${USDT(limit)} per day. You have spent ${USDT(spent)} today, and this buy would make it ${USDT(total)}.`,
  /** These two stand before the reason. */
  noOrder: 'No order was made. ',
  noPlan: 'Nothing was scheduled. ',
  orderGone: 'I cannot find that order.',
  orderClosed: 'That order is already closed.',
  orderExpired: 'The 3 minutes are over and the price may have moved. Try again to get a new one.',
  orderChanged: 'Your balance or your limits changed after I showed this order, so it was not made.',
  approveOnPhone: 'Real orders are approved in your wallet: press the button under the order.',
  cancelled: 'Cancelled. Nothing was traded.',
  cancelledRest: 'Cancelled. What you approved before that is already on its way, though, and cannot be stopped. I will tell you here when it is done.',
  sent: (c: Coin, side: 'buy' | 'sell') =>
    `📨 <b>Your order is on its way</b>\n${cover(en.step[side === 'buy' ? 'buying' : 'selling'](c))}\n\nAnomaPay is now hiding who traded. That takes about a minute. You can close the wallet: I will tell you here when it is done.`,
  unknownOutcome: (c: Coin, side: 'buy' | 'sell', arrived: boolean) =>
    `⏳ <b>No result yet for your order</b>\n${cover(en.step[side === 'buy' ? 'buying' : 'selling'](c))}\n\n<b>Please do not order it again.</b> It could happen twice. Your money is not lost: either the trade went through, or your account is as it was.\n\n${arrived ? 'AnomaPay did take the order. I will tell you here as soon as I can see how it ended.' : 'The connection broke while the order was being sent to AnomaPay, so it may or may not have arrived. I keep checking and will tell you here how it turned out.'}`,
  /** `reason`: in the words of the phone. */
  failed: (c: Coin, side: 'buy' | 'sell', reason: string) =>
    `⚠️ <b>Your ${side === 'buy' ? 'purchase' : 'sale'} did not go through</b>\n${cover(title(c))}${reason ? `\n\n${tells(reason, c) ? cover(esc(reason)) : esc(reason)}` : ''}`,
  step: {
    buying: (c: Coin) => `Buying ${title(c)}`,
    selling: (c: Coin) => `Selling ${title(c)}`,
    sending: (what: string) => `Sending ${esc(what)}`,
    adding: (what: string) => `Moving ${esc(what)} into your hidden account`,
  },
  lost: (step: string, minutes: number) =>
    `⚠️ <b>No sign of it after ${minutes} minutes</b>\n${cover(step)}\n\nI treat it as not done and have stopped waiting. Your balance shows what you really have.`,
  done: (side: 'buy' | 'sell') => `✅ <b>Your ${side === 'buy' ? 'purchase' : 'sale'} is done</b>`,
  /** `change`: of a sale, against what the coins had cost. */
  receipt: (r: RecordLine, change?: number) => cover(swapOf(r) + (change === undefined ? '' : `, ${percent(change)} compared with what you paid`)),
  cashLeft: (money: number) => `\nLeft to spend: ${cover(have(money))}`,
  /** What everybody can read of it. */
  inPublic: (practice: boolean) => `\n\n👁️ ${practice ? 'What the public record would show of a real trade' : 'What the public record shows'}\n<blockquote>Coin, amount, time: public\nTrader: ${BAR}</blockquote>`,
  whoseBar: 'With an ordinary trading bot, your wallet address would be where the black bar is.',
  /** Above the button that opens the record. */
  recordNote: '<i>If you open the public record, BscScan sees your IP address and which trade you look at.</i>',
  /** Nobody has told of this trade. What was paid is only known together with AnomaPay’s fee then. */
  elsewhere: (side: 'buy' | 'sell', r: RecordLine) => `❓ <b>A ${side === 'buy' ? 'purchase' : 'sale'} was made. By you?</b>\n${cover(swapOf(r))} (fee included)\n\n${en.notThroughMe}`,
  swapped: (r: RecordLine) => `❓ <b>Coins were swapped. By you?</b>\n${cover(swapOf(r))} (fee included)\n\n${en.notThroughMe}`,
  notThroughMe: 'This was done with your account but not through me, perhaps on another device. If that was you, all is well. <b>If not, press the button below at once.</b>',
  wasMe: 'All right. I keep watching.',
  notMe: `⚠️ <b>Then somebody else knows your 24 words. Move your money now.</b>\n\n${MOVE_AWAY.en()}`,

  // ---------- money in and out ----------
  /** `moved`: the person has moved it in from the deposit address. Else it may have come from another AnomaPay account, and then nobody sees it. */
  arrived: (n: number, total: number, first: boolean, moved: boolean) =>
    `💵 <b>Now in your hidden account</b>\n${cover(USDT(n) + (Math.abs(total - n) < 0.01 ? '' : `. You have ${have(total)} to spend.`))}\n\n` +
    `👁️ ${moved ? 'A stranger can see that this money came in. If you trade right away, that trade is' : 'If it came from an ordinary address, a stranger can see that. A trade right away is then'} easy to link to you. Once other users have used AnomaPay too, it gets harder.` +
    (first ? '\n\n<b>Last of 3 steps:</b> make a first small trade in a few hours. Shall I tell you when you are better hidden?' : ''),
  arrivedCoin: (what: string, known: 'price' | 'name' | 'nothing') =>
    `📥 <b>${known === 'nothing' ? 'An unknown coin' : 'A coin'} has arrived</b>\n${cover(cap(esc(what)))}\n\n` +
    { price: 'To tell you about gain and loss, I count it as bought at the price of this moment.', name: 'I could not get a price for it just now, so I cannot tell you about gain and loss.', nothing: 'I cannot say what it is called, how much it is or what it is worth. If you do not know where it came from, leave it alone.' }[known],
  sentOut: (what: string, open: boolean) =>
    `✅ <b>Your payment went through</b>\n${cover(cap(esc(what)))}\n\n👁️ ${open ? 'A stranger can see the amount and the address it went to. No record says that it came from you, but if the amount matches a deposit or a sale of yours, they can guess.' : 'A stranger cannot see who paid whom, or how much.'}`,
  leftUnasked: (what: string) =>
    `⚠️ <b>Did you send this money?</b>\n\n${cover(cap(esc(what)))} left your hidden account, and your wallet did not tell me about it. If you sent it yourself, all is well.\n\n<b>If not, somebody else knows your 24 words. Move your money now.</b>\n${MOVE_AWAY.en()}`,
  waiting: (n: number) =>
    `📥 <b>Your deposit has arrived</b>\n\n${cover(USDT(n))} is still at your deposit address, where everyone can see it. The next screen moves it into your hidden account.`,
  /** `first`: nothing has ever come in, so that address still has to pay for its one permission. */
  deposit: (first: boolean) =>
    '➕ <b>Add money</b>\n\n' +
    '1. Open the deposit screen. Your deposit address is only there. Never trust one that is written in a chat.\n' +
    `2. Send USDT to it on <b>BNB Chain (BEP20)</b>, from an exchange or any wallet.${first ? ' <b>The first time only</b>, send a tiny bit of BNB there too: the network fee takes about a cent of it.' : ''}\n` +
    '3. I tell you here when it has arrived. One tap in the wallet then moves it into your hidden account.\n\n' +
    '👁️ A stranger can see what arrives at that address, and that it goes on into AnomaPay. Your trades after that carry no address.',
  depositPractice: 'In practice you get pretend money instead of making a deposit. In a real account, the deposit screen would open here.',
  withdraw:
    '📤 <b>Send money</b>\n\nYou do this in your wallet. I cannot move money.\n\n' +
    '• To an ordinary address (0x…), it goes out on <b>BNB Chain (BEP20)</b>. If it belongs to an exchange, first check that it takes the coin there. A stranger can see the amount and that address.\n' +
    '• To another AnomaPay account, a stranger cannot see who paid whom, or how much.\n\n' +
    'Tip: do not send it back to the wallet you paid in from. That links the two ends.',
  withdrawPractice: '📤 <b>Send money</b>\n\nYou do this in your wallet. Pretend money does not really leave, but you can see what a stranger would see: the amount and the address if you send to an ordinary address; not who paid whom, or how much, if you send to another AnomaPay account.',

  // ---------- balance ----------
  balanceUnread: 'I have not been able to read your balance yet. Please try again in a moment.',
  /** `soon`: what was traded a moment ago and does not show in here yet. */
  balance: (total: number, lines: string[], unpriced: boolean, ageMinutes: number | undefined, soon?: string) =>
    `💰 <b>${USDT(total)}</b>${unpriced ? '\n<i>without the coins that have no price right now</i>' : ''}\n\n${lines.join('\n')}${soon ? `\n\n${soon}` : ''}\n\n👁️ Others see: ${BAR}${ageMinutes ? `\n\n<i>Read ${ageMinutes} minutes ago</i>` : ''}`,
  soonBought: (c: Coin) => `What you just bought (${esc(coinLabel(c))}) usually shows up here within a minute.`,
  soonSold: 'The money from your sale usually shows up here within a minute.',
  cashLine: (money: number) => `💵 Cash: ${have(money)}`,
  holding: (c: Coin, units: number, value: number | undefined, change: number | undefined) =>
    `${c.emoji} ${esc(coinLabel(c))}: ${value === undefined ? `${held.amount(units)} ${esc(c.short)} (no price right now)` : `${USDT(value)}${change === undefined ? '' : `, ${percent(change)}`}`}`,
  nameless: (c: Coin) => `${c.emoji} ${c.short}: not on my list of coins, so I cannot say how much it is`,

  // ---------- what others see ----------
  eye: {
    title: '👁️ <b>What others see</b>',
    nothing: 'Nothing about you is public yet.',
    /** The answer in one sentence. */
    verdict: {
      trade: { easy: 'A stranger could easily link your last trade to you.', possible: 'With a lucky guess, a stranger could link your last trade to you.', hard: 'Going by time and amount, your last trade is hard to link to you.' },
      payment: { easy: 'A stranger could easily link your last payment to your deposit.', possible: 'With a lucky guess, a stranger could link your last payment to your deposit.', hard: 'Going by time and amount, your last payment is hard to link to your deposit.' },
      now: { easy: 'If you trade now, a stranger could easily link it to you.', possible: 'If you trade now, a stranger could link it to you with a lucky guess.', hard: 'If you trade now, time and amount alone hardly tell that it was you.' },
    } as Record<Verdict['about'], Record<Level, string>>,
    /** `records`: how many hidden records of others the answer rests on. */
    estimate: (records?: number) => `<i>${records ? `A rule of thumb from ${records.toLocaleString('en-US')} hidden records of others` : 'A rule of thumb'}. It can be wrong.</i>`,
    canFind: 'What a stranger can find',
    couldFind: 'With real money, a stranger could find',
    line: (when: string, what: string) => `\n• ${when}  ${what}`,
    in: (what: string, unsure: boolean) => (unsure ? `${esc(what)} came in` : `an address put in ${esc(what)}`),
    out: (what: string, unsure: boolean) => (unsure ? `${esc(what)} went out` : `an address was paid ${esc(what)}`),
    /** Stands in brackets behind money that a stranger sees only then. */
    onlyIf: { in: 'if from an ordinary address', out: 'if to an ordinary address' },
    /** `withFee`: the fee stands in the record by itself, and nobody here knows how much it was. */
    trade: (r: RecordLine, withFee: boolean) => `${swapOf(r)}${withFee ? ' (fee included)' : ''}`,
    now: 'right now',
    atAddress: (n: number) => `${USDT(n)} at your deposit address`,
    left: (n: number) => `\n… and ${n} more. The wallet shows them all.`,
    hidden: `\n\nTrader, balance, coins: ${BAR_AFTER_WORDS}`,
    practice: '\n\n<i>The first pretend money counts as put in a week ago. Practice never reaches the public record.</i>',
    /** The same as a question and its answer, where there is room for both. */
    ask: {
      trade: 'Could a stranger link your last trade to you?',
      payment: 'Could a stranger link your last payment to your deposit?',
      now: 'If you traded right now, could a stranger link it to you?',
    } as Record<Verdict['about'], string>,
    level: { easy: 'Yes, easily.', possible: 'With a lucky guess.', hard: 'Hardly, going by time and amount.' } as Record<Level, string>,
    /** What ties a step to an earlier one, short enough to stand in brackets behind it. */
    clue: ({ earlier, tie }: Link): string => {
      const what = earlier.kind === 'in' ? 'came in' : sideOf(earlier) === 'buy' ? 'was bought' : 'the sale brought';
      switch (tie.clue) {
        case 'number': return tie.part === 'rest' ? `all that was left ${earlier.kind === 'in' ? 'of what came in' : 'after an earlier trade'}` : `${{ 1: 'exactly as much as', 0.75: 'three quarters of what', 0.5: 'half of what', 0.25: 'a quarter of what' }[tie.part!]} ${what}`;
        case 'size': return `about as much as ${what}`;
        case 'coin': return 'the same coin as in an earlier trade';
        default: return `${gapEn(tie.minutes)} after ${{ in: 'the deposit', trade: 'another trade', out: 'a payment' }[earlier.kind]}${tie.clue === 'alone' ? ', almost no other users in between' : ''}`;
      }
    },
    why: (v: Verdict): string => {
      const way = unsureWay(v);
      return en.eye.reason(v) + (way ? ` ${en.eye.inside[way]}` : '');
    },
    inside: {
      in: 'If your money came from another AnomaPay account, a stranger cannot see that it came in.',
      out: 'If the money went to another AnomaPay account, a stranger cannot see that it left.',
      both: 'If the money only went between AnomaPay accounts, a stranger cannot see that.',
    },
    reason: ({ about, unsure, within, way: [first, ...rest] }: Verdict): string => {
      if (!first) return within ? 'Your money came from another AnomaPay account. When it was put into that one cannot be seen from here.' : 'I have not seen money come in, so I cannot compare.';
      const { earlier, later, tie } = first;
      const then = about !== 'now';
      const gap = gapEn(tie.minutes);
      const others = then ? 'In between, other users made' : 'Since the money went in, other users have made';
      if (tie.clue === 'crowd') return `${others} ${stepsEn(tie.others!)}. Only those that could be mistaken for yours hide you.`;
      // Money that was paid out names an address, and leads back from there.
      if (earlier.kind === 'trade' && later.kind === 'out' && about === 'trade') return tie.clue === 'number' || tie.clue === 'size' ? `What it brought was paid out${unsure.includes('out') ? '' : ' to an address'} afterwards.` : `${gap} later money was paid out${unsure.includes('out') ? '' : ' to an address'}.`;
      if (rest.length || earlier.kind !== 'in') return `It ${then ? 'was' : 'would be'} ${en.eye.clue(first)}, and that ${earlier.kind === 'in' ? 'deposit' : earlier.kind === 'out' ? 'payment' : sideOf(earlier) === 'buy' ? 'purchase' : 'sale'} ${rest.every((l) => l.tie.level === 'easy') ? 'is easy to link to you' : 'could be linked to you with a lucky guess'}.`;
      switch (tie.clue) {
        case 'number': return `It ${then ? 'took' : 'would take'} ${en.eye.clue(first)}. A number like that can be found again, however long you wait.`;
        case 'soon': return then ? `It came only ${gap} after the money went in.` : `The money went in only ${gap} ago.`;
        case 'alone': return then ? `It came ${gap} after the money went in, and as far as I can count, almost nobody else used AnomaPay in between.` : `The money went in ${gap} ago, and as far as I can count, almost nobody else has used AnomaPay since.`;
        case 'few': return tie.others === undefined ? `How many other users ${then ? 'were active in between' : 'have been active since the money went in'} is not known right now.` : `${others} only ${stepsEn(tie.others)}. That is not many.`;
        default: return `It ${then ? 'was' : 'would be'} ${en.eye.clue(first)}, and that is a hint.`;
      }
    },
    more: (n: number): string => (n === 1 ? 'One other trade is easy to link to you.' : `${n} other trades are easy to link to you.`),
    /** The same, said of a step before it is made. */
    ahead: { easy: 'A stranger could easily link this to you.', possible: 'With a lucky guess, a stranger could link this to you.', hard: 'Hard for a stranger to link this to you.' } as Record<Level, string>,
    /** Nothing leads to the person, but the same number stands in two records. */
    twin: (l: Link): string => `This is ${en.eye.clue(l)}, so a stranger can match the two records.`,
    /** A step before it is made, where there is room for two short lines: how well it would be hidden, and what speaks against that the most. */
    short: (v: Verdict): [head: string, why: string] => {
      const { level, way, twin } = v;
      const twins = twin && level !== 'easy' ? en.eye.twin(twin) : '';
      if (!way.length) return [twins, ''];
      const head = { easy: 'Easy to link to you.', possible: 'A lucky guess could link it to you.', hard: 'Hard to link to you.' }[level];
      return [head, [en.eye.provided(v), twins || (level === 'hard' ? '' : en.eye.brief(way[0]))].filter(Boolean).join(' ')];
    },
    /** Behind an answer that only holds if there was an ordinary address at the other end of the money. */
    provided: (f: Found): string => {
      const way = unsureWay(f);
      return way ? { in: 'That is if your money came from an ordinary address.', out: 'That is if the money went to an ordinary address.', both: 'That is if ordinary addresses were at the other end.' }[way] : '';
    },
    /** What ties a step to an earlier one, in a sentence of its own. */
    brief: (l: Link): string => {
      const { earlier, tie } = l;
      if (earlier.kind !== 'in' || tie.clue === 'number' || tie.clue === 'size') return `${cap(en.eye.clue(l))}.`;
      if (tie.clue === 'soon') return `The money went in only ${gapEn(tie.minutes)} ago.`;
      if (tie.clue === 'alone') return 'Almost nobody else has used AnomaPay since the money went in.';
      return tie.others === undefined ? 'How many other users were active since is not known right now.' : `Only about ${countOf(tie.others)} deposits, payments and trades by others since the money went in.`;
    },
    unreal: 'If this were real money:',
    better: '<blockquote expandable><b>To hide better</b>\n• Wait a while after you add money.\n• Trade round amounts such as 5, 10, 25 or 50.\n• Do not sell or send exactly what you bought, or exactly half of it.\n• Never send money back to the wallet it came from.\n\nI count records, not people: one busy person can leave many.</blockquote>',
  },
  /** Is the person's own address in the public record of their last trade? */
  search: {
    result: (found: boolean): string =>
      (found
        ? '🔎 <b>Your address is there</b>\n\nThe public record of your last trade contains your deposit address.'
        : '🔎 <b>Your address is not there</b>\n\nI read the whole public record of your last trade, and your deposit address is not in it.') +
      '\n\nI got the record from a public server. It knows that somebody looked at this trade, not who. If you open the record yourself, BscScan sees your IP address.',
    silent: '🔎 <b>I could not look just now</b>\n\nNo public server has answered. Please try again in a moment.',
  },
  /** `hours`: how long that takes at most, going by what others did in the last 24 hours. */
  waitCrowdSet: (hours?: number) =>
    `🔔 <b>I will tell you</b>\n\n${hours === undefined ? 'I cannot say yet how long that takes.' : `That can take ${hours <= 15 ? 'up to about 12 hours' : hours <= 30 ? 'up to about a day' : hours <= 54 ? 'up to about two days' : 'several days'}.`} I wait until enough other users have used AnomaPay, and then up to 12 hours more, so that nobody can work out when I told you.`,
  notWaiting: 'All right. I am not waiting any more.',
  goodMoment: (others: number) =>
    `👁️ <b>You are better hidden now</b>\n\nSince your money came in, other users have made ${stepsEn(others)}. A trade is harder to link to you from here on. There is no hurry: the longer you wait, the harder it gets.`,

  /** They wait to be better hidden, and for a day nobody could say how many others there are. */
  noCount: (since: string) =>
    `👁️ <b>I cannot tell yet when you will be better hidden</b>\n\nSince ${since} no public server has answered me, so I cannot count how much other users have used AnomaPay. I keep trying and will tell you once I know.\n\nIf you do not want to wait for that: the more time between your deposit and a trade, the better. A day is much better than an hour.`,

  // ---------- the bot speaks first ----------
  late: (when: string) => `<i>That was on ${when}. I could not tell you sooner.</i>`,
  stop: (c: Coin, change: number, cost: number, value: number, line: number) =>
    `📉 <b>A coin is down ${line}% or more</b>\n${cover(`${title(c)} is down ${size(change)} since you bought it. You paid ${USDT(cost)}, now it is worth ${USDT(value)}.`)}\n\nSell? Nothing is sold until you approve.\n\nYou can change the ${line}% in the settings.`,
  profit: (c: Coin, change: number, cost: number, value: number, line: number) =>
    `📈 <b>A coin is up ${line}% or more</b>\n${cover(`${title(c)} is up ${size(change)} since you bought it. You paid ${USDT(cost)}, now it is worth ${USDT(value)}.`)}\n\nTake the profit? Nothing is sold until you approve.\n\nYou can change the ${line}% in the settings.`,
  kept: (c: Coin) => `${title(c)} stays. I will stay quiet about it until the price has come halfway back, or you buy more.`,

  /** `fall`, `rise`: how far a coin that was bought may go before the bot speaks, in percent. */
  alerts: (lines: string[], fall: number | null, rise: number | null) => {
    const also = [fall !== null && `falls ${fall}%`, rise !== null && `rises ${rise}%`].filter(Boolean).join(' or ');
    return `🔔 <b>Price alerts</b>\n\n${lines.length ? `${lines.join('\n')}\n\nTap one below to delete it.` : 'None yet.'}\n\nTo add one, type <code>alert BNB above 1000</code> or <code>alert PEPE -10%</code>.${also && `\n\nI also tell you when a coin you bought ${also}.`}`;
  },
  alertLine: (c: Coin, when: 'above' | 'below', px: number) => `${c.emoji} ${esc(coinLabel(c))} ${when} ${price(px)} USDT`,
  /** The same on a button. */
  alertShort: (c: Coin, when: 'above' | 'below', px: number) => `${onButton(c)} ${when} ${price(px)}`,
  alertHead: '🔔 <b>I will tell you when it happens</b>\n\n',
  alertSet: (line: string, now: number, change: number) => `${line}\n\nNow ${price(now)} USDT. ${size(change) === '0%' ? 'It is almost there.' : `It has to ${change > 0 ? 'rise' : 'fall'} another ${size(change)}.`}`,
  alertPassed: (c: Coin, now: number) => `${title(c)} is already there: ${price(now)} USDT.`,
  alertFar: (c: Coin, target: number, now: number) => `${c.emoji} <b>${title(c)}</b>\n\n${price(target)} USDT is far away from the price now, ${price(now)} USDT. Is that the price you mean?`,
  /** Below a message that would otherwise have buttons to trade this coin. */
  untraded: '\n\nAnomaPay does not trade this coin at the moment.',
  alertHit: (c: Coin, target: number, now: number, change: number) => `🔔 <b>${esc(coinLabel(c))} reached ${price(target)} USDT</b>\n\nNow ${price(now)} USDT, ${percent(change)} since you set this alert.\n\nNothing was traded.`,
  /** A price stays away, so nobody watches what they asked for. */
  blind: (coins: Coin[], since: string) =>
    `⚠️ <b>I cannot watch some prices</b>\n${cover(`${someOf(coins)}${coins.length > 3 ? ` and ${coins.length - 3} more` : ''}`)}\n\nNo price has come in since ${since}. Until it is back, I cannot send you price alerts or tell you when a coin you bought has fallen or risen a lot. After that I go on watching by myself.`,
  tooManyAlerts: 'I keep up to 20 alerts. Please delete one first.',

  when: (p: PlanTime) => {
    const at = `${pad(p.hour)}:${pad(p.minute)}`;
    return p.every === 'day' ? `every day around ${at}` : p.every === 'week' ? `every ${DAYS_EN[p.weekday ?? 1]} around ${at}` : `every month on the ${ordinal(p.monthday ?? 1)} around ${at}`;
  },
  plans: (lines: string[]) =>
    `🗓️ <b>Scheduled buys</b>\n\n${lines.length ? `${lines.join('\n')}\n\nTap one below to stop it.` : 'None yet.'}\n\nTo add one, type <code>buy 5 BNB every day at 9</code> or <code>buy 20 Tesla every Monday at 8pm</code>.\n\nI only ask. Every buy still needs your approval.`,
  planLine: (c: Coin, n: number, when: string) => `${c.emoji} ${USDT(n)} of ${esc(coinLabel(c))}, ${when}`,
  /** The same on a button. */
  planShort: (c: Coin, n: number, p: PlanTime) =>
    `${onButton(c)} ${USDT(n)}, ${p.every === 'day' ? 'daily' : p.every === 'week' ? DAYS_EN[p.weekday ?? 1].slice(0, 3) : ordinal(p.monthday ?? 1)} ${pad(p.hour)}:${pad(p.minute)}`,
  /** `zone`: the name of the person's own time zone, once their phone has told it. */
  planSet: (line: string, next: string, zone: string | undefined, note: string) =>
    `🗓️ <b>I will ask you when it is time</b>\n\n${line}\nFirst time: ${next}${zone ? ` (${esc(zone)})` : ''}, or up to an hour later.${note}\n\nEvery buy still needs your approval.\n\n👁️ The same amount at the same time, again and again, can be recognised as one person’s. So I ask at another minute each time. Change the amount now and then, too.`,
  countInUtc: '\n\nI count in UTC until you have opened the wallet once. After that I count in your own time.',
  planDue: (c: Coin, n: number, when: string, px: number | undefined) =>
    `🗓️ <b>Time for your scheduled buy</b>\n${cover(`${c.emoji} ${USDT(n)} of ${title(c)}${px === undefined ? '' : `. Price now ${price(px)} USDT`}`)}\n${cap(when)}\n\nNothing is bought until you approve.`,
  planUntraded: (line: string) => `🗓️ <b>Time for your scheduled buy, but it is not possible right now</b>\n${cover(line)}\n\nAnomaPay does not trade this coin at the moment. I will ask again next time.`,
  planMissed: (line: string, when: string) => `🗓️ <b>A scheduled buy was missed</b>\n${cover(line)}\n\nNothing was bought. I could not ask you on ${when}. I will ask again next time.`,
  planSkipped: 'Skipped. I will ask again next time.',
  planGoing: 'This scheduled buy is already on its way. I will tell you here when it is done.',
  planDone: (when: string) => `This scheduled buy is already done: ${when}. I will ask again next time.`,
  planStopped: 'Stopped. I will not ask for this one again.',
  tooManyPlans: 'I keep up to 10 scheduled buys. Please stop one first.',

  // ---------- limits ----------
  limit: (n: number | null) => (n === null ? 'no limit' : USDT(n)),
  settings: (r: { trade: string; day: string; fall: string; rise: string; covered: boolean }) =>
    `⚙️ <b>Settings</b>\n\nMost per buy: ${r.trade}\nMost per day: ${r.day}\nTell me when a coin falls: ${r.fall}\nTell me when a coin rises: ${r.rise}\nCover coins and amounts: ${r.covered ? 'on' : 'off'}\n\nI take no order above your limits. If you buy in the wallet itself, it asks you once more.\n\nCovered: what I send by myself shows coins and amounts only after a tap, so that nobody reads them on your lock screen. Price alerts are not covered.`,
  /** Below the first message in which something is covered. */
  covered: '<i>I cover coins and amounts, so that nobody reads them on your lock screen. Tap to see them. You can change this in the settings.</i>',
  offWord: 'off',
  ruleAsk: {
    maxPerTrade: 'What is the most one buy may spend? (USDT)',
    maxPerDay: 'What is the most all buys of one day may spend? (USDT)',
    stopLossPct: 'How far may a coin fall below what you paid before I tell you?',
    takeProfitPct: 'How far must a coin rise above what you paid before I tell you?',
  },
  ruleSet: 'Changed.\n\n',

  // ---------- being forgotten ----------
  forgetAsk:
    '<b>Delete everything I know about you?</b>\n\n' +
    '• your Telegram ID, language and time zone\n' +
    '• the addresses and view-only keys of your account, and the list of your trades\n' +
    '• your settings, alerts, scheduled buys and orders, and your pretend money\n\n' +
    'After that I can neither read your balance nor warn you.\n\n' +
    'Your money is not touched: the key to it is on your phone. This chat is kept by Telegram, so delete it there if you want it gone.',
  forgotten: (erased: boolean) =>
    (erased ? '<b>Done. I know nothing about you any more.</b>' : `<b>Forgotten, but not yet erased</b>\n\n${NOT_ERASED.en}`) +
    '\n\nYour account and your money are still in your wallet. If you want me to watch it again, switch that on in the wallet’s settings.',
  notWatching: (erased: boolean) =>
    `<b>I no longer watch your account</b>\n\nI deleted its view-only keys, so I can neither read your balance nor warn you.${erased ? '' : ` ${NOT_ERASED.en}`}\n\nThese keys cannot be changed. If you think that somebody copied them before, open a new account in the wallet’s settings and move your money there. You can switch me on again there, too.`,

  // ---------- the bot's own page in Telegram ----------
  profile: {
    short: 'Trade on BNB Chain without your address on it. The record shows the trade, not who made it. Unofficial, open source.',
    about:
      'Everyone sees the trade. Not who made it.\n\n' +
      '• Trades run inside AnomaPay, so the public record never says who traded\n' +
      '• The key that moves money stays on your phone. The bot can only look\n' +
      '• It speaks first: price alerts, scheduled buys, and when a coin you bought falls or rises a lot\n' +
      '• Try everything with pretend money\n\n' +
      'Unofficial open-source project, not made by Anoma, AnomaPay or Binance.',
    commands: { start: 'Menu', buy: 'Buy', sell: 'Sell', balance: 'What I have', stranger: 'What others see', alerts: 'Price alerts', plans: 'Scheduled buys', settings: 'Limits and other settings', practice: 'Practice with pretend money', language: 'English / 한국어', help: 'What you can type', forget: 'Delete what the bot knows about me' },
    menuButton: 'Wallet',
  },
};

export type Words = typeof en;

const ko: Words = {
  b: {
    tryIt: '🧪 가짜 돈으로 해 보기',
    openReal: '진짜 계좌 만들기',
    otherLang: 'English',
    buy: '구매', sell: '판매', balance: '잔고', eye: '남이 보는 것', alerts: '가격 알림', plans: '예약 구매',
    add: '입금', out: '보내기', more: '더 보기', settings: '설정', help: '도움말', wallet: '내 지갑 열기', menu: '← 메뉴', back: '← 뒤로',
    practiceOn: '🧪 연습', practiceOff: '연습 끝내기', topUp: '가짜 돈 100 USDT 더',
    approve: '승인', approveOnPhone: '지갑에서 승인하기', cancel: '취소', again: '다시 해 보기',
    words: '24개 단어 적어 두기', moveIn: '비공개 계좌로 옮기기', openDeposit: '입금 화면 열기', openSend: '보내기 화면 열기',
    eyeOnPhone: '지갑에서 보기', search: '내 주소 찾아보기', publicRecord: '공개 기록',
    sellAll: '전부 판매', sellHalf: '절반 판매', keep: '그냥 두기', skip: '이번은 건너뛰기', buyNow: '지금 사기', onceMore: '한 번 더 사기', stopPlan: '예약 지우기',
    alertMe: '사지 말고 알림만', newAlert: '+ 알림 추가', newPlan: '+ 예약 추가',
    memes: '밈코인', stocks: '주식 토큰', coins: '코인', all: '전부', most: '거의 전부', tradeList: '살 수 있는 것 보기',
    changeLimit: '한도 바꾸기', lines: '내릴 때·오를 때 알림', perTrade: '한 번에', perDay: '하루에', fall: '내릴 때', rise: '오를 때', noLimit: '제한 없음', off: '끄기',
    cover: '금액 가리기', uncover: '금액 그대로 보이기',
    waitCrowd: '숨기 좋을 때 알려 주기', stopWaiting: '기다리지 않기', keepSome: '거의 전부만 팔기',
    wasMe: '제가 보냈습니다', notMe: '제가 한 것이 아닙니다', forget: '모두 지우기', myData: '내 정보 지우기', yes: '네, 맞습니다', no: '아니요',
    claudeNow: 'Claude에게 묻기', claudeNo: '묻지 않기', claudeOn: 'Claude 도움 켜기', claudeOff: 'Claude 도움 끄기',
  },
  buyFor: (n) => `${USDT(n)}어치 사기`,
  planFor: (n) => `${USDT(n)}로 예약하기`,
  practiceTag: '🧪 <i>연습</i>\n\n',

  start: (practiceOnly) =>
    '<b>거래는 보여도, 누군지는 안 보입니다.</b>\n\n' +
    '거래한 사람을 가려 주는 결제 시스템 AnomaPay 안에서 BNB Chain의 코인을 사고팝니다. 보통 거래 봇과 달리, 공개 기록에 지갑 주소가 남지 않습니다.\n\n' +
    '• 밈코인, 테슬라 같은 주식 토큰, 금\n' +
    '• 얼마나 잘 숨었는지 알려 드립니다\n' +
    '• 가격을 지켜보다가 먼저 말을 겁니다\n' +
    '• 직접 승인하셔야만 돈이 움직입니다' +
    (practiceOnly ? '\n\n<i>지금 이 봇은 연습 모드로만 돌고 있습니다.</i>' : ''),
  noAccount: '아직 계좌가 없습니다. 진짜 계좌를 만들거나, 가짜 돈으로 먼저 해 보세요.',
  practiceOn: (money) =>
    '🧪 <b>연습을 시작합니다</b>\n\n' +
    `가짜 돈 ${held.cash(money)} USDT가 있습니다. 가격은 진짜이고 돈은 가짜라서, 실제로는 아무것도 사고팔지 않습니다.\n\n` +
    '코인을 누르면 살 수 있습니다. <code>페페 10달러 사</code>라고 보내도 됩니다.',
  practiceToppedUp: (money) => `가짜 돈이 ${held.cash(money)} USDT가 됐습니다.`,
  practiceOff: '연습을 끝냈습니다. 연습 돈은 그대로 두었습니다. <code>연습</code>이라고 보내면 돌아갑니다.',
  accountOpen:
    '✅ <b>계좌가 생겼습니다 (3단계 중 1단계)</b>\n\n' +
    '돈을 움직이는 열쇠는 이 폰에만 있습니다. 제가 가진 것은 보기 전용 열쇠입니다. 이 계좌에서 일어나는 일을 전부 보고 제때 알려 드릴 수 있지만, 돈을 움직일 수는 없습니다.\n\n' +
    '<b>다음:</b> 24개 단어를 적어 두세요. 폰을 잃어버리면 이 단어로만 돈을 되찾을 수 있습니다. 그다음 USDT를 조금 넣어 보세요.',
  accountHere:
    '✅ <b>이제부터 이 계좌를 지켜봅니다</b>\n\n' +
    '지금 지갑에 열려 있는 계좌입니다. 제가 가진 것은 보기 전용 열쇠입니다. 이 계좌에서 일어나는 일을 전부 보고 제때 알려 드릴 수 있지만, 돈을 움직일 수는 없습니다.\n\n' +
    '직접 켠 것이 아니라면 누군가 이 텔레그램 계정을 쓰고 있는 것입니다. 텔레그램 설정에서 기기 목록을 확인하세요.',
  accountChanged:
    '🔄 <b>계좌를 바꾸셨나요?</b>\n\n' +
    '이제 지갑에서 방금 연 계좌를 지켜봅니다. 입금 주소도 이 계좌의 것으로 바뀌었습니다. 전에 쓰던 계좌와 그 돈은 그대로 있고, 그 계좌의 24개 단어로 다시 열 수 있습니다.\n\n' +
    '직접 바꾼 것이 아니라면 누군가 이 텔레그램 계정을 쓰고 있는 것입니다. 텔레그램 설정에서 기기 목록을 확인하세요.',
  languageSet: '이제부터 한국어로 말하겠습니다.',

  menu: '<b>무엇을 할까요?</b>\n\n버튼을 누르거나, 이렇게 보내세요.\n<code>페페 10달러 사</code>\n<code>페페 절반 팔아</code>\n<code>비앤비 1000 넘으면 알려줘</code>\n<code>매일 9시 비앤비 5달러 사줘</code>',
  more: (practice) => `<b>더 보기</b>\n\n설정에서는 한도와, 제가 언제 먼저 말을 걸지 정합니다.${practice ? '' : ' 연습은 가짜 돈으로 합니다.'}`,
  help: (claude) =>
    '<b>이렇게 보내면 됩니다</b>\n\n' +
    '<code>페페 10달러 사</code>: 10 USDT어치\n' +
    '<code>페페 절반 팔아</code>\n' +
    '<code>비앤비 1000 넘으면 알려줘</code>\n' +
    '<code>매일 9시 비앤비 5달러 사줘</code>\n\n' +
    '한마디만 보내도 됩니다: <code>잔고</code>, <code>남이 보는 것</code>, <code>입금</code>, <code>보내기</code>, <code>한도</code>, <code>목록</code>, <code>연습</code>\n\n' +
    '저는 보고 묻기만 합니다. 주문은 지갑에서 직접 승인하셔야 나갑니다.\n\n' +
    '봇과의 대화는 텔레그램 서버에 남으므로 텔레그램은 볼 수 있습니다.' +
    claude +
    '\n\n<i>비공식 오픈소스 프로젝트입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 이 봇이 받는 수수료는 없고, AnomaPay 수수료는 따로 있습니다.</i>',
  unclear: '무슨 뜻인지 모르겠습니다.\n\n<code>페페 10달러 사</code>, <code>페페 전부 팔아</code>, <code>잔고</code>처럼 보내 보세요.',
  noToken: (word) => `${word ? `“${esc(word)}”: ` : ''}AnomaPay 목록에 없어서 거래할 수 없습니다.`,
  notTradable: (word) => `${esc(word)}: AnomaPay 안에 두거나 보낼 수는 있지만, 지금은 거래할 수 없습니다.`,
  cashToken: 'USDT는 거래할 때 쓰는 돈입니다. 어떤 코인을 사거나 팔까요?',
  noAmount: '얼마나 할까요? <code>페페 10달러 사</code>는 10 USDT어치를 사고, <code>페페 10% 내리면 알려줘</code>는 10% 내리기를 기다립니다.',
  oneAtATime: '주문은 한 번에 하나씩만 받습니다. 코인 하나를 USDT로 사거나, 팔아서 USDT로 받습니다.\n\n예: <code>페페 전부 팔아</code>, 끝나면 <code>테슬라 20달러 사</code>',
  onlyUsdt: '금액은 모두 USDT입니다. 1 USDT는 약 1달러라서, <code>페페 10달러 사</code>는 10달러쯤 쓰는 주문입니다.',
  onlyTimes:
    '예약은 코인 하나를 정한 금액만큼 매일, 매주, 매달(1일~28일) 사는 것만 됩니다. 때가 되면 살지 물어봅니다.\n\n' +
    '<code>매일 9시 비앤비 5달러 사줘</code>\n<code>매주 월요일 저녁 8시 테슬라 20달러 사줘</code>\n<code>매달 15일 금 50달러 사줘</code>',
  alone: '저는 혼자서 사고팔지 않습니다. 가격이 되면 알려 드릴 수는 있습니다. 그때 직접 정하시면 됩니다. 예: <code>비앤비 1000 넘으면 알려줘</code>',
  notAlone: '저는 혼자서 사고팔지 않습니다. 그 가격이 되면 바로 알려 드리겠습니다. 살지 팔지는 그때 직접 정하시면 됩니다.',
  unsure: (what) => `<b>이렇게 읽은 것이 맞나요?</b>\n\n${what}`,
  wish: {
    buy: (c, n) => `${title(c)} ${USDT(n)}어치 구매`,
    sell: (c, share) => `${title(c)} ${share >= 1 ? '전부' : `${Number((share * 100).toFixed(1))}%`} 판매`,
  },
  oddWords: (odd) => `\n\n모르는 말: ${odd.slice(0, 5).map((x) => `“${esc(x.slice(0, 30))}”`).join(', ')}`,
  readByClaude: '\n\n<i>제가 읽지 못한 문장이라 Claude가 대신 읽었습니다.</i>',
  claudeToo: '\n\n<i>Claude에게도 물어봤지만 알아내지 못했습니다.</i>',
  claudeAsk: '\n\n제가 못 읽는 문장은 Anthropic의 AI인 Claude에게 물어봐도 될까요? 그 문장만 쓰신 그대로 보내고, 이름이나 계좌는 보내지 않습니다. 도움말에서 언제든 바꿀 수 있습니다.',
  claudeOn: (again) => `이제 못 읽는 문장은 Claude에게 물어보겠습니다.${again ? ' 방금 쓰신 문장을 다시 보내 주세요.' : ''}`,
  claudeOff: '알겠습니다. 쓰신 글은 Claude에게 보내지 않습니다.',
  helpClaude: (on) =>
    `\n\n<blockquote expandable><b>${on ? '못 읽는 문장은 Claude에게 묻습니다' : '못 읽는 문장을 Claude에게 물어봐도 될까요?'}</b>\n` +
    `Claude는 Anthropic의 AI입니다. ${on ? '그 문장만' : '허락하시면 그 문장만'} 쓰신 그대로 보내고, 이름이나 계좌는 보내지 않습니다. 비밀 단어, 열쇠, 주소처럼 보이는 글은 보내지 않습니다.</blockquote>`,
  nothingOpen: '기다리는 주문이 없습니다. 아무것도 거래되지 않습니다.\n\n가격 알림과 예약은 각 목록에서 지울 수 있습니다.',
  tooLate: '이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.',
  thanks: '별말씀을요.',
  secret: (what, deleted) =>
    `🔒 <b>${what === 'words' ? '비밀 단어' : '비밀 열쇠'}처럼 보입니다. ${deleted ? '보내신 글을 지웠습니다' : '보내신 글을 지금 지워 주세요'}</b>\n\n` +
    `저는 남겨 두지 않았습니다. 하지만 봇과의 대화는 텔레그램 서버를 거치기 때문에, 이제 비밀이 아닐 수 있습니다.${what === 'key' ? '\n\n거래 번호였다면 괜찮습니다.' : ''}\n\n` +
    `<b>쓰고 계신 계좌의 것이라면 돈을 새 계좌로 옮기세요.</b>\n${MOVE_AWAY.ko(true)}\n\n` +
    '이런 비밀은 지갑 화면에만 적으세요. 저는 절대 묻지 않습니다.',
  maybeWords:
    '무슨 뜻인지 모르겠습니다. <code>페페 10달러 사</code>나 <code>잔고</code>처럼 보내 보세요.\n\n' +
    '혹시 계좌의 비밀 단어였다면 지금 그 글을 지우고, 지갑 화면에만 적으세요. 저는 아무 데도 넘기지 않았습니다.',
  oldButton: '이 버튼은 이제 쓸 수 없습니다.',
  tooFast: '한꺼번에 너무 많이 왔습니다. 몇 초 뒤에 다시 해 주세요.',
  onlyText: '저는 글자만 읽을 수 있습니다. <code>페페 10달러 사</code>처럼 적거나 메뉴를 눌러 주세요.',
  yourId: (id) => `텔레그램 ID는 <code>${id}</code>입니다. 이 봇을 직접 운영한다면 이 ID를 OPERATOR_CHAT_ID에 넣으세요. 고장이 나면 알림을 받습니다.`,

  list: (memes, stocks, coins) =>
    `<b>거래할 수 있는 것</b>\n\n<b>밈코인</b>\n${memes}\n\n<b>바이낸스 주식 토큰</b>\n${stocks}\n\n<b>코인</b>\n${coins}\n\n모두 BNB Chain의 USDT로 사고팝니다.`,
  pickCoin: (n) => `<b>${n === undefined ? '' : `${USDT(n)}로 `}무엇을 살까요?</b>`,
  pickAlertCoin: '🔔 <b>어떤 코인을 지켜볼까요?</b>',
  pickAlertLine: (c, px) => `${c.emoji} <b>${title(c)}</b>\n지금 가격 ${price(px)} USDT\n\n얼마나 움직이면 알려 드릴까요? 하나를 누르거나, 가격이나 %를 적어 주세요.`,
  pickPlanCoin: '🗓️ <b>무엇을 정기적으로 살까요?</b>',
  pickPlanAmount: (c) => `${c.emoji} <b>${title(c)}</b>\n\n한 번에 얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요.`,
  pickPlanEvery: (c, n) => `${c.emoji} <b>${title(c)} ${USDT(n)}어치</b>\n\n얼마나 자주 물어볼까요? 다른 시간은 <code>매주 금요일 밤 9시 ${esc(coinLabel(c))} ${cash(n)}달러 사줘</code>처럼 보내면 됩니다.`,
  pickAmount: (c, px, money) =>
    `${c.emoji} <b>${title(c)}</b>\n${px === undefined ? '' : `지금 가격 ${price(px)} USDT\n`}쓸 수 있는 돈 ${have(money)}\n\n얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요. 딱 떨어지는 금액은 다른 이용자들도 많이 써서 덜 눈에 띕니다.`,
  dayUsedUp: (c, limit, spent) => `${c.emoji} <b>${title(c)}</b>\n\n지금 한도는 하루에 ${USDT(limit)}이고, 오늘 ${USDT(spent)}를 썼습니다. 내일 다시 살 수 있고, 한도를 바꿔도 됩니다.`,
  pickSell: (share) => `<b>무엇을 ${share === undefined ? '' : share >= 1 ? '전부 ' : `${Number((share * 100).toFixed(1))}% `}팔까요?</b>`,
  nothingToSell: '아직 팔 것이 없습니다.',
  noneTraded: '가지고 계신 코인은 지금 저를 통해 팔 수 없습니다. 제가 아는 AnomaPay 거래 목록에 없는 코인입니다. 코인은 계좌에 그대로 있습니다. 가장 새로운 목록은 지갑에 있습니다.',
  pickShare: (c, held, value) =>
    `${c.emoji} <b>${title(c)}</b>\n가진 양 ${some(held, c)}${value === undefined ? '' : `, 지금 ${USDT(value)}`}\n\n얼마나 팔까요? 하나를 누르거나, 30%처럼 적어 주세요.\n\n산 수량 그대로나 딱 절반을 팔면 남이 알아보기 쉬워서, 딱 떨어지는 수량으로 맞춰 드립니다. “전부”만은 맞출 수 없으니, 더 잘 숨으려면 “거의 전부”를 고르세요.`,
  notHeld: (c) => `${title(c)}: 가지고 있지 않습니다.`,

  buyCard: (c, spend, expected, px, onPhone) =>
    `<b>${USDT(spend)}로 ${title(c)} 구매</b>\n\n${c.emoji} 약 ${some(expected, c)}\n가격 ${price(px)} USDT\n\n${onPhone ? '지갑에서 ' : ''}승인하셔야 삽니다. 3분 안에 승인하면 되고, 가격은 그때 다시 확인합니다.`,
  sellCard: (c, units, share, expected, change, onPhone) =>
    `<b>${title(c)} ${share >= 1 ? '전부' : `${Math.round(share * 100)}%`} 판매</b>\n\n${c.emoji} ${some(units, c)}${share >= 1 ? '' : ' (딱 떨어지게)'}\n💵 약 ${USDT(expected)}${change === undefined ? '' : `\n산 값보다 ${percent(change)}`}\n\n${onPhone ? '지갑에서 ' : ''}승인하셔야 팝니다. 3분 안에 승인하면 되고, 가격은 그때 다시 확인합니다.`,
  paused: 'AnomaPay가 지금 BNB Chain 서비스를 멈춰 두었습니다. 돈은 그대로 있습니다. 나중에 다시 해 주세요.',
  noPrice: (c, since) => (since ? `${title(c)}: ${since}부터 가격이 들어오지 않습니다. 나중에 다시 해 주세요.` : `${title(c)} 가격을 지금 가져오지 못했습니다. 잠시 뒤 다시 해 주세요.`),
  tooLittle: (money, want) => `쓸 수 있는 돈은 ${have(money)}인데 이 주문은 ${USDT(want)}입니다.`,
  overTrade: (limit, want) => `지금 한도는 한 번에 ${USDT(limit)}인데, 이번 주문은 ${USDT(want)}입니다.`,
  overDay: (limit, spent, total) => `지금 한도는 하루에 ${USDT(limit)}입니다. 오늘 이미 ${USDT(spent)}를 썼고, 이번 것까지 하면 ${USDT(total)}가 됩니다.`,
  noOrder: '주문을 넣지 않았습니다. ',
  noPlan: '예약하지 않았습니다. ',
  orderGone: '그 주문을 찾지 못했습니다.',
  orderClosed: '이미 끝난 주문입니다.',
  orderExpired: '3분이 지나 가격이 바뀌었을 수 있습니다. 다시 하면 새 가격으로 보여 드립니다.',
  orderChanged: '주문을 보여 드린 뒤에 잔고나 한도가 바뀌어서 이 주문은 넣지 않았습니다.',
  approveOnPhone: '진짜 주문은 지갑에서 승인합니다. 주문 아래 버튼을 눌러 주세요.',
  cancelled: '취소했습니다. 아무것도 거래하지 않았습니다.',
  cancelledRest: '취소했습니다. 다만 그 전에 승인하신 것은 이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.',
  sent: (c, side) =>
    `📨 <b>주문이 나갔습니다</b>\n${cover(ko.step[side === 'buy' ? 'buying' : 'selling'](c))}\n\n지금 AnomaPay가 거래한 사람을 가리는 작업을 하고 있습니다. 1분쯤 걸립니다. 지갑은 닫아도 됩니다. 끝나면 여기로 알려 드립니다.`,
  unknownOutcome: (c, side, arrived) =>
    `⏳ <b>주문 결과를 기다립니다</b>\n${cover(ko.step[side === 'buy' ? 'buying' : 'selling'](c))}\n\n<b>다시 주문하지 마세요.</b> 같은 거래가 두 번 될 수 있습니다. 돈은 사라지지 않습니다. 거래가 됐거나, 아니면 계좌가 그대로입니다.\n\n${arrived ? 'AnomaPay가 주문을 받은 것까지는 확인했습니다. 어떻게 끝났는지 보이는 대로 여기로 알려 드립니다.' : 'AnomaPay에 보내다가 연결이 끊겨서, 도착했을 수도 있고 아닐 수도 있습니다. 계속 확인하고, 어떻게 됐는지 여기로 알려 드립니다.'}`,
  failed: (c, side, reason) =>
    `⚠️ <b>${side === 'buy' ? '사지' : '팔지'} 못했습니다</b>\n${cover(title(c))}${reason ? `\n\n${tells(reason, c) ? cover(esc(reason)) : esc(reason)}` : ''}`,
  step: {
    buying: (c) => `${title(c)} 구매`,
    selling: (c) => `${title(c)} 판매`,
    sending: (what) => `${esc(what)} 보내기`,
    adding: (what) => `비공개 계좌로 ${esc(what)} 옮기기`,
  },
  lost: (step, minutes) =>
    `⚠️ <b>${minutes}분이 지나도 확인되지 않습니다</b>\n${cover(step)}\n\n안 된 것으로 보고 그만 기다립니다. 실제로 가진 것은 잔고에서 볼 수 있습니다.`,
  done: (side) => `✅ <b>${side === 'buy' ? '구매' : '판매'}가 끝났습니다</b>`,
  receipt: (r, change) => cover(swapOf(r) + (change === undefined ? '' : `, 산 값보다 ${percent(change)}`)),
  cashLeft: (money) => `\n남은 돈 ${cover(have(money))}`,
  inPublic: (practice) => `\n\n👁️ ${practice ? '진짜 거래였다면 공개 기록에 남을 것' : '공개 기록에 남은 것'}\n<blockquote>코인, 금액, 시각: 누구나 볼 수 있음\n거래한 사람: ${BAR}</blockquote>`,
  whoseBar: '보통 거래 봇이었다면 검은 줄 자리에 지갑 주소가 적혔을 것입니다.',
  recordNote: '<i>공개 기록을 열면, 이 거래를 본 IP 주소를 BscScan이 알게 됩니다.</i>',
  elsewhere: (side, r) => `❓ <b>${side === 'buy' ? '구매' : '판매'}가 끝났습니다. 직접 하셨나요?</b>\n${cover(swapOf(r))} (수수료 포함)\n\n${ko.notThroughMe}`,
  swapped: (r) => `❓ <b>코인을 바꿨습니다. 직접 하셨나요?</b>\n${cover(swapOf(r))} (수수료 포함)\n\n${ko.notThroughMe}`,
  notThroughMe: '저를 거치지 않고 이 계좌로 한 거래입니다. 다른 기기에서 하셨을 수 있습니다. 직접 하셨다면 괜찮습니다. <b>아니라면 바로 아래 버튼을 누르세요.</b>',
  wasMe: '알겠습니다. 계속 지켜보겠습니다.',
  notMe: `⚠️ <b>그렇다면 누군가 24개 단어를 알아낸 것입니다. 지금 돈을 옮기세요.</b>\n\n${MOVE_AWAY.ko()}`,

  arrived: (n, total, first, moved) =>
    `💵 <b>돈이 비공개 계좌에 들어왔습니다</b>\n${cover(USDT(n) + (Math.abs(total - n) < 0.01 ? '' : `. 쓸 수 있는 돈은 모두 ${have(total)}입니다.`))}\n\n` +
    `👁️ ${moved ? '이 돈이 들어온 것은 남에게 보입니다.' : '보통 주소에서 온 돈이라면 들어온 것이 남에게 보입니다. 그럴 때'} 지금 바로 거래하면 누가 했는지 남이 쉽게 알 수 있습니다. 다른 이용자들도 AnomaPay를 쓰고 나면 어려워집니다.` +
    (first ? '\n\n<b>3단계 중 마지막:</b> 몇 시간 뒤에 작은 거래를 한 번 해 보세요. 숨기 좋은 때가 되면 알려 드릴까요?' : ''),
  arrivedCoin: (what, known) =>
    `📥 <b>${known === 'nothing' ? '모르는 코인이' : '코인이'} 들어왔습니다</b>\n${cover(esc(what))}\n\n` +
    { price: '손익을 알려 드릴 때는 지금 가격에 산 것으로 셉니다.', name: '지금 가격을 받지 못해서 손익은 알려 드리지 못합니다.', nothing: '이름과 수량, 가격을 제가 알 수 없습니다. 어디서 왔는지 모르는 것이면 그대로 두세요.' }[known],
  sentOut: (what, open) => `✅ <b>보내기가 끝났습니다</b>\n${cover(esc(what))}\n\n👁️ ${open ? '금액과 받은 주소는 남에게 보입니다. 누가 보냈는지는 기록에 없지만, 금액이 앞서 한 입금이나 판매와 맞으면 짐작할 수 있습니다.' : '누가 누구에게 얼마를 보냈는지 남에게 보이지 않습니다.'}`,
  leftUnasked: (what) =>
    `⚠️ <b>돈이 나갔습니다. 직접 보내셨나요?</b>\n\n비공개 계좌에서 나간 것: ${cover(esc(what))}. 지갑에서 보냈다는 연락을 받지 못했습니다. 직접 보내셨다면 괜찮습니다.\n\n<b>아니라면 누군가 24개 단어를 알아낸 것입니다. 지금 돈을 옮기세요.</b>\n${MOVE_AWAY.ko()}`,
  waiting: (n) =>
    `📥 <b>입금한 돈이 도착했습니다</b>\n\n${cover(USDT(n))}가 아직 입금 주소에 있습니다. 누구나 볼 수 있는 곳입니다. 다음 화면에서 비공개 계좌로 옮기세요.`,
  deposit: (first) =>
    '➕ <b>입금</b>\n\n' +
    '1. 입금 화면을 여세요. 입금 주소는 그 화면에만 있습니다. 채팅에 적힌 주소는 믿지 마세요.\n' +
    `2. 거래소나 지갑에서 그 주소로 USDT를 <b>BNB Chain(BEP20)</b>으로 보내세요.${first ? ' <b>처음 한 번만</b> BNB도 아주 조금 보내세요. 네트워크 수수료로 1센트어치쯤 씁니다.' : ''}\n` +
    '3. 도착하면 여기로 알려 드립니다. 그때 지갑에서 한 번 누르면 비공개 계좌로 옮겨집니다.\n\n' +
    '👁️ 그 주소로 들어온 돈과, 그 돈이 AnomaPay로 들어간 것까지는 남에게 보입니다. 그다음에 하는 거래에는 주소가 남지 않습니다.',
  depositPractice: '연습에서는 입금 대신 가짜 돈을 받습니다. 진짜 계좌라면 이 자리에서 입금 화면이 열립니다.',
  withdraw:
    '📤 <b>보내기</b>\n\n보내기는 지갑에서 직접 하셔야 합니다. 저는 돈을 움직일 수 없습니다.\n\n' +
    '• 보통 주소(0x…)로는 <b>BNB Chain(BEP20)</b>으로 나갑니다. 거래소로 보낸다면 그 코인을 BEP20으로 받는지 먼저 확인하세요. 금액과 그 주소는 남에게 보입니다.\n' +
    '• 다른 AnomaPay 계좌로 보내면 누가 누구에게 얼마를 보냈는지 보이지 않습니다.\n\n' +
    '팁: 돈을 넣었던 그 지갑으로 되돌려 보내지 마세요. 처음과 끝이 연결됩니다.',
  withdrawPractice: '📤 <b>보내기</b>\n\n보내기는 지갑에서 합니다. 가짜 돈은 실제로 나가지 않지만, 남에게 무엇이 보이는지는 그대로 볼 수 있습니다. 보통 주소로 보내면 금액과 그 주소가 보이고, 다른 AnomaPay 계좌로 보내면 누가 누구에게 얼마를 보냈는지 보이지 않습니다.',

  balanceUnread: '아직 잔고를 읽지 못했습니다. 잠시 뒤 다시 해 주세요.',
  balance: (total, lines, unpriced, ageMinutes, soon) =>
    `💰 <b>${USDT(total)}</b>${unpriced ? '\n<i>지금 가격이 없는 코인은 뺀 값입니다</i>' : ''}\n\n${lines.join('\n')}${soon ? `\n\n${soon}` : ''}\n\n👁️ 남이 보는 것: ${BAR}${ageMinutes ? `\n\n<i>${ageMinutes}분 전에 읽은 값입니다</i>` : ''}`,
  soonBought: (c) => `방금 산 것(${esc(coinLabel(c))})은 보통 1분 안에 여기 나옵니다.`,
  soonSold: '방금 판 돈은 보통 1분 안에 여기 나옵니다.',
  cashLine: (money) => `💵 현금: ${have(money)}`,
  holding: (c, units, value, change) =>
    `${c.emoji} ${esc(coinLabel(c))}: ${value === undefined ? `${held.amount(units)} ${esc(c.short)} (지금 가격 없음)` : `${USDT(value)}${change === undefined ? '' : `, ${percent(change)}`}`}`,
  nameless: (c) => `${c.emoji} ${c.short}: 제가 아는 목록에 없는 코인이라 수량을 알 수 없습니다`,

  eye: {
    title: '👁️ <b>남이 보는 것</b>',
    nothing: '아직 공개 기록에 남은 것이 없습니다.',
    verdict: {
      trade: { easy: '마지막 거래는 누가 했는지 남이 쉽게 알 수 있습니다.', possible: '마지막 거래는 누가 했는지 남이 짐작으로 맞힐 수도 있습니다.', hard: '마지막 거래는 시각과 금액만으로는 누가 했는지 알기 어렵습니다.' },
      payment: { easy: '마지막 송금은 누가 했는지 남이 쉽게 알 수 있습니다.', possible: '마지막 송금은 누가 했는지 남이 짐작으로 맞힐 수도 있습니다.', hard: '마지막 송금은 시각과 금액만으로는 누가 했는지 알기 어렵습니다.' },
      now: { easy: '지금 거래하면 누가 했는지 남이 쉽게 알 수 있습니다.', possible: '지금 거래하면 누가 했는지 남이 짐작으로 맞힐 수도 있습니다.', hard: '지금 거래해도 시각과 금액만으로는 누가 했는지 알기 어렵습니다.' },
    },
    estimate: (records) => `<i>${records ? `다른 이용자들의 숨은 기록 ${records.toLocaleString('en-US')}개로 ` : ''}어림짐작한 것이라 틀릴 수 있습니다.</i>`,
    canFind: '남이 찾아낼 수 있는 것',
    couldFind: '진짜 돈이었다면 남이 찾아낼 수 있는 것',
    line: (when, what) => `\n• ${when}  ${what}`,
    in: (what, unsure) => (unsure ? `${esc(what)} 들어옴` : `어떤 주소에서 ${esc(what)} 들어옴`),
    out: (what, unsure) => (unsure ? `${esc(what)} 나감` : `어떤 주소로 ${esc(what)} 나감`),
    onlyIf: { in: '보통 주소에서 왔다면', out: '보통 주소로 보냈다면' },
    trade: (r, withFee) => `${swapOf(r)}${withFee ? ' (수수료 포함)' : ''}`,
    now: '지금',
    atAddress: (n) => `입금 주소에 ${USDT(n)}`,
    left: (n) => `\n… 그 밖에 ${n}개. 지갑에서 모두 볼 수 있습니다.`,
    hidden: `\n\n거래한 사람, 잔고, 가진 코인: ${BAR_AFTER_WORDS}`,
    practice: '\n\n<i>처음 받은 가짜 돈은 일주일 전에 넣은 것으로 쳤습니다. 연습은 공개 기록에 남지 않습니다.</i>',
    ask: {
      trade: '마지막 거래를 누가 했는지 남이 알 수 있을까요?',
      payment: '마지막 송금을 누가 했는지 남이 알 수 있을까요?',
      now: '지금 거래하면 누가 했는지 남이 알 수 있을까요?',
    },
    level: { easy: '네, 쉽게 알 수 있습니다.', possible: '짐작으로 맞힐 수도 있습니다.', hard: '시각과 금액만으로는 알기 어렵습니다.' },
    clue: ({ earlier, tie }) => {
      const what = earlier.kind === 'in' ? '들어온 금액' : sideOf(earlier) === 'buy' ? '산 수량' : '판 돈';
      const unit = what === '산 수량' ? '수량' : '금액';
      switch (tie.clue) {
        case 'number': return tie.part === 'rest' ? `${earlier.kind === 'in' ? '들어온 금액에서' : '앞선 거래 뒤'} 남은 것 전부` : `${what}${{ 1: `과 똑같은 ${unit}`, 0.75: '의 4분의 3', 0.5: '의 딱 절반', 0.25: '의 4분의 1' }[tie.part!]}`;
        case 'size': return `${what}과 비슷한 ${unit}`;
        case 'coin': return '전에 거래한 것과 같은 코인';
        default: return `${{ in: '입금', trade: '다른 거래', out: '송금' }[earlier.kind]} ${gapKo(tie.minutes)} 뒤${tie.clue === 'alone' ? ', 다른 이용자가 거의 없던 때' : ''}`;
      }
    },
    why: (v) => {
      const way = unsureWay(v);
      return ko.eye.reason(v) + (way ? ` ${ko.eye.inside[way]}` : '');
    },
    inside: {
      in: '다른 AnomaPay 계좌에서 온 돈이라면, 들어온 것이 남에게 보이지 않습니다.',
      out: '다른 AnomaPay 계좌로 보낸 돈이라면, 나간 것이 남에게 보이지 않습니다.',
      both: 'AnomaPay 계좌끼리 주고받은 돈이라면 남에게 보이지 않습니다.',
    },
    reason: ({ about, unsure, within, way: [first, ...rest] }) => {
      if (!first) return within ? '다른 AnomaPay 계좌에서 온 돈입니다. 그 계좌에 언제 들어갔는지는 여기서 알 수 없습니다.' : '들어온 돈을 본 적이 없어서 비교할 수 없습니다.';
      const { earlier, later, tie } = first;
      const then = about !== 'now';
      const gap = gapKo(tie.minutes);
      const since = then ? '그사이' : '돈이 들어간 뒤로';
      if (tie.clue === 'crowd') return `${since} 다른 이용자들의 입금, 송금, 거래가 ${countOf(tie.others!)}건쯤 있었습니다. 그중 비슷해 보이는 것만 숨는 데 도움이 됩니다.`;
      if (earlier.kind === 'trade' && later.kind === 'out' && about === 'trade') return tie.clue === 'number' || tie.clue === 'size' ? `그 거래로 받은 돈이 그 뒤${unsure.includes('out') ? '에' : ' 어떤 주소로'} 나갔습니다.` : `${gap} 뒤에${unsure.includes('out') ? '' : ' 어떤 주소로'} 돈이 나갔습니다.`;
      if (rest.length || earlier.kind !== 'in') return `${ko.eye.clue(first)}입니다. 그 ${earlier.kind === 'in' ? '입금은' : earlier.kind === 'out' ? '송금은' : sideOf(earlier) === 'buy' ? '구매는' : '판매는'} 누가 했는지 ${rest.every((l) => l.tie.level === 'easy') ? '쉽게 알 수 있습니다' : '짐작으로 맞힐 수도 있습니다'}.`;
      switch (tie.clue) {
        case 'number': return `${ko.eye.clue(first)}입니다. 그런 숫자는 아무리 오래 기다려도 다시 찾아낼 수 있습니다.`;
        case 'soon': return then ? `돈이 들어가고 겨우 ${gap} 뒤였습니다.` : `돈이 들어간 지 겨우 ${gap} 됐습니다.`;
        case 'alone': return then ? `돈이 들어가고 ${gap} 뒤였는데, 세어 보니 그사이 AnomaPay를 쓴 다른 이용자가 거의 없습니다.` : `돈이 들어간 지 ${gap} 됐고, 세어 보니 그 뒤로 AnomaPay를 쓴 다른 이용자가 거의 없습니다.`;
        case 'few': return tie.others === undefined ? `${since} 다른 이용자들이 얼마나 썼는지 지금은 알 수 없습니다.` : `${since} 다른 이용자들의 입금, 송금, 거래가 ${countOf(tie.others)}건쯤뿐이라 많지 않습니다.`;
        default: return `${ko.eye.clue(first)}이라서 단서가 됩니다.`;
      }
    },
    more: (n) => `다른 거래 ${n}건은 누가 했는지 쉽게 알 수 있습니다.`,
    ahead: { easy: '이대로 하면 누가 했는지 남이 쉽게 알 수 있습니다.', possible: '이대로 하면 누가 했는지 남이 짐작으로 맞힐 수도 있습니다.', hard: '이대로 해도 누가 했는지 남이 알기 어렵습니다.' },
    twin: (l) => `${ko.eye.clue(l)}입니다. 그래서 남이 두 기록을 맞춰 볼 수 있습니다.`,
    short: (v) => {
      const { level, way, twin } = v;
      const twins = twin && level !== 'easy' ? ko.eye.twin(twin) : '';
      if (!way.length) return [twins, ''];
      const head = { easy: '누가 했는지 쉽게 알 수 있습니다.', possible: '누가 했는지 짐작으로 맞힐 수도 있습니다.', hard: '누가 했는지 알기 어렵습니다.' }[level];
      return [head, [ko.eye.provided(v), twins || (level === 'hard' ? '' : ko.eye.brief(way[0]))].filter(Boolean).join(' ')];
    },
    provided: (f) => {
      const way = unsureWay(f);
      return way ? { in: '보통 주소에서 온 돈이라면 그렇습니다.', out: '보통 주소로 보낸 돈이라면 그렇습니다.', both: '보통 주소와 주고받은 돈이라면 그렇습니다.' }[way] : '';
    },
    brief: (l) => {
      const { earlier, tie } = l;
      if (earlier.kind !== 'in' || tie.clue === 'number' || tie.clue === 'size') return `${ko.eye.clue(l)}입니다.`;
      if (tie.clue === 'soon') return `돈이 들어간 지 ${gapKo(tie.minutes)}밖에 안 됐습니다.`;
      if (tie.clue === 'alone') return '돈이 들어간 뒤로 다른 이용자가 거의 없습니다.';
      return tie.others === undefined ? '그 뒤로 다른 이용자들이 얼마나 썼는지 지금은 알 수 없습니다.' : `돈이 들어간 뒤로 다른 이용자들의 입금, 송금, 거래가 ${countOf(tie.others)}건쯤뿐입니다.`;
    },
    unreal: '진짜 돈이라면:',
    better: '<blockquote expandable><b>더 잘 숨으려면</b>\n• 입금하고 시간을 좀 두세요.\n• 5, 10, 25, 50처럼 딱 떨어지는 수로 거래하세요.\n• 산 수량 그대로나 딱 절반을 팔거나 보내지 마세요.\n• 돈이 온 지갑으로는 되돌려 보내지 마세요.\n\n사람 수가 아니라 기록 수를 셉니다. 한 사람이 여러 개를 남겼을 수도 있습니다.</blockquote>',
  },
  search: {
    result: (found) =>
      (found
        ? '🔎 <b>공개 기록에 주소가 있습니다</b>\n\n마지막 거래의 공개 기록에 입금 주소가 들어 있습니다.'
        : '🔎 <b>공개 기록에 주소가 없습니다</b>\n\n마지막 거래의 공개 기록을 전부 읽었지만 입금 주소는 없었습니다.') +
      '\n\n기록은 공개 서버에서 받았습니다. 그 서버는 누군가 이 거래를 봤다는 것만 알고, 누구인지는 모릅니다. 직접 열면 어느 IP 주소에서 봤는지 BscScan이 알게 됩니다.',
    silent: '🔎 <b>지금은 찾아볼 수 없습니다</b>\n\n답하는 공개 서버가 없습니다. 잠시 뒤 다시 눌러 주세요.',
  },
  waitCrowdSet: (hours) =>
    `🔔 <b>숨기 좋을 때 알려 드리겠습니다</b>\n\n${hours === undefined ? '얼마나 걸릴지는 아직 알 수 없습니다.' : hours <= 54 ? `길면 ${hours <= 15 ? '12시간' : hours <= 30 ? '하루' : '이틀'}쯤 걸립니다.` : '며칠 걸릴 수 있습니다.'} 다른 이용자들이 AnomaPay를 충분히 쓸 때까지 기다리고, 그 뒤로도 길게는 12시간을 더 둡니다. 언제 알렸는지 남이 계산해 낼 수 없게 하려는 것입니다.`,
  notWaiting: '알겠습니다. 기다리지 않겠습니다.',
  goodMoment: (others) =>
    `👁️ <b>숨기 좋은 때가 됐습니다</b>\n\n돈이 들어온 뒤로 다른 이용자들의 입금, 송금, 거래가 ${countOf(others)}건쯤 있었습니다. 이제는 거래해도 누가 했는지 남이 알기 더 어렵습니다. 서두를 필요는 없습니다. 기다릴수록 더 어려워집니다.`,
  noCount: (since) =>
    `👁️ <b>숨기 좋은 때를 지금은 알 수 없습니다</b>\n\n${since}부터 답하는 공개 서버가 없어서, 다른 이용자들이 얼마나 썼는지 셀 수 없습니다. 계속 확인하고, 알게 되면 알려 드리겠습니다.\n\n기다리지 않으실 거라면, 입금한 뒤 되도록 오래 있다가 거래하세요. 한 시간보다 하루가 훨씬 낫습니다.`,

  late: (when) => `<i>${when}에 있었던 일입니다. 이제야 알려 드립니다.</i>`,
  stop: (c, change, cost, value, line) =>
    `📉 <b>산 코인이 ${line}% 이상 내렸습니다</b>\n${cover(`${title(c)}, 산 값보다 ${size(change)} 내림. 산 값 ${USDT(cost)}, 지금 ${USDT(value)}`)}\n\n팔까요? 승인하기 전에는 아무것도 팔지 않습니다.\n\n${line}%라는 기준은 설정에서 바꿀 수 있습니다.`,
  profit: (c, change, cost, value, line) =>
    `📈 <b>산 코인이 ${line}% 이상 올랐습니다</b>\n${cover(`${title(c)}, 산 값보다 ${size(change)} 오름. 산 값 ${USDT(cost)}, 지금 ${USDT(value)}`)}\n\n이익을 챙길까요? 승인하기 전에는 아무것도 팔지 않습니다.\n\n${line}%라는 기준은 설정에서 바꿀 수 있습니다.`,
  kept: (c) => `${title(c)}: 그대로 둡니다. 가격이 절반쯤 되돌아오거나 더 사기 전에는 같은 알림을 보내지 않습니다.`,

  alerts: (lines, fall, rise) => {
    const also = [fall !== null && `${fall}% 내리`, rise !== null && `${rise}% 오르`].filter(Boolean).join('거나 ').replace(/내리$/, '내릴').replace(/오르$/, '오를');
    return `🔔 <b>가격 알림</b>\n\n${lines.length ? `${lines.join('\n')}\n\n지우려면 아래에서 누르세요.` : '아직 없습니다.'}\n\n<code>비앤비 1000 넘으면 알려줘</code>, <code>페페 10% 내리면 알려줘</code>처럼 보내면 추가됩니다.${also && `\n\n산 코인이 ${also} 때도 알려 드립니다.`}`;
  },
  alertLine: (c, when, px) => `${c.emoji} ${esc(coinLabel(c))} ${price(px)} USDT ${when === 'above' ? '이상' : '이하'}`,
  alertShort: (c, when, px) => `${onButton(c)} ${price(px)} ${when === 'above' ? '이상' : '이하'}`,
  alertHead: '🔔 <b>이렇게 되면 알려 드리겠습니다</b>\n\n',
  alertSet: (line, now, change) => `${line}\n\n지금 ${price(now)} USDT. ${size(change) === '0%' ? '거의 다 왔습니다.' : `${size(change)} 더 ${change > 0 ? '올라야' : '내려야'} 합니다.`}`,
  alertPassed: (c, now) => `${title(c)}: 이미 그 가격입니다. 지금 ${price(now)} USDT입니다.`,
  alertFar: (c, target, now) => `${c.emoji} <b>${title(c)}</b>\n\n지금 가격은 ${price(now)} USDT인데, ${price(target)} USDT는 많이 떨어져 있습니다. 이 가격이 맞나요?`,
  untraded: '\n\n지금은 AnomaPay에서 이 코인을 거래할 수 없습니다.',
  alertHit: (c, target, now, change) => `🔔 <b>${esc(coinLabel(c))}, ${price(target)} USDT에 닿았습니다</b>\n\n지금 ${price(now)} USDT, 알림을 건 뒤로 ${percent(change)}.\n\n아무것도 거래하지 않았습니다.`,
  blind: (coins, since) =>
    `⚠️ <b>가격을 볼 수 없는 코인이 있습니다</b>\n${cover(`${someOf(coins)}${coins.length > 3 ? ` 외 ${coins.length - 3}개` : ''}`)}\n\n${since}부터 가격이 들어오지 않습니다. 다시 들어올 때까지는 가격 알림도, 산 코인이 많이 내리거나 올랐다는 알림도 보내 드리지 못합니다. 들어오면 이어서 지켜봅니다.`,
  tooManyAlerts: '알림은 20개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.',

  when: (p) => {
    const at = `${pad(p.hour)}:${pad(p.minute)}`;
    return p.every === 'day' ? `매일 ${at}쯤` : p.every === 'week' ? `매주 ${DAYS_KO[p.weekday ?? 1]} ${at}쯤` : `매달 ${p.monthday ?? 1}일 ${at}쯤`;
  },
  plans: (lines) =>
    `🗓️ <b>예약 구매</b>\n\n${lines.length ? `${lines.join('\n')}\n\n지우려면 아래에서 누르세요.` : '아직 없습니다.'}\n\n<code>매일 9시 비앤비 5달러 사줘</code>, <code>매주 월요일 저녁 8시 테슬라 20달러</code>처럼 보내면 추가됩니다.\n\n저는 물어보기만 합니다. 살 때마다 승인이 필요합니다.`,
  planLine: (c, n, when) => `${c.emoji} ${esc(coinLabel(c))} ${USDT(n)}어치, ${when}`,
  planShort: (c, n, p) => `${onButton(c)} ${USDT(n)}, ${p.every === 'day' ? '매일' : p.every === 'week' ? DAYS_KO[p.weekday ?? 1] : `${p.monthday ?? 1}일`} ${pad(p.hour)}:${pad(p.minute)}`,
  planSet: (line, next, zone, note) =>
    `🗓️ <b>때가 되면 물어보겠습니다</b>\n\n${line}\n첫 번째: ${next}부터 한 시간 안${zone ? ` (${esc(zone)})` : ''}${note}\n\n살 때마다 승인이 필요합니다.\n\n👁️ 늘 같은 때에 같은 금액을 사면 한 사람이 사는 것임을 남이 알아챌 수 있습니다. 그래서 물어보는 시각을 매번 바꿉니다. 금액도 가끔 바꿔 보세요.`,
  countInUtc: '\n\n지갑을 한 번 열기 전까지는 UTC로 셉니다. 그 뒤로는 계신 곳의 시간으로 셉니다.',
  planDue: (c, n, when, px) =>
    `🗓️ <b>예약한 구매 시간입니다</b>\n${cover(`${c.emoji} ${title(c)} ${USDT(n)}어치${px === undefined ? '' : `, 지금 가격 ${price(px)} USDT`}`)}\n${when}\n\n승인하기 전에는 아무것도 사지 않습니다.`,
  planUntraded: (line) => `🗓️ <b>예약한 구매 시간인데 지금은 살 수 없습니다</b>\n${cover(line)}\n\n지금은 AnomaPay에서 이 코인을 거래할 수 없습니다. 다음 예약 때 다시 물어보겠습니다.`,
  planMissed: (line, when) => `🗓️ <b>예약한 구매를 놓쳤습니다</b>\n${cover(line)}\n\n아무것도 사지 않았습니다. ${when}에 물어봤어야 하는데 그러지 못했습니다. 다음 예약 때 다시 물어보겠습니다.`,
  planSkipped: '이번은 건너뜁니다. 다음 예약 때 다시 물어보겠습니다.',
  planGoing: '이 예약 구매는 이미 나갔습니다. 끝나면 여기로 알려 드립니다.',
  planDone: (when) => `이 예약 구매는 이미 했습니다: ${when}. 다음 예약 때 다시 물어보겠습니다.`,
  planStopped: '예약을 지웠습니다. 다시 묻지 않습니다.',
  tooManyPlans: '예약은 10개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.',

  limit: (n) => (n === null ? '제한 없음' : USDT(n)),
  settings: (r) =>
    `⚙️ <b>설정</b>\n\n한 번에 최대: ${r.trade}\n하루에 최대: ${r.day}\n코인이 내리면 알림: ${r.fall}\n코인이 오르면 알림: ${r.rise}\n코인과 금액 가리기: ${r.covered ? '켜짐' : '꺼짐'}\n\n한도를 넘는 주문은 받지 않습니다. 지갑에서 직접 살 때는 한 번 더 묻습니다.\n\n가리기: 제가 먼저 보내는 소식의 코인과 금액은 눌러야 보입니다. 잠긴 화면에서 남이 읽지 못하게 하려는 것입니다. 가격 알림은 가리지 않습니다.`,
  covered: '<i>잠긴 화면에서 남이 읽지 못하도록 코인과 금액을 가렸습니다. 누르면 보입니다. 설정에서 바꿀 수 있습니다.</i>',
  offWord: '꺼짐',
  ruleAsk: {
    maxPerTrade: '한 번에 최대 얼마까지 살 수 있게 할까요? (USDT)',
    maxPerDay: '하루에 최대 얼마까지 살 수 있게 할까요? (USDT)',
    stopLossPct: '산 값보다 얼마나 내리면 알려 드릴까요?',
    takeProfitPct: '산 값보다 얼마나 오르면 알려 드릴까요?',
  },
  ruleSet: '바꿨습니다.\n\n',

  forgetAsk:
    '<b>제가 아는 것을 모두 지울까요?</b>\n\n' +
    '• 텔레그램 ID, 언어, 시간대\n' +
    '• 계좌의 주소와 보기 전용 열쇠, 거래 목록\n' +
    '• 설정, 알림, 예약 구매, 주문, 가짜 돈\n\n' +
    '그다음부터는 잔고를 읽거나 미리 알려 드릴 수 없습니다.\n\n' +
    '돈은 계좌에 그대로 있고, 그 열쇠는 폰에 있습니다. 이 대화는 텔레그램에 보관되니, 지우려면 텔레그램에서 지우세요.',
  forgotten: (erased) =>
    (erased ? '<b>모두 지웠습니다</b>' : `<b>잊었지만, 아직 다 지우지는 못했습니다</b>\n\n${NOT_ERASED.ko}`) + '\n\n계좌와 돈은 지갑에 그대로 있습니다. 다시 지켜보게 하려면 지갑 설정에서 켜세요.',
  notWatching: (erased) =>
    `<b>이제 이 계좌를 지켜보지 않습니다</b>\n\n보기 전용 열쇠를 지웠습니다. 그래서 잔고를 읽거나 미리 알려 드릴 수 없습니다.${erased ? '' : ` ${NOT_ERASED.ko}`}\n\n이 열쇠는 바꿀 수 없습니다. 누가 전에 베껴 갔을 것 같으면 지갑 설정에서 새 계좌를 만들고 돈을 옮기세요. 저를 다시 켜는 것도 거기서 할 수 있습니다.`,

  profile: {
    short: '내 주소를 남기지 않는 BNB Chain 거래 봇. 기록에는 거래만 남고, 누가 했는지는 남지 않습니다. 비공식, 오픈소스.',
    about:
      '거래는 보여도, 누군지는 안 보입니다.\n\n' +
      '• AnomaPay 안에서 사고팔아서 공개 기록에 누가 했는지 남지 않습니다\n' +
      '• 돈을 움직이는 열쇠는 폰에만 있습니다. 봇은 볼 수만 있습니다\n' +
      '• 가격 알림, 예약 구매, 산 코인이 많이 내리거나 오를 때 먼저 말을 겁니다\n' +
      '• 가짜 돈으로 전부 해 볼 수 있습니다\n\n' +
      '비공식 오픈소스 프로젝트이며, Anoma, AnomaPay, Binance가 만든 것이 아닙니다.',
    commands: { start: '메뉴', buy: '구매', sell: '판매', balance: '내가 가진 것', stranger: '남이 보는 것', alerts: '가격 알림', plans: '예약 구매', settings: '한도와 그 밖의 설정', practice: '가짜 돈으로 연습', language: '한국어 / English', help: '쓸 수 있는 말', forget: '봇이 아는 내 정보 지우기' },
    menuButton: '지갑',
  },
};

export const WORDS: Record<Lang, Words> = { en, ko };
