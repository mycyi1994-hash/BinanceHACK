// Everything the bot says, in both languages. Texts use Telegram's HTML; anything that comes from
// a person or from outside goes through `esc` first. `ko` must have every text `en` has: the
// compiler checks it.
import type { Coin } from '../core/coins.js';
import { coinLabel, quantity } from '../core/coins.js';
import { cash, held, percent, price } from '../core/format.js';
import { esc } from '../core/html.js';
import { GOOD_COMPANY, type Level, stepsIn } from '../core/hiding.js';
import type { Lang } from '../core/lang.js';
import type { PlanTime } from '../core/schedule.js';
import { type Link, type Verdict, sideOf } from '../core/trail.js';

/** What stands where a stranger would look for a name. */
export const BAR = '██████████';

const USDT = (n: number) => `${cash(n)} USDT`;
const title = (c: Coin) => esc(c.shelf === 'stock' ? `${c.name} (${c.symbol})` : c.short === c.name ? c.short : `${c.name} (${c.short})`);
const some = (n: number, c: Coin) => esc(quantity(n, c));
/** The first three of them by name. How many more there are is said behind it. */
const someOf = (coins: Coin[]) => coins.slice(0, 3).map((c) => esc(coinLabel(c))).join(', ');
/** What somebody has: never rounded up, or typing the number that is shown would be too much. */
const have = (n: number) => `${held.cash(n)} USDT`;
/** Hidden records of others, said in what people do. */
const stepsEn = (records: number) => `about ${stepsIn(records) > 1 ? `${stepsIn(records)} deposits, payments and trades` : 'one deposit, payment or trade'}`;
const stepsKo = (records: number) => `입금, 송금, 거래를 합쳐 ${Math.max(1, stepsIn(records))}건쯤`;
/** The time between two steps, in words. */
const gapEn = (minutes: number) => {
  const [n, unit] = minutes < 90 ? [Math.max(1, minutes), 'minute'] : minutes < 2880 ? [Math.round(minutes / 60), 'hour'] : [Math.round(minutes / 1440), 'day'];
  return `${n} ${unit}${n > 1 ? 's' : ''}`;
};
const gapKo = (minutes: number) => (minutes < 90 ? `${Math.max(1, minutes)}분` : minutes < 2880 ? `${Math.round(minutes / 60)}시간` : `${Math.round(minutes / 1440)}일`);
const pad = (n: number) => String(n).padStart(2, '0');
/** A sentence may begin with "a coin that is not on the list". */
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
/** What was taken out of the memory still lies on a disk that takes no changes. */
const NOT_ERASED: Record<Lang, string> = {
  en: 'My disk does not take the change at the moment, so an older copy still lies there. I try again every minute until it is gone.',
  ko: '지금 제 디스크에 쓸 수가 없어서 예전 사본이 아직 남아 있습니다. 지워질 때까지 1분마다 다시 해 보겠습니다.',
};

const DAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DAYS_KO = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
const ordinal = (n: number) => `${n}${n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th'}`;

