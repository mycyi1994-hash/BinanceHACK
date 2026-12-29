// Everything the bot says, in both languages. Texts use Telegram's HTML; anything that comes from
// a person or from outside goes through `esc` first. `ko` must have every text `en` has: the
// compiler checks it. What the app says in the same words stands in src/core/shared-words.ts.
// What the bot may say by itself, without having been asked, says in its first line what has
// happened, and puts coins and amounts below that under a cover: it may pop up on a locked phone.
// The answer to a press or a message comes without the covers (see telegram.ts).
// Words: the app is "the app", as it calls itself. A wallet is what people have elsewhere. Whoever looks on is "a stranger", those who hide a person are
// "other users". In Korean the bot says 저, and 내 only where the reader speaks: on buttons.
import { type Coin, coinLabel, coinOf, quantity } from '../core/coins.js';
import { amount, cash, held, pad, percent, price } from '../core/format.js';
import { cover, esc } from '../core/html.js';
import { type Lang, datesIn, yearOf } from '../core/lang.js';
import { REPORT, SOURCE } from '../core/places.js';
import type { Topic } from '../core/questions.js';
import type { Later, PlanTime } from '../core/schedule.js';
import { DAYS_EN, DAYS_KO, SHARED, cap, ordinal, uncap } from '../core/shared-words.js';
import { type Place, type Verdict, edgeOf } from '../core/trail.js';
import { ORDER_LIFETIME_MS } from './records.js';
import { widthOf } from './reply.js';

/** How long an order can be approved. */
const MINUTES = ORDER_LIFETIME_MS / 60_000;

/** What has happened with real money so far. The web page says it in the same words. */
export const TRIED = {
  en: 'With real money, the phone app has made one deposit and one trade so far. Selling and sending money out were only tried against stand-ins for AnomaPay.',
  ko: '진짜 돈으로는 지금까지 앱에서 한 번 입금하고 한 번 거래해 봤습니다. 판매와 송금은 AnomaPay를 흉내 낸 서버로만 해 봤습니다.',
};
/** What stands where a stranger would look for a name. The word is for whoever hears the message read out. */
const bar = (word: string) => `██████ (${word})`;

const USDT = (n: number) => `${cash(n)} USDT`;
const title = (c: Coin) => esc(c.shelf === 'stock' ? `${c.name} (${c.symbol})` : c.short === c.name ? c.short : `${c.name} (${c.short})`);
const some = (n: number, c: Coin) => esc(quantity(n, c));
/** A coin's name on a button that has to hold more than the name. */
const onButton = (c: Coin) => (widthOf(coinLabel(c)) > 12 ? c.short : coinLabel(c));
/** The first three of them by name. How many more there are is said behind it. */
const someOf = (coins: Coin[]) => coins.slice(0, 3).map((c) => esc(coinLabel(c))).join(', ');
/** What somebody has: never rounded up, or typing the number that is shown would be too much. */
const have = (n: number) => `${held.cash(n)} USDT`;
const holds = (n: number, c: Coin) => esc(`${held.amount(n)} ${c.short}`);
/** What is needed: never rounded down, or it would look like something that is there. */
const need = (n: number) => USDT(Math.ceil(n * 100 * (1 - 1e-12)) / 100);
/** A share in percent, never rounded to nothing. */
export const partOf = (share: number) => (share < 0.02 ? Number((share * 100).toPrecision(2)) : Math.round(share * 100));
/** On a button: so many coins, and what they cost. */
export const coinsFor = (c: Coin, many: number, cost: number) => `${amount(many)} ${c.short} ≈ ${USDT(cost)}`;
/** How large a change is, without its sign. */
const size = (change: number) => percent(Math.abs(change)).replace('+', '');
/** Whether a sentence gives away how much it was, or which coin, in whichever language it was written. */
const tells = (sentence: string, { symbol }: Coin) =>
  /\d/.test(sentence) || (['en', 'ko'] as const).flatMap((lang) => [symbol, coinOf(symbol, lang).short, coinOf(symbol, lang).name]).some((name) => sentence.toLowerCase().includes(name.toLowerCase()));
/** What was taken out of the memory still lies on a disk that takes no changes. */
const NOT_ERASED: Record<Lang, string> = {
  en: 'My disk does not take the change at the moment, so an older copy is still there. I try again every minute until it is gone.',
  ko: '지금 제 디스크에 쓸 수가 없어서 예전 사본이 아직 남아 있습니다. 지워질 때까지 1분마다 다시 해 보겠습니다.',
};
/** What to do when somebody else knows the words of an account. `old`: they may be those of an earlier one. */
const MOVE_AWAY: Record<Lang, (old?: boolean) => string> = {
  en: (old) => `1. In the app: Settings → Manage accounts → Open another account.\n2. Open ${old ? 'the old one' : 'this one'} again: Settings → Other accounts on this phone.\n3. Press “Send”, choose “My other account on this phone” and send everything, coin by coin.`,
  ko: (old) => `1. 앱에서 설정 → 계좌 관리 → 새 계좌 하나 더 만들기를 누르세요.\n2. 설정 → 이 폰의 다른 계좌에서 ${old ? '전에 쓰던' : '이'} 계좌를 다시 여세요.\n3. “보내기”를 누르고 “이 폰의 내 다른 계좌”를 골라, 코인을 하나씩 전부 보내세요.`,
};