export function dateText(at: number, zone: string, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'ko' ? 'ko-KR' : 'en-US', { timeZone: zone, month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(at);
}

export interface RecordLine {
  paid: string;
  got: string;
}

const en = {
  // ---------- buttons ----------
  // Words only. The one picture on a button is that of a coin, or the 🧪 of practice.
  b: {
    tryIt: '🧪 Try it with pretend money',
    openReal: 'Open a real account',
    otherLang: '한국어',
    buy: 'Buy', sell: 'Sell', balance: 'Balance', eye: 'Stranger view', alerts: 'Price alerts', plans: 'Scheduled buys',
    add: 'Add money', out: 'Send out', limits: 'My limits', help: 'Help', wallet: 'Open my wallet', menu: '← Menu', back: '← Back',
    practiceOn: '🧪 Practice', practiceOff: 'Leave practice', topUp: '+100 pretend USDT',
    approve: 'Approve', approveOnPhone: 'Approve on my phone', cancel: 'Cancel', again: 'Try again',
    words: 'Write down my 24 words', moveIn: 'Move it into my hidden account', openDeposit: 'Open the deposit screen', openSend: 'Open the send screen',
    eyeOnPhone: 'Open it in my wallet', search: 'Look for my address in my last trade', publicRecord: 'Open the public record',
    sellAll: 'Sell all', sellHalf: 'Sell half', keep: 'Keep it', skip: 'Skip this time', onceMore: 'Buy once more', stopPlan: 'Stop this plan',
    alertMe: 'Alert me instead', newAlert: '+ New alert', newPlan: '+ New scheduled buy',
    memes: 'Memecoins', stocks: 'Stocks', coins: 'Coins', all: 'All', most: 'Most', tradeList: 'What can I trade?',
    perTrade: 'Per buy', perDay: 'Per day', fall: 'When it falls', rise: 'When it rises', noLimit: 'No limit', off: 'Off',
    waitCrowd: 'Tell me when it is a better moment', keepSome: 'Keep a little back', forget: 'Delete everything', yes: 'Yes, that is right', no: 'No',
    claudeNow: 'Ask Claude', claudeNo: 'No, thanks', claudeOn: 'Let Claude help', claudeOff: 'Stop asking Claude',
  },
  practiceTag: '🧪 <i>Practice</i>\n\n',

  // ---------- first contact ----------
  start: (practiceOnly: boolean) =>
    '<b>Everyone sees the trade. Not who made it.</b>\n\n' +
    'Ordinary trading bots leave your wallet address on every trade, for anyone to look up and copy. Here you trade inside AnomaPay on BNB Chain: the public record shows what was traded, how much and when, never who did it.\n\n' +
    'Memecoins, stocks like Tesla and NVIDIA, BNB, ETH and gold. I watch prices and speak first, but only your phone can move your money.' +
    (practiceOnly ? '\n\n<i>This copy of the bot runs in practice mode only.</i>' : ''),
  noAccount: 'You have no account here yet. Open a real one, or try it with pretend money first.',
  practiceOn: (money: number) =>
    '🧪 <b>Practice is on</b>\n\n' +
    `You have ${held.cash(money)} pretend USDT. Prices are real, the money is not, and nothing goes on the chain.\n\n` +
    'Tap a coin to buy it, or type <code>buy 10 PEPE</code>.',
  practiceToppedUp: (money: number) => `You now have ${held.cash(money)} pretend USDT.`,
  practiceOff: 'Practice is off. Your practice money stays where it is: send <code>practice</code> to go back.',
  accountOpen:
    '✅ <b>Step 1 of 3 done: your account is open</b>\n\n' +
    'The key that moves money is on this phone and nowhere else. I hold see-only keys. They show me everything that happens in this account, so I can warn you in time, but I can never spend it.\n\n' +
    '<b>Step 2.</b> Write down your 24 words, then put in a little USDT.',
  accountHere:
    '✅ <b>I look after this account from now on</b>\n\n' +
    'It is the one that is open on your phone. I hold see-only keys. They show me everything that happens in it, so I can warn you in time, but I can never spend it.\n\n' +
    'If this was not you, somebody else is using your Telegram: look at the list of devices in Telegram’s settings.',
  accountChanged:
    '🔄 <b>I look after another account now</b>\n\n' +
    'It is the one that was just chosen on your phone. It has a deposit address of its own. The old account and its money are still there: its 24 words open it.\n\n' +
    'If this was not you, somebody else is using your Telegram: look at the list of devices in Telegram’s settings.',
  languageSet: 'English from now on.',

  // ---------- menu and help ----------
  menu: '<b>What would you like to do?</b>\n\nTap a button, or just type:\n<code>buy 10 PEPE</code>\n<code>sell half PEPE</code>\n<code>alert BNB above 1000</code>\n<code>buy 5 BNB every day at 9</code>',
  help:
    '<b>What you can type</b>\n\n' +
    '<code>buy 10 PEPE</code>: spend 10 USDT on PEPE\n' +
    '<code>sell all PEPE</code>, <code>sell half</code>, <code>sell 30%</code>\n' +
    '<code>balance</code>: what you have and how it is doing\n' +
    '<code>stranger</code>: how you look from outside\n' +
    '<code>alert BNB above 1000</code>, <code>alert PEPE -10%</code>\n' +
    '<code>buy 5 BNB every day at 9</code>\n' +
    '<code>deposit</code>, <code>withdraw</code>, <code>limits</code>, <code>coins</code>, <code>practice</code>\n\n' +
    '<b>Who can do what</b>\n' +
    'I can look and ask. I cannot trade: every order waits until you approve it on your phone. Telegram keeps chats with bots on its servers, so it could read this one.\n\n' +
    '<i>AnomaEASY is an independent, open-source project. It is not made by Anoma, AnomaPay, Binance or Telegram, and it takes no fee of its own.</i>',
  unclear: 'I did not understand that.\n\nTry <code>buy 10 PEPE</code>, <code>sell all PEPE</code> or <code>balance</code>.',
  noToken: (word?: string) => `${word ? `“${esc(word)}” is not` : 'That is not'} on AnomaPay’s list, so it cannot be traded there.`,
  notTradable: (word: string) => `${esc(word)} can be held and sent inside AnomaPay, but not traded there right now.`,
  cashToken: 'USDT is the money you trade with. Which coin would you like to buy or sell?',
  noAmount: 'How much? For example <code>buy 10 PEPE</code> spends 10 USDT, and <code>alert PEPE -10%</code> waits for a 10% fall.',
  oneAtATime: 'One order at a time, please: one coin, bought with USDT or sold for USDT.\n\nFor example <code>sell all PEPE</code>, and when that is done <code>buy 20 Tesla</code>.',
  onlyUsdt: 'I count in USDT. One USDT is about one dollar, so <code>buy 10 PEPE</code> spends about 10 dollars.',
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
  oddWords: (odd: string[]) => `\n\nWhat I do not know: ${odd.slice(0, 5).map((x) => `“${esc(x.slice(0, 30))}”`).join(', ')}`,
  readByClaude: '\n\n<i>I could not read your sentence, so Claude read it for me.</i>',
  claudeToo: '\n\n<i>I asked Claude as well. That did not help.</i>',
  claudeAsk: '\n\nMay I ask Claude, an AI made by Anthropic, when I cannot read a sentence? Only that sentence goes there, exactly as you typed it, without your name or account. You can change this under Help.',
  claudeOn: (again: boolean) => `From now on I ask Claude when I cannot read a sentence.${again ? ' Please type yours again.' : ''}`,
  claudeOff: 'All right. Nothing you type goes to Claude.',
  helpClaude: (on: boolean): string =>
    on
      ? '\n\nA sentence I cannot read goes to Claude, an AI made by Anthropic, which tells me what it means. Only that sentence is sent, exactly as you typed it. I add neither your name nor your account, so leave them out of it too. What looks like secret words, a key or an address never goes there.'
      : '\n\nIf you allow it, a sentence I cannot read goes to Claude, an AI made by Anthropic, which tells me what it means. Only that sentence is sent, exactly as you typed it, without your name or account.',
  nothingOpen: 'No order is waiting, so nothing will be traded.\n\nPrice alerts and scheduled buys can be stopped in their lists.',
  tooLate: 'It is already on its way and cannot be stopped. I will tell you here when it is done.',
  thanks: 'You are welcome.',
  secret: (what: 'words' | 'key', deleted: boolean, several: boolean) =>
    `🔒 <b>That looked like ${what === 'words' ? 'the secret words of an account' : 'the secret key of an account'}. ${deleted ? 'I deleted your message' : 'Please delete your message'}${several ? 's' : ''}${deleted ? '' : ' now'}</b>\n\n` +
    `I kept nothing of it. But chats with bots pass through Telegram’s servers, so it may no longer be secret. If it belongs to your account, open a new one in the wallet’s settings. Then open the old one again, press Send and choose “My other account on this phone”.${what === 'key' ? ' If it was only the number of a transaction, all is well.' : ''}\n\n` +
    'Type it nowhere but in the wallet itself. I will never ask for it.',
  maybeWords:
    'I did not understand that. Try <code>buy 10 PEPE</code> or <code>balance</code>.\n\n' +
    'If these were secret words of an account, delete your message now and type them only in the wallet itself. I passed nothing on.',
  oldButton: 'That button no longer works.',
  tooFast: 'That was a lot at once. Please try again in a few seconds.',
  onlyText: 'I can only read text. Type for example <code>buy 10 PEPE</code>, or tap Menu.',
  yourId: (id: number) => `Your Telegram number is <code>${id}</code>. Whoever runs this bot can put it into OPERATOR_CHAT_ID to be told when something breaks.`,

  // ---------- choosing ----------
  list: (memes: string, stocks: string, coins: string) =>
    `<b>What you can trade</b>\n\n<b>Memecoins</b>\n${memes}\n\n<b>Binance stock tokens</b>\n${stocks}\n\n<b>Coins</b>\n${coins}\n\nEverything is paid in USDT on BNB Chain.`,
  pickCoin: (n: number | undefined) => `<b>What would you like to buy${n === undefined ? '' : ` for ${USDT(n)}`}?</b>`,
  pickAlertCoin: '🔔 <b>Which coin should I watch?</b>',
  pickAlertLine: (c: Coin, px: number) => `${c.emoji} <b>${title(c)}</b>\nPrice now ${price(px)} USDT\n\nHow far must it move before I tell you? Tap one, or type a price or a percentage.`,
  pickPlanCoin: '🗓️ <b>What would you like to buy regularly?</b>',
  pickPlanAmount: (c: Coin) => `${c.emoji} <b>${title(c)}</b>\n\nHow much each time? Tap an amount, or type your own.`,
  pickPlanEvery: (c: Coin, n: number) => `${c.emoji} <b>${USDT(n)} of ${title(c)}</b>\n\nHow often should I ask? For another time, type for example <code>buy ${cash(n)} ${esc(c.short)} every Friday at 21:30</code>.`,
  pickAmount: (c: Coin, px: number | undefined, money: number) =>
    `${c.emoji} <b>${title(c)}</b>\n${px === undefined ? '' : `Price now ${price(px)} USDT\n`}You have ${have(money)}\n\nHow much would you like to spend? Tap an amount, or type your own. Round ones are common, so they stand out less.`,
  dayUsedUp: (c: Coin, limit: number, spent: number) => `${c.emoji} <b>${title(c)}</b>\n\nYou set a limit of ${USDT(limit)} per day and have spent ${USDT(spent)} today. You can buy again tomorrow, or change the limit.`,
  pickSell: (share: number | undefined) => `<b>What would you like to sell${share === undefined ? '' : share >= 1 ? ' all of' : ` ${Number((share * 100).toFixed(1))}% of`}?</b>`,
  nothingToSell: 'You have nothing to sell yet.',
  noneTraded: 'What you have cannot be sold through me right now: it is not on my list of the coins that AnomaPay trades. It stays in your account. Your wallet has the newest list.',
  pickShare: (c: Coin, held: number, value: number | undefined) =>
    `${c.emoji} <b>${title(c)}</b>\nYou have ${some(held, c)}${value === undefined ? '' : `, worth ${USDT(value)}`}\n\nHow much would you like to sell? Tap one, or type for example 30%. I round it, because an exact half, or all of it, can be matched with what you bought.`,
  notHeld: (c: Coin) => `You have no ${title(c)}.`,

  // ---------- orders ----------
  buyCard: (c: Coin, spend: number, expected: number, px: number, onPhone: boolean) =>
    `<b>Buy ${title(c)} with ${USDT(spend)}</b>\n\n${c.emoji} about ${some(expected, c)}\nPrice ${price(px)} USDT\n\nNothing is bought until you approve${onPhone ? ' on your phone' : ''}. You have 3 minutes, and the price is looked up again at that moment.`,
  sellCard: (c: Coin, units: number, share: number, expected: number, change: number | undefined, onPhone: boolean) =>
    `<b>Sell ${some(units, c)}</b>${share >= 1 ? ' (all of it)' : ` (${Math.round(share * 100)}% of it, rounded)`}\n\n💵 about ${USDT(expected)}${change === undefined ? '' : `\nThat is ${percent(change)} against what you paid`}\n\nNothing is sold until you approve${onPhone ? ' on your phone' : ''}. You have 3 minutes, and the price is looked up again at that moment.`,
  paused: 'AnomaPay has switched BNB Chain off for now. Your money is where it was. Please try again later.',
  noPrice: (c: Coin, since?: string) => (since ? `I have had no price for ${title(c)} since ${since}. Please try again later.` : `I could not get a price for ${title(c)} just now. Please try again in a moment.`),
  tooLittle: (money: number, want: number) => `You have ${have(money)} to spend, and this order needs ${USDT(want)}.`,
  overTrade: (limit: number, want: number) => `You set a limit of ${USDT(limit)} per buy, and this one is ${USDT(want)}.`,
  overDay: (limit: number, spent: number, total: number) => `You set a limit of ${USDT(limit)} per day. You have spent ${USDT(spent)} today, and this buy would make it ${USDT(total)}.`,
  noOrder: ' No order was made.',
  orderGone: 'I cannot find that order.',
  orderClosed: 'That order is already closed.',
  orderExpired: 'The 3 minutes are over and the price may have moved. Try again to get a new one.',
  orderChanged: 'Your balance or your limits changed after I showed this order, so it was not made.',
  approveOnPhone: 'Real orders are approved on your phone: press the button under the order.',
  cancelled: 'Cancelled. Nothing was traded.',
  cancelledRest: 'Cancelled. What you approved before that is already on its way, though, and cannot be stopped. I will tell you here when it is done.',
  sent: (c: Coin, side: 'buy' | 'sell') =>
    `📨 <b>Your order to ${side} ${title(c)} is on its way</b>\n\nAnomaPay is making the proof that hides who traded. That takes about a minute.\n\nYou can close the phone screen. I will tell you here when it is done.`,
  unknownOutcome: (c: Coin, arrived: boolean) =>
    arrived
      ? `⏳ <b>AnomaPay took your ${title(c)} order, but I cannot see how it ended yet</b>\n\nPlease do not order it again now, or it may happen twice. I will tell you here as soon as it shows on the chain.`
      : `⏳ <b>The line broke while your ${title(c)} order was being handed to AnomaPay</b>\n\nIt may have arrived or not. Please do not order it again now, or it may happen twice. I am watching the chain and will tell you here how it turned out.`,
  failed: (reason: string) => `⚠️ <b>The order did not go through</b>\n\n${esc(reason)}\n\nYour balance shows what you really have. It is read from the chain.`,
  step: {
    buying: (c: Coin) => `Buying ${title(c)}`,
    selling: (c: Coin) => `Selling ${title(c)}`,
    sending: (what: string) => `Sending ${esc(what)}`,
    adding: (what: string) => `Moving ${esc(what)} into your hidden account`,
  },
  lost: (step: string, minutes: number) =>
    `⚠️ <b>${step}: nothing of it on the chain after ${minutes} minutes</b>\n\nI treat it as not done and have stopped waiting. Your balance shows what you really have. It is read from the chain.`,
  bought: (c: Coin, got: number, paid: number) => `✅ <b>You bought ${some(got, c)}</b> for ${USDT(paid)}`,
  sold: (c: Coin, units: number, got: number) => `✅ <b>You sold ${some(units, c)}</b> for ${USDT(got)}`,
  cashLeft: (money: number) => `\nYou have ${have(money)} left`,
  soonInBalance: '\nYour balance follows as soon as the chain shows it, usually within a minute.',
  elsewhere: (side: 'buy' | 'sell') =>
    `${side === 'buy' ? ', fee included' : '. The fee is part of what you gave'}.\n\nThis was done with your account but not through me, for example on another device.`,
  record: (r: RecordLine, practice: boolean, first: boolean) =>
    `\n\n👁️ ${practice ? 'In a real trade, the public record would show this, and the time' : 'The public record shows this, and the time'}:\n<blockquote>Paid  ${esc(r.paid)}\nGot  ${esc(r.got)}\nTrader  ${BAR}</blockquote>` +
    (first ? '\nWith an ordinary trading bot, your wallet address would stand where the black bar is.' : ''),
  /** Above the button that opens the record. */
  recordNote: '\n\n<i>If you open the public record, BscScan sees your internet address.</i>',
  swapped: (paid: string, got: string) => `🔁 <b>${cap(esc(paid))} became ${esc(got)}</b>\n\nThis was done with your account but not through me, for example on another device.`,

  // ---------- money in and out ----------
  arrived: (n: number, total: number, first: boolean) =>
    `💵 <b>${USDT(n)} is in your hidden account</b>\n\nYou can use ${have(total)}.` +
    (first ? '\n\n<b>Step 3 of 3.</b> Make a first small trade, for example <code>buy 5 PEPE</code>. Best in a few hours.' : '') +
    '\n\n👁️ A stranger can see that this money came in. Your trades do not carry your address, but right after this one they are easy to connect with it. Later, when others have used AnomaPay too, it is harder.',
  arrivedCoin: (what: string, known: 'price' | 'name' | 'nothing') =>
    `📥 <b>${cap(esc(what))} came into your hidden account</b>\n\n` +
    { price: 'To tell you about gain and loss, I count it as bought at the price of this moment.', name: 'I could not get a price for it just now, so I cannot tell you about gain and loss.', nothing: 'I cannot say what it is called, how much it is or what it is worth. If you do not know where it came from, leave it alone.' }[known],
  sentOut: (what: string, open: boolean) =>
    `✅ <b>${cap(esc(what))} has been sent</b>\n\n👁️ ${open ? 'A stranger can see the amount and the address it went to. No record says that it came from you, but an amount that fits a deposit or a sale of yours can tell.' : 'A stranger cannot see who paid whom.'}`,
  leftUnasked: (what: string) =>
    `⚠️ <b>${cap(esc(what))} left your hidden account</b>\n\nYour phone did not tell me about it. If you sent it yourself, all is well. If not, somebody else has your 24 words. Open a new account in the wallet’s settings at once, then open this one again, press Send, choose “My other account on this phone” and move the rest.`,
  waiting: (n: number) =>
    `📥 <b>${USDT(n)} has arrived at your deposit address</b>\n\nIt is still at an ordinary address that everyone can see. One tap moves it into your hidden account. Only your phone can sign that.`,
  deposit:
    '➕ <b>Add money</b>\n\n' +
    '1. Open the deposit screen. Your deposit address stands there and only there. I never write it here, so nobody can slip you another one.\n' +
    '2. Send USDT to it on <b>BNB Chain (BEP20)</b>, from an exchange or any wallet.\n' +
    '3. I tell you here when it arrives. One tap on your phone then moves it into the hidden account.\n\n' +
    'The address is an ordinary one, so a stranger can see what arrives there and that it goes on into AnomaPay. The trades you make after that do not carry an address of yours.',
  depositPractice: 'In practice you get pretend money instead of making a deposit. In a real account, the deposit screen would open here.',
  withdraw:
    '📤 <b>Send money out</b>\n\nThis happens on your phone, because only your phone can sign.\n\n' +
    '• To an ordinary address (0x…), a stranger can see the amount and that address.\n' +
    '• To another AnomaPay account, a stranger cannot see who paid whom.\n\n' +
    'Tip: do not send it back to the wallet you paid in from. That ties the two ends together.',
  withdrawPractice: '📤 <b>Send money out</b>\n\nSending happens on the phone screen. With pretend money nothing leaves, but you can see what a stranger would see: the amount and the address if you send to an ordinary address, and nothing about you if you send to another AnomaPay account.',

  // ---------- balance ----------
  balanceUnread: 'I have not been able to read your balance yet. Please try again in a moment.',
  balance: (total: number, lines: string[], unpriced: boolean, ageMinutes: number | undefined) =>
    `💰 <b>${USDT(total)}</b>${unpriced ? '\n<i>without the coins that have no price right now</i>' : ''}\n\n${lines.join('\n')}\n\n👁️ A stranger sees: ${BAR}${ageMinutes ? `\n\n<i>Read ${ageMinutes} minutes ago</i>` : ''}`,
  cashLine: (money: number) => `💵 Cash: ${have(money)}`,
  holding: (c: Coin, units: number, value: number | undefined, change: number | undefined) =>
    `${c.emoji} ${esc(coinLabel(c))}: ${value === undefined ? `${held.amount(units)} ${esc(c.short)} (no price right now)` : `${USDT(value)}${change === undefined ? '' : `, ${percent(change)}`}`}`,
  nameless: (c: Coin) => `${c.emoji} ${c.short}: not on my list of coins, so I cannot say how much it is`,

  // ---------- the stranger's view ----------
  eye: {
    head: `👁️ <b>You, as a stranger sees you</b>\n\nBalance  ${BAR}\nCoins  ${BAR}\nName  ${BAR}`,
    canFind: '\n\n<b>What a stranger can find</b>',
    nothing: '\n\nThere is nothing about you on the chain yet.',
    in: (when: string, what: string) => `\n• ${when}: an address put in ${esc(what)}`,
    out: (when: string, what: string) => `\n• ${when}: an address was paid ${esc(what)}`,
    trade: (when: string, r: RecordLine) => `\n• ${when}: someone swapped ${esc(r.paid)} for ${esc(r.got)}`,
    atAddress: (n: number) => `\n• right now: ${USDT(n)} at your deposit address`,
    left: (n: number) => `\n… and ${n} more. The wallet shows them all.`,
    practice: '\n\nPractice never reaches the chain, so there is nothing to find. <b>If this were real money, put in a week ago, a stranger could find:</b>',
    ask: {
      trade: 'Could a stranger tie your last trade to you?',
      payment: 'Could a stranger tie your last payment to your deposit?',
      now: 'If you traded right now, could a stranger tie it to you?',
    } as Record<Verdict['about'], string>,
    level: { easy: 'Easily.', possible: 'With some luck.', hard: 'Hardly, going by time and amount.' } as Record<Level, string>,
    /** What ties a step to an earlier one, short enough to stand in brackets behind it. */
    clue: ({ earlier, tie }: Link): string => {
      const what = earlier.kind === 'in' ? 'came in' : sideOf(earlier) === 'buy' ? 'was bought' : 'the sale brought';
      switch (tie.clue) {
        case 'number': return tie.part === 'rest' ? `all that was left ${earlier.kind === 'in' ? 'of what came in' : 'after an earlier trade'}` : `${{ 1: 'as much as', 0.75: 'three quarters of what', 0.5: 'half of what', 0.25: 'a quarter of what' }[tie.part!]} ${what}`;
        case 'size': return `about as much as ${what}`;
        case 'coin': return 'the same coin as in an earlier trade';
        default: return `${gapEn(tie.minutes)} after ${{ in: 'the deposit', trade: 'another trade', out: 'a payment' }[earlier.kind]}${tie.clue === 'alone' ? ', almost nobody in between' : ''}`;
      }
    },
    /** `roughly`: the number of others is a guess from what is usual, not a count. */
    why: ({ about, way: [first, ...rest] }: Verdict, roughly = false): string => {
      if (!first) return 'I have not seen money come in, so I cannot compare.';
      const { earlier, later, tie } = first;
      const then = about !== 'now';
      const gap = gapEn(tie.minutes);
      const added = `${roughly ? 'about' : 'at least'} ${tie.others} hidden records`;
      if (tie.clue === 'crowd') return `Other people added ${added} ${then ? 'in between' : 'since the money went in'}, ${stepsEn(tie.others!)}. Only those that could be mistaken for yours hide you.`;
      // Money that was paid out names an address, and leads back from there.
      if (earlier.kind === 'trade' && later.kind === 'out' && about === 'trade') return tie.clue === 'number' || tie.clue === 'size' ? 'What it brought was paid out to an address afterwards.' : `${gap} later money was paid out to an address.`;
      if (rest.length || earlier.kind !== 'in') return `It ${then ? 'was' : 'would be'} ${en.eye.clue(first)}, and that ${earlier.kind === 'in' ? 'deposit' : earlier.kind === 'out' ? 'payment' : sideOf(earlier) === 'buy' ? 'purchase' : 'sale'} ${rest.every((l) => l.tie.level === 'easy') ? 'is easy to tie to you' : 'could be tied to you with some luck'}.`;
      switch (tie.clue) {
        case 'number': return `It ${then ? 'took' : 'would take'} ${en.eye.clue(first)}. A number like that can be found again, however long you wait.`;
        case 'soon': return then ? `It came only ${gap} after the money went in.` : `The money went in only ${gap} ago.`;
        case 'alone': return then ? `It came ${gap} after the money went in, and as far as I can count, almost nobody else used AnomaPay in between.` : `The money went in ${gap} ago, and as far as I can count, almost nobody else has used AnomaPay since.`;
        case 'few': return tie.others === undefined ? `How many others ${then ? 'were active in between' : 'have been active since the money went in'} is not known right now.` : `Other people added ${added} ${then ? 'in between' : 'since the money went in'}, ${stepsEn(tie.others)}. That is not many.`;
        default: return `It ${then ? 'was' : 'would be'} ${en.eye.clue(first)}, and that is a hint.`;
      }
    },
    more: (n: number): string => (n === 1 ? 'One other trade is easy to tie to you.' : `${n} other trades are easy to tie to you.`),
    /** The same, said of a step before it is made. */
    ahead: { easy: 'A stranger could easily tie this to you.', possible: 'With some luck, a stranger could tie this to you.', hard: 'Hard for a stranger to tie this to you.' } as Record<Level, string>,
    unreal: 'If this were real money:',
    better: '\n\nTo hide better: wait a while after a deposit, trade round amounts, never sell or send all you have or just half of it, and never send money back to the wallet it came from.',
    rule: '\n\n<i>This is a rule of thumb, not a proof. It counts records, not people: one busy person can leave many.</i>',
  },
  /** Is the person's own address in the public record of their last trade? */
  search: {
    head: '🔎 <b>Your address in your last trade</b>\n\n',
    result: (found: boolean): string =>
      (found
        ? 'It is there. I read the public record of that trade, and your deposit address stands in it.'
        : 'It is not there. I read the whole public record of that trade and searched it for your deposit address.') +
      '\n\nFor this I asked a public server. It learned that somebody looked at this trade, not who. If you open the record yourself, BscScan sees your internet address.',
    silent: 'No public server has answered. Please try again in a moment.',
  },
  waitCrowdSet: (day?: number) =>
    `🔔 I will tell you once enough other people have used AnomaPay since your money went in.${day === undefined ? '' : ` In the last 24 hours they added ${day} hidden records, and I wait for ${GOOD_COMPANY}, so this can take a while.`} Then I wait up to half a day more, so that nobody can work out when I told you.`,
  goodMoment: (others: number) => `👁️ <b>From here on, a trade is harder to connect with you</b>\n\nSince your money went in, other people have added at least ${others} hidden records to AnomaPay, ${stepsEn(others)}. There is no hurry: the longer you wait, the more there will be.`,

  /** They wait for a better moment, and for a day nobody could say how many others there are. */
  noCount: (since: string) =>
    `👁️ <b>I cannot tell you when it is a better moment</b>\n\nI go by how many hidden records other people add, and since ${since} no public server has told me. I keep asking, and will tell you once I know.\n\nIf you do not want to wait for that: the more time between your deposit and a trade, the better. A day is much better than an hour.`,

  // ---------- the bot speaks first ----------
  late: (when: string) => `<i>That was on ${when}. I could not tell you sooner.</i>`,
  stop: (c: Coin, change: number, cost: number, value: number, line: number) =>
    `📉 <b>${title(c)} is down ${percent(change).slice(1)} since you bought it</b>\n\nYou paid ${USDT(cost)}, now it is worth ${USDT(value)}. Your line is −${line}%.\n\nSell? Nothing is sold until you approve.`,
  profit: (c: Coin, change: number, cost: number, value: number, line: number) =>
    `📈 <b>${title(c)} is up ${percent(change).slice(1)} since you bought it</b>\n\nYou paid ${USDT(cost)}, now it is worth ${USDT(value)}. Your line is +${line}%.\n\nTake the profit? Nothing is sold until you approve.`,
  kept: (c: Coin) => `${title(c)} stays. I will stay quiet about this line until the price has come halfway back, or you buy more.`,

  alerts: (lines: string[]) =>
    `🔔 <b>Price alerts</b>\n\n${lines.length ? `${lines.join('\n')}\n\nTap a number to delete it.` : 'None yet.'}\n\nTo add one, type <code>alert BNB above 1000</code> or <code>alert PEPE -10%</code>.`,
  alertLine: (c: Coin, when: 'above' | 'below', px: number) => `${c.emoji} ${esc(coinLabel(c))} ${when} ${price(px)} USDT`,
  alertSet: (line: string, now: number, change: number) => `🔔 I will tell you when it happens:\n${line}\n\nNow ${price(now)} USDT, so that is ${percent(change)} away.`,
  alertPassed: (c: Coin, now: number) => `${title(c)} is already there: ${price(now)} USDT.`,
  alertFar: (c: Coin, target: number, now: number) => `${c.emoji} <b>${title(c)}</b>\n\n${price(target)} USDT is far away from the price now, ${price(now)} USDT. Is that the price you mean?`,
  /** Below a message that would otherwise have buttons to trade this coin. */
  untraded: '\n\nAnomaPay does not trade this coin at the moment.',
  alertHit: (c: Coin, target: number, now: number, change: number) => `🔔 <b>${title(c)} reached ${price(target)} USDT</b>\n\nNow ${price(now)} USDT, ${percent(change)} since you set this alert.\n\nNothing was traded.`,
  /** A price stays away, so nobody watches what they asked for. */
  blind: (coins: Coin[], since: string) =>
    `⚠️ <b>I have had no price for ${someOf(coins)}${coins.length > 3 ? ` and ${coins.length - 3} more` : ''} since ${since}</b>\n\nUntil it is back, I cannot tell you when an alert, a stop line or a profit line is reached. After that I go on watching by myself.`,
  tooManyAlerts: 'I keep up to 20 alerts. Please delete one first.',

  when: (p: PlanTime) => {
    const at = `${pad(p.hour)}:${pad(p.minute)}`;
    return p.every === 'day' ? `every day around ${at}` : p.every === 'week' ? `every ${DAYS_EN[p.weekday ?? 1]} around ${at}` : `every month on the ${ordinal(p.monthday ?? 1)} around ${at}`;
  },
  plans: (lines: string[]) =>
    `🗓️ <b>Scheduled buys</b>\n\n${lines.length ? `${lines.join('\n')}\n\nTap a number to stop it.` : 'None yet.'}\n\nTo add one, type <code>buy 5 BNB every day at 9</code> or <code>buy 20 Tesla every Monday at 8pm</code>.\n\nI only ask. Every buy still needs your approval.`,
  planLine: (c: Coin, n: number, when: string) => `${c.emoji} ${USDT(n)} of ${esc(coinLabel(c))}, ${when}`,
  planSet: (line: string, next: string, zone: string) => `🗓️ I will ask you, and only ask:\n${line}\n\nFirst time: ${next} (${esc(zone)}), or up to an hour later. Every buy still needs your approval.\n\n👁️ The same amount at the same time, again and again, can be recognised as one person’s. So I ask at another minute each time. Change the amount now and then, too.`,
  planDue: (c: Coin, n: number, when: string, px: number | undefined) =>
    `🗓️ <b>Time for your scheduled buy</b>\n\n${c.emoji} ${USDT(n)} of ${title(c)}, ${when}${px === undefined ? '' : `\nPrice now ${price(px)} USDT`}\n\nNothing is bought until you approve.`,
  planUntraded: (line: string) => `🗓️ <b>Time for your scheduled buy, but it is not possible right now</b>\n\n${line}\n\nAnomaPay does not trade this coin at the moment. I will ask again next time.`,
  planMissed: (line: string, when: string) => `🗓️ <b>A scheduled buy was missed</b>\n\n${line}\n\nI could not ask you on ${when}. I will ask again next time.`,
  planSkipped: 'Skipped. I will ask again next time.',
  planGoing: 'This scheduled buy is already on its way. I will tell you here when it is done.',
  planDone: (when: string) => `This scheduled buy is already done: ${when}. I will ask again next time.`,
  planStopped: 'Stopped. I will not ask for this one again.',
  tooManyPlans: 'I keep up to 10 scheduled buys. Please stop one first.',

  // ---------- limits ----------
  limit: (n: number | null) => (n === null ? 'no limit' : USDT(n)),
  rules: (r: { trade: string; day: string; fall: string; rise: string }) =>
    `⚙️ <b>My limits</b>\n\nMost per buy: ${r.trade}\nMost per day: ${r.day}\nTell me when a coin falls: ${r.fall}\nTell me when a coin rises: ${r.rise}\n\nI take no order above your limits. When you buy in the wallet instead, it tells you and asks once more. Tap one to change it.`,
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
    'That is your Telegram number, your language and time zone, the addresses and see-only keys of your account, your limits, alerts, scheduled buys and orders, your pretend money, and the list of your trades. After that I can no longer read your balance or warn you.\n\n' +
    'Your money is not touched. It stays in your account, and the key to it is on your phone. This chat itself is kept by Telegram, so delete it there if you want it gone.',
  forgotten: (erased: boolean) =>
    (erased ? '<b>Done. I know nothing about you any more.</b>' : `<b>Forgotten, but not yet erased</b>\n\n${NOT_ERASED.en}`) +
    '\n\nYour account and your money are still in your wallet. If you want me to watch over it again, open the wallet and switch that on in the settings.',
  notWatching: (erased: boolean) =>
    `<b>I no longer watch your account</b>\n\nI deleted its see-only keys, so I can neither read your balance nor warn you.${erased ? '' : ` ${NOT_ERASED.en}`}\n\nThese keys cannot be changed. If you think that somebody copied them before, open a new account in the wallet’s settings and move your money there. You can switch me on again there, too.`,

  // ---------- the bot's own page in Telegram ----------
  profile: {
    short: 'Trade on BNB Chain without your address on it. The record shows the trade, not you. Unofficial, open source.',
    about:
      'Everyone sees the trade. Not who made it.\n\n' +
      '• Trades run inside AnomaPay, so the chain never names you\n' +
      '• The key that moves money stays on your phone. The bot can only look\n' +
      '• It speaks first: price alerts, scheduled buys, stop and profit lines\n' +
      '• Try everything with pretend money\n\n' +
      'Independent open-source project, not made by Anoma, AnomaPay or Binance.',
    commands: { start: 'Menu', buy: 'Buy', sell: 'Sell', balance: 'What I have', stranger: 'How a stranger sees me', alerts: 'Price alerts', plans: 'Scheduled buys', limits: 'My limits', practice: 'Practice with pretend money', language: 'English / 한국어', help: 'What you can type', forget: 'Delete what the bot knows about me' },
    menuButton: 'Wallet',
  },
};

export type Words = typeof en;

const ko: Words = {
  b: {
    tryIt: '🧪 가짜 돈으로 해 보기',
    openReal: '진짜 계좌 만들기',
    otherLang: 'English',
    buy: '구매', sell: '판매', balance: '잔고', eye: '남의 눈으로 보기', alerts: '가격 알림', plans: '예약 구매',
    add: '입금', out: '보내기', limits: '내 한도', help: '도움말', wallet: '내 지갑 열기', menu: '← 메뉴', back: '← 뒤로',
    practiceOn: '🧪 연습', practiceOff: '연습 끝내기', topUp: '가짜 돈 100 USDT 더',
    approve: '승인', approveOnPhone: '폰에서 승인하기', cancel: '취소', again: '다시 해 보기',
    words: '24개 단어 적어 두기', moveIn: '숨은 계좌로 옮기기', openDeposit: '입금 화면 열기', openSend: '보내기 화면 열기',
    eyeOnPhone: '지갑에서 보기', search: '마지막 거래에서 내 주소 찾아보기', publicRecord: '공개 기록 열기',
    sellAll: '전부 판매', sellHalf: '절반 판매', keep: '그냥 두기', skip: '이번은 건너뛰기', onceMore: '한 번 더 사기', stopPlan: '예약 끝내기',
    alertMe: '사지 말고 알림만', newAlert: '+ 알림 추가', newPlan: '+ 예약 추가',
    memes: '밈코인', stocks: '주식', coins: '코인', all: '전부', most: '대부분', tradeList: '살 수 있는 것 보기',
    perTrade: '한 번에', perDay: '하루에', fall: '내릴 때', rise: '오를 때', noLimit: '제한 없음', off: '끄기',
    waitCrowd: '더 좋은 때 알려 주기', keepSome: '조금 남기기', forget: '모두 지우기', yes: '네, 맞습니다', no: '아니요',
    claudeNow: 'Claude에게 묻기', claudeNo: '묻지 않기', claudeOn: 'Claude 도움 켜기', claudeOff: 'Claude 도움 끄기',
  },
  practiceTag: '🧪 <i>연습</i>\n\n',

  start: (practiceOnly) =>
    '<b>거래는 보여도, 당신은 안 보입니다.</b>\n\n' +
    '보통 거래 봇은 거래마다 내 지갑 주소를 남겨서, 누구나 찾아보고 따라 살 수 있습니다. 여기서는 BNB Chain의 AnomaPay 안에서 사고팝니다. 공개 기록에는 무엇을 얼마나 언제 거래했는지가 남고, 누가 했는지는 남지 않습니다.\n\n' +
    '밈코인, 테슬라·엔비디아 같은 주식, BNB, ETH, 금을 거래할 수 있습니다. 저는 가격을 지켜보다가 먼저 말을 겁니다. 하지만 돈은 내 폰에서만 움직입니다.' +
    (practiceOnly ? '\n\n<i>지금 이 봇은 연습 모드로만 돌고 있습니다.</i>' : ''),
  noAccount: '아직 계좌가 없습니다. 진짜 계좌를 만들거나, 가짜 돈으로 먼저 해 보세요.',
  practiceOn: (money) =>
    '🧪 <b>연습을 시작합니다</b>\n\n' +
    `가짜 돈 ${held.cash(money)} USDT가 있습니다. 가격은 진짜이고 돈은 가짜입니다. 체인에는 아무것도 올라가지 않습니다.\n\n` +
    '코인을 누르면 살 수 있습니다. <code>페페 10달러 사</code>라고 보내도 됩니다.',
  practiceToppedUp: (money) => `가짜 돈이 ${held.cash(money)} USDT가 됐습니다.`,
  practiceOff: '연습을 끝냈습니다. 연습 돈은 그대로 두었습니다. <code>연습</code>이라고 보내면 돌아갑니다.',
  accountOpen:
    '✅ <b>3단계 중 1단계 끝: 계좌가 생겼습니다</b>\n\n' +
    '돈을 움직이는 열쇠는 이 폰에만 있습니다. 제가 가진 것은 보기 전용 열쇠입니다. 이 계좌에서 일어나는 일을 전부 보고 제때 알려 드릴 수 있지만, 돈을 쓸 수는 없습니다.\n\n' +
    '<b>2단계.</b> 24개 단어를 적어 두고, USDT를 조금 넣어 보세요.',
  accountHere:
    '✅ <b>이제부터 이 계좌를 지켜봅니다</b>\n\n' +
    '지금 폰에 열려 있는 계좌입니다. 제가 가진 것은 보기 전용 열쇠입니다. 이 계좌에서 일어나는 일을 전부 보고 제때 알려 드릴 수 있지만, 돈을 쓸 수는 없습니다.\n\n' +
    '직접 켠 것이 아니라면 다른 사람이 내 텔레그램을 쓰고 있는 것입니다. 텔레그램 설정에서 기기 목록을 확인하세요.',
  accountChanged:
    '🔄 <b>이제 다른 계좌를 지켜봅니다</b>\n\n' +
    '방금 폰에서 고른 계좌입니다. 입금 주소도 이 계좌의 것으로 바뀌었습니다. 전에 쓰던 계좌와 그 돈은 그대로 있고, 그 계좌의 24개 단어로 다시 열 수 있습니다.\n\n' +
    '직접 바꾼 것이 아니라면 다른 사람이 내 텔레그램을 쓰고 있는 것입니다. 텔레그램 설정에서 기기 목록을 확인하세요.',
  languageSet: '이제부터 한국어로 말하겠습니다.',

  menu: '<b>무엇을 할까요?</b>\n\n버튼을 누르거나, 이렇게 보내세요.\n<code>페페 10달러 사</code>\n<code>페페 절반 팔아</code>\n<code>비앤비 1000 넘으면 알려줘</code>\n<code>매일 9시 비앤비 5달러 사줘</code>',
  help:
    '<b>이렇게 보내면 됩니다</b>\n\n' +
    '<code>페페 10달러 사</code>: 10 USDT로 페페를 삽니다\n' +
    '<code>페페 전부 팔아</code>, <code>절반 팔아</code>, <code>30% 팔아</code>\n' +
    '<code>잔고</code>: 가진 것과 손익\n' +
    '<code>남의 눈</code>: 밖에서 내가 어떻게 보이는지\n' +
    '<code>비앤비 1000 넘으면 알려줘</code>, <code>페페 10% 내리면 알려줘</code>\n' +
    '<code>매일 9시 비앤비 5달러 사줘</code>\n' +
    '<code>입금</code>, <code>출금</code>, <code>한도</code>, <code>목록</code>, <code>연습</code>\n\n' +
    '<b>누가 무엇을 할 수 있나</b>\n' +
    '저는 보고 물어볼 수만 있습니다. 거래는 못 합니다. 모든 주문은 내가 폰에서 승인해야 나갑니다. 봇과의 대화는 텔레그램 서버에 남으므로, 텔레그램은 이 글을 볼 수 있습니다.\n\n' +
    '<i>AnomaEASY는 독립적으로 만든 공개 소스 프로젝트입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아니며, 따로 받는 수수료가 없습니다.</i>',
  unclear: '무슨 뜻인지 모르겠습니다.\n\n<code>페페 10달러 사</code>, <code>페페 전부 팔아</code>, <code>잔고</code>처럼 보내 보세요.',
  noToken: (word) => `${word ? `“${esc(word)}”: ` : ''}AnomaPay 목록에 없어서 거래할 수 없습니다.`,
  notTradable: (word) => `${esc(word)}: AnomaPay 안에 두거나 보낼 수는 있지만, 지금은 거래할 수 없습니다.`,
  cashToken: 'USDT는 거래할 때 쓰는 돈입니다. 어떤 코인을 사거나 팔까요?',
  noAmount: '얼마나 할까요? <code>페페 10달러 사</code>는 10 USDT어치를 사고, <code>페페 10% 내리면 알려줘</code>는 10% 내리기를 기다립니다.',
  oneAtATime: '주문은 한 번에 하나씩만 받습니다. 코인 하나를 USDT로 사거나, 팔아서 USDT로 받습니다.\n\n예: <code>페페 전부 팔아</code>, 끝나면 <code>테슬라 20달러 사</code>',
  onlyUsdt: '저는 USDT로 셉니다. 1 USDT는 약 1달러라서, <code>페페 10달러 사</code>는 10달러쯤 쓰는 주문입니다.',
  onlyTimes:
    '코인 하나를 정한 금액만큼 매일, 매주, 매달(1일~28일) 사시겠냐고 물어봐 드릴 수 있습니다. 그 밖의 예약은 없습니다.\n\n' +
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
    on
      ? '\n\n제가 못 읽는 문장은 Anthropic의 AI인 Claude에게 보내 뜻을 물어봅니다. 그 문장만 쓰신 그대로 보냅니다. 이름이나 계좌를 덧붙이지 않으니, 문장에도 적지 마세요. 비밀 단어, 열쇠, 주소처럼 보이는 글은 보내지 않습니다.'
      : '\n\n허락하시면, 제가 못 읽는 문장은 Anthropic의 AI인 Claude에게 보내 뜻을 물어봅니다. 그 문장만 쓰신 그대로 보내고, 이름이나 계좌는 보내지 않습니다.',
  nothingOpen: '기다리는 주문이 없습니다. 아무것도 거래되지 않습니다.\n\n가격 알림과 예약은 각 목록에서 지울 수 있습니다.',
  tooLate: '이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.',
  thanks: '별말씀을요.',
  secret: (what, deleted) =>
    `🔒 <b>계좌의 ${what === 'words' ? '비밀 단어' : '비밀 열쇠'}처럼 보입니다. ${deleted ? '보내신 글을 지웠습니다' : '보내신 글을 지금 지워 주세요'}</b>\n\n` +
    `저는 그 글을 남겨 두지 않았습니다. 하지만 봇과의 대화는 텔레그램 서버를 거치므로 이제 비밀이 아닐 수 있습니다. 내 계좌의 것이라면 지갑 설정에서 새 계좌를 만드세요. 그다음 전에 쓰던 계좌를 다시 열고 “보내기”에서 “이 폰의 내 다른 계좌”를 골라 돈을 옮기세요.${what === 'key' ? ' 거래 번호였다면 괜찮습니다.' : ''}\n\n` +
    '지갑 화면 말고는 어디에도 적지 마세요. 저는 절대 묻지 않습니다.',
  maybeWords:
    '무슨 뜻인지 모르겠습니다. <code>페페 10달러 사</code>나 <code>잔고</code>처럼 보내 보세요.\n\n' +
    '혹시 계좌의 비밀 단어였다면 지금 그 글을 지우고, 지갑 화면에만 적으세요. 저는 아무 데도 넘기지 않았습니다.',
  oldButton: '이 버튼은 이제 쓸 수 없습니다.',
  tooFast: '한꺼번에 너무 많이 왔습니다. 몇 초 뒤에 다시 해 주세요.',
  onlyText: '저는 글자만 읽을 수 있습니다. <code>페페 10달러 사</code>처럼 적거나 메뉴를 눌러 주세요.',
  yourId: (id) => `내 텔레그램 번호는 <code>${id}</code>입니다. 이 봇을 운영하는 사람은 이 번호를 OPERATOR_CHAT_ID에 넣으면 고장이 났을 때 알림을 받습니다.`,

  list: (memes, stocks, coins) =>
    `<b>거래할 수 있는 것</b>\n\n<b>밈코인</b>\n${memes}\n\n<b>바이낸스 주식 토큰</b>\n${stocks}\n\n<b>코인</b>\n${coins}\n\n값은 모두 BNB Chain의 USDT로 치릅니다.`,
  pickCoin: (n) => `<b>${n === undefined ? '' : `${USDT(n)}로 `}무엇을 살까요?</b>`,
  pickAlertCoin: '🔔 <b>어떤 코인을 지켜볼까요?</b>',
  pickAlertLine: (c, px) => `${c.emoji} <b>${title(c)}</b>\n지금 가격 ${price(px)} USDT\n\n얼마나 움직이면 알려 드릴까요? 하나를 누르거나, 가격이나 %를 적어 주세요.`,
  pickPlanCoin: '🗓️ <b>무엇을 정기적으로 살까요?</b>',
  pickPlanAmount: (c) => `${c.emoji} <b>${title(c)}</b>\n\n한 번에 얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요.`,
  pickPlanEvery: (c, n) => `${c.emoji} <b>${title(c)} ${USDT(n)}어치</b>\n\n얼마나 자주 물어볼까요? 다른 시간은 <code>매주 금요일 밤 9시 ${esc(coinLabel(c))} ${cash(n)}달러 사줘</code>처럼 보내면 됩니다.`,
  pickAmount: (c, px, money) =>
    `${c.emoji} <b>${title(c)}</b>\n${px === undefined ? '' : `지금 가격 ${price(px)} USDT\n`}가진 돈 ${have(money)}\n\n얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요. 딱 떨어지는 금액은 남들도 많이 써서 덜 눈에 띕니다.`,
  dayUsedUp: (c, limit, spent) => `${c.emoji} <b>${title(c)}</b>\n\n하루에 ${USDT(limit)}까지만 사도록 정해 두셨고, 오늘 ${USDT(spent)}를 썼습니다. 내일 다시 살 수 있고, 한도를 바꿔도 됩니다.`,
  pickSell: (share) => `<b>무엇을 ${share === undefined ? '' : share >= 1 ? '전부 ' : `${Number((share * 100).toFixed(1))}% `}팔까요?</b>`,
  nothingToSell: '아직 팔 것이 없습니다.',
  noneTraded: '가지고 계신 코인은 지금 저를 통해 팔 수 없습니다. 제가 아는 AnomaPay 거래 목록에 없는 코인입니다. 코인은 계좌에 그대로 있습니다. 가장 새로운 목록은 지갑에 있습니다.',
  pickShare: (c, held, value) => `${c.emoji} <b>${title(c)}</b>\n가진 양 ${some(held, c)}${value === undefined ? '' : `, 지금 ${USDT(value)}`}\n\n얼마나 팔까요? 하나를 누르거나, 30%처럼 적어 주세요. 정확히 절반이나 전부를 팔면 산 기록과 짝이 맞기 때문에, 딱 떨어지는 수로 맞춰 드립니다.`,
  notHeld: (c) => `${title(c)}: 가지고 있지 않습니다.`,

  buyCard: (c, spend, expected, px, onPhone) =>
    `<b>${USDT(spend)}로 ${title(c)} 구매</b>\n\n${c.emoji} 약 ${some(expected, c)}\n가격 ${price(px)} USDT\n\n${onPhone ? '폰에서 ' : ''}승인해야 삽니다. 3분 안에 승인하면 되고, 가격은 그때 다시 확인합니다.`,
  sellCard: (c, units, share, expected, change, onPhone) =>
    `<b>${some(units, c)} 판매</b>${share >= 1 ? ' (전부)' : ` (가진 것의 ${Math.round(share * 100)}%, 딱 떨어지게)`}\n\n💵 약 ${USDT(expected)}${change === undefined ? '' : `\n산 값보다 ${percent(change)}`}\n\n${onPhone ? '폰에서 ' : ''}승인해야 팝니다. 3분 안에 승인하면 되고, 가격은 그때 다시 확인합니다.`,
  paused: 'AnomaPay가 지금 BNB Chain을 닫아 두었습니다. 돈은 그대로 있습니다. 나중에 다시 해 주세요.',
  noPrice: (c, since) => (since ? `${title(c)}: ${since}부터 가격이 들어오지 않습니다. 나중에 다시 해 주세요.` : `${title(c)} 가격을 지금 가져오지 못했습니다. 잠시 뒤 다시 해 주세요.`),
  tooLittle: (money, want) => `쓸 수 있는 돈은 ${have(money)}인데 이 주문은 ${USDT(want)}입니다.`,
  overTrade: (limit, want) => `한 번에 ${USDT(limit)}까지만 사도록 정해 두셨는데 이번에는 ${USDT(want)}입니다.`,
  overDay: (limit, spent, total) => `하루에 ${USDT(limit)}까지만 사도록 정해 두셨습니다. 오늘 이미 ${USDT(spent)}를 썼고, 이번 것까지 하면 ${USDT(total)}가 됩니다.`,
  noOrder: ' 주문을 넣지 않았습니다.',
  orderGone: '그 주문을 찾지 못했습니다.',
  orderClosed: '이미 끝난 주문입니다.',
  orderExpired: '3분이 지나 가격이 바뀌었을 수 있습니다. 다시 하면 새 가격으로 보여 드립니다.',
  orderChanged: '주문을 보여 드린 뒤에 잔고나 한도가 바뀌어서 이 주문은 넣지 않았습니다.',
  approveOnPhone: '진짜 주문은 폰에서 승인합니다. 주문 아래 버튼을 눌러 주세요.',
  cancelled: '취소했습니다. 아무것도 거래하지 않았습니다.',
  cancelledRest: '취소했습니다. 다만 그 전에 승인하신 것은 이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.',
  sent: (c, side) =>
    `📨 <b>${title(c)} ${side === 'buy' ? '사는' : '파는'} 주문을 보냈습니다</b>\n\n지금 AnomaPay가 누가 거래했는지 가리는 증명을 만들고 있습니다. 1분쯤 걸립니다.\n\n폰 화면은 닫아도 됩니다. 끝나면 여기로 알려 드립니다.`,
  unknownOutcome: (c, arrived) =>
    arrived
      ? `⏳ <b>AnomaPay가 ${title(c)} 주문을 받았는데, 어떻게 끝났는지 아직 안 보입니다</b>\n\n지금 다시 주문하지 마세요. 같은 거래가 두 번 될 수 있습니다. 체인에 나타나는 대로 여기로 알려 드립니다.`
      : `⏳ <b>${title(c)} 주문을 AnomaPay에 넘기다가 연결이 끊겼습니다</b>\n\n도착했을 수도 있고 아닐 수도 있습니다. 지금 다시 주문하지 마세요. 같은 거래가 두 번 될 수 있습니다. 체인을 지켜보고 어떻게 됐는지 여기로 알려 드립니다.`,
  failed: (reason) => `⚠️ <b>주문이 끝까지 가지 못했습니다</b>\n\n${esc(reason)}\n\n실제로 가진 것은 잔고에서 볼 수 있습니다. 체인에서 읽은 값입니다.`,
  step: {
    buying: (c) => `${title(c)} 구매`,
    selling: (c) => `${title(c)} 판매`,
    sending: (what) => `${esc(what)} 보내기`,
    adding: (what) => `숨은 계좌로 ${esc(what)} 옮기기`,
  },
  lost: (step, minutes) =>
    `⚠️ <b>${step}: ${minutes}분이 지나도 체인에 나타나지 않았습니다</b>\n\n되지 않은 것으로 보고 더 기다리지 않습니다. 실제로 가진 것은 잔고에서 볼 수 있습니다. 체인에서 읽은 값입니다.`,
  bought: (c, got, paid) => `✅ <b>${some(got, c)} 샀습니다</b>\n쓴 돈 ${USDT(paid)}`,
  sold: (c, units, got) => `✅ <b>${some(units, c)} 팔았습니다</b>\n받은 돈 ${USDT(got)}`,
  cashLeft: (money) => `, 남은 돈 ${have(money)}`,
  soonInBalance: '\n잔고에는 체인에서 확인되는 대로 반영됩니다. 보통 1분 안입니다.',
  elsewhere: (side) => `${side === 'buy' ? ' (수수료 포함)' : '\n판 양에는 수수료가 들어 있습니다.'}\n\n이 봇을 거치지 않고 내 계좌로 한 거래입니다. 예를 들면 다른 기기에서 한 것입니다.`,
  record: (r, practice, first) =>
    `\n\n👁️ ${practice ? '진짜 거래였다면 공개 기록에 시각과 함께 이렇게 남습니다' : '공개 기록에는 시각과 함께 이렇게 남습니다'}\n<blockquote>낸 것  ${esc(r.paid)}\n받은 것  ${esc(r.got)}\n거래한 사람  ${BAR}</blockquote>` +
    (first ? '\n보통 거래 봇이었다면 검은 줄 자리에 내 지갑 주소가 적혔을 것입니다.' : ''),
  recordNote: '\n\n<i>공개 기록을 열어 보면 BscScan이 내 인터넷 주소를 알게 됩니다.</i>',
  swapped: (paid, got) => `🔁 <b>${esc(paid)} → ${esc(got)}</b>\n\n이 봇을 거치지 않고 내 계좌에서 바꾼 것입니다. 예를 들면 다른 기기에서 한 것입니다.`,

  arrived: (n, total, first) =>
    `💵 <b>숨은 계좌에 ${USDT(n)}가 들어왔습니다</b>\n\n쓸 수 있는 돈은 ${have(total)}입니다.` +
    (first ? '\n\n<b>3단계 중 3단계.</b> 작은 거래를 한 번 해 보세요. 예: <code>페페 5달러 사</code>. 몇 시간 뒤가 더 좋습니다.' : '') +
    '\n\n👁️ 이 돈이 들어온 것은 남도 볼 수 있습니다. 거래에는 내 주소가 남지 않지만, 지금 바로 거래하면 둘을 짝짓기 쉽습니다. 남들도 AnomaPay를 쓴 뒤라면 어려워집니다.',
  arrivedCoin: (what, known) =>
    `📥 <b>숨은 계좌에 들어왔습니다: ${esc(what)}</b>\n\n` +
    { price: '손익을 알려 드릴 때는 지금 가격에 산 것으로 셉니다.', name: '지금 가격을 받지 못해서 손익은 알려 드리지 못합니다.', nothing: '이름과 수량, 가격을 제가 알 수 없습니다. 어디서 왔는지 모르는 것이면 그대로 두세요.' }[known],
  sentOut: (what, open) => `✅ <b>${esc(what)} 보냈습니다</b>\n\n👁️ ${open ? '금액과 받은 주소는 남에게 보입니다. 누가 보냈는지는 기록에 없지만, 금액이 내 입금이나 판매와 맞으면 짐작할 수 있습니다.' : '누가 누구에게 보냈는지 남에게 보이지 않습니다.'}`,
  leftUnasked: (what) =>
    `⚠️ <b>숨은 계좌에서 나갔습니다: ${esc(what)}</b>\n\n폰에서 알려 온 적이 없는 돈입니다. 직접 보냈다면 괜찮습니다. 아니라면 다른 사람이 내 24개 단어를 가지고 있는 것입니다. 바로 지갑 설정에서 새 계좌를 만드세요. 그다음 이 계좌를 다시 열고 “보내기”에서 “이 폰의 내 다른 계좌”를 골라 남은 돈을 옮기세요.`,
  waiting: (n) =>
    `📥 <b>입금 주소에 ${USDT(n)}가 도착했습니다</b>\n\n아직은 누구나 볼 수 있는 보통 주소에 있습니다. 한 번만 더 누르면 숨은 계좌로 옮겨집니다. 이 서명은 폰에서만 할 수 있습니다.`,
  deposit:
    '➕ <b>입금</b>\n\n' +
    '1. 입금 화면을 여세요. 내 입금 주소는 그 화면에만 나옵니다. 누가 다른 주소로 바꿔치기할 수 없도록 채팅에는 적지 않습니다.\n' +
    '2. 거래소나 지갑에서 USDT를 <b>BNB Chain(BEP20)</b>으로 그 주소에 보내세요.\n' +
    '3. 도착하면 여기로 알려 드립니다. 그때 폰에서 한 번 누르면 숨은 계좌로 옮겨집니다.\n\n' +
    '이 주소는 보통 주소라서 무엇이 들어왔는지, 그 돈이 AnomaPay로 들어갔는지까지는 남도 봅니다. 그다음에 하는 거래에는 내 주소가 남지 않습니다.',
  depositPractice: '연습에서는 입금 대신 가짜 돈을 받습니다. 진짜 계좌라면 이 자리에서 입금 화면이 열립니다.',
  withdraw:
    '📤 <b>보내기</b>\n\n서명은 폰에서만 할 수 있어서 폰 화면에서 합니다.\n\n' +
    '• 보통 주소(0x…)로 보내면 금액과 그 주소가 남에게 보입니다.\n' +
    '• 다른 AnomaPay 계좌로 보내면 누가 누구에게 보냈는지 보이지 않습니다.\n\n' +
    '팁: 돈을 넣었던 그 지갑으로 되돌려 보내지 마세요. 처음과 끝이 이어져 버립니다.',
  withdrawPractice: '📤 <b>보내기</b>\n\n보내기는 폰 화면에서 합니다. 가짜 돈은 실제로 나가지 않지만, 남에게 무엇이 보이는지는 그대로 볼 수 있습니다. 보통 주소로 보내면 금액과 주소가 보이고, 다른 AnomaPay 계좌로 보내면 나에 대한 것은 아무것도 보이지 않습니다.',

  balanceUnread: '아직 잔고를 읽지 못했습니다. 잠시 뒤 다시 해 주세요.',
  balance: (total, lines, unpriced, ageMinutes) =>
    `💰 <b>${USDT(total)}</b>${unpriced ? '\n<i>지금 가격이 없는 코인은 뺀 값입니다</i>' : ''}\n\n${lines.join('\n')}\n\n👁️ 남에게 보이는 것: ${BAR}${ageMinutes ? `\n\n<i>${ageMinutes}분 전에 읽은 값입니다</i>` : ''}`,
  cashLine: (money) => `💵 현금: ${have(money)}`,
  holding: (c, units, value, change) =>
    `${c.emoji} ${esc(coinLabel(c))}: ${value === undefined ? `${held.amount(units)} ${esc(c.short)} (지금 가격 없음)` : `${USDT(value)}${change === undefined ? '' : `, ${percent(change)}`}`}`,
  nameless: (c) => `${c.emoji} ${c.short}: 제가 아는 목록에 없는 코인이라 수량을 알 수 없습니다`,

  eye: {
    head: `👁️ <b>남의 눈으로 본 나</b>\n\n잔고  ${BAR}\n가진 코인  ${BAR}\n이름  ${BAR}`,
    canFind: '\n\n<b>남이 찾아낼 수 있는 것</b>',
    nothing: '\n\n아직 체인에 나에 대한 것은 아무것도 없습니다.',
    in: (when, what) => `\n• ${when}: 어떤 주소에서 ${esc(what)} 들어옴`,
    out: (when, what) => `\n• ${when}: 어떤 주소로 ${esc(what)} 나감`,
    trade: (when, r) => `\n• ${when}: 누군가 ${esc(r.paid)} → ${esc(r.got)}`,
    atAddress: (n) => `\n• 지금: 내 입금 주소에 ${USDT(n)}`,
    left: (n) => `\n… 그 밖에 ${n}개. 지갑에서 모두 볼 수 있습니다.`,
    practice: '\n\n연습은 체인에 올라가지 않으니 찾을 것이 없습니다. <b>일주일 전에 넣은 진짜 돈이었다면 남이 찾아낼 수 있는 것:</b>',
    ask: {
      trade: '남이 내 마지막 거래를 나와 이을 수 있을까요?',
      payment: '남이 내 마지막 송금을 내 입금과 이을 수 있을까요?',
      now: '지금 바로 거래하면 남이 나와 이을 수 있을까요?',
    },
    level: { easy: '쉽습니다.', possible: '운이 좋으면 할 수 있습니다.', hard: '시각과 금액만으로는 어렵습니다.' },
    clue: ({ earlier, tie }) => {
      const what = earlier.kind === 'in' ? '들어온 금액' : sideOf(earlier) === 'buy' ? '산 양' : '판 돈';
      switch (tie.clue) {
        case 'number': return tie.part === 'rest' ? `${earlier.kind === 'in' ? '들어온 금액에서' : '앞선 거래 뒤'} 남은 것 전부` : `${what}${{ 1: ' 그대로', 0.75: '의 4분의 3', 0.5: '의 딱 절반', 0.25: '의 4분의 1' }[tie.part!]}`;
        case 'size': return `${what}과 비슷한 ${what === '산 양' ? '양' : '금액'}`;
        case 'coin': return '전에 거래한 것과 같은 코인';
        default: return `${{ in: '입금', trade: '다른 거래', out: '송금' }[earlier.kind]} ${gapKo(tie.minutes)} 뒤${tie.clue === 'alone' ? ', 남이 거의 없던 때' : ''}`;
      }
    },
    why: ({ about, way: [first, ...rest] }, roughly) => {
      if (!first) return '들어온 돈을 본 적이 없어서 비교할 수 없습니다.';
      const { earlier, later, tie } = first;
      const then = about !== 'now';
      const gap = gapKo(tie.minutes);
      const since = then ? '그사이' : '돈이 들어간 뒤로';
      const added = roughly ? `${tie.others}개쯤` : `적어도 ${tie.others}개`;
      if (tie.clue === 'crowd') return `${since} 다른 사람들이 숨은 기록을 ${added} 남겼습니다. ${stepsKo(tie.others!)}이고, 그중 내 것으로 착각할 만한 것만 나를 가려 줍니다.`;
      if (earlier.kind === 'trade' && later.kind === 'out' && about === 'trade') return tie.clue === 'number' || tie.clue === 'size' ? '그 거래로 받은 돈이 그 뒤 어떤 주소로 나갔습니다.' : `${gap} 뒤에 어떤 주소로 돈이 나갔습니다.`;
      if (rest.length || earlier.kind !== 'in') return `${ko.eye.clue(first)}입니다. 그 ${earlier.kind === 'in' ? '입금은' : earlier.kind === 'out' ? '송금은' : sideOf(earlier) === 'buy' ? '구매는' : '판매는'} ${rest.every((l) => l.tie.level === 'easy') ? '나와 잇기 쉽습니다' : '운이 좋으면 나와 이을 수 있습니다'}.`;
      switch (tie.clue) {
        case 'number': return `${ko.eye.clue(first)}입니다. 그런 숫자는 아무리 오래 기다려도 다시 찾아낼 수 있습니다.`;
        case 'soon': return then ? `돈이 들어가고 겨우 ${gap} 뒤였습니다.` : `돈이 들어간 지 겨우 ${gap} 됐습니다.`;
        case 'alone': return then ? `돈이 들어가고 ${gap} 뒤였는데, 세어 본 바로는 그사이 AnomaPay를 쓴 다른 사람이 거의 없습니다.` : `돈이 들어간 지 ${gap} 됐고, 세어 본 바로는 그 뒤로 AnomaPay를 쓴 다른 사람이 거의 없습니다.`;
        case 'few': return tie.others === undefined ? `${since} 다른 사람이 얼마나 썼는지 지금은 알 수 없습니다.` : `${since} 다른 사람들이 숨은 기록을 ${added} 남겼습니다. ${stepsKo(tie.others)}이라 많지 않습니다.`;
        default: return `${ko.eye.clue(first)}이라서 단서가 됩니다.`;
      }
    },
    more: (n) => `다른 거래 ${n}건은 나와 잇기 쉽습니다.`,
    ahead: { easy: '남이 이것을 나와 쉽게 이을 수 있습니다.', possible: '운이 좋으면 남이 이것을 나와 이을 수 있습니다.', hard: '남이 이것을 나와 잇기 어렵습니다.' },
    unreal: '진짜 돈이라면:',
    better: '\n\n더 잘 숨으려면: 입금하고 시간을 두고, 딱 떨어지는 수로 거래하고, 가진 것 전부나 딱 절반을 팔거나 보내지 말고, 돈이 온 지갑으로는 되돌려 보내지 마세요.',
    rule: '\n\n<i>어림셈이지 증명은 아닙니다. 사람 수가 아니라 기록 수를 센 것이라, 바쁜 한 사람이 많이 남겼을 수도 있습니다.</i>',
  },
  search: {
    head: '🔎 <b>마지막 거래에서 내 주소 찾기</b>\n\n',
    result: (found) =>
      (found
        ? '있습니다. 그 거래의 공개 기록을 읽어 보니 내 입금 주소가 들어 있습니다.'
        : '없습니다. 그 거래의 공개 기록을 통째로 읽고 내 입금 주소를 찾아봤습니다.') +
      '\n\n기록은 공개 서버에 물어서 받았습니다. 그 서버는 누군가 이 거래를 봤다는 것만 알고, 누구인지는 모릅니다. 직접 열어 보면 BscScan이 내 인터넷 주소를 알게 됩니다.',
    silent: '답하는 공개 서버가 없습니다. 잠시 뒤 다시 눌러 주세요.',
  },
  waitCrowdSet: (day) =>
    `🔔 돈이 들어간 뒤로 다른 사람들이 충분히 쓰면 알려 드리겠습니다.${day === undefined ? '' : ` 최근 24시간에 늘어난 숨은 기록은 ${day}개이고 ${GOOD_COMPANY}개를 기다리니, 시간이 좀 걸릴 수 있습니다.`} 언제 알렸는지 남이 계산해 낼 수 없도록, 그 뒤로 길게는 반나절을 더 기다립니다.`,
  noCount: (since) =>
    `👁️ <b>더 나은 때가 언제인지 말씀드릴 수 없습니다</b>\n\n저는 다른 사람들이 남긴 숨은 기록이 얼마나 늘었는지를 보고 알려 드리는데, ${since}부터 답하는 공개 서버가 없습니다. 계속 물어보고, 알게 되면 알려 드리겠습니다.\n\n기다리지 않으실 거라면: 입금과 거래 사이에 시간을 오래 둘수록 좋습니다. 한 시간보다 하루가 훨씬 낫습니다.`,
  goodMoment: (others) => `👁️ <b>이제부터는 거래해도 나와 짝짓기가 더 어렵습니다</b>\n\n돈이 들어온 뒤로 다른 사람들이 AnomaPay에 숨은 기록을 적어도 ${others}개 남겼습니다. ${stepsKo(others)}입니다. 서두를 필요는 없습니다. 기다릴수록 더 많아집니다.`,

  late: (when) => `<i>${when}에 있었던 일입니다. 이제야 알려 드립니다.</i>`,
  stop: (c, change, cost, value, line) =>
    `📉 <b>${title(c)}, 산 값보다 ${percent(change).slice(1)} 내렸습니다</b>\n\n산 값 ${USDT(cost)}, 지금 ${USDT(value)}. 정해 둔 선은 −${line}%입니다.\n\n팔까요? 승인하기 전에는 아무것도 팔지 않습니다.`,
  profit: (c, change, cost, value, line) =>
    `📈 <b>${title(c)}, 산 값보다 ${percent(change).slice(1)} 올랐습니다</b>\n\n산 값 ${USDT(cost)}, 지금 ${USDT(value)}. 정해 둔 선은 +${line}%입니다.\n\n이익을 챙길까요? 승인하기 전에는 아무것도 팔지 않습니다.`,
  kept: (c) => `${title(c)}: 그대로 둡니다. 가격이 절반쯤 되돌아오거나 더 사기 전에는 같은 알림을 보내지 않습니다.`,

  alerts: (lines) =>
    `🔔 <b>가격 알림</b>\n\n${lines.length ? `${lines.join('\n')}\n\n번호를 누르면 지워집니다.` : '아직 없습니다.'}\n\n<code>비앤비 1000 넘으면 알려줘</code>, <code>페페 10% 내리면 알려줘</code>처럼 보내면 추가됩니다.`,
  alertLine: (c, when, px) => `${c.emoji} ${esc(coinLabel(c))} ${price(px)} USDT ${when === 'above' ? '이상' : '이하'}`,
  alertSet: (line, now, change) => `🔔 이렇게 되면 알려 드리겠습니다.\n${line}\n\n지금은 ${price(now)} USDT라서 ${percent(change)} 남았습니다.`,
  alertPassed: (c, now) => `${title(c)}: 이미 그 가격입니다. 지금 ${price(now)} USDT입니다.`,
  alertFar: (c, target, now) => `${c.emoji} <b>${title(c)}</b>\n\n지금 가격은 ${price(now)} USDT인데, ${price(target)} USDT는 많이 떨어져 있습니다. 이 가격이 맞나요?`,
  untraded: '\n\n지금은 AnomaPay에서 이 코인을 거래할 수 없습니다.',
  alertHit: (c, target, now, change) => `🔔 <b>${title(c)}, ${price(target)} USDT에 닿았습니다</b>\n\n지금 ${price(now)} USDT, 알림을 건 뒤로 ${percent(change)}.\n\n아무것도 거래하지 않았습니다.`,
  blind: (coins, since) =>
    `⚠️ <b>${since}부터 ${someOf(coins)}${coins.length > 3 ? ` 외 ${coins.length - 3}개` : ''} 가격이 들어오지 않습니다</b>\n\n다시 들어올 때까지는 가격 알림이나 손절·익절 선에 닿아도 알려 드리지 못합니다. 들어오면 제가 이어서 지켜봅니다.`,
  tooManyAlerts: '알림은 20개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.',

  when: (p) => {
    const at = `${pad(p.hour)}:${pad(p.minute)}`;
    return p.every === 'day' ? `매일 ${at}쯤` : p.every === 'week' ? `매주 ${DAYS_KO[p.weekday ?? 1]} ${at}쯤` : `매달 ${p.monthday ?? 1}일 ${at}쯤`;
  },
  plans: (lines) =>
    `🗓️ <b>예약 구매</b>\n\n${lines.length ? `${lines.join('\n')}\n\n번호를 누르면 끝납니다.` : '아직 없습니다.'}\n\n<code>매일 9시 비앤비 5달러 사줘</code>, <code>매주 월요일 저녁 8시 테슬라 20달러</code>처럼 보내면 추가됩니다.\n\n저는 물어보기만 합니다. 살 때마다 승인이 필요합니다.`,
  planLine: (c, n, when) => `${c.emoji} ${esc(coinLabel(c))} ${USDT(n)}어치, ${when}`,
  planSet: (line, next, zone) => `🗓️ 때가 되면 물어보겠습니다. 물어보기만 합니다.\n${line}\n\n첫 번째: ${next}부터 한 시간 안 (${esc(zone)}). 살 때마다 승인이 필요합니다.\n\n👁️ 늘 같은 때에 같은 금액을 사면 한 사람이 사는 것임을 남이 알아챌 수 있습니다. 그래서 물어보는 시각을 매번 바꿉니다. 금액도 가끔 바꿔 보세요.`,
  planDue: (c, n, when, px) =>
    `🗓️ <b>예약한 구매 시간입니다</b>\n\n${c.emoji} ${title(c)} ${USDT(n)}어치, ${when}${px === undefined ? '' : `\n지금 가격 ${price(px)} USDT`}\n\n승인하기 전에는 아무것도 사지 않습니다.`,
  planUntraded: (line) => `🗓️ <b>예약한 구매 시간인데 지금은 살 수 없습니다</b>\n\n${line}\n\n지금은 AnomaPay에서 이 코인을 거래할 수 없습니다. 다음 때에 다시 물어보겠습니다.`,
  planMissed: (line, when) => `🗓️ <b>예약한 구매를 놓쳤습니다</b>\n\n${line}\n\n${when}에 물어봤어야 하는데 그러지 못했습니다. 다음 때에 다시 물어보겠습니다.`,
  planSkipped: '이번은 건너뜁니다. 다음 때에 다시 물어보겠습니다.',
  planGoing: '이 예약 구매는 이미 나갔습니다. 끝나면 여기로 알려 드립니다.',
  planDone: (when) => `이 예약 구매는 이미 했습니다: ${when}. 다음 때에 다시 물어보겠습니다.`,
  planStopped: '끝냈습니다. 이 예약은 다시 묻지 않습니다.',
  tooManyPlans: '예약은 10개까지 걸 수 있습니다. 먼저 하나를 끝내 주세요.',

  limit: (n) => (n === null ? '제한 없음' : USDT(n)),
  rules: (r) =>
    `⚙️ <b>내 한도</b>\n\n한 번에 최대: ${r.trade}\n하루에 최대: ${r.day}\n코인이 내릴 때 알림: ${r.fall}\n코인이 오를 때 알림: ${r.rise}\n\n한도를 넘는 주문은 받지 않습니다. 지갑에서 직접 살 때는 넘는다고 알려 드리고 한 번 더 묻습니다. 바꿀 것을 누르세요.`,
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
    '텔레그램 번호, 언어와 시간대, 계좌의 주소와 보기 전용 열쇠, 내 한도, 알림, 예약 구매, 주문, 가짜 돈, 거래 목록이 지워집니다. 그다음부터는 잔고를 읽거나 미리 알려 드릴 수 없습니다.\n\n' +
    '돈은 그대로입니다. 돈은 내 계좌에 있고 그 열쇠는 내 휴대폰에 있습니다. 이 대화는 텔레그램에 보관되니, 지우려면 텔레그램에서 지우세요.',
  forgotten: (erased) =>
    (erased ? '<b>모두 지웠습니다</b>' : `<b>잊었지만, 아직 다 지우지는 못했습니다</b>\n\n${NOT_ERASED.ko}`) + '\n\n계좌와 돈은 지갑에 그대로 있습니다. 다시 지켜봐 주길 원하면 지갑의 설정에서 켜세요.',
  notWatching: (erased) =>
    `<b>이제 이 계좌를 지켜보지 않습니다</b>\n\n보기 전용 열쇠를 지웠습니다. 그래서 잔고를 읽거나 미리 알려 드릴 수 없습니다.${erased ? '' : ` ${NOT_ERASED.ko}`}\n\n이 열쇠는 바꿀 수 없습니다. 누가 전에 베껴 갔을 것 같으면 지갑 설정에서 새 계좌를 만들고 돈을 옮기세요. 저를 다시 켜는 것도 거기서 할 수 있습니다.`,

  profile: {
    short: '내 주소를 남기지 않는 BNB Chain 거래 봇. 기록에는 거래만 남고 나는 안 남습니다. 비공식, 공개 소스.',
    about:
      '거래는 보여도, 당신은 안 보입니다.\n\n' +
      '• AnomaPay 안에서 사고팔아 체인에 누가 했는지 남지 않습니다\n' +
      '• 돈을 움직이는 열쇠는 폰에만 있습니다. 봇은 볼 수만 있습니다\n' +
      '• 가격 알림, 예약 구매, 손절·익절 선에 닿으면 먼저 말을 겁니다\n' +
      '• 가짜 돈으로 전부 해 볼 수 있습니다\n\n' +
      '독립적으로 만든 공개 소스 프로젝트이며 Anoma, AnomaPay, Binance가 만든 것이 아닙니다.',
    commands: { start: '메뉴', buy: '구매', sell: '판매', balance: '내가 가진 것', stranger: '남의 눈으로 본 나', alerts: '가격 알림', plans: '예약 구매', limits: '내 한도', practice: '가짜 돈으로 연습', language: '한국어 / English', help: '쓸 수 있는 말', forget: '봇이 아는 내 정보 지우기' },
    menuButton: '지갑',
  },
};

export const WORDS: Record<Lang, Words> = { en, ko };