/** `now`: whoever gives it gets the year as well for a day long past. */
export const dateText = (at: number, zone: string, lang: Lang, now = at): string =>
  datesIn(lang, { timeZone: zone, ...yearOf(at, now), month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(at);

/**
 * A moment on the person's own clock. Only the phone can tell which one that is. Until it has, the
 * text says UTC, and Telegram puts the reader's own time in its place.
 */
export const momentText = (at: number, zone: string | undefined, lang: Lang, now: number): string =>
  zone ? dateText(at, zone, lang, now) : `<tg-time unix="${Math.floor(at / 1000)}" format="Dt">${dateText(at, 'UTC', lang, now)} UTC</tg-time>`;

/** A time zone as people call it: "Eastern Standard Time", not "America/New_York". */
export const zoneName = (at: number, zone: string, lang: Lang): string =>
  datesIn(lang, { timeZone: zone, timeZoneName: 'long' }).formatToParts(at).find((p) => p.type === 'timeZoneName')!.value;

/** After "I did not understand". */
const TRY: Record<Lang, string> = {
  en: '\n\nTry <code>buy $10 PEPE</code>, <code>sell all PEPE</code> or <code>balance</code>.',
  ko: '\n\n<code>페페 10달러 사</code>, <code>페페 전부 팔아</code>, <code>잔고</code>처럼 보내 보세요.',
};

/** What was given in a trade, and what came back. */
interface RecordLine {
  paid: string;
  got: string;
}
const swapOf = ({ paid, got }: RecordLine) => `${cap(esc(paid))} → ${esc(got)}`;

const en = {
  // ---------- buttons ----------
  // Words only. The one picture on a button is that of a coin, or the 🧪 of practice.
  b: {
    ...SHARED.en.b,
    tryIt: '🧪 Try it with pretend money',
    openReal: 'Open a real account',
    otherLang: '한국어',
    buy: 'Buy', sell: 'Sell', balance: 'Balance', eye: 'What others see', alerts: 'Alerts', plans: 'Scheduled buys',
    add: 'Deposit', out: 'Send', more: 'More', settings: 'Settings', help: 'Help', wallet: 'Open the app', menu: '← Menu', back: '← Back',
    practiceOn: '🧪 Practice', practiceOff: 'Leave practice', topUp: '+100 pretend USDT',
    approve: 'Approve', approveOnPhone: 'Approve in the app', cancel: 'Cancel', again: 'Try again',
    words: 'Write down my 24 words', moveIn: 'Move it into my account', openDeposit: 'Open the deposit screen', openSend: 'Open the send screen',
    eyeOnPhone: 'Open in the app', search: 'Find my address', publicRecord: 'Public record', chart: 'Chart',
    sellAll: 'Sell all', sellHalf: 'Sell half', keep: 'Keep it', skip: 'Skip this time', buyNow: 'Buy now', onceMore: 'Buy once more', stopPlan: 'Delete this schedule',
    alertMe: 'Alert me instead', newAlert: '+ New alert', newPlan: '+ New scheduled buy', want: (name: string) => `Tell me when I can buy ${name}`, wantAny: 'Tell me of new coins', tell: 'Share this',
    memes: 'Memecoins', stocks: 'Stocks', coins: 'Coins', all: 'All', most: 'Nearly all', tradeList: 'What can I trade?',
    changeLimit: 'Change my limits', lines: 'When a coin falls or rises', perTrade: 'Per buy', perDay: 'Per day', fall: 'When it falls', rise: 'When it rises', noLimit: 'No limit', off: 'Off',
    cover: 'Cover amounts', uncover: 'Show amounts openly',
    stopWaiting: 'Stop waiting', hidden: 'Better hidden', waitMore: 'Tell me again then', putOff: 'Open the order I put off', notNow: 'Not now',
    wasMe: 'It was me', notMe: 'That was not me', forget: 'Delete everything', myData: 'Delete my data', yes: 'Yes, that is right', no: 'No', up: (pct: number) => `Up ${pct}%`, down: (pct: number) => `Down ${pct}%`,
    claudeNow: 'Ask Claude', claudeNo: 'No, thanks', claudeOn: 'Let Claude help', claudeOff: 'Stop asking Claude',
    questions: 'Questions', moreQuestions: 'More questions', history: 'Open my history',
  },
  /** On a button that offers the amount that does fit. */
  buyFor: (n: number) => `Buy for ${USDT(n)}`,
  planFor: (n: number) => `Schedule ${USDT(n)}`,
  practiceTag: '🧪 <i>Practice</i>\n\n',

  // ---------- first contact ----------
  /** `memes`, `stocks`: how many of them there are to trade. */
  start: (practiceOnly: boolean, memes: number, stocks: number) =>
    '<b>Everyone sees the trade. Not who made it.</b>\n\n' +
    `You trade ${memes} memecoins, ${stocks} stock tokens, gold and other coins on BNB Chain. It happens inside AnomaPay, so your wallet address is not in the public record. If a stranger could still guess that it was you, I say so before you approve.\n\n` +
    'What it costs you is time: a minute per trade, and new money should rest before you trade with it. I tell you how long.' +
    (practiceOnly ? '\n\n<i>This copy of the bot runs in practice mode only.</i>' : ''),
  noAccount: 'You have no account here yet. Open a real one, or try it with pretend money first.',
  practiceOn: (money: number) =>
    '🧪 <b>Practice is on</b>\n\n' +
    `You have ${held.cash(money)} pretend USDT. Prices are real, the money is not, and nothing is really bought or sold. A real trade may bring a little less than the market price.\n\n` +
    'Tap a coin to buy it, or type <code>buy $10 PEPE</code>.',
  /** Above the card of the order that is shown again then. */
  othersJoined: `⏩ <b>${SHARED.en.joined}</b>, in practice only.\n\n`,
  practiceToppedUp: (money: number) => `You now have ${held.cash(money)} pretend USDT.`,
  practiceOff: 'Practice is off. Your pretend money stays where it is: send <code>practice</code> to go back.',
  code: (digits: string) =>
    `🔗 <b>Your number</b>: <code>${digits}</code>\n\n` +
    'Type it on the page that you have just opened from this chat. That connects the account there with this chat. The number is good for ten minutes.\n\n' +
    'If you have not opened a page just now, do nothing.',
  accountOpen:
    '✅ <b>Your account is open (step 1 of 3)</b>\n\n' +
    'The key that moves money is on this phone and nowhere else. I hold view-only keys. They show me everything that happens in this account, so I can warn you in time, but I can never spend your money.\n\n' +
    '<b>Next:</b> write down your 24 words. If this phone or this bot is ever gone, they are the only way back to your money. Then put in a little USDT.',
  accountHere:
    '✅ <b>I am now watching this account</b>\n\n' +
    'It is the one that is open in the app. I hold view-only keys. They show me everything that happens in it, so I can warn you in time, but I can never spend your money.\n\n' +
    'If this was not you, somebody else is using your Telegram: look at the list of devices in Telegram’s settings.',
  accountChanged:
    '🔄 <b>Did you switch accounts?</b>\n\n' +
    'I am now watching the one that was just opened in the app. It has a deposit address of its own. The old account and its money are still there: its 24 words open it.\n\n' +
    'If this was not you, somebody else is using your Telegram: look at the list of devices in Telegram’s settings.',
  languageSet: 'English from now on.',

  // ---------- menu and help ----------
  menu: '<b>What would you like to do?</b>\n\nTap a button, or just type:\n<code>buy $10 PEPE</code>\n<code>sell half PEPE</code>\n<code>alert BNB above 1000</code>\n<code>buy $5 BNB every day at 9</code>\n<code>what are the fees?</code>',
  tellOthers: SHARED.en.tellOthers,
  more: (practice: boolean) => `<b>More</b>\n\nThe settings hold your limits and when I speak first.${practice ? '' : ' Practice runs on pretend money.'}\n\nThe more people use AnomaPay, the better everyone is hidden. So tell a friend. The message says nothing about you or your trades.`,
  help: (claude: string) =>
    '<b>What you can type</b>\n\n' +
    '<code>buy $10 PEPE</code>: for 10 USDT\n' +
    '<code>sell half PEPE</code>\n' +
    '<code>sell half PEPE at 2x</code>: I will ask you when the price is there\n' +
    '<code>alert BNB above 1000</code>\n' +
    '<code>buy $5 BNB every day at 9</code>\n\n' +
    'Or just a word: <code>balance</code>, <code>others see</code>, <code>deposit</code>, <code>send</code>, <code>limits</code>, <code>coins</code>, <code>practice</code>\n\n' +
    'I can only look and ask. An order goes out when you approve it in the app.\n\n' +
    'Telegram keeps chats with bots on its servers, so it could read this one.' +
    claude +
    '\n\n<i>Unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. The bot takes nothing. AnomaPay takes a few cents for carrying out a trade.</i>',
  unclear: `I did not understand that.${TRY.en}`,
  /** One word, which may have been the name of a coin. `day`, here and below: that of the list, if no newer one than that could be read. */
  noWord: (word: string, day?: string) => `“${esc(word)}” is not a coin on AnomaPay’s list${day ? ` of ${day}, the newest I have,` : ','} and not a word I know.${TRY.en}`,
  noAddress: (address: string, wallet: boolean, day?: string) =>
    `${esc(address)} is not the address of a coin on AnomaPay’s list${day ? ` of ${day}, the newest I have. It may have been added since.` : ', so there is nothing to trade there.'}${wallet ? '\n\nIf it belongs to somebody you want to pay, open “Send” in the app and paste it.' : ''}`,
  noLink: 'I do not know the coin behind that link, so it is probably not on AnomaPay’s list. To be sure, type its name.',
  noToken: (word?: string, day?: string) => `${word ? `“${esc(word)}” is not` : 'That is not'} on AnomaPay’s list${day ? ` of ${day}, the newest I have. It may have been added since.` : ', so it cannot be traded there.'}`,
  notTradable: (word: string, day?: string) => `${esc(word)} can be held and sent inside AnomaPay, but not traded there${day ? `. So it was on ${day}, on the newest list I have.` : ' right now.'}`,
  cashToken: 'USDT is the money you trade with. Which coin would you like to buy or sell?',
  noAmount: 'How much? For example <code>buy $10 PEPE</code> spends 10 USDT, and <code>alert PEPE -10%</code> waits for a 10% fall.',
  oneAtATime: 'One order at a time, please: one coin, bought with USDT or sold for USDT.\n\nFor example <code>sell all PEPE</code>, and when that is done <code>buy $20 Tesla</code>.',
  oneStep: 'One step at a time, please. You can set several, and I ask you at each. For example:\n\n<code>sell half PEPE at 2x</code>\n<code>sell 25% PEPE at 3x</code>\n<code>sell all PEPE at 5x</code>',
  onlyUsdt: 'All amounts are in USDT. One USDT is about one dollar, so <code>buy $10 PEPE</code> spends about 10 dollars.',
  onlyTimes:
    'I can ask you to buy one coin for a fixed amount, every day, every week or every month (from the 1st to the 28th). Nothing else runs on a schedule.\n\n' +
    '<code>buy $5 BNB every day at 9</code>\n<code>buy $20 Tesla every Monday at 8pm</code>\n<code>buy $50 gold every month on the 15th</code>',
  alone: 'I never trade by myself. I can tell you when a price is reached, and then you decide. Type for example <code>alert BNB above 1000</code>.',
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
  typedYes: (button: string) => `Please press “${button}” below. A typed yes does not count, so that nothing happens by mistake.`,
  typedYesTo: 'If something is waiting for your yes, please press its button. A typed yes does not count, so that nothing happens by mistake.',
  nothingOpen: 'No order is waiting, so nothing will be traded.\n\nPrice alerts and scheduled buys can be stopped in their lists.',
  tooLate: 'It is already on its way and cannot be stopped. I will tell you here when it is done.',
  thanks: 'You are welcome.',
  secret: (what: 'words' | 'key', deleted: boolean, several: boolean) =>
    `🔒 <b>That looked like ${what === 'words' ? 'secret words' : 'a secret key'}. ${deleted ? 'I deleted your message' : 'Please delete your message'}${several ? 's' : ''}${deleted ? '' : ' now'}</b>\n\n` +
    `I kept nothing. But chats with bots pass through Telegram’s servers, so ${what === 'words' ? 'they' : 'it'} may no longer be secret.${what === 'key' ? '\n\nIf it was only the number of a transaction, all is well.' : ''}\n\n` +
    `<b>If ${what === 'words' ? 'they belong' : 'it belongs'} to an account of yours, move your money to a new one:</b>\n${MOVE_AWAY.en(true)}\n\n` +
    'Type such a secret only in the app itself. I never ask for it.',
  maybeWords:
    'I did not understand that. Try <code>buy $10 PEPE</code> or <code>balance</code>.\n\n' +
    'If these were secret words of an account, delete your message now and type them only in the app itself. I passed nothing on.',
  oldButton: 'That button no longer works.',
  pressIt: 'Please press this button. Typing it does not open anything.',
  tooFast: 'That was a lot at once. Please try again in a few seconds.',
  onlyText: 'I can only read text. Type for example <code>buy $10 PEPE</code>, or tap Menu.',
  yourId: (id: number) => `Your Telegram ID is <code>${id}</code>. If you run this bot, put it into OPERATOR_CHAT_ID to be told when something breaks.`,

  // ---------- questions ----------
  // The same facts as on the web page, under “Questions” and “What it cannot hide”.
  questions: '<b>Questions</b>\n\nTap one, or just type yours.',
  asks: {
    what: 'What is this bot?', real: 'Does it really work?', instead: 'Why not AnomaPay’s app?', private: 'Is it private?', others: 'What do others buy?', wait: 'When should I trade?', connect: 'Do I connect a wallet?', safe: 'Is my money safe?', words: 'If I lose my phone', cost: 'What does it cost?', time: 'How long it takes', where: 'Who can use it?', law: 'A way around the rules?', gone: 'If it all stops', stocks: 'Are stocks real?', none: 'What is not on offer?', advice: 'What should I buy?', history: 'My history',
  } as Record<Topic, string>,
  answers: {
    what:
      '<b>What is this bot?</b>\n\nA trading bot that does not give away who trades. Your trades run inside AnomaPay, a private payment system by Anoma: everyone can see them in the public record, but not whose they are. Each time I tell you how well you are hidden, and I speak first when a price moves.\n\n' +
      `I am unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. All of the code is public:\n${SOURCE.replace('https://', '')}`,
    real: `<b>Does it really work?</b>\n\nYes. You are talking to me in Telegram, and all of my code is public.\n\n${TRIED.en} So start with very little.`,
    instead:
      '<b>Why not AnomaPay’s own app?</b>\n\nYou can trade privately there, too. Here you also hear, before you approve, how easily a stranger could tell that the trade is yours, and what would hide you better. I watch your hidden balance and speak first. And an order is one line of chat.\n\n' +
      'Your account from there does not open here. But you can send money from it to your AnomaPay address here (in the app’s settings), and a stranger sees nothing of that.',
    private:
      '<b>Can others tell that it was me?</b>\n\nNot from the public record. It shows which coin, how much and when, but not who.\n\nThey can still guess, for example when you trade right after your money came in. “What others see” tells you how easy that is.\n\n' +
      'It takes zero-knowledge proofs: each shows that a trade is in order, and not whose it is. AnomaPay’s servers make them, so they see each trade and your IP address, but get no name. I see your balance and your trades, to warn you in time. Telegram could read this chat.',
    others:
      '<b>What do others buy?</b>\n\nThe public record does not say who buys what. So you cannot copy anybody here, and nobody can copy you.',
    wait:
      '<b>Why wait, and how long?</b>\n\nFrom your first trade on, there is no address that anybody could follow or copy. But everyone can see your deposit and its time, and a trade minutes later looks like yours. Once ten others have put in as much in between, it could be any of theirs, too. So a small trade is hidden sooner than a large one.\n\n' +
      'You wait once per deposit, not before every trade. You can also trade at once: then I say before you approve that it is easy to link to you.',
    connect:
      '<b>Do I connect a wallet?</b>\n\nNo. You get an account of your own here and send USDT to its deposit address, from an exchange or from any wallet, on BNB Chain (BEP-20). Cards and bank transfers do not work.\n\n' +
      'The first time, about a cent in BNB has to come along for the network. The deposit screen shows the address, and how much it takes.',
    safe:
      '<b>Can you take my money?</b>\n\nNo. The key that moves money is on your phone. I only have view-only keys: I can look, but not pay. I look because I could not warn you by myself otherwise. If you would rather not have that, use the app alone, in a browser. It still warns you before each trade.\n\n' +
      'Still, start with very little. This is new and nobody has audited it. And someone who breaks into my server could show you a false app the next time you open it here, and that one could take your money.',
    words:
      '<b>What if I lose my phone?</b>\n\nYour 24 words bring everything back: open the app on a new phone, say that you already have an account, and type them in. Without them nobody can do that, not even I.\n\n' +
      'You find them in the app’s settings. Write them on paper, and never type them into a chat.\n\nSo that whoever finds the phone gets nowhere, turn on “Lock with fingerprint or face” there, too.',
    cost:
      '<b>What does it cost?</b>\n\nI take nothing. AnomaPay takes a fee for carrying out a trade, usually a few cents. The price can also be a little worse than the market’s. The app shows both before you approve. After that you get what it says, at most half a percent less, or nothing is traded and your money stays.\n\n' +
      'There is no smallest amount, but of less than 1 USDT the fee takes a large part. Your first deposit also costs a network fee: about a cent, in BNB.',
    time:
      '<b>How long does a trade take?</b>\n\nAbout a minute. That is how long AnomaPay needs to hide who did it, so I am not for racing others to a coin.\n\n' +
      'You can close the app meanwhile. I will tell you here when it is done.',
    where:
      '<b>Who can use it?</b>\n\nAdults (18+), for personal use, wherever AnomaPay serves. It does not serve the United States, for example. Practice works everywhere.\n\n' +
      'Nobody asks for a name, an email or papers.\n\n' +
      'Telegram allows bots like me as long as their screens open in the phone’s browser and not inside Telegram.',
    law:
      '<b>Is this a way around the rules?</b>\n\nNo. Every deposit, trade and payment goes through AnomaPay’s servers. Anoma says that AnomaPay follows the rules on knowing customers and against money laundering, and that whoever runs those servers checks for that. I add no way around it.\n\n' +
      'I am here to hide you from strangers who copy your trades or look into your wallet.',
    gone:
      '<b>What if it all stops?</b>\n\nIf I stop: your money is in AnomaPay, not with me. Your 24 words open the same account in any browser, without me. Without them it would be out of reach, because only a page that I open can get at the key on your phone.\n\n' +
      'If AnomaPay stops: you cannot trade or take money out with me until it runs again. In November 2026 it froze accounts for a time while a fault was being repaired. Put in only what you can wait for.',
    stocks:
      '<b>Are the stock tokens real shares?</b>\n\nNot the share itself: what you hold is a token. Anoma says that each is backed by one real share, kept by a custodian. Only a Sandisk token stands for eight.\n\n' +
      'You buy and sell them here like any coin: for USDT, and without your address in the record.',
    none:
      '<b>What is not on offer?</b>\n\nNo leverage, no short selling, no futures: you trade with the money you have. I copy nobody’s trades, and I never trade on my own.\n\n' +
      'Nor do I make pictures of your profit to show around. The public record holds the amount of every trade, so a single percentage would lead anyone to yours.\n\n' +
      'There is no airdrop, no coin of mine, no interest, and no reward for inviting friends. Whoever promises you one of these is not me.',
    advice:
      '<b>What should I buy?</b>\n\nThat is for you to decide. I give no advice, and I do not know where a price goes.\n\n' +
      'I can show you what there is to trade, and tell you when a price moves.',
    history:
      '<b>Where is my history?</b>\n\nIn the app, under “History”: every deposit, payment and trade, with its time.\n\n' +
      'For your own records, or for taxes, you can copy it there as a table.',
  } as Record<Topic, string>,
  /** To the same question as `real`, in the chat on the web page. `bot`: missing as long as nobody answers in Telegram. */
  realOnPage: (bot?: string) =>
    `<b>Does it really work?</b>\n\n${bot ? `Yes, and in Telegram, too: ${bot.replace('https://', '')}\n\nThis chat on the web page runs the same code` : 'I am not in Telegram yet. This chat on the web page runs my real code'}, with pretend money.\n\n${TRIED.en}`,
  /** A question about a coin. Its price is all there is to say. */
  aboutCoin: (c: Coin, px: number | undefined) =>
    `${c.emoji} <b>${title(c)}</b>\n${px === undefined ? 'No price at the moment' : `Price now ${price(px)} USDT`}\n\n${c.shelf === 'stock' ? `${SHARED.en.stock(c.shares)}\n\n` : ''}I can tell you the price, and when it moves. Whether it is worth buying is for you to decide.`,

  // ---------- choosing ----------
  list: (memes: string, stocks: string, coins: string, day?: string) =>
    `<b>What you can trade</b>\n\n<b>Memecoins</b>\n${memes}\n\n<b>Stock tokens</b>\n${stocks}\n\n<b>Coins</b>\n${coins}\n\nYou buy and sell everything with USDT on BNB Chain.${day ? ` This is AnomaPay’s list of ${day}, the newest I have.` : ''}`,
  pickCoin: (n: number | undefined) => `<b>What would you like to buy${n === undefined ? '' : ` for ${USDT(n)}`}?</b>\nTap one, or paste the contract address of a coin.`,
  pickAlertCoin: '🔔 <b>Which coin should I watch?</b>',
  pickWay: (c: Coin, pct: number) => `${c.emoji} <b>${title(c)}</b>\n\nShall I tell you when it has risen by ${pct}%, or when it has fallen by ${pct}%?`,
  pickAlertLine: (c: Coin, px: number) => `${c.emoji} <b>${title(c)}</b>\nPrice now ${price(px)} USDT\n\nHow far must it move before I tell you? Tap one, or type a price or a percentage.`,
  pickPlanCoin: '🗓️ <b>What would you like to buy regularly?</b>',
  pickPlanAmount: (c: Coin) => `${c.emoji} <b>${title(c)}</b>\n\nHow much each time? Tap an amount, or type your own.`,
  pickPlanEvery: (c: Coin, n: number) => `${c.emoji} <b>${USDT(n)} of ${title(c)}</b>\n\nHow often should I ask? For another time, type for example <code>buy $${cash(n)} ${esc(c.short)} every Friday at 21:30</code>.`,
  /** Behind "buy 2 Tesla": 2 was read as USDT. */
  orMany: (c: Coin, n: number, cost: number) => `\n\nI read ${amount(n)} as USDT. ${amount(n)} ${esc(c.short)} would cost about ${USDT(cost)}.`,
  soMany: (c: Coin, n: number, cost: number) => `\n\n${amount(n)} ${esc(c.short)} would cost about ${USDT(cost)}. I take orders in USDT${cost / n < 5 ? '' : ', and you can buy less than one'}.`,
  /** `money`: missing where nobody here knows how much there is. */
  pickAmount: (c: Coin, px: number | undefined, money: number | undefined, more = '') =>
    `${c.emoji} <b>${title(c)}</b>\n${px === undefined ? '' : `Price now ${price(px)} USDT\n`}${money === undefined ? '' : `You have ${have(money)} to spend`}${more}\n\nHow much would you like to spend? Tap an amount, or type your own. Round ones are common, so they stand out less.`,
  dayUsedUp: (c: Coin, px: number | undefined, limit: number, spent: number) => `${c.emoji} <b>${title(c)}</b>${px === undefined ? '' : `\nPrice now ${price(px)} USDT`}\n\nYour limit is ${USDT(limit)} per day, and you have spent ${USDT(spent)} today. You can buy again tomorrow, or change the limit.`,
  pickSell: (share: number | undefined) => `<b>What would you like to sell${share === undefined ? '' : share >= 1 ? ' all of' : ` ${Number((share * 100).toFixed(1))}% of`}?</b>`,
  nothingToSell: 'You have nothing to sell yet.',
  noneTraded: 'What you have cannot be sold through me right now: it is not on my list of the coins that AnomaPay trades. It stays in your account. The app has the newest list.',
  /** `what`: "20 USDT" or "100 PEPE", which they want to sell. */
  soMuch: (what: string, share: number) => `\n\n${what} is ${share > 1 ? 'more than you have' : share < 0.001 ? 'less than 0.1% of that' : `about ${partOf(share)}% of that`}.`,
  pickShare: (c: Coin, units: number, value: number | undefined, more = '') =>
    `${c.emoji} <b>${title(c)}</b>\nYou have ${holds(units, c)}${value === undefined ? '' : `, worth ${have(value)}`}${more}\n\nHow much would you like to sell? Tap one, or type for example 30%.\n\nExactly what you bought, or half of it, is easy to recognise, so I round the amount. Only “All” stays exact: to hide better, choose “Nearly all”.`,
  notHeld: (c: Coin) => `You have no ${title(c)}.`,

  // ---------- orders ----------
  buyCard: (c: Coin, spend: number, expected: number, px: number, onPhone: boolean) =>
    `<b>Buy ${title(c)} with ${USDT(spend)}</b>\n\n${c.emoji} about ${some(expected, c)}\nPrice ${price(px)} USDT\n\nNothing is bought until you approve${onPhone ? ' in the app' : ''}. You have ${MINUTES} minutes.`,
  sellCard: (c: Coin, units: number, share: number, expected: number, change: number | undefined, onPhone: boolean) =>
    `<b>Sell ${share >= 1 ? 'all' : `${partOf(share)}% of`} your ${title(c)}</b>\n\n${c.emoji} ${some(units, c)}${share >= 1 ? '' : ' (rounded)'}\n💵 about ${USDT(expected)}${change === undefined ? '' : `\n${percent(change)} compared with what you paid`}\n\nNothing is sold until you approve${onPhone ? ' in the app' : ''}. You have ${MINUTES} minutes.`,
  paused: 'AnomaPay has paused its service on BNB Chain for now. Your money is where it was. Please try again later.',
  noPrice: (c: Coin, since?: string) => (since ? `I have had no price for ${title(c)} since ${since}. Please try again later.` : `I could not get a price for ${title(c)} just now. Please try again in a moment.`),
  crumb: (c: Coin) => `What you have of ${title(c)} is worth less than AnomaPay’s fee of about 0.03 USDT. A trade would leave nothing of it.`,
  tooLittle: (money: number, want: number) => `You have ${have(money)} to spend, and this order needs ${need(want)}.`,
  overTrade: (limit: number, want: number) => SHARED.en.over.trade(USDT(limit), need(want)),
  overDay: (limit: number, spent: number, total: number) => SHARED.en.over.day(USDT(limit), USDT(spent), need(total)),
  /** Where nobody here knows what was spent today. */
  overDayAtOnce: (limit: number, want: number) => `Your limit is ${USDT(limit)} per day, and this buy alone is ${need(want)}.`,
  /** These two stand before the reason. */
  noOrder: 'No order was made. ',
  noPlan: 'Nothing was scheduled. ',
  orderGone: 'I cannot find that order.',
  orderClosed: 'That order is already closed.',
  orderExpired: `The ${MINUTES} minutes are over and the price may have moved. Try again to get a new one.`,
  orderChanged: 'Your balance or your limits changed after I showed this order, so it was not made.',
  approveOnPhone: 'Real orders are approved in the app: press the button under the order.',
  cancelled: 'Cancelled. Nothing was traded.',
  cancelledRest: 'Cancelled. What you approved before that is already on its way, though, and cannot be stopped. I will tell you here when it is done.',
  sent: (c: Coin, side: 'buy' | 'sell') =>
    `📨 <b>Your order is on its way</b>\n${cover(en.step[side === 'buy' ? 'buying' : 'selling'](c))}\n\nAnomaPay is now hiding who traded. That takes about a minute. You can close the app: I will tell you here when it is done.`,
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
  lost: (step: string, minutes: number, payment = false) =>
    `⚠️ <b>No sign of it after ${minutes} minutes</b>\n${cover(step)}\n\n${payment ? 'It most likely did not go out. But a payment has no time limit and can still go out late, so look into the history in the app before you send it again.' : 'I treat it as not done and have stopped waiting. Your balance shows what you really have.'}`,
  done: (side: 'buy' | 'sell') => `✅ <b>Your ${side === 'buy' ? 'purchase' : 'sale'} is done</b>`,
  /** `change`: of a sale, against what the coins had cost. */
  receipt: (r: RecordLine, change?: number) => cover(swapOf(r) + (change === undefined ? '' : `, ${percent(change)} compared with what you paid`)),
  /** After the first purchase: that somebody watches it from now on. How far it may fall or rise until then. */
  watched: (fall: number | null, rise: number | null) => {
    const line = [fall !== null && `falls ${fall}%`, rise !== null && `rises ${rise}%`].filter(Boolean).join(' or ');
    return line && `\n\n🔔 I will tell you when it ${line}.`;
  },
  /** `fee`: without it the numbers would not add up. */
  cashLeft: (fee: string, money: number) => `\nAnomaPay’s fee: ${cover(fee)}\nLeft to spend: ${cover(have(money))}`,
  /** What everybody can read of it. `first`: the first trade there is. What an ordinary bot would have shown, and how long a real trade takes, is worth a line that time only. */
  inPublic: (practice: boolean, first = false, still = '') => `\n\n👁️ ${practice ? 'What others would see of a real trade' : 'What others see'}\n<blockquote>Coin, amount, time: public\nTrader: ${bar('hidden')}${first ? '\nAn ordinary bot: your address' : ''}</blockquote>${still}${first && practice ? `\n<i>${SHARED.en.shortened}</i>` : ''}`,
  /** Above the button that opens a chart. */
  chartNote: '<i>If you open the chart, DexScreener sees your IP address and which coin you look at.</i>',
  /** Above the button that opens the record. */
  recordNote: '<i>If you open the public record, BscScan sees your IP address and which trade you look at.</i>',
  /** Nobody has told of this trade. What was paid is only known together with AnomaPay’s fee then. */
  elsewhere: (side: 'buy' | 'sell', r: RecordLine, off: boolean) => `❓ <b>A ${side === 'buy' ? 'purchase' : 'sale'} was made${off ? ' while I was off' : ''}. Was that you?</b>\n${cover(swapOf(r))} (fee included)\n\n${off ? en.whileOff : en.notThroughMe}`,
  swapped: (r: RecordLine, off: boolean) => `❓ <b>Coins were swapped${off ? ' while I was off' : ''}. Was that you?</b>\n${cover(swapOf(r))} (fee included)\n\n${off ? en.whileOff : en.notThroughMe}`,
  /** The bot was not there when it was done, so it knows no better than anybody whether that was the person. */
  whileOff: 'I was not running at that time, so the app could not tell me about it. If that was you, all is well. <b>If not, press the button below.</b>',
  notThroughMe: 'This was done with your account but not through me, perhaps on another device. If that was you, all is well. <b>If not, press the button below at once.</b>',
  wasMe: 'All right. I keep watching.',
  notMe: `⚠️ <b>Then somebody else knows your 24 words. Move your money now.</b>\n\n${MOVE_AWAY.en()}`,

  // ---------- money in and out ----------
  /** `moved`: the person has moved it in from the deposit address. Else it may have come from another AnomaPay account, and then nobody sees it. */
  arrived: (n: number, total: number, first: boolean, moved: boolean) =>
    `💵 <b>Now in your hidden account</b>\n${cover(USDT(n) + (Math.abs(total - n) < 0.01 ? '' : `. You have ${have(total)} to spend.`))}\n\n` +
    `👁️ ${moved ? 'A stranger can see that this money came in. If you trade right away, that trade is' : 'If it came from an ordinary address, a stranger can see that. A trade right away is then'} easy to link to you. The longer the money rests and the smaller the trade, the harder it is to tell.` +
    (first ? '\n\n<b>Last of 3 steps:</b> your first trade. Shall I tell you when you are better hidden?' : ''),
  arrivedCoin: (what: string, known: 'price' | 'name' | 'nothing') =>
    `📥 <b>${known === 'nothing' ? 'An unknown coin' : 'A coin'} has arrived</b>\n${cover(cap(esc(what)))}\n\n` +
    { price: 'To tell you about gain and loss, I count it as bought at the price of this moment.', name: 'I could not get a price for it just now, so I cannot tell you about gain and loss.', nothing: 'I cannot say what it is called, how much it is or what it is worth. If you do not know where it came from, leave it alone.' }[known],
  sentOut: (what: string, open: boolean) =>
    `✅ <b>Your payment went through</b>\n${cover(cap(esc(what)))}\n\n👁️ ${open ? 'A stranger can see the amount and the address it went to. No record says that it came from you, but if the amount matches a deposit or a sale of yours, they can guess.' : 'A stranger cannot see who paid whom, or how much.'}`,
  leftUnasked: (what: string, off: boolean) =>
    `${off ? '❓ <b>Money was sent while I was off. Was that you?</b>' : '⚠️ <b>Did you send this money?</b>'}\n\n${cover(cap(esc(what)))} left your hidden account, and the app ${off ? 'could not tell me about it' : 'did not tell me about it'}. If you sent it yourself, all is well.\n\n<b>If not, somebody else knows your 24 words. Move your money now.</b>\n${MOVE_AWAY.en()}`,
  waiting: (n: number) =>
    `📥 <b>Your deposit has arrived</b>\n\n${cover(USDT(n))} is still at your deposit address, where everyone can see it. Move it into your hidden account on the next screen.`,
  /** All the rest stands on the screen that this leads to. */
  /** `sees`: it looks into this account. */
  deposit: (sees: boolean) => `➕ <b>Deposit</b>\n\nOpen the deposit screen. Your deposit address stands only there. Do not trust an address that is written in a chat.\n\n${sees ? 'I tell you here when the money has arrived.' : 'I do not look into your account, so that screen is where you see when the money has arrived.'}`,
  depositPractice: 'In practice you get pretend money instead of making a deposit. In a real account, the deposit screen would open here.',
  withdraw: '📤 <b>Send money</b>\n\nYou send from the app yourself: I cannot move money. Once you have put in the address, that screen says what others will see.',
  withdrawPractice: '📤 <b>Send money</b>\n\nYou do this in the app. Pretend money does not really leave. Once you have put in an address, that screen says what others would see.',

  // ---------- balance ----------
  balanceUnread: 'I have not been able to read your balance yet. Please try again in a moment.',
  /** To whoever does not want the bot to look into their account. */
  notMine: 'I do not look into your account, as you wanted. So your balance and what others see are only in the app, and there you also check a trade and approve it.',
  /** `soon`: what was traded a moment ago and does not show in here yet. */
  balance: (total: number, lines: string[], unpriced: boolean, ageMinutes: number | undefined, soon?: string) =>
    `💰 <b>${have(total)}</b>${unpriced ? '\n<i>without the coins that have no price right now</i>' : ''}\n\n${lines.join('\n')}${soon ? `\n\n${soon}` : ''}\n\n👁️ Others see: ${bar('hidden')}${ageMinutes ? `\n\n<i>Read ${ageMinutes} minutes ago</i>` : ''}`,
  soonBought: (c: Coin) => `What you just bought (${esc(coinLabel(c))}) usually shows up here within a minute.`,
  soonSold: 'The money from your sale usually shows up here within a minute.',
  cashLine: (money: number) => `💵 Cash: ${have(money)}`,
  /** `lines`: what of each coin lies in AnomaPay in all, which is all that can be counted. */
  inThere: (lines: string[], more: number) => `\n\nAll that anyone can count is the total. In AnomaPay lie right now:\n${lines.join('\n')}${more ? `\nand ${more} more` : ''}`,
  holding: (c: Coin, units: number, value: number | undefined, change: number | undefined) =>
    `${c.emoji} ${esc(coinLabel(c))}: ${value === undefined ? `${holds(units, c)} (no price right now)` : `${have(value)}${change === undefined ? '' : `, ${percent(change)}`}`}`,
  nameless: (c: Coin) => `${c.emoji} ${c.short}: not on my list of coins, so I cannot say how much it is`,

  // ---------- what others see ----------
  eye: {
    ...SHARED.en.eye,
    /** Below "Trader: hidden", where a trade that is done can be linked all the same. */
    but: (answer: string) => `Even so: ${uncap(answer)}`,
    title: '👁️ <b>What others see</b>',
    nothing: 'Nothing about you is public yet.',
    estimate: '<i>This is a rule of thumb and can be wrong.</i>',
    canFind: 'What a stranger can find',
    couldFind: 'With real money, a stranger could find',
    line: (when: string, what: string) => `\n• ${when}  ${what}`,
    in: (what: string, unsure: boolean) => (unsure ? `${esc(what)} came in` : `an address put in ${esc(what)}`),
    out: (what: string, unsure: boolean) => (unsure ? `${esc(what)} went out` : `an address was paid ${esc(what)}`),
    /** Stands in brackets behind money that a stranger sees only then. */
    onlyIf: { in: 'if from an ordinary address', out: 'if to an ordinary address' },
    /** `withFee`: AnomaPay's fee is in that sum. The public record does not say how much it was, and nobody here knows. */
    trade: (r: RecordLine, withFee: boolean) => `${swapOf(r)}${withFee ? ' (fee included)' : ''}`,
    now: 'right now',
    atAddress: (n: number) => `${USDT(n)} at your deposit address`,
    left: (n: number) => `\n… and ${n} more. The app shows them all.`,
    hidden: `\n\nTrader, balance: ${bar('hidden')}`,
    practice: '\n\n<i>Practice never reaches the public record.</i>',
    /** How many others have put in as much as the largest sum that is hidden that well, and as the next one. Whoever has put in more is among both. */
    sofar: (now: readonly Place[], v: Verdict): string => {
      if (v.others === undefined || v.way[0]!.tie.clue === 'soon') return SHARED.en.eye.why(v);
      const [at, next] = edgeOf(now);
      // Of whom no node has told yet, nothing is said here. That they are not known is said above.
      const more = !next || next.asPut || next.others === undefined ? '' : next.others ? `, ${next.others} of them ${USDT(next.amount)} or more` : `, but nobody ${USDT(next.amount)}`;
      const said = at ? `${at.others} other${at.others === 1 ? ' has' : 's have'} put in ${USDT(at.amount)} or more${more}` : `nobody else has put in even ${USDT(next!.amount)}`;
      return `Since your deposit, ${said}.${v.joined ? ' In practice they come at a press.' : ''}${v.partly ? ` ${SHARED.en.eye.partly}` : ''}${next?.asPut ? ` ${SHARED.en.eye.asPut(next.amount)}` : ''}`;
    },
    better: `<blockquote expandable><b>To hide better</b>\n${Object.values(SHARED.en.eye.tips).map((x) => `• ${x}`).join('\n')}\n\nAll money in AnomaPay lies at one address, and everyone can see it grow. So I count how many others have put in as much as you. Each address counts as one person, however often it puts something in.</blockquote>`,
  },
  /** Is the person's own address in the public record of their last trade? */
  search: {
    result: (found: boolean): string =>
      (found
        ? `🔎 <b>Your address is in this record</b>\n\nThat should never happen: anyone can tell that your last trade was yours. Please stop trading here and tell us:\n${REPORT.replace('https://', '')}`
        : '🔎 <b>Your address is not in this record</b>\n\nI read the whole public record of your last trade, and your deposit address is not in it.') +
      '\n\nI got the record from a public server. It knows that somebody looked at this trade, not who. If you open the record yourself, BscScan sees your IP address.',
    silent: '🔎 <b>I could not look just now</b>\n\nNo public server has answered. Please try again in a moment.',
  },
  /** `sum`: as much is to be traded. `days`: about how long until enough others have put in as much. `order`: one was put off with it. `long`: their browser may have deleted the key by then. */
  waitCrowdSet: (sum: number, days: number | undefined, order: boolean, long: boolean) =>
    `🔔 <b>I will tell you when you are better hidden</b>\n\nI wait until enough other users have put in ${USDT(sum)} or more. ${days === undefined ? 'How long that takes cannot be said right now.' : SHARED.en.takes(days)} After that I will wait up to 12 more hours, so that nobody can work out when I told you.${order ? '\n\nI will bring your order back then.' : ''}${long ? '\n\nUntil then, please tap something in the app once a week. After a week without a tap, the browser on your phone may delete your key. Your 24 words bring it back either way.' : ''}`,
  askToTap: `🔑 <b>Please open the app and tap something in it</b>\n\nAs far as I know, nobody has tapped anything there for five days. After a week, the browser on your phone may delete what the app has stored, and your key with it. Opening it and looking is not enough.\n\nIf you have used it without this chat, for example from a bookmark, all is well: I cannot hear of that.\n\nYour 24 words bring it back either way.`,
  notWaiting: 'All right. I am not waiting any more.',
  /**
   * `well`: there are so many others that the time gives nothing away. `better`: about so many `days` from now there will be. `hint`: about as much
   * came in, and no waiting changes that. `putOff`: the order that waited for this.
   */
  goodMoment: (sum: number, others: number, then: 'well' | 'better' | 'hint', days: number | undefined, putOff: string | undefined) =>
    `👁️ <b>You are ${then === 'well' ? 'well' : 'better'} hidden now</b>\n\nSince your money came in, ${others} other user${others === 1 ? ' has' : 's have'} put in ${USDT(sum)} or more. ` +
    (then === 'well' ? 'A trade of that size is hard to link to you now.' : 'If you trade that much now, a stranger could still narrow it down to a few people. ') +
    (then === 'hint' ? 'It is about as much as you put in, and that stays a hint however long you wait. A smaller amount hides better.' : then === 'well' || days === undefined ? '' : SHARED.en.hardIn(days)) +
    (putOff ? `\n\nThe order you put off: ${cover(putOff)}` : ''),

  /** They wait to be better hidden, and for a day nobody could say how many others there are. */
  noCount: (since: string) =>
    `👁️ <b>I cannot tell yet when you will be better hidden</b>\n\nSince ${since} no public server has told me who puts in how much, so I cannot count the other users. I keep trying and will tell you once I know.\n\nIf you do not want to wait for that: the more time between your deposit and a trade, the better. A day is much better than an hour.`,

  // ---------- the bot speaks first ----------
  late: (when: string) => `<i>That was on ${when}. I could not tell you sooner.</i>`,
  stop: (c: Coin, change: number, cost: number, value: number, line: number) =>
    `📉 <b>A coin is down ${line}% or more</b>\n${cover(`${title(c)} is down ${size(change)} since you bought it. You paid ${USDT(cost)}, now it is worth ${USDT(value)}.`)}\n\nSell? Nothing is sold until you approve.\n\nYou can change the ${line}% in the settings.`,
  profit: (c: Coin, change: number, cost: number, value: number, line: number) =>
    `📈 <b>A coin is up ${line}% or more</b>\n${cover(`${title(c)} is up ${size(change)} since you bought it. You paid ${USDT(cost)}, now it is worth ${USDT(value)}.`)}\n\nTake the profit? Nothing is sold until you approve.\n\nYou can change the ${line}% in the settings.`,
  kept: (c: Coin) => `${title(c)} stays. I will stay quiet about it until the price has come halfway back, or you buy more.`,

  /** `fall`, `rise`: how far a coin that was bought may go before the bot speaks, in percent. `wanted`: the coins that somebody waits for. */
  /** `hidden`: for how much somebody waits to be better hidden, and the order that is to come back then. */
  alerts: (lines: string[], fall: number | null, rise: number | null, wanted: string[], hidden?: { sum: number; putOff?: string }) => {
    const also = [fall !== null && `falls ${fall}%`, rise !== null && `rises ${rise}%`].filter(Boolean).join(' or ');
    const waits = [
      ...(wanted.length ? [`<b>Once you can buy it</b>\n${wanted.map(esc).join('\n')}`] : []),
      ...(hidden ? [`<b>Once you are better hidden</b>\nA trade of ${USDT(hidden.sum)}${hidden.putOff ? `\nThe order you put off: ${esc(hidden.putOff)}` : ''}`] : []),
    ];
    const set = [...(lines.length ? [lines.join('\n')] : []), ...waits];
    return `🔔 <b>Alerts</b>\n\n${set.length ? `${set.join('\n\n')}\n\nTap one below to delete it.` : 'None yet.'}\n\nTo add one, type <code>alert BNB above 1000</code> or <code>alert PEPE -10%</code>.${also && `\n\nI also tell you when a coin you bought ${also}.`}`;
  },
  alertLine: (c: Coin, when: 'above' | 'below', px: number) => `${c.emoji} ${esc(coinLabel(c))} ${when} ${price(px)} USDT`,
  /** The same on a button. */
  alertShort: (c: Coin, when: 'above' | 'below', px: number) => `${onButton(c)} ${when} ${price(px)}`,
  alertHead: '🔔 <b>I will tell you when it happens</b>\n\n',
  alertSet: (line: string, now: number, change: number) => `${line}\n\nNow ${price(now)} USDT. ${size(change) === '0%' ? 'It is almost there.' : `It has to ${change > 0 ? 'rise' : 'fall'} another ${size(change)}.`}`,
  /** What such a line was counted from, where that is not the price now. */
  ofCost: (pct: number, when: 'above' | 'below') => ` That is ${pct}% ${when} what you paid.`,
  alertPassed: (c: Coin, now: number) => `${title(c)} is already there: ${price(now)} USDT.`,
  alertFar: (c: Coin, target: number, now: number) => `${c.emoji} <b>${title(c)}</b>\n\n${price(target)} USDT is far away from the price now, ${price(now)} USDT. Is that the price you mean?`,
  /** Below a message that would otherwise have buttons to trade this coin. */
  untraded: '\n\nAnomaPay does not trade this coin at the moment.',
  alertHit: (c: Coin, target: number, now: number, change: number) => `🔔 <b>${esc(coinLabel(c))} reached ${price(target)} USDT</b>\n\nNow ${price(now)} USDT, ${percent(change)} since you set this\u00a0alert.\n\nNothing was traded.`,
  /** What somebody wants to do later, in few words, and as a question. */
  later: SHARED.en.later,
  order: SHARED.en.order,
  laterAsk: (wish: Later) => `${cap(en.later(wish))}?`,
  laterSet: (wish: Later) => `When the price is there, I will ask you: <b>${en.laterAsk(wish)}</b>\nNothing is traded until you approve.`,
  laterDue: (c: Coin, target: number, now: number, change: number, wish: Later) =>
    `🔔 <b>${esc(coinLabel(c))} reached ${price(target)} USDT</b>\n\nNow ${price(now)} USDT, ${percent(change)} since you asked.\n\n${cover(en.laterAsk(wish))} Nothing is traded until you approve.`,
  /** A price stays away, so nobody watches what they asked for. */
  blind: (coins: Coin[], since: string) =>
    `⚠️ <b>I cannot watch some prices</b>\n${cover(`${someOf(coins)}${coins.length > 3 ? ` and ${coins.length - 3} more` : ''}`)}\n\nNo price has come in since ${since}. Until it is back, I cannot send you price alerts or tell you when a coin you bought has fallen or risen a lot. After that I go on watching by myself.`,
  tooManyAlerts: (most: number) => `I keep up to ${most} alerts. Please delete one first.`,

  /** Coins that AnomaPay does not trade yet. */
  anyNew: 'Any new coin',
  /** `byName`: there it has to have this very name, or nobody would know that it is the one. */
  wantSet: (what: string, byName: boolean) =>
    `🔔 <b>I will tell you when you can buy it</b>\n${esc(what)}\n\nI look at AnomaPay’s list every ten minutes.${byName ? ' I know it only if it has this name or ticker there.' : ''} I only tell you. I buy nothing.`,
  /** A name that could never be recognised there. */
  wantByTicker: (word: string) => `I would not recognise “${esc(word)}”: on AnomaPay’s list the names are in English. Please send me its ticker or its contract, for example <code>tell me when WIF is listed</code>.`,
  wantDeaf: (practice: boolean): string => (practice ? 'I know pretend money only, so I do not hear of new coins.' : 'I cannot read AnomaPay’s list from here right now, so I would not hear of a new coin.'),
  wantHere: (c: Coin) => `${title(c)} is here already. You can trade it now.`,
  /** `contract`: where only its name was typed. */
  wantCame: (c: Coin, contract?: string) =>
    `🆕 <b>You can buy ${title(c)} now</b>\n\nYou wanted to know when AnomaPay has it.${contract ? `\n\nTwo coins can have the same name. Before you buy, check that this is the contract of the one you mean:\n<code>${contract}</code>` : ''}`,
  newCoins: (coins: Coin[], many: number) =>
    `🆕 <b>AnomaPay has ${many === 1 ? 'a new coin' : `${many} new coins`}</b>\n${coins.map((c) => `${c.emoji} ${title(c)}`).join('\n')}${many > coins.length ? `\nand ${many - coins.length} more` : ''}\n\nIf you do not know a coin, find out first who is behind it. I only know that AnomaPay trades it.`,
  tooManyWanted: (most: number) => `I can wait for up to ${most} coins. Please delete one first.`,
  /** The same on the phone, where the list is somewhere else. */
  tooManyWantedThere: (most: number) => `The bot can wait for up to ${most} coins. Please delete one first, in the settings under “Schedules and alerts I set”.`,

  when: SHARED.en.when,
  plans: (lines: string[]) =>
    `🗓️ <b>Scheduled buys</b>\n\n${lines.length ? `${lines.join('\n')}\n\nTap one below to delete it.` : 'None yet.'}\n\nTo add one, type <code>buy $5 BNB every day at 9</code> or <code>buy $20 Tesla every Monday at 8pm</code>.\n\nI only ask. Every buy still needs your approval.`,
  planLine: (c: Coin, n: number, when: string) => `${c.emoji} ${USDT(n)} of ${esc(coinLabel(c))}, ${when}`,
  /** The same on a button. */
  planShort: (c: Coin, n: number, p: PlanTime) =>
    `${onButton(c)} ${USDT(n)}, ${p.every === 'day' ? 'daily' : p.every === 'week' ? (DAYS_EN[p.weekday ?? 1] ?? '').slice(0, 3) : ordinal(p.monthday ?? 1)} ${pad(p.hour)}:${pad(p.minute)}`,
  /** `zone`: the name of the person's own time zone, once their phone has told it. */
  planSet: (line: string, next: string, zone: string | undefined, note: string) =>
    `🗓️ <b>I will ask you when it is time</b>\n\n${line}\nFirst time: ${next}${zone ? ` (${esc(zone)})` : ''}, or up to an hour later.${note}\n\nEvery buy still needs your approval.\n\n👁️ The same amount at the same time, again and again, can be recognised as one person’s. So I ask at another minute each time. Change the amount now and then, too.`,
  countInUtc: '\n\nI count in UTC until you have opened the app once. After that I count in your own time.',
  planDue: (c: Coin, n: number, when: string, px: number | undefined) =>
    `🗓️ <b>Time for your scheduled buy</b>\n${cover(`${c.emoji} ${USDT(n)} of ${title(c)}${px === undefined ? '' : `. Price now ${price(px)} USDT`}`)}\n${cap(when)}\n\nNothing is bought until you approve.`,
  planUntraded: (line: string) => `🗓️ <b>Time for your scheduled buy, but it is not possible right now</b>\n${cover(line)}\n\nAnomaPay does not trade this coin at the moment. I will ask again next time.`,
  planMissed: (line: string, when: string) => `🗓️ <b>A scheduled buy was missed</b>\n${cover(line)}\n\nNothing was bought. I could not ask you on ${when}. I will ask again next time.`,
  planSkipped: 'Skipped. I will ask again next time.',
  planGoing: 'This scheduled buy is already on its way. I will tell you here when it is done.',
  planDone: (when: string) => `This scheduled buy is already done: ${when}. I will ask again next time.`,
  planStopped: 'Deleted. I will not ask for this one again.',
  tooManyPlans: (most: number) => `I keep up to ${most} scheduled buys. Please delete one first.`,

  // ---------- limits ----------
  limit: (n: number | null) => (n === null ? 'no limit' : USDT(n)),
  settings: (r: { trade: string; day: string; fall: string; rise: string; covered: boolean }) =>
    `⚙️ <b>Settings</b>\n\nMaximum per buy: ${r.trade}\nMaximum per day: ${r.day}\nAlert when a coin you bought falls: ${r.fall}\nAlert when a coin you bought rises: ${r.rise}\nCover coins and amounts: ${r.covered ? 'on' : 'off'}\n\nI take no order above your limits. If you buy in the app itself, it asks you once more.\n\nCovered: what I send by myself shows coins and amounts only after a tap, so that nobody reads them on your lock screen. Price alerts are not covered.`,
  /** Below the first message in which something is covered. */
  covered: '<i>I cover coins and amounts, so that nobody reads them on your lock screen. Tap to see them. You can change this in the settings.</i>',
  offWord: 'off',
  ruleAsk: {
    maxPerTrade: 'What is the most one buy may spend? (USDT)',
    maxPerDay: 'What is the most all buys of one day may spend? (USDT)',
    stopLossPct: 'How far may a coin fall below what you paid before I tell you?',
    takeProfitPct: 'How far must a coin rise above what you paid before I tell you?',
  },
  ruleOwn: 'Tap one, or type your own number.',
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
    '\n\nYour account and your money are still in the app. If you want me to watch it again, switch that on in the app’s settings.',
  notWatching: (erased: boolean) =>
    `<b>I no longer watch your account</b>\n\nI deleted its view-only keys, so I can neither read your balance nor warn you.${erased ? '' : ` ${NOT_ERASED.en}`} You can still order here: the button then opens the app at that trade.\n\nThese keys cannot be changed. If you think that somebody copied them before, open a new account in the app’s settings and move your money there. You can switch me on again there, too.`,

  // ---------- the bot's own page in Telegram ----------
  profile: {
    short: 'Trade on BNB Chain without showing your address. Everyone sees the trade, not who made it. Unofficial, open source.',
    about:
      'Everyone sees the trade. Not who made it.\n\n' +
      '• Trades run inside AnomaPay, so the public record never says who traded\n' +
      '• The key that moves money stays on your phone. The bot can only look\n' +
      '• It speaks first: price alerts, scheduled buys, and when a coin you bought falls or rises a lot\n' +
      '• Try everything with pretend money\n\n' +
      'Unofficial open-source project, not made by Anoma, AnomaPay or Binance.',
    commands: { start: 'Menu', buy: 'Buy', sell: 'Sell', balance: 'What I have', stranger: 'What others see', alerts: 'Alerts', plans: 'Scheduled buys', settings: 'Limits and other settings', practice: 'Practice with pretend money', language: 'English / 한국어', help: 'What you can type', forget: 'Delete what the bot knows about me' },
    menuButton: 'App',
  },
};

export type Words = typeof en;

const ko: Words = {
  b: {
    ...SHARED.ko.b,
    tryIt: '🧪 가짜 돈으로 해 보기',
    openReal: '진짜 계좌 만들기',
    otherLang: 'English',
    buy: '구매', sell: '판매', balance: '잔고', eye: '남이 보는 것', alerts: '알림', plans: '예약 구매',
    add: '입금', out: '보내기', more: '더 보기', settings: '설정', help: '도움말', wallet: '앱 열기', menu: '← 메뉴', back: '← 뒤로',
    practiceOn: '🧪 연습', practiceOff: '연습 끝내기', topUp: '가짜 돈 100 USDT 더',
    approve: '승인', approveOnPhone: '앱에서 승인하기', cancel: '취소', again: '다시 해 보기',
    words: '24개 단어 적어 두기', moveIn: '비공개 계좌로 옮기기', openDeposit: '입금 화면 열기', openSend: '보내기 화면 열기',
    eyeOnPhone: '앱에서 보기', search: '내 주소 찾아보기', publicRecord: '공개 기록', chart: '차트',
    sellAll: '전부 판매', sellHalf: '절반 판매', keep: '그냥 두기', skip: '이번은 건너뛰기', buyNow: '지금 구매', onceMore: '한 번 더 구매', stopPlan: '예약 지우기',
    alertMe: '사지 말고 알림만', newAlert: '+ 알림 추가', newPlan: '+ 예약 추가', want: (name) => `${name} 살 수 있게 되면 알림`, wantAny: '새 코인 알림 받기', tell: '친구에게 공유하기',
    memes: '밈코인', stocks: '주식 토큰', coins: '코인', all: '전부', most: '거의 전부', tradeList: '살 수 있는 것 보기',
    changeLimit: '한도 바꾸기', lines: '내릴 때·오를 때 알림', perTrade: '한 번에', perDay: '하루에', fall: '내릴 때', rise: '오를 때', noLimit: '제한 없음', off: '끄기',
    cover: '금액 가리기', uncover: '금액 그대로 보이기',
    stopWaiting: '기다리지 않기', hidden: '더 잘 숨을 때', waitMore: '그때 다시 알림 받기', putOff: '미뤄 둔 주문 열기', notNow: '지금은 안 함',
    wasMe: '내가 보냈습니다', notMe: '내가 한 것이 아닙니다', forget: '모두 지우기', myData: '내 정보 지우기', yes: '네, 맞습니다', no: '아니요', up: (pct) => `${pct}% 오르면`, down: (pct) => `${pct}% 내리면`,
    claudeNow: 'Claude에게 묻기', claudeNo: '묻지 않기', claudeOn: 'Claude 도움 켜기', claudeOff: 'Claude 도움 끄기',
    questions: '자주 묻는 것', moreQuestions: '다른 질문', history: '거래 내역 열기',
  },
  buyFor: (n) => `${USDT(n)}어치 구매`,
  planFor: (n) => `${USDT(n)}로 예약하기`,
  practiceTag: '🧪 <i>연습</i>\n\n',

  start: (practiceOnly, memes, stocks) =>
    '<b>거래는 보여도, 누군지는 안 보입니다.</b>\n\n' +
    `BNB Chain의 밈코인 ${memes}가지, 주식 토큰 ${stocks}가지, 금과 다른 코인을 사고팝니다. 거래는 AnomaPay 안에서 하므로 공개 기록에 지갑 주소가 남지 않습니다. 그래도 누가 했는지 짐작할 수 있는 거래라면, 승인하기 전에 말씀드립니다.\n\n` +
    '대신 시간이 듭니다. 거래에 1분쯤 걸리고, 새로 넣은 돈은 좀 두었다가 쓰는 것이 좋습니다. 얼마나 둘지는 그때 알려 드립니다.' +
    (practiceOnly ? '\n\n<i>지금 이 봇은 연습 모드로만 돌고 있습니다.</i>' : ''),
  noAccount: '아직 계좌가 없습니다. 진짜 계좌를 만들거나, 가짜 돈으로 먼저 해 보세요.',
  practiceOn: (money) =>
    '🧪 <b>연습을 시작합니다</b>\n\n' +
    `가짜 돈 ${held.cash(money)} USDT가 있습니다. 가격은 진짜이고 돈은 가짜라서, 실제로는 아무것도 사고팔지 않습니다. 진짜 거래에서는 시장 가격보다 조금 적게 받을 수 있습니다.\n\n` +
    '코인을 누르면 살 수 있습니다. <code>페페 10달러 사</code>라고 보내도 됩니다.',
  othersJoined: `⏩ <b>${SHARED.ko.joined}.</b> 연습에서만 됩니다.\n\n`,
  practiceToppedUp: (money) => `가짜 돈이 ${held.cash(money)} USDT가 됐습니다.`,
  practiceOff: '연습을 끝냈습니다. 가짜 돈은 그대로 두었습니다. <code>연습</code>이라고 보내면 돌아갑니다.',
  code: (digits) =>
    `🔗 <b>입력할 숫자</b>: <code>${digits}</code>\n\n` +
    '방금 이 채팅에서 연 화면에 입력하세요. 그 계좌와 이 채팅이 이어집니다. 10분 동안 쓸 수 있습니다.\n\n' +
    '방금 연 화면이 없다면 아무것도 하지 마세요.',
  accountOpen:
    '✅ <b>계좌가 생겼습니다 (3단계 중 1단계)</b>\n\n' +
    '돈을 움직이는 열쇠는 이 폰에만 있습니다. 제가 가진 것은 보기 전용 열쇠입니다. 이 계좌에서 일어나는 일을 전부 보고 제때 알려 드릴 수 있지만, 돈을 움직일 수는 없습니다.\n\n' +
    '<b>다음:</b> 24개 단어를 적어 두세요. 폰이나 이 봇이 없어지면 이 단어로만 돈을 되찾을 수 있습니다. 그다음 USDT를 조금 넣어 보세요.',
  accountHere:
    '✅ <b>이제부터 이 계좌를 지켜봅니다</b>\n\n' +
    '지금 앱에 열려 있는 계좌입니다. 제가 가진 것은 보기 전용 열쇠입니다. 이 계좌에서 일어나는 일을 전부 보고 제때 알려 드릴 수 있지만, 돈을 움직일 수는 없습니다.\n\n' +
    '직접 켠 것이 아니라면 누군가 이 텔레그램 계정을 쓰고 있는 것입니다. 텔레그램 설정에서 기기 목록을 확인하세요.',
  accountChanged:
    '🔄 <b>계좌를 바꾸셨나요?</b>\n\n' +
    '이제 앱에서 방금 연 계좌를 지켜봅니다. 입금 주소도 이 계좌의 것으로 바뀌었습니다. 전에 쓰던 계좌와 그 돈은 그대로 있고, 그 계좌의 24개 단어로 다시 열 수 있습니다.\n\n' +
    '직접 바꾼 것이 아니라면 누군가 이 텔레그램 계정을 쓰고 있는 것입니다. 텔레그램 설정에서 기기 목록을 확인하세요.',
  languageSet: '이제부터 한국어로 말하겠습니다.',

  menu: '<b>무엇을 할까요?</b>\n\n버튼을 누르거나, 이렇게 보내세요.\n<code>페페 10달러 사</code>\n<code>페페 절반 팔아</code>\n<code>비앤비 1000 넘으면 알려줘</code>\n<code>매일 9시 비앤비 5달러 사줘</code>\n<code>수수료 얼마야?</code>',
  tellOthers: SHARED.ko.tellOthers,
  more: (practice) => `<b>더 보기</b>\n\n설정에서는 한도와, 제가 언제 먼저 말을 걸지 정합니다.${practice ? '' : ' 연습은 가짜 돈으로 합니다.'}\n\nAnomaPay를 쓰는 사람이 많을수록 모두 더 잘 숨습니다. 친구에게도 알려 주세요. 그 글에는 내 계좌도 거래도 적히지 않습니다.`,
  help: (claude) =>
    '<b>이렇게 보내면 됩니다</b>\n\n' +
    '<code>페페 10달러 사</code>: 10 USDT어치\n' +
    '<code>페페 절반 팔아</code>\n' +
    '<code>페페 2배에 절반 팔아</code>: 그 가격이 되면 물어봅니다\n' +
    '<code>비앤비 1000 넘으면 알려줘</code>\n' +
    '<code>매일 9시 비앤비 5달러 사줘</code>\n\n' +
    '한마디만 보내도 됩니다: <code>잔고</code>, <code>남이 보는 것</code>, <code>입금</code>, <code>보내기</code>, <code>한도</code>, <code>목록</code>, <code>연습</code>\n\n' +
    '저는 보고 묻기만 합니다. 주문은 앱에서 직접 승인하셔야 나갑니다.\n\n' +
    '봇과의 대화는 텔레그램 서버에 남으므로 텔레그램은 볼 수 있습니다.' +
    claude +
    '\n\n<i>비공식 오픈소스 프로젝트입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 봇은 아무것도 받지 않습니다. 거래를 처리하는 값으로 AnomaPay가 몇 센트를 받습니다.</i>',
  unclear: `무슨 뜻인지 모르겠습니다.${TRY.ko}`,
  noWord: (word, day) => `“${esc(word)}”: ${day ? `제가 가진 가장 새로운 AnomaPay 목록(${day})` : 'AnomaPay 목록'}에 있는 코인도 아니고, 제가 아는 말도 아닙니다.${TRY.ko}`,
  noAddress: (address, wallet, day) => `${esc(address)}: ${day ? `제가 가진 가장 새로운 AnomaPay 목록(${day})에는 이 주소의 코인이 없습니다. 그 뒤에 추가되었을 수도 있습니다.` : 'AnomaPay 목록에 있는 코인의 주소가 아니라서 거래할 수 없습니다.'}${wallet ? '\n\n돈을 보낼 사람의 주소라면, 앱에서 “보내기”를 열고 붙여 넣으세요.' : ''}`,
  noLink: '그 링크가 어떤 코인인지 모르겠습니다. AnomaPay 목록에 없는 코인일 것입니다. 확실히 하려면 코인 이름을 적어 주세요.',
  noToken: (word, day) => `${word ? `“${esc(word)}”: ` : ''}${day ? `제가 가진 가장 새로운 AnomaPay 목록(${day})에는 없습니다. 그 뒤에 추가되었을 수도 있습니다.` : 'AnomaPay 목록에 없어서 거래할 수 없습니다.'}`,
  notTradable: (word, day) => `${esc(word)}: AnomaPay 안에 두거나 보낼 수는 있지만, ${day ? `제가 가진 가장 새로운 목록(${day})에서는 거래할 수 없습니다.` : '지금은 거래할 수 없습니다.'}`,
  cashToken: 'USDT는 거래할 때 쓰는 돈입니다. 어떤 코인을 사거나 팔까요?',
  noAmount: '얼마나 할까요? <code>페페 10달러 사</code>는 10 USDT어치를 사고, <code>페페 10% 내리면 알려줘</code>는 10% 내리기를 기다립니다.',
  oneAtATime: '주문은 한 번에 하나씩만 받습니다. 코인 하나를 USDT로 사거나, 팔아서 USDT로 받습니다.\n\n예: <code>페페 전부 팔아</code>, 끝나면 <code>테슬라 20달러 사</code>',
  oneStep: '한 번에 하나씩 보내 주세요. 여러 개를 걸어 둘 수 있고, 그때마다 제가 물어봅니다. 예:\n\n<code>페페 2배 되면 절반 팔아줘</code>\n<code>페페 3배 되면 25% 팔아줘</code>\n<code>페페 5배 되면 전부 팔아줘</code>',
  onlyUsdt: '금액은 모두 USDT입니다. 1 USDT는 약 1달러라서, <code>페페 10달러 사</code>는 10달러쯤 쓰는 주문입니다.',
  onlyTimes:
    '예약은 코인 하나를 정한 금액만큼 매일, 매주, 매달(1일~28일) 사는 것만 됩니다. 때가 되면 살지 물어봅니다.\n\n' +
    '<code>매일 9시 비앤비 5달러 사줘</code>\n<code>매주 월요일 저녁 8시 테슬라 20달러 사줘</code>\n<code>매달 15일 금 50달러 사줘</code>',
  alone: '저는 혼자서 사고팔지 않습니다. 가격이 되면 알려 드릴 수는 있습니다. 그때 직접 정하시면 됩니다. 예: <code>비앤비 1000 넘으면 알려줘</code>',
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
  typedYes: (button) => `아래 “${button}” 버튼을 눌러 주세요. 실수로 일어나는 일이 없도록, 글로 쓴 대답은 승인으로 치지 않습니다.`,
  typedYesTo: '승인을 기다리는 것이 있으면 그 버튼을 눌러 주세요. 실수로 일어나는 일이 없도록, 글로 쓴 대답은 승인으로 치지 않습니다.',
  nothingOpen: '기다리는 주문이 없습니다. 아무것도 거래되지 않습니다.\n\n가격 알림과 예약은 각 목록에서 지울 수 있습니다.',
  tooLate: '이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.',
  thanks: '별말씀을요.',
  secret: (what, deleted) =>
    `🔒 <b>${what === 'words' ? '비밀 단어' : '비밀 열쇠'}처럼 보입니다. ${deleted ? '보내신 글을 지웠습니다' : '보내신 글을 지금 지워 주세요'}</b>\n\n` +
    `저는 남겨 두지 않았습니다. 하지만 봇과의 대화는 텔레그램 서버를 거치기 때문에, 이제 비밀이 아닐 수 있습니다.${what === 'key' ? '\n\n거래 번호였다면 괜찮습니다.' : ''}\n\n` +
    `<b>쓰고 계신 계좌의 것이라면 돈을 새 계좌로 옮기세요.</b>\n${MOVE_AWAY.ko(true)}\n\n` +
    '이런 비밀은 앱 화면에만 적으세요. 저는 절대 묻지 않습니다.',
  maybeWords:
    '무슨 뜻인지 모르겠습니다. <code>페페 10달러 사</code>나 <code>잔고</code>처럼 보내 보세요.\n\n' +
    '혹시 계좌의 비밀 단어였다면 지금 그 글을 지우고, 앱 화면에만 적으세요. 저는 아무 데도 넘기지 않았습니다.',
  oldButton: '이 버튼은 이제 쓸 수 없습니다.',
  pressIt: '이 버튼을 눌러 주세요. 글로 쓰면 열리지 않습니다.',
  tooFast: '한꺼번에 너무 많이 왔습니다. 몇 초 뒤에 다시 해 주세요.',
  onlyText: '저는 글자만 읽을 수 있습니다. <code>페페 10달러 사</code>처럼 적거나 메뉴를 눌러 주세요.',
  yourId: (id) => `텔레그램 ID는 <code>${id}</code>입니다. 이 봇을 직접 운영한다면 이 ID를 OPERATOR_CHAT_ID에 넣으세요. 고장이 나면 알림을 받습니다.`,

  questions: '<b>자주 묻는 것</b>\n\n하나를 누르거나, 그냥 적어서 물어보세요.',
  asks: {
    what: '이 봇은 뭔가요?', real: '정말 되나요?', instead: 'AnomaPay 앱과의 차이', private: '정말 안 보이나요?', others: '남들은 뭘 사나요?', wait: '언제 거래해야 하나요?', connect: '지갑을 연결하나요?', safe: '돈은 안전한가요?', words: '폰을 잃어버리면?', cost: '수수료는 얼마?', time: '얼마나 걸리나요?', where: '누가 쓸 수 있나요?', law: '규제를 피하나요?', gone: '서비스가 멈추면?', stocks: '진짜 주식인가요?', none: '안 되는 것은?', advice: '뭘 사면 좋나요?', history: '거래 내역',
  },
  answers: {
    what:
      '<b>이 봇은 무엇인가요?</b>\n\n누가 거래했는지 드러내지 않는 거래 봇입니다. 거래는 Anoma가 만든 결제 시스템 AnomaPay 안에서 합니다. 공개 기록에서 거래는 누구나 볼 수 있지만, 누구의 거래인지는 볼 수 없습니다. 거래할 때마다 얼마나 잘 숨었는지 알려 드리고, 가격이 움직이면 먼저 말을 겁니다.\n\n' +
      `비공식 오픈소스입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 코드는 전부 공개되어 있습니다.\n${SOURCE.replace('https://', '')}`,
    real: `<b>정말 되는 건가요?</b>\n\n네. 지금 텔레그램에서 저와 대화하고 계십니다. 코드는 전부 공개되어 있습니다.\n\n${TRIED.ko} 그러니 아주 적은 돈으로 시작하세요.`,
    instead:
      '<b>AnomaPay 앱이 있는데, 이 봇은 무엇이 다른가요?</b>\n\n그 앱에서도 비공개로 거래할 수 있습니다. 여기서는 승인하기 전에, 누가 했는지 남이 얼마나 쉽게 알 수 있는지와 어떻게 하면 더 잘 숨는지도 알려 드립니다. 비공개 계좌의 잔고를 지켜보다가 먼저 말을 걸고, 주문은 채팅 한 줄이면 됩니다.\n\n' +
      '거기서 쓰던 계좌를 여기서 열 수는 없습니다. 대신 그 계좌에서 이 앱의 AnomaPay 주소(앱 설정에 있습니다)로 돈을 보낼 수 있습니다. 남에게는 보이지 않습니다.',
    private:
      '<b>누가 했는지 정말 안 보이나요?</b>\n\n공개 기록에는 안 보입니다. 어떤 코인을 얼마나 언제 거래했는지만 남습니다.\n\n그래도 짐작은 할 수 있습니다. 돈이 들어온 직후에 거래하면 특히 쉽습니다. 얼마나 쉬운지는 “남이 보는 것”에서 알려 드립니다.\n\n' +
      '영지식 증명을 씁니다. 누구의 거래인지는 말하지 않고, 거래가 맞다는 것만 보여 주는 방법입니다. 그 증명을 AnomaPay 서버가 만들기 때문에, 서버는 거래를 하나하나 보고 IP 주소도 봅니다. 이름은 모릅니다. 저는 제때 알려 드리려고 잔고와 거래를 봅니다. 텔레그램은 이 채팅을 볼 수 있습니다.',
    others:
      '<b>남들은 무엇을 사나요?</b>\n\n공개 기록에는 누가 무엇을 사는지 나오지 않습니다. 그래서 여기서는 남을 따라 살 수 없습니다. 남도 나를 따라 살 수 없습니다.',
    wait:
      '<b>왜, 얼마나 기다리나요?</b>\n\n첫 거래부터, 남이 따라오거나 베낄 주소는 없습니다. 다만 입금은 시각까지 누구나 봅니다. 몇 분 뒤에 거래하면 같은 사람으로 보입니다. 그사이 다른 열 명도 그만큼 넣으면 누구 것인지 알기 어려워집니다. 그래서 작은 거래가 큰 거래보다 빨리 숨습니다.\n\n' +
      '입금할 때마다 한 번이면 되고, 거래할 때마다 기다리지는 않습니다. 바로 거래할 수도 있습니다. 그러면 누가 했는지 남이 쉽게 알 수 있다고, 승인하기 전에 말해 드립니다.',
    connect:
      '<b>지갑을 연결하나요?</b>\n\n아니요. 여기서 새 계좌를 만들고, 그 입금 주소로 USDT를 보내시면 됩니다. 거래소에서 보내도 되고, 쓰시던 지갑에서 보내도 됩니다. 네트워크는 BNB Chain(BEP-20)입니다. 카드와 계좌 이체는 안 됩니다.\n\n' +
      '처음 한 번은 네트워크 수수료로 BNB도 1센트어치쯤 필요합니다. 주소와 필요한 만큼은 입금 화면에 나옵니다.',
    safe:
      '<b>봇이 돈을 가져갈 수 있나요?</b>\n\n아니요. 돈을 움직이는 열쇠는 폰에 있습니다. 저에게는 보기 전용 열쇠만 있어서, 볼 수는 있어도 보낼 수는 없습니다. 보지 않으면 제가 먼저 알려 드릴 수도 없습니다. 그것도 싫으시면 브라우저에서 앱만 쓰세요. 거래하기 전의 경고는 그대로 나옵니다.\n\n' +
      '그래도 아주 적은 돈으로 시작하세요. 새로 만든 것이고 보안 감사를 받지 않았습니다. 누가 제 서버에 침입하면, 다음에 여기서 앱을 열 때 조작된 앱을 보여 주고 돈을 가져갈 수도 있습니다.',
    words:
      '<b>폰을 잃어버리면요?</b>\n\n24개 단어가 있으면 전부 되찾습니다. 새 폰에서 앱을 열고, 이미 계좌가 있다고 누른 다음 단어를 넣으세요. 단어가 없으면 저도, 다른 누구도 되찾아 드릴 수 없습니다.\n\n' +
      '단어는 앱 설정에 있습니다. 종이에 적어 두고, 채팅에는 절대 적지 마세요.\n\n폰을 주운 사람이 열지 못하게 하려면, 같은 설정에서 “지문이나 얼굴로 잠그기”를 켜 두세요.',
    cost:
      '<b>수수료는 얼마인가요?</b>\n\n저는 아무것도 받지 않습니다. 거래를 처리하는 수수료를 AnomaPay가 받습니다. 보통 몇 센트입니다. 가격이 시장보다 조금 나쁠 수도 있습니다. 둘 다 승인하기 전에 앱에 나옵니다. 승인하면 화면에 나온 만큼 받습니다. 0.5%까지는 적을 수 있고, 거래가 안 되면 돈은 그대로입니다.\n\n' +
      '최소 금액은 없지만, 1 USDT보다 적으면 수수료가 큰 몫을 차지합니다. 처음 입금할 때는 네트워크 수수료도 듭니다. BNB로 1센트어치쯤입니다.',
    time:
      '<b>거래는 얼마나 걸리나요?</b>\n\n1분쯤 걸립니다. AnomaPay가 누가 했는지 가리는 데 걸리는 시간입니다. 그래서 남보다 먼저 사는 용도로는 맞지 않습니다.\n\n' +
      '그동안 앱을 닫아도 됩니다. 끝나면 여기로 알려 드립니다.',
    where:
      '<b>누가 쓸 수 있나요?</b>\n\n만 18세 이상이 개인 용도로 쓸 수 있고, AnomaPay가 서비스하는 곳이어야 합니다. 예를 들어 미국에서는 안 됩니다. 연습은 어디서나 됩니다.\n\n' +
      '이름도, 이메일도, 신분증도 묻지 않습니다.\n\n' +
      '텔레그램은 저 같은 봇을 허용합니다. 다만 화면이 텔레그램 안이 아니라 폰의 브라우저에서 열려야 합니다.',
    law:
      '<b>규제를 피하는 도구인가요?</b>\n\n아닙니다. 입금, 거래, 송금이 모두 AnomaPay의 서버를 거칩니다. Anoma의 설명으로는 AnomaPay는 본인 확인과 자금세탁 방지 규정을 지키고, 서버를 운영하는 쪽이 그것을 확인합니다. 저에게도 그것을 피하는 길은 없습니다.\n\n' +
      '제가 가려 드리는 상대는 거래를 베끼거나 지갑을 들여다보는 남들입니다.',
    gone:
      '<b>서비스가 멈추면요?</b>\n\n제가 멈추면: 돈은 제가 아니라 AnomaPay 안에 있습니다. 24개 단어가 있으면 저 없이도 아무 브라우저에서나 같은 계좌를 엽니다. 단어가 없으면 돈을 꺼낼 수 없습니다. 폰에 있는 열쇠는 제가 여는 화면에서만 꺼낼 수 있기 때문입니다.\n\n' +
      'AnomaPay가 멈추면: 다시 돌 때까지는 이 봇으로 거래하거나 돈을 뺄 수 없습니다. 2026년 11월에는 고장을 고치느라 한동안 계좌를 멈춘 일이 있었습니다. 기다릴 수 있는 돈만 넣으세요.',
    stocks:
      '<b>주식 토큰은 진짜 주식인가요?</b>\n\n주식 그 자체는 아니고, 갖게 되는 것은 토큰입니다. Anoma의 설명으로는 토큰마다 진짜 주식 한 주를 수탁 기관이 보관합니다. 샌디스크만 토큰 하나가 여덟 주입니다.\n\n' +
      '여기서는 다른 코인처럼 USDT로 사고팝니다. 공개 기록에 주소가 남지 않는 것도 같습니다.',
    none:
      '<b>안 되는 것은 무엇인가요?</b>\n\n레버리지, 공매도, 선물은 없습니다. 가진 돈으로만 사고팝니다. 남의 거래를 따라 하지 않고, 제가 알아서 거래하는 일도 없습니다.\n\n' +
      '수익을 자랑하는 그림도 만들지 않습니다. 공개 기록에 모든 거래의 금액이 있어서, 퍼센트 하나만 보여도 어느 거래인지 찾을 수 있습니다.\n\n' +
      '에어드랍, 제가 만든 코인, 이자, 친구 초대 보상도 없습니다. 이런 것을 준다고 하면 제가 아닙니다.',
    advice:
      '<b>무엇을 사면 좋을까요?</b>\n\n그건 직접 정하셔야 합니다. 저는 추천하지 않고, 가격이 어디로 갈지도 모릅니다.\n\n' +
      '거래할 수 있는 것을 보여 드리고, 가격이 움직이면 알려 드릴 수는 있습니다.',
    history:
      '<b>거래 내역은 어디에 있나요?</b>\n\n앱의 “거래 내역”에 입금, 송금, 거래가 시각까지 모두 있습니다.\n\n' +
      '세금 신고처럼 기록이 필요할 때는 거기서 표로 복사할 수 있습니다.',
  },
  realOnPage: (bot) =>
    `<b>정말 되는 건가요?</b>\n\n${bot ? `네, 텔레그램에서도 쓰실 수 있습니다. ${bot.replace('https://', '')}\n\n이 채팅창에서도 같은 코드가` : '텔레그램에는 아직 열지 않았습니다. 이 채팅창에서는 제 진짜 코드가'} 가짜 돈으로 돌고 있습니다.\n\n${TRIED.ko}`,
  aboutCoin: (c, px) =>
    `${c.emoji} <b>${title(c)}</b>\n${px === undefined ? '지금 가격 없음' : `지금 가격 ${price(px)} USDT`}\n\n${c.shelf === 'stock' ? `${SHARED.ko.stock(c.shares)}\n\n` : ''}가격과 그 움직임은 알려 드릴 수 있지만, 사도 좋은지는 직접 정하셔야 합니다.`,

  list: (memes, stocks, coins, day) =>
    `<b>거래할 수 있는 것</b>\n\n<b>밈코인</b>\n${memes}\n\n<b>주식 토큰</b>\n${stocks}\n\n<b>코인</b>\n${coins}\n\n모두 BNB Chain의 USDT로 사고팝니다.${day ? ` 제가 가진 가장 새로운 AnomaPay 목록(${day})입니다.` : ''}`,
  pickCoin: (n) => `<b>${n === undefined ? '' : `${USDT(n)}로 `}무엇을 살까요?</b>\n하나를 누르거나, 코인의 컨트랙트 주소를 붙여 넣으세요.`,
  pickAlertCoin: '🔔 <b>어떤 코인을 지켜볼까요?</b>',
  pickWay: (c, pct) => `${c.emoji} <b>${title(c)}</b>\n\n${pct}% 오르면 알려 드릴까요, ${pct}% 내리면 알려 드릴까요?`,
  pickAlertLine: (c, px) => `${c.emoji} <b>${title(c)}</b>\n지금 가격 ${price(px)} USDT\n\n얼마나 움직이면 알려 드릴까요? 하나를 누르거나, 가격이나 %를 적어 주세요.`,
  pickPlanCoin: '🗓️ <b>무엇을 정기적으로 살까요?</b>',
  pickPlanAmount: (c) => `${c.emoji} <b>${title(c)}</b>\n\n한 번에 얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요.`,
  pickPlanEvery: (c, n) => `${c.emoji} <b>${title(c)} ${USDT(n)}어치</b>\n\n얼마나 자주 물어볼까요? 다른 시간은 <code>매주 금요일 밤 9시 ${esc(coinLabel(c))} ${cash(n)}달러 사줘</code>처럼 보내면 됩니다.`,
  orMany: (c, n, cost) => `\n\n숫자만 적으셔서 USDT로 읽었습니다. ${esc(c.short)} ${amount(n)}개라면 약 ${USDT(cost)}입니다.`,
  soMany: (c, n, cost) => `\n\n${esc(c.short)} ${amount(n)}개는 약 ${USDT(cost)}입니다. 주문은 USDT 금액으로 ${cost / n < 5 ? '받습니다' : '받고, 1개보다 적게도 살 수 있습니다'}.`,
  pickAmount: (c, px, money, more = '') =>
    `${c.emoji} <b>${title(c)}</b>\n${px === undefined ? '' : `지금 가격 ${price(px)} USDT\n`}${money === undefined ? '' : `쓸 수 있는 돈 ${have(money)}`}${more}\n\n얼마어치 살까요? 하나를 누르거나, 금액을 적어 주세요. 딱 떨어지는 금액은 다른 이용자들도 많이 써서 덜 눈에 띕니다.`,
  dayUsedUp: (c, px, limit, spent) => `${c.emoji} <b>${title(c)}</b>${px === undefined ? '' : `\n지금 가격 ${price(px)} USDT`}\n\n지금 한도는 하루에 ${USDT(limit)}이고, 오늘 ${USDT(spent)}를 썼습니다. 내일 다시 살 수 있고, 한도를 바꿔도 됩니다.`,
  pickSell: (share) => `<b>무엇을 ${share === undefined ? '' : share >= 1 ? '전부 ' : `${Number((share * 100).toFixed(1))}% `}팔까요?</b>`,
  nothingToSell: '아직 팔 것이 없습니다.',
  noneTraded: '가지고 계신 코인은 지금 저를 통해 팔 수 없습니다. 제가 아는 AnomaPay 거래 목록에 없는 코인입니다. 코인은 계좌에 그대로 있습니다. 가장 새로운 목록은 앱에 있습니다.',
  soMuch: (what, share) => `\n\n${what}: ${share > 1 ? '가진 것보다 많습니다' : share < 0.001 ? '가진 것의 0.1%도 안 됩니다' : `가진 것의 약 ${partOf(share)}%입니다`}.`,
  pickShare: (c, units, value, more = '') =>
    `${c.emoji} <b>${title(c)}</b>\n가진 양 ${holds(units, c)}${value === undefined ? '' : `, 지금 ${have(value)}`}${more}\n\n얼마나 팔까요? 하나를 누르거나, 30%처럼 적어 주세요.\n\n산 수량 그대로나 딱 절반을 팔면 남이 알아보기 쉬워서, 딱 떨어지는 수량으로 맞춰 드립니다. “전부”만은 맞출 수 없으니, 더 잘 숨으려면 “거의 전부”를 고르세요.`,
  notHeld: (c) => `${title(c)}: 가지고 있지 않습니다.`,

  buyCard: (c, spend, expected, px, onPhone) =>
    `<b>${USDT(spend)}로 ${title(c)} 구매</b>\n\n${c.emoji} 약 ${some(expected, c)}\n가격 ${price(px)} USDT\n\n${onPhone ? '앱에서 ' : ''}승인하기 전에는 사지 않습니다. ${MINUTES}분 동안 승인할 수 있습니다.`,
  sellCard: (c, units, share, expected, change, onPhone) =>
    `<b>${title(c)} ${share >= 1 ? '전부' : `${partOf(share)}%`} 판매</b>\n\n${c.emoji} ${some(units, c)}${share >= 1 ? '' : ' (딱 떨어지게)'}\n💵 약 ${USDT(expected)}${change === undefined ? '' : `\n구매가보다 ${percent(change)}`}\n\n${onPhone ? '앱에서 ' : ''}승인하기 전에는 팔지 않습니다. ${MINUTES}분 동안 승인할 수 있습니다.`,
  paused: 'AnomaPay가 지금 BNB Chain 서비스를 멈춰 두었습니다. 돈은 그대로 있습니다. 나중에 다시 해 주세요.',
  noPrice: (c, since) => (since ? `${title(c)}: ${since}부터 가격이 들어오지 않습니다. 나중에 다시 해 주세요.` : `${title(c)} 가격을 지금 가져오지 못했습니다. 잠시 뒤 다시 해 주세요.`),
  crumb: (c) => `${title(c)}: 가진 것이 AnomaPay 수수료(0.03 USDT쯤)만큼도 안 됩니다. 거래해도 남는 것이 없습니다.`,
  tooLittle: (money, want) => `쓸 수 있는 돈은 ${have(money)}인데 이 주문은 ${need(want)}입니다.`,
  overTrade: (limit, want) => SHARED.ko.over.trade(USDT(limit), need(want)),
  overDay: (limit, spent, total) => SHARED.ko.over.day(USDT(limit), USDT(spent), need(total)),
  overDayAtOnce: (limit, want) => `지금 한도는 하루에 ${USDT(limit)}인데, 이번 주문만 ${need(want)}입니다.`,
  noOrder: '주문을 넣지 않았습니다. ',
  noPlan: '예약하지 않았습니다. ',
  orderGone: '그 주문을 찾지 못했습니다.',
  orderClosed: '이미 끝난 주문입니다.',
  orderExpired: `${MINUTES}분이 지나 가격이 바뀌었을 수 있습니다. 다시 하면 새 가격으로 보여 드립니다.`,
  orderChanged: '주문을 보여 드린 뒤에 잔고나 한도가 바뀌어서 이 주문은 넣지 않았습니다.',
  approveOnPhone: '진짜 주문은 앱에서 승인합니다. 주문 아래 버튼을 눌러 주세요.',
  cancelled: '취소했습니다. 아무것도 거래하지 않았습니다.',
  cancelledRest: '취소했습니다. 다만 그 전에 승인하신 것은 이미 나가서 멈출 수 없습니다. 끝나면 여기로 알려 드립니다.',
  sent: (c, side) =>
    `📨 <b>주문이 나갔습니다</b>\n${cover(ko.step[side === 'buy' ? 'buying' : 'selling'](c))}\n\n지금 AnomaPay가 거래한 사람을 가리는 작업을 하고 있습니다. 1분쯤 걸립니다. 앱은 닫아도 됩니다. 끝나면 여기로 알려 드립니다.`,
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
  lost: (step, minutes, payment = false) =>
    `⚠️ <b>${minutes}분이 지나도 확인되지 않습니다</b>\n${cover(step)}\n\n${payment ? '나가지 않았을 가능성이 큽니다. 하지만 송금에는 시간 제한이 없어 늦게라도 나갈 수 있습니다. 다시 보내기 전에 앱의 거래 내역을 먼저 확인해 주세요.' : '안 된 것으로 보고 그만 기다립니다. 실제로 가진 것은 잔고에서 볼 수 있습니다.'}`,
  done: (side) => `✅ <b>${side === 'buy' ? '구매' : '판매'}가 끝났습니다</b>`,
  receipt: (r, change) => cover(swapOf(r) + (change === undefined ? '' : `, 구매가보다 ${percent(change)}`)),
  watched: (fall, rise) => {
    const line = [fall !== null && `${fall}% 내리`, rise !== null && `${rise}% 오르`].filter(Boolean).join('거나 ');
    return line && `\n\n🔔 ${line}면 알려 드립니다.`;
  },
  cashLeft: (fee, money) => `\nAnomaPay 수수료 ${cover(fee)}\n남은 돈 ${cover(have(money))}`,
  inPublic: (practice, first = false, still = '') => `\n\n👁️ ${practice ? '진짜 거래였다면 남이 볼 것' : '남이 보는 것'}\n<blockquote>코인, 금액, 시각: 누구나 볼 수 있음\n거래한 사람: ${bar('가려짐')}${first ? '\n보통 봇이었다면: 내 지갑 주소' : ''}</blockquote>${still}${first && practice ? `\n<i>${SHARED.ko.shortened}</i>` : ''}`,
  chartNote: '<i>차트를 열면 DexScreener가 IP 주소와 어떤 코인을 봤는지 알게 됩니다.</i>',
  recordNote: '<i>공개 기록을 열면 BscScan이 IP 주소와 어떤 거래를 봤는지 알게 됩니다.</i>',
  elsewhere: (side, r, off) => `❓ <b>${off ? '제가 꺼져 있는 동안' : '제가 모르는'} ${side === 'buy' ? '구매' : '판매'}가 있었습니다. 직접 하셨나요?</b>\n${cover(swapOf(r))} (수수료 포함)\n\n${off ? ko.whileOff : ko.notThroughMe}`,
  swapped: (r, off) => `❓ <b>${off ? '제가 꺼져 있는 동안' : '제가 모르는'} 거래가 있었습니다. 직접 하셨나요?</b>\n${cover(swapOf(r))} (수수료 포함)\n\n${off ? ko.whileOff : ko.notThroughMe}`,
  whileOff: '그때 제가 꺼져 있어서 앱이 저에게 알리지 못했습니다. 직접 하셨다면 괜찮습니다. <b>아니라면 아래 버튼을 누르세요.</b>',
  notThroughMe: '저를 거치지 않고 이 계좌로 한 거래입니다. 다른 기기에서 하셨을 수 있습니다. 직접 하셨다면 괜찮습니다. <b>아니라면 바로 아래 버튼을 누르세요.</b>',
  wasMe: '알겠습니다. 계속 지켜보겠습니다.',
  notMe: `⚠️ <b>그렇다면 누군가 24개 단어를 알아낸 것입니다. 지금 돈을 옮기세요.</b>\n\n${MOVE_AWAY.ko()}`,

  arrived: (n, total, first, moved) =>
    `💵 <b>돈이 비공개 계좌에 들어왔습니다</b>\n${cover(USDT(n) + (Math.abs(total - n) < 0.01 ? '' : `. 쓸 수 있는 돈은 모두 ${have(total)}입니다.`))}\n\n` +
    `👁️ ${moved ? '이 돈이 들어온 것은 남에게 보입니다.' : '보통 주소에서 온 돈이라면 들어온 것이 남에게 보입니다. 그럴 때'} 지금 바로 거래하면 누가 했는지 남이 쉽게 알 수 있습니다. 오래 둘수록, 적게 거래할수록 알기 어려워집니다.` +
    (first ? '\n\n<b>3단계 중 마지막:</b> 첫 거래입니다. 더 잘 숨을 때 알려 드릴까요?' : ''),
  arrivedCoin: (what, known) =>
    `📥 <b>${known === 'nothing' ? '모르는 코인이' : '코인이'} 들어왔습니다</b>\n${cover(esc(what))}\n\n` +
    { price: '손익을 알려 드릴 때는 지금 가격에 산 것으로 셉니다.', name: '지금 가격을 받지 못해서 손익은 알려 드리지 못합니다.', nothing: '이름과 수량, 가격을 제가 알 수 없습니다. 어디서 왔는지 모르는 것이면 그대로 두세요.' }[known],
  sentOut: (what, open) => `✅ <b>보내기가 끝났습니다</b>\n${cover(esc(what))}\n\n👁️ ${open ? '금액과 받은 주소는 남에게 보입니다. 누가 보냈는지는 기록에 없지만, 금액이 앞서 한 입금이나 판매와 맞으면 짐작할 수 있습니다.' : '누가 누구에게 얼마를 보냈는지 남에게 보이지 않습니다.'}`,
  leftUnasked: (what, off) =>
    `${off ? '❓ <b>제가 꺼져 있는 동안 돈이 나갔습니다. 직접 보내셨나요?</b>' : '⚠️ <b>돈이 나갔습니다. 직접 보내셨나요?</b>'}\n\n비공개 계좌에서 나간 것: ${cover(esc(what))}. ${off ? '그때 제가 꺼져 있어서 앱이 저에게 알리지 못했습니다.' : '앱에서 보냈다는 연락을 받지 못했습니다.'} 직접 보내셨다면 괜찮습니다.\n\n<b>아니라면 누군가 24개 단어를 알아낸 것입니다. 지금 돈을 옮기세요.</b>\n${MOVE_AWAY.ko()}`,
  waiting: (n) =>
    `📥 <b>입금한 돈이 도착했습니다</b>\n\n${cover(USDT(n))}가 아직 입금 주소에 있습니다. 누구나 볼 수 있는 곳입니다. 다음 화면에서 비공개 계좌로 옮기세요.`,
  deposit: (sees) => `➕ <b>입금</b>\n\n입금 화면을 여세요. 입금 주소는 그 화면에만 있습니다. 채팅에 적힌 주소는 믿지 마세요.\n\n${sees ? '도착하면 여기로 알려 드립니다.' : '저는 이 계좌를 보지 않으므로, 도착했는지는 그 화면에서 확인하세요.'}`,
  depositPractice: '연습에서는 입금 대신 가짜 돈을 받습니다. 진짜 계좌라면 이 자리에서 입금 화면이 열립니다.',
  withdraw: '📤 <b>보내기</b>\n\n보내기는 앱에서 직접 하셔야 합니다. 저는 돈을 움직일 수 없습니다. 주소를 넣으면, 남에게 무엇이 보이는지 그 화면에 나옵니다.',
  withdrawPractice: '📤 <b>보내기</b>\n\n보내기는 앱에서 합니다. 가짜 돈은 실제로 나가지 않습니다. 주소를 넣으면, 남에게 무엇이 보일지 그 화면에 나옵니다.',

  balanceUnread: '아직 잔고를 읽지 못했습니다. 잠시 뒤 다시 해 주세요.',
  notMine: '원하신 대로 계좌를 보지 않습니다. 그래서 잔고와 남이 보는 것은 앱에만 나오고, 거래도 앱에서 확인하고 승인하시면 됩니다.',
  balance: (total, lines, unpriced, ageMinutes, soon) =>
    `💰 <b>${have(total)}</b>${unpriced ? '\n<i>지금 가격이 없는 코인은 뺀 값입니다</i>' : ''}\n\n${lines.join('\n')}${soon ? `\n\n${soon}` : ''}\n\n👁️ 남이 보는 것: ${bar('가려짐')}${ageMinutes ? `\n\n<i>${ageMinutes}분 전에 읽은 값입니다</i>` : ''}`,
  soonBought: (c) => `방금 산 것(${esc(coinLabel(c))})은 보통 1분 안에 여기 나옵니다.`,
  soonSold: '방금 판 돈은 보통 1분 안에 여기 나옵니다.',
  cashLine: (money) => `💵 현금: ${have(money)}`,
  inThere: (lines, more) => `\n\n누구나 셀 수 있는 것은 합계뿐입니다. 지금 AnomaPay 안에는 이만큼 있습니다.\n${lines.join('\n')}${more ? `\n외 ${more}가지` : ''}`,
  holding: (c, units, value, change) =>
    `${c.emoji} ${esc(coinLabel(c))}: ${value === undefined ? `${holds(units, c)} (지금 가격 없음)` : `${have(value)}${change === undefined ? '' : `, ${percent(change)}`}`}`,
  nameless: (c) => `${c.emoji} ${c.short}: 제가 아는 목록에 없는 코인이라 수량을 알 수 없습니다`,

  eye: {
    ...SHARED.ko.eye,
    but: (answer) => `그래도 ${answer}`,
    title: '👁️ <b>남이 보는 것</b>',
    nothing: '아직 공개 기록에 남은 것이 없습니다.',
    estimate: '<i>어림짐작한 것이라 틀릴 수 있습니다.</i>',
    canFind: '남이 찾아낼 수 있는 것',
    couldFind: '진짜 돈이었다면 남이 찾아낼 수 있는 것',
    line: (when, what) => `\n• ${when}  ${what}`,
    in: (what, unsure) => (unsure ? `${esc(what)} 들어옴` : `어떤 주소에서 ${esc(what)} 들어옴`),
    out: (what, unsure) => (unsure ? `${esc(what)} 나감` : `어떤 주소로 ${esc(what)} 나감`),
    onlyIf: { in: '보통 주소에서 왔다면', out: '보통 주소로 보냈다면' },
    trade: (r, withFee) => `${swapOf(r)}${withFee ? ' (수수료 포함)' : ''}`,
    now: '지금',
    atAddress: (n) => `입금 주소에 ${USDT(n)}`,
    left: (n) => `\n… 그 밖에 ${n}개. 앱에서 모두 볼 수 있습니다.`,
    hidden: `\n\n거래한 사람과 잔고: ${bar('가려짐')}`,
    practice: '\n\n<i>연습은 공개 기록에 남지 않습니다.</i>',
    sofar: (now, v) => {
      if (v.others === undefined || v.way[0]!.tie.clue === 'soon') return SHARED.ko.eye.why(v);
      const [at, next] = edgeOf(now);
      const more = !next || next.asPut || next.others === undefined ? '넣었습니다' : next.others ? `넣었고, 그중 ${next.others}명은 ${USDT(next.amount)} 이상을 넣었습니다` : `넣었지만, ${USDT(next.amount)} 이상을 넣은 사람은 없습니다`;
      const said = at ? `다른 이용자 ${at.others}명이 ${USDT(at.amount)} 이상을 ${more}` : `다른 이용자가 ${USDT(next!.amount)}도 넣지 않았습니다`;
      return `입금한 뒤로 ${said}.${v.joined ? ' 연습이라 버튼으로 불러온 이용자들입니다.' : ''}${v.partly ? ` ${SHARED.ko.eye.partly}` : ''}${next?.asPut ? ` ${SHARED.ko.eye.asPut(next.amount)}` : ''}`;
    },
    better: `<blockquote expandable><b>더 잘 숨으려면</b>\n${Object.values(SHARED.ko.eye.tips).map((x) => `• ${x}`).join('\n')}\n\nAnomaPay에 있는 돈은 모두 한 주소에 있어서, 늘어나는 것을 누구나 봅니다. 그래서 그만큼 넣은 다른 이용자가 몇 명인지 셉니다. 몇 번을 넣든 한 주소는 한 사람으로 셉니다.</blockquote>`,
  },
  search: {
    result: (found) =>
      (found
        ? `🔎 <b>공개 기록에 주소가 있습니다</b>\n\n있어서는 안 되는 일입니다. 마지막 거래를 누가 했는지 누구나 알 수 있습니다. 거래를 멈추고 알려 주세요.\n${REPORT.replace('https://', '')}`
        : '🔎 <b>공개 기록에 주소가 없습니다</b>\n\n마지막 거래의 공개 기록을 전부 읽었지만 입금 주소는 없었습니다.') +
      '\n\n기록은 공개 서버에서 받았습니다. 그 서버는 누군가 이 거래를 봤다는 것만 알고, 누구인지는 모릅니다. 직접 열면 BscScan이 IP 주소를 알게 됩니다.',
    silent: '🔎 <b>지금은 찾아볼 수 없습니다</b>\n\n답하는 공개 서버가 없습니다. 잠시 뒤 다시 눌러 주세요.',
  },
  waitCrowdSet: (sum, days, order, long) =>
    `🔔 <b>더 잘 숨을 때 알려 드리겠습니다</b>\n\n${USDT(sum)} 이상을 넣은 다른 이용자가 충분히 많아질 때까지 기다립니다. ${days === undefined ? '얼마나 걸릴지는 지금 알 수 없습니다.' : SHARED.ko.takes(days)} 그 뒤로도 길게는 12시간을 더 둡니다. 언제 알렸는지 남이 계산해 낼 수 없게 하려는 것입니다.${order ? '\n\n그때 이 주문을 다시 가져오겠습니다.' : ''}${long ? '\n\n그때까지 일주일에 한 번은 앱을 열어 아무거나 눌러 주세요. 일주일 동안 아무것도 누르지 않으면 폰의 브라우저가 열쇠를 지울 수 있습니다. 지워져도 24개 단어로 되찾습니다.' : ''}`,
  askToTap: `🔑 <b>앱을 열어 아무거나 한 번 눌러 주세요</b>\n\n제가 아는 한 5일 동안 앱에서 아무것도 누르지 않으셨습니다. 일주일이 되면 폰의 브라우저가 앱이 저장한 것을 지울 수 있고, 그러면 열쇠도 함께 지워집니다. 열어서 보기만 해서는 안 됩니다.\n\n그사이 이 채팅을 거치지 않고, 예를 들어 즐겨찾기로 열어 쓰셨다면 괜찮습니다. 저는 그것을 알 수 없습니다.\n\n지워져도 24개 단어로 되찾습니다.`,
  notWaiting: '알겠습니다. 기다리지 않겠습니다.',
  goodMoment: (sum, others, then, days, putOff) =>
    `👁️ <b>${then === 'well' ? '이제 잘 숨을 수 있습니다' : '전보다 잘 숨을 수 있습니다'}</b>\n\n돈이 들어온 뒤로 다른 이용자 ${others}명이 ${USDT(sum)} 이상을 넣었습니다. ` +
    (then === 'well' ? '그만큼 거래하면 이제 누가 했는지 알기 어렵습니다.' : '지금 그만큼 거래하면 누가 했는지 남이 몇 사람으로 좁힐 수 있습니다. ') +
    (then === 'hint' ? '넣은 금액과 비슷한 금액이라, 아무리 오래 두어도 단서가 남습니다. 금액을 줄이면 더 잘 숨습니다.' : then === 'well' || days === undefined ? '' : SHARED.ko.hardIn(days)) +
    (putOff ? `\n\n미뤄 둔 주문: ${cover(putOff)}` : ''),
  noCount: (since) =>
    `👁️ <b>숨기 좋은 때를 지금은 알 수 없습니다</b>\n\n${since}부터 누가 얼마를 넣는지 알려 주는 공개 서버가 없어서, 다른 이용자가 몇 명인지 셀 수 없습니다. 계속 확인하고, 알게 되면 알려 드리겠습니다.\n\n기다리지 않으실 거라면, 입금한 뒤 되도록 오래 있다가 거래하세요. 한 시간보다 하루가 훨씬 낫습니다.`,

  late: (when) => `<i>${when}에 있었던 일입니다. 이제야 알려 드립니다.</i>`,
  stop: (c, change, cost, value, line) =>
    `📉 <b>산 코인이 ${line}% 이상 내렸습니다</b>\n${cover(`${title(c)}, 구매가보다 ${size(change)} 내림. 구매 금액 ${USDT(cost)}, 지금 ${USDT(value)}`)}\n\n손절할까요? 승인하기 전에는 아무것도 팔지 않습니다.\n\n${line}%라는 기준은 설정에서 바꿀 수 있습니다.`,
  profit: (c, change, cost, value, line) =>
    `📈 <b>산 코인이 ${line}% 이상 올랐습니다</b>\n${cover(`${title(c)}, 구매가보다 ${size(change)} 오름. 구매 금액 ${USDT(cost)}, 지금 ${USDT(value)}`)}\n\n익절할까요? 승인하기 전에는 아무것도 팔지 않습니다.\n\n${line}%라는 기준은 설정에서 바꿀 수 있습니다.`,
  kept: (c) => `${title(c)}: 그대로 둡니다. 가격이 절반쯤 되돌아오거나 더 사기 전에는 같은 알림을 보내지 않습니다.`,

  alerts: (lines, fall, rise, wanted, hidden) => {
    const also = [fall !== null && `${fall}% 내리`, rise !== null && `${rise}% 오르`].filter(Boolean).join('거나 ').replace(/내리$/, '내릴').replace(/오르$/, '오를');
    const waits = [
      ...(wanted.length ? [`<b>살 수 있게 되면 알림</b>\n${wanted.map(esc).join('\n')}`] : []),
      ...(hidden ? [`<b>더 잘 숨을 때 알림</b>\n${USDT(hidden.sum)} 거래${hidden.putOff ? `\n미뤄 둔 주문: ${esc(hidden.putOff)}` : ''}`] : []),
    ];
    const set = [...(lines.length ? [lines.join('\n')] : []), ...waits];
    return `🔔 <b>알림</b>\n\n${set.length ? `${set.join('\n\n')}\n\n지우려면 아래에서 누르세요.` : '아직 없습니다.'}\n\n<code>비앤비 1000 넘으면 알려줘</code>, <code>페페 10% 내리면 알려줘</code>처럼 보내면 추가됩니다.${also && `\n\n산 코인이 ${also} 때도 알려 드립니다.`}`;
  },
  alertLine: (c, when, px) => `${c.emoji} ${esc(coinLabel(c))} ${price(px)} USDT ${when === 'above' ? '이상' : '이하'}`,
  alertShort: (c, when, px) => `${onButton(c)} ${price(px)} ${when === 'above' ? '이상' : '이하'}`,
  alertHead: '🔔 <b>이렇게 되면 알려 드리겠습니다</b>\n\n',
  alertSet: (line, now, change) => `${line}\n\n지금 ${price(now)} USDT. ${size(change) === '0%' ? '거의 다 왔습니다.' : `${size(change)} 더 ${change > 0 ? '올라야' : '내려야'} 합니다.`}`,
  ofCost: (pct, when) => ` 구매가보다 ${pct}% ${when === 'above' ? '높은' : '낮은'} 가격입니다.`,
  alertPassed: (c, now) => `${title(c)}: 이미 그 가격입니다. 지금 ${price(now)} USDT입니다.`,
  alertFar: (c, target, now) => `${c.emoji} <b>${title(c)}</b>\n\n지금 가격은 ${price(now)} USDT라 차이가 큽니다. ${price(target)} USDT가 맞나요?`,
  untraded: '\n\n지금은 AnomaPay에서 이 코인을 거래할 수 없습니다.',
  alertHit: (c, target, now, change) => `🔔 <b>${esc(coinLabel(c))}, ${price(target)} USDT에 닿았습니다</b>\n\n지금 ${price(now)} USDT, 알림을 건 뒤로\u00a0${percent(change)}.\n\n아무것도 거래하지 않았습니다.`,
  later: SHARED.ko.later,
  order: SHARED.ko.order,
  laterAsk: (wish) => `${ko.later(wish)}할까요?`,
  laterSet: (wish) => `그 가격이 되면 물어보겠습니다. <b>${ko.laterAsk(wish)}</b>\n승인하기 전에는 아무것도 거래하지 않습니다.`,
  laterDue: (c, target, now, change, wish) =>
    `🔔 <b>${esc(coinLabel(c))}, ${price(target)} USDT에 닿았습니다</b>\n\n지금 ${price(now)} USDT, 부탁하신 뒤로\u00a0${percent(change)}.\n\n${cover(ko.laterAsk(wish))} 승인하기 전에는 아무것도 거래하지 않습니다.`,
  blind: (coins, since) =>
    `⚠️ <b>가격을 볼 수 없는 코인이 있습니다</b>\n${cover(`${someOf(coins)}${coins.length > 3 ? ` 외 ${coins.length - 3}개` : ''}`)}\n\n${since}부터 가격이 들어오지 않습니다. 다시 들어올 때까지는 가격 알림도, 산 코인이 많이 내리거나 올랐다는 알림도 보내 드리지 못합니다. 들어오면 이어서 지켜봅니다.`,
  tooManyAlerts: (most) => `알림은 ${most}개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.`,

  anyNew: '새로 들어오는 코인 모두',
  wantSet: (what, byName) => `🔔 <b>살 수 있게 되면 알려 드리겠습니다</b>\n${esc(what)}\n\nAnomaPay 목록을 10분마다 봅니다.${byName ? ' 거기에 이 이름으로 올라와야 알아볼 수 있습니다.' : ''} 알려 드리기만 하고, 저절로 사지 않습니다.`,
  wantByTicker: (word) => `“${esc(word)}”: 이 이름으로는 알아볼 수 없습니다. AnomaPay 목록에는 영어 이름만 있습니다. 영어 약자나 컨트랙트 주소로 다시 보내 주세요. 예: <code>WIF 들어오면 알려줘</code>`,
  wantDeaf: (practice) => (practice ? '저는 가짜 돈으로만 움직여서, 새 코인이 들어와도 소식을 듣지 못합니다.' : '지금은 여기서 AnomaPay 목록을 읽을 수 없어서, 새 코인이 들어와도 알 수 없습니다.'),
  wantHere: (c) => `${title(c)}: 이미 들어와 있습니다. 지금 거래할 수 있습니다.`,
  wantCame: (c, contract) =>
    `🆕 <b>이제 살 수 있습니다: ${title(c)}</b>\n\nAnomaPay에 들어오면 알려 달라고 하셨던 코인입니다.${contract ? `\n\n이름이 같은 다른 코인일 수도 있습니다. 구매하기 전에 찾던 코인의 컨트랙트가 맞는지 보세요.\n<code>${contract}</code>` : ''}`,
  newCoins: (coins, many) =>
    `🆕 <b>AnomaPay에 새 코인이 ${many === 1 ? '' : `${many}개 `}들어왔습니다</b>\n${coins.map((c) => `${c.emoji} ${title(c)}`).join('\n')}${many > coins.length ? `\n외 ${many - coins.length}개` : ''}\n\n모르는 코인이면 누가 만들었는지 먼저 알아보세요. 저는 AnomaPay가 거래한다는 것만 압니다.`,
  tooManyWanted: (most) => `기다리는 코인은 ${most}개까지 적어 둘 수 있습니다. 먼저 하나를 지워 주세요.`,
  tooManyWantedThere: (most) => `기다리는 코인은 ${most}개까지 적어 둘 수 있습니다. 설정의 “걸어 둔 예약과 알림”에서 먼저 하나를 지워 주세요.`,

  when: SHARED.ko.when,
  plans: (lines) =>
    `🗓️ <b>예약 구매</b>\n\n${lines.length ? `${lines.join('\n')}\n\n지우려면 아래에서 누르세요.` : '아직 없습니다.'}\n\n<code>매일 9시 비앤비 5달러 사줘</code>, <code>매주 월요일 저녁 8시 테슬라 20달러</code>처럼 보내면 추가됩니다.\n\n저는 물어보기만 합니다. 살 때마다 승인이 필요합니다.`,
  planLine: (c, n, when) => `${c.emoji} ${esc(coinLabel(c))} ${USDT(n)}어치, ${when}`,
  planShort: (c, n, p) => `${onButton(c)} ${USDT(n)}, ${p.every === 'day' ? '매일' : p.every === 'week' ? DAYS_KO[p.weekday ?? 1] : `${p.monthday ?? 1}일`} ${pad(p.hour)}:${pad(p.minute)}`,
  planSet: (line, next, zone, note) =>
    `🗓️ <b>때가 되면 물어보겠습니다</b>\n\n${line}\n첫 번째: ${next}부터 한 시간 안${zone ? ` (${esc(zone)})` : ''}${note}\n\n살 때마다 승인이 필요합니다.\n\n👁️ 늘 같은 때에 같은 금액만큼 사면, 모두 같은 사람의 거래라는 것을 남이 알아챌 수 있습니다. 그래서 물어보는 시각을 매번 바꿉니다. 금액도 가끔 바꿔 보세요.`,
  countInUtc: '\n\n앱을 한 번 열기 전까지는 세계 표준시(UTC)로 셉니다. 한국 시간보다 9시간 늦습니다. 그 뒤로는 계신 곳의 시간으로 셉니다.',
  planDue: (c, n, when, px) =>
    `🗓️ <b>예약한 구매 시간입니다</b>\n${cover(`${c.emoji} ${title(c)} ${USDT(n)}어치${px === undefined ? '' : `, 지금 가격 ${price(px)} USDT`}`)}\n${when}\n\n승인하기 전에는 아무것도 사지 않습니다.`,
  planUntraded: (line) => `🗓️ <b>예약한 구매 시간인데 지금은 살 수 없습니다</b>\n${cover(line)}\n\n지금은 AnomaPay에서 이 코인을 거래할 수 없습니다. 다음 예약 때 다시 물어보겠습니다.`,
  planMissed: (line, when) => `🗓️ <b>예약한 구매를 놓쳤습니다</b>\n${cover(line)}\n\n아무것도 사지 않았습니다. ${when}에 물어봤어야 하는데 그러지 못했습니다. 다음 예약 때 다시 물어보겠습니다.`,
  planSkipped: '이번은 건너뜁니다. 다음 예약 때 다시 물어보겠습니다.',
  planGoing: '이 예약 구매는 이미 나갔습니다. 끝나면 여기로 알려 드립니다.',
  planDone: (when) => `이 예약 구매는 이미 했습니다: ${when}. 다음 예약 때 다시 물어보겠습니다.`,
  planStopped: '예약을 지웠습니다. 다시 묻지 않습니다.',
  tooManyPlans: (most) => `예약은 ${most}개까지 걸 수 있습니다. 먼저 하나를 지워 주세요.`,

  limit: (n) => (n === null ? '제한 없음' : USDT(n)),
  settings: (r) =>
    `⚙️ <b>설정</b>\n\n한 번에 최대: ${r.trade}\n하루에 최대: ${r.day}\n산 코인이 내리면 알림: ${r.fall}\n산 코인이 오르면 알림: ${r.rise}\n코인과 금액 가리기: ${r.covered ? '켜짐' : '꺼짐'}\n\n한도를 넘는 주문은 받지 않습니다. 앱에서 직접 살 때는 한 번 더 묻습니다.\n\n가리기: 제가 먼저 보내는 소식의 코인과 금액은 눌러야 보입니다. 잠긴 화면에서 남이 읽지 못하게 하려는 것입니다. 가격 알림은 가리지 않습니다.`,
  covered: '<i>잠긴 화면에서 남이 읽지 못하도록 코인과 금액을 가렸습니다. 누르면 보입니다. 설정에서 바꿀 수 있습니다.</i>',
  offWord: '꺼짐',
  ruleAsk: {
    maxPerTrade: '한 번에 최대 얼마까지 살 수 있게 할까요? (USDT)',
    maxPerDay: '하루에 최대 얼마까지 살 수 있게 할까요? (USDT)',
    stopLossPct: '구매가보다 얼마나 내리면 알려 드릴까요?',
    takeProfitPct: '구매가보다 얼마나 오르면 알려 드릴까요?',
  },
  ruleOwn: '하나를 누르거나, 원하는 숫자를 적어 주세요.',
  ruleSet: '바꿨습니다.\n\n',

  forgetAsk:
    '<b>제가 아는 것을 모두 지울까요?</b>\n\n' +
    '• 텔레그램 ID, 언어, 시간대\n' +
    '• 계좌의 주소와 보기 전용 열쇠, 거래 목록\n' +
    '• 설정, 알림, 예약 구매, 주문, 가짜 돈\n\n' +
    '그다음부터는 잔고를 읽거나 미리 알려 드릴 수 없습니다.\n\n' +
    '돈은 계좌에 그대로 있고, 그 열쇠는 폰에 있습니다. 이 대화는 텔레그램에 보관되니, 지우려면 텔레그램에서 지우세요.',
  forgotten: (erased) =>
    (erased ? '<b>모두 지웠습니다</b>' : `<b>잊었지만, 아직 다 지우지는 못했습니다</b>\n\n${NOT_ERASED.ko}`) + '\n\n계좌와 돈은 앱에 그대로 있습니다. 다시 지켜보게 하려면 앱 설정에서 켜세요.',
  notWatching: (erased) =>
    `<b>이제 이 계좌를 지켜보지 않습니다</b>\n\n보기 전용 열쇠를 지웠습니다. 그래서 잔고를 읽거나 미리 알려 드릴 수 없습니다.${erased ? '' : ` ${NOT_ERASED.ko}`} 주문은 여기서 계속할 수 있습니다. 버튼을 누르면 앱이 그 거래 화면으로 열립니다.\n\n이 열쇠는 바꿀 수 없습니다. 누가 전에 베껴 갔을 것 같으면 앱 설정에서 새 계좌를 만들고 돈을 옮기세요. 저를 다시 켜는 것도 거기서 할 수 있습니다.`,

  profile: {
    short: '내 주소를 남기지 않는 BNB Chain 거래 봇. 기록에는 거래만 남고, 누가 했는지는 남지 않습니다. 비공식, 오픈소스.',
    about:
      '거래는 보여도, 누군지는 안 보입니다.\n\n' +
      '• AnomaPay 안에서 사고팔아서 공개 기록에 누가 했는지 남지 않습니다\n' +
      '• 돈을 움직이는 열쇠는 폰에만 있습니다. 봇은 볼 수만 있습니다\n' +
      '• 가격 알림, 예약 구매, 산 코인이 많이 내리거나 오를 때 먼저 말을 겁니다\n' +
      '• 가짜 돈으로 전부 해 볼 수 있습니다\n\n' +
      '비공식 오픈소스 프로젝트이며, Anoma, AnomaPay, Binance가 만든 것이 아닙니다.',
    commands: { start: '메뉴', buy: '구매', sell: '판매', balance: '내가 가진 것', stranger: '남이 보는 것', alerts: '알림', plans: '예약 구매', settings: '한도와 그 밖의 설정', practice: '가짜 돈으로 연습', language: '한국어 / English', help: '쓸 수 있는 말', forget: '봇이 아는 내 정보 지우기' },
    menuButton: '앱',
  },
};

export const WORDS: Record<Lang, Words> = { en, ko };
