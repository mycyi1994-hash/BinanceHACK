// Every word on the web page, in both languages. `ko` must have every text `en` has: the compiler
// checks it. Texts are HTML. What the bot itself says is not repeated here: the page runs the bot's
// own code and shows its own messages (src/bot/texts.ts).
import { TRIED } from '../../src/bot/texts';
import { FEW } from '../../src/core/hiding';
import type { Lang } from '../../src/core/lang';

const peopleEn = (n: number) => `${n} ${n === 1 ? 'person' : 'people'}`;

const en = {
  title: 'AnomaEASY: everyone sees the trade, not who made it',
  about: 'A Telegram bot that trades on BNB Chain inside AnomaPay, a private payment system. The public record shows what was traded, how much and when, never who did it. Try the real bot on this page with pretend money.',
  otherLang: '한국어', menu: 'Menu',
  /** In the order in which they stand on the page. */
  nav: { seen: 'What others see', hidden: 'How well hidden', how: 'First steps', who: 'Who sees what', limits: 'What it cannot hide', questions: 'Questions' },
  source: 'Source code',
  wallet: { have: 'Your account is in this browser.', open: 'Open it' },
  paper: { here: 'This trade', ordinary: 'An ordinary bot', asOrdinary: 'With an ordinary bot', cap: 'BNB Chain public record', anyone: 'Anyone can read it', time: 'Time', paid: 'Paid', got: 'Got', trader: 'Trader', hidden: 'hidden', covered: 'Covered. Press to see it.' },
  eyes: { view: 'View', mine: 'You see', others: 'Others see' },
  /** The three colours of the page, and what each stands for: yours, exposed, hidden. */
  key: { mine: 'Only you can spend it', naked: 'What other bots show', glass: 'How well hidden? It tells you' },

  film: { name: 'The film about AnomaEASY', close: 'Close', subtitles: { en: 'English', ko: 'Korean' } },

  hero: {
    one: 'Everyone sees the trade.', two: ['Not ', 'who', ' made it.'],
    /** What it is, and what nothing else does. On a phone both stand in the first window. */
    what: 'A Telegram bot for private trades in AnomaPay on BNB Chain. It warns you if a stranger could still find you.',
    sub: '<a href="https://anomapay.app/" rel="noopener" target="_blank">AnomaPay</a> takes your address off the trade. The time and the amount stay.',
    /** The way to the list of them. With how many there are: whoever looks for any coin there is should not have to read on. */
    all: (n: number) => `${n} memecoins, stock tokens and coins`,
    telegram: 'Open in Telegram', app: 'Open the app', film: 'Film', length: '2:19',
    /** The same in the bar at the top. On a phone, "more" is only for those who listen: next to the name it is clear what opens. */
    bar: { telegram: 'Open<span class="more"> in Telegram</span>', app: 'Open<span class="more"> the app</span>', back: 'Try it' },
    soon: 'The bot is not live on Telegram yet.<br>The chat on this page runs its real\u00a0code.',
    out: 'The same trade. <span>Only your address is missing.</span>', outYours: 'You just traded. With real money, the public record would say this',
    found: 'See what a stranger finds',
    example: 'Example', now: 'Just now',
    own: 'Not on the public record',
    shut: 'Others do not see this. Press to come back.',
    real: 'This is the bot’s real code, running inside this page.',
  },

  chat: {
    label: 'Try the bot',
    prices: { none: 'pretend money', live: 'live prices, pretend money', made: 'example prices, pretend money' },
    madeUp: 'The price source does not answer right now, so this page uses example prices.',
    again: 'Start over', placeholder: 'Type to the bot', send: 'Send', typing: 'The bot is typing', failed: 'Something went wrong here. Please try that again.',
    first: ['buy $10 PEPE', 'can you take my money?', 'buy $25 Tesla', 'alert BNB +5%'] as [string, ...string[]],
    /** The line above them: what is worth doing next. */
    guide: {
      order: 'Try it: press “buy $10 PEPE”',
      joins: (button: string) => `Too soon: press “${button}”`,
      approve: 'Now press “Approve”',
      need: 'Something has to be bought before it can fall: press “Approve”',
      sell: 'Press “Sell all” and read what the bot finds',
      read: 'Read the line with the eye before you approve',
      others: 'Done. Press “Others see” at the top',
      fall: 'Now make the price fall: the bot speaks first',
      look: 'See what a stranger finds about this',
    },
    traded: ['what others see', 'balance'],
    fallen: ['what others see', 'buy $5 BNB every day at 9', 'limits'],
    fall: (coin: string, pct: number) => `Make ${coin} fall ${pct}%`,
    fell: (coin: string, pct: number) => `You made ${coin} fall ${pct}%, on this page only`,
  },

  look: {
    head: 'Now look yourself up',
    sub: 'Anyone can look up any address on BNB Chain: no login, no permission, and you never find out who did. Try it with yours.',
    label: 'Your wallet address', placeholder: 'Your wallet address, 0x…', go: 'Look it up',
    told: 'When you press, a public server (Alchemy’s, or another if it does not answer) gets this address and your IP address. Any other site does the same. This page keeps nothing.',
    /** What may stand in the field instead of an address. Of the first two nothing is left there. */
    odd: {
      words: 'These look like the secret words of a wallet. Never paste them into a website. Nothing was sent, and the field is empty again.',
      key: 'This is as long as a private key, or as the number of a transaction. Never paste a key into a website. Nothing was sent, and the field is empty again. An address is shorter: 0x and 40 characters.',
      nothing: 'Paste an address first: 0x and 40 characters.',
      length: (n: number) => `An address has 40 characters after 0x. This one has ${n}.`,
      name: 'This page does not know names. Paste the address itself: 0x and 40 characters.',
      anomapay: 'This is an AnomaPay address. It is nowhere in the public record, so there is nothing to look up.',
      else: 'This is not an address on BNB Chain. One of those is 0x and 40 characters.',
    },
    example: { title: 'An example', text: (link: string) => `This is made up. ${link} and your own trade will show up here.`, link: 'Buy $10 of PEPE in the chat' },
    own: { title: 'Your practice trades', text: 'You just made them in the chat above. With real money, this is what others would find.' },
    found: {
      /** `since`: a month. `sent`: how many transactions that address has sent itself. `gave`: something has left it, whoever sent that. */
      facts: (since: string | undefined, sent: number | undefined, gave: boolean) =>
        [since && `In use since ${since}.`, sent ? `It has sent ${sent === 1 ? 'one transaction' : `${sent.toLocaleString('en-US')} transactions`}.` : !gave && 'Nothing was ever sent from there.'].filter(Boolean).join(' '),
      reading: 'What it did before is being read…',
      present: 'The past cannot be read right now, so this is only what is there today.',
      program: 'This is the address of a program, a smart contract. So this is only what is there now.',
      source: (link: string) => `This was read from BNB Chain just now. ${link}`,
      link: 'See all of it on BscScan',
    },
    never: { title: 'Nothing there yet', text: (address: string) => `${address} has never sent anything on BNB Chain, and holds none of AnomaPay’s coins. Below is the example again.` },
    silent: { title: 'No answer right now', text: (link: string) => `No public server answers at the moment. The address can be seen by everyone all the same: ${link}. Below is the example again.`, link: 'look on BscScan' },
    pot: {
      link: 'No address at hand? Look up AnomaPay’s own.',
      title: 'AnomaPay’s own address',
      text: (address: string, link: string) => `The money of everybody who uses AnomaPay on BNB Chain is held at ${address}. This was read just now. ${link}`,
      flow: { name: 'Money in and out', text: 'Every payment, one by one' },
      whose: ['Who owns how much now', 'Who made which trade'],
      openNote: 'Anyone can look there, just as you did now.',
      note: 'If you put money in, it is there too, among all the rest. The public record does not say who owns which part of it.',
    },
    anyone: 'What anyone finds there', nowhere: 'What is not written there',
    ordinary: 'With an ordinary trading bot', here: 'With AnomaEASY',
    in: 'Money\u00a0in', trades: 'Trades', did: 'Trades and payments', holds: 'Holds\u00a0now', result: 'Profit or loss', worth: 'Worth',
    into: (some = '') => (some ? `${some} into AnomaPay` : 'Into AnomaPay'), gone: (some: string) => `${some} sent`, atLeast: (sum: string) => `At least ${sum}`, more: (n: number) => `And ${n} more`, andMore: (n: number) => ` and ${n} more`,
    looking: 'Looking…', none: 'None found', noneOf: (n: number) => `None in the last ${n} transactions`, glance: 'None where we looked',
    ordinaryNote: 'Whoever finds this address sees all of it, forever, and can copy each trade as it happens.',
    hereNote: 'They see that money went into AnomaPay. The trades after that do not carry this address.',
    sameNote: 'Had this been done inside AnomaPay, they would see that money went in. The trades after that would not carry this address.',
    copy: 'Copying is automatic by now. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode’s public guide</a> builds a BNB Chain bot that repeats the purchases of any wallet you point it at.',
  },

  hide: {
    head: 'How well hidden?<br>The bot tells you.',
    sub: 'AnomaPay takes your address off the trade. The time and the amount stay. If those would give you away, the bot says so before you approve. You are hidden once ten others have put in as much since you did.',
    /** `n`: so many others have put in as much since. */
    since: (n: number) => `Since you put money in, <b>${n ? `${n} ${n === 1 ? 'other has' : 'others have'}` : 'nobody else has'}</b> put in as much as you trade now.`,
    slider: 'How many others have put in as much', ends: ['Nobody', '20 others'],
    ask: 'Could a stranger tell that it was you?',
    says: (n: number) => (!n ? 'You are anybody’s first guess.' : n < FEW ? `A stranger is down to ${n + 1} people, and you are one of them.` : `It could be any of these ${n + 1} people.`),
    /** What the bar with its three parts shows. */
    meter: 'How well hidden',
    dots: (n: number) => (!n ? 'The lime one is you, and nobody else is there.' : n === 1 ? 'The lime one is you. The other one has put in as much, too.' : `The lime one is you. The ${n} others have put in as much, too.`),
    find: 'Which one is you?',
    /** What the worst answer means. `said`: that answer, in the bot's words. */
    worst: (said: string) => `What if it says “${said}”?`,
    worstSub: 'Then a stranger gets as far as a deposit address that only you use. If the money came straight from an exchange, only the exchange knows whose address that is. There is still no wallet to follow, and none to copy.',
    /** Over the chart: how well trades of some sums would be hidden by whoever put money in four weeks ago. */
    today: 'On BNB Chain right now', then: 'On BNB Chain in December 2026', people: (n: number) => (n ? peopleEn(n) : 'nobody'),
    /** Below it, for whoever puts money in now. `soon`: up to which sum a trade is well hidden after how long. None: not even the smallest one within a month. Without it nobody can say so. */
    pace: (soon?: Array<[sum: string, span: string]>) =>
      !soon ? 'How long it takes until a trade is well hidden cannot be said right now.' : soon.length ? `At this pace, trades up to ${soon.map(([sum, span], i) => `${sum} ${i ? '' : 'are well hidden '}after ${span}`).join(', up to ')}.` : 'At this pace, it takes more than a month until even a small trade is well hidden.',
    /** `cash`: all that lies there. */
    counted: (cash: string) => `How many people have put in as much in the last 4 weeks, read from BNB Chain just now. AnomaPay holds ${cash} USDT, and other coins as well. Everyone who puts money in hides all the others, too.`,
    older: (cash: string) => `How many people had put in as much in the 4 weeks up to December 28, 2026. AnomaPay held ${cash} USDT then, and other coins as well. Everyone who puts money in hides all the others, too.`,
    rule: 'The bot goes by the same rule. All money in AnomaPay lies at one address, so everyone can see how much comes in, and from which address. Each address counts as one person, however often it puts something in. It is a rule of thumb and can be wrong: one person may have several addresses.',
  },

  steps: {
    head: 'From Start to your first trade',
    sub: 'Five taps to a first trade with pretend money, Telegram’s own question included. With real money you also write down 24 words and put in USDT.',
    list: [
      ['Open an account', 'One tap opens it. Nobody asks for a name or an email. The key that moves money is made on your phone and stays there. Four digits from the chat connect it with the bot.'],
      ['Put in a little USDT', 'Send it to your own deposit address, the first time with a little BNB. One tap moves it into your hidden account. The longer it rests there, the better you are hidden.'],
      ['Order in the chat, approve in the app', 'Type “buy $10 PEPE”. The app shows what it costs and what others will see. Money moves only when you press “Approve”.'],
      ['Check what others see', 'About a minute later the trade is done. One switch shows your account the way others see it.'],
    ] as Array<[string, string]>,
    care: 'This is new and nobody has audited it. Start with very little.',
    alt: ['The first screen of the app, with the button that opens an account', 'The deposit address as a QR code and as text, with the button that copies it', 'The approval screen: what others will see, the fee, and the button that moves the money', 'The account as others see it, covered with black glass. Behind it, in red, looks out what an ordinary bot would show: the address'],
  },

  who: {
    head: 'The bot can look.<br>Only your phone can pay.',
    sub: 'The bot’s server keeps view-only keys, so it can see your balance and warn you in time. The key that moves money is created on your phone and never leaves it.',
    cols: ['What you have', 'What you trade', 'Who you are', 'Can spend it'],
    /** The head of the first column, where each name has a sentence under it. */
    sees: 'What each one sees',
    /** The name, all of it in one sentence for narrow windows, and then column by column. */
    rows: [
      ['You', 'Everything.', 'All of it', 'All of it', 'Only you know', 'Yes, by approving'],
      ['The bot’s server', 'What you have and trade, and your Telegram account.', 'Sees it, to warn you in time', 'Sees it', 'Your Telegram account', 'No'],
      ['Telegram', 'What the chat says, and your account.', 'Only what the chat says', 'Only what the chat says', 'Your Telegram account', 'Not from its servers'],
      ['AnomaPay’s servers', 'Each trade with its amounts, your deposit address and your IP address. So they can add up what you have. No name.', 'Can add it up from your trades', 'See it, to hide who did it', 'No name, but your deposit address and IP address', 'No'],
      ['Public servers the app asks', 'Your IP address, and one of them your deposit address, too. Another one learns of a trade of yours only when you look it up.', 'Only what waits at your deposit address', 'The trade, not whose it is', 'Your IP address, and one of them your deposit address', 'No'],
      ['Everyone else', 'The trades, not whose they are.', '#', 'The trade, not whose it is', '#', 'No'],
    ],
    broken: {
      head: 'If somebody breaks into the bot’s server or into Telegram',
      list: [
        ['The bot’s server', 'They could read your balance, but not pay. They could also write to you as the bot, or show you a tampered app when you open it from the chat, and that one could take your money. The app on this page does not come from this server.'],
        ['Telegram', 'They could read your orders and the bot’s answers, as Telegram itself can. Where its app opens ours, your key is kept there as well, so you trust it the way you trust the phone. The app works without Telegram, too. Only the messages are gone then.'],
      ] as Array<[string, string]>,
    },
    /** The bot's privacy policy, together with the table above it. HOSTING.md has it named at @BotFather. */
    keepsHead: 'What the bot’s server writes down',
    keeps: 'Your Telegram ID, your language and your time zone. If you let it watch your account, also the addresses and view-only keys, your trades, limits, alerts and scheduled buys. It writes down no names and no messages, and gathers no statistics about you. Send <code>/forget</code> to the bot, and it deletes all of this at once.',
    prove: 'Do not take our word for it',
    proveSub: 'On every change to the code, a test opens an account the way a phone does, takes everything the bot’s server has and tries to pay with it. It cannot. What an intruder could still do is described <a href="#broken">below</a>.',
    proof: { test: 'The test', runs: 'Every run of it' },
    cases: {
      head: 'What happens to bots that can pay',
      list: [
        ['$3 million', 'drained from 11 users of <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a>, September 2024'],
        ['$953,000', 'drained from 48 wallets of <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> users, October 2026'],
      ] as Array<[string, string]>,
      end: 'If a bot can send your money, so can whoever breaks into it. Both promised to pay\u00a0it\u00a0back.',
    },
  },

  first: {
    head: 'It speaks first.<br>You decide.',
    sub: 'Here there is no address to watch, so apps that keep an eye on a wallet are blind. This bot has a key that only looks. It warns you, and waits for your answer.',
    /** On the button: the coin falls in the chat above, or, once it has fallen, only the way there. */
    fall: (coin: string, pct: number) => `Make ${coin} fall ${pct}% in the chat`, chat: 'Back to the chat',
    note: 'Three of its real messages on a locked phone, with example numbers. Anything about your own coins arrives covered. Tap to\u00a0see\u00a0it.',
    now: 'Now', yesterday: (time: string) => `Yesterday, ${time}`,
  },

  /** Everything that can be traded. It opens from the first sentence of the page. */
  shelf: {
    head: (n: number) => `${n} things to trade`, sub: 'All paid in USDT, all inside AnomaPay. Tap one to try it in the chat.', close: 'Close',
    memes: 'Memecoins', stocks: 'Stock tokens', coins: 'Coins and gold',
  },

  limits: {
    head: 'What it cannot hide',
    list: [
      ['The trade itself', 'What was swapped, how much and when is in the public record. Only your address is missing.'],
      ['Money going in and out', 'Your deposit address and the address you send to are ordinary ones. Everyone can see them, and the amounts.'],
      ['A small crowd', 'AnomaPay on BNB Chain is young. # The fewer they are, the easier a guess. So the bot counts them for you. Everyone who puts money in hides all the others, too.'],
      ['A large sum', 'Everyone can see how much AnomaPay holds in total. Whoever trades a large part of it is easy to find, however long they wait.'],
      ['A coin hardly anybody has there', 'In December 2026 that was most of what can be traded. Buy such a coin, and nearly all of it in AnomaPay is yours. So everyone can see how much that person has, and that buyer and seller are the same. Not who it is.'],
    ] as Array<[string, string]>,
    /** Stands where the text above has a "#": counted just now, or on an earlier day. */
    few: (one: number, ten: number) => `In the last 4 weeks ${peopleEn(one)} put in 1 USDT or more, ${ten ? `only ${ten} of them` : 'and nobody'} as much as 10 USDT.`,
    fewThen: (one: number, ten: number) => `In the 4 weeks up to December 28, 2026, ${peopleEn(one)} put in 1 USDT or more, ${ten ? `only ${ten} of them` : 'and nobody'} as much as 10 USDT.`,
  },

  ask: {
    head: 'Questions',
    /** On the button, and what it types into the chat. */
    bot: 'Ask the bot in the chat', say: 'questions',
    not: 'Not here?', else: 'Ask on GitHub',
    list: [
      ['The bot', [
        ['AnomaPay has an app of its own. What does this bot add?', 'You can trade privately in their app, too. Here you also learn whether it worked: before you approve, the bot says how easily a stranger could tell that this trade is yours, and what would hide it better. It watches prices and your hidden balance, and speaks first. An order is one line of chat. Anoma has <a href="https://anoma.net/blog/anomapay-v1-is-live" rel="noopener" target="_blank">announced a Telegram bot of its own</a>, for paying your contacts and managing what you have. This one is for trading.'],
        ['What is AnomaPay?', '<a href="https://anomapay.app/" rel="noopener" target="_blank">A private payment system</a> by Anoma. You put money in from an ordinary address. What you do inside is written to the public record without saying who did it.'],
        ['Did Anoma or Binance make this?', 'No. AnomaEASY is an independent, open-source project. It uses Anoma’s open-source toolkit and the same servers as anomapay.app, which ask for no login.'],
        ['Does Telegram allow this?', 'Yes, for an ordinary bot. <a href="https://core.telegram.org/bots/blockchain-guidelines" rel="noopener" target="_blank">Its rules</a> allow crypto on screens that open inside Telegram, the Mini Apps, only on another blockchain, TON. Bots without such screens are free of that. So the buttons of this bot open your phone’s browser.'],
        ['Is this a way around the rules?', 'No. Every deposit, trade and payment goes through AnomaPay’s servers. <a href="https://docs.anoma.net/anoma-pay-trust-model" rel="noopener" target="_blank">Anoma says</a> that AnomaPay follows the rules on knowing customers and against money laundering, and that whoever runs those servers checks for that. This bot adds no way around it.'],
        ['Where does it work?', 'Wherever AnomaPay serves. It does not serve the United States, for example. Practice works everywhere.'],
      ]],
      ['Trading', [
        ['Do I have to wait before I trade?', 'No. From the first trade on, whatever the amount, there is no address that anybody could follow or copy. What a stranger can guess at first is which deposit a trade came from, by its time and amount. If the money came straight from an exchange, only the exchange knows whose deposit that was. And once ten others have put in as much, the guess fails as well.'],
        ['What does it cost?', 'The bot takes nothing. AnomaPay takes a fee for carrying out a trade, usually a few cents. The price can also be a little worse than the market’s. The app shows both before you approve.'],
        ['How long does a trade take?', 'About a minute. That is how long our deposit and our trade with real money took until they were on the chain. Anoma’s documentation says <a href="https://docs.anoma.net/transfers" rel="noopener" target="_blank">around 60 seconds</a> for a simple transfer, and its announcement of the second version <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">13 seconds for a typical transaction</a>. The time goes into hiding who did it, so this is not for racing others to a coin. You can close the app, and the bot tells you when it is done.'],
        ['Are the stock tokens real shares?', 'Not the share itself: what you hold is a token. <a href="https://anoma.net/blog/introducing-tokenized-stocks-on-anomapay" rel="noopener" target="_blank">Anoma says</a> that each is backed by one real share, kept by a custodian. Only a Sandisk token stands for eight.'],
      ]],
      ['Safety', [
        ['Why should a bot’s server see my balance?', 'It has to, to warn you by itself. It gets a view-only key and no key that moves money. If you would rather not have that, tell it so: it then gets no key at all and only takes your orders. Or use the app alone, in a browser: the warning before each trade is worked out on your phone, and neither Telegram nor the bot’s server learns anything. Or run the bot yourself. If you write /forget to it, it deletes what it knows about you.'],
        ['What if I lose my phone?', 'Your 24 words bring everything back on a new one. Without the words nobody can do that: not the bot, and not us. So that whoever finds the old one gets nowhere, lock the app with your fingerprint or your face.'],
        ['What if the bot disappears?', 'Your money is in AnomaPay, not with the bot. Your 24 words open the same account in any browser, without the bot. Without them it would be out of reach, because only a page at the bot’s own address can get at the key on your phone. So the app shows you where to send money only after you have written them down.'],
        ['What if AnomaPay stops?', 'Then you cannot trade or take money out here until it runs again. Anoma <a href="https://docs.anoma.net/anoma-pay-protocol-adapter" rel="noopener" target="_blank">says</a> that anyone could run its servers on their own, but this app does not. In November 2026 AnomaPay <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">froze accounts for a time</a>, to protect the money in them while a fault was being repaired. Put in only what you can wait for.'],
        ['Should I use a lot of money?', `No. This is new and nobody has audited it. ${TRIED.en} So start with very little.`],
      ]],
    ] as Array<[string, Array<[string, string]>]>,
  },

  end: {
    head: 'Let them look.',
    sub: 'The trade is there for everyone. Who made it is not.',
    unofficial: 'Unofficial and open source, not made by Anoma, AnomaPay, Binance or Telegram. The bot takes nothing. AnomaPay takes a few cents for carrying out a trade. For adults (18+) and personal use.',
    entry: 'An entry to the BNB Chain Privacy Hackathon, AnomaPay track.',
    licence: 'MIT licence',
    others: 'Open-source licences',
  },
};

type SiteWords = typeof en;

const ko: SiteWords = {
  title: 'AnomaEASY: 거래는 보여도, 누군지는 안 보입니다',
  about: '거래한 사람을 가려 주는 결제 시스템 AnomaPay 안에서 거래하는 BNB Chain 텔레그램 봇입니다. 공개 기록에는 무엇을 얼마나 언제 거래했는지가 남고, 누가 했는지는 남지 않습니다. 이 페이지에서 가짜 돈으로 진짜 봇을 써 보세요.',
  otherLang: 'English', menu: '메뉴',
  nav: { seen: '남이 보는 것', hidden: '얼마나 잘 숨었나', how: '시작하는 법', who: '누가 무엇을 보나', limits: '숨겨 주지 못하는 것', questions: '자주 묻는 것' },
  source: '소스 코드',
  wallet: { have: '이 브라우저에 내 계좌가 있습니다.', open: '계좌 열기' },
  paper: { here: '이 거래', ordinary: '보통 봇이었다면', asOrdinary: '보통 봇이었다면', cap: 'BNB Chain 공개 기록', anyone: '누구나 봄', time: '시각', paid: '낸 것', got: '받은 것', trader: '거래한 사람', hidden: '가려짐', covered: '가려짐. 누르면 보입니다.' },
  eyes: { view: '보기', mine: '내가 보는 것', others: '남이 보는 것' },
  key: { mine: '돈은 나만 씁니다', naked: '보통 봇은 다 보입니다', glass: '얼마나 숨었는지 말해 줍니다' },

  film: { name: 'AnomaEASY 소개 영상', close: '닫기', subtitles: { en: '영어', ko: '한국어' } },

  hero: {
    one: '거래는 보여도,', two: ['', '누군지', '는 안 보입니다.'],
    what: 'AnomaPay에서 비공개로 거래하는 BNB Chain 텔레그램 봇입니다. 그래도 누군지 짐작되면 미리 말해 줍니다.',
    sub: '지갑 주소는 <a href="https://anomapay.app/" rel="noopener" target="_blank">AnomaPay</a>가 거래에서 지워 줍니다. 시각과 금액은 남습니다.',
    all: (n) => `밈코인, 주식 토큰, 코인 ${n}가지`,
    telegram: '텔레그램에서 열기', app: '앱 열기', film: '영상', length: '2분 19초',
    bar: { telegram: '<span class="more">텔레그램에서 </span>열기', app: '앱 열기', back: '써 보기' },
    soon: '텔레그램 봇은 아직 열지 않았습니다.<br>이 페이지 채팅창에서 진짜 봇 코드가 돌고 있습니다.',
    out: '같은 거래입니다. <span>내 주소만 없습니다.</span>', outYours: '방금 거래하셨습니다. 진짜 돈이었다면 공개 기록에 이렇게 남습니다',
    found: '남이 무엇을 알아내는지 보기',
    example: '예시', now: '방금',
    own: '공개 기록에 남지 않습니다',
    shut: '남에게는 안 보입니다. 누르면 돌아옵니다.',
    real: '진짜 봇 코드가 이 페이지 안에서 돌고 있습니다.',
  },

  chat: {
    label: '봇 써 보기',
    prices: { none: '가짜 돈', live: '진짜 가격, 가짜 돈', made: '예시 가격, 가짜 돈' },
    madeUp: '지금 가격을 받아 오지 못해서, 이 페이지는 예시 가격을 씁니다.',
    again: '처음부터', placeholder: '봇에게 보내기', send: '보내기', typing: '봇이 쓰는 중', failed: '여기서 문제가 생겼습니다. 다시 한번 해 주세요.',
    first: ['페페 10달러 사', '내 돈 가져갈 수 있어?', '테슬라 25달러 사', '비앤비 5% 오르면 알려줘'] as [string, ...string[]],
    guide: {
      order: '써 보세요. “페페 10달러 사”를 누르세요',
      joins: (button) => `봇이 말립니다. “${button}”를 누르세요`,
      approve: '이제 “승인”을 누르세요',
      need: '먼저 사야 떨어뜨려 볼 수 있습니다. “승인”을 누르세요',
      sell: '“전부 판매”를 누르고, 봇이 무엇을 알아내는지 읽어 보세요',
      read: '승인하기 전에 눈 표시가 있는 줄을 읽어 보세요',
      others: '끝났습니다. 맨 위 “남이 보는 것”을 누르세요',
      fall: '이제 가격을 떨어뜨려 보세요. 봇이 먼저 말을 겁니다',
      look: '남이 이 거래에서 무엇을 알아내는지 보세요',
    },
    traded: ['남이 보는 것', '잔고'],
    fallen: ['남이 보는 것', '매일 9시 비앤비 5달러 사줘', '한도'],
    fall: (coin, pct) => `${coin} ${pct}% 떨어뜨려 보기`,
    fell: (coin, pct) => `${coin} 가격을 ${pct}% 떨어뜨렸습니다. 이 페이지에서만 그렇습니다`,
  },

  look: {
    head: '이제 내 주소를 찾아보세요',
    sub: 'BNB Chain에서는 누구나 아무 주소나 찾아볼 수 있습니다. 로그인도 허락도 필요 없고, 누가 봤는지 나는 알 수 없습니다. 내 주소로 해 보세요.',
    label: '내 지갑 주소', placeholder: '내 지갑 주소, 0x…', go: '찾아보기',
    told: '누르면 공개 서버(Alchemy, 답이 없으면 다른 곳)가 이 주소와 내 IP 주소를 받습니다. 다른 사이트도 마찬가지입니다. 이 페이지는 아무것도 저장하지 않습니다.',
    odd: {
      words: '지갑의 비밀 단어처럼 보입니다. 어떤 웹사이트에도 붙여 넣지 마세요. 아무 데도 보내지 않았고, 칸은 비웠습니다.',
      key: '지갑의 비밀 열쇠나 거래 번호와 길이가 같습니다. 열쇠는 어떤 웹사이트에도 붙여 넣지 마세요. 아무 데도 보내지 않았고, 칸은 비웠습니다. 주소는 더 짧습니다. 0x 뒤에 40자입니다.',
      nothing: '주소를 먼저 붙여 넣어 주세요. 0x 뒤에 40자입니다.',
      length: (n) => `주소는 0x 뒤에 40자입니다. 지금은 ${n}자입니다.`,
      name: '이 페이지는 이름으로 찾지 못합니다. 주소를 그대로 붙여 넣어 주세요. 0x 뒤에 40자입니다.',
      anomapay: 'AnomaPay 주소입니다. 공개 기록 어디에도 적히지 않으므로 찾을 것이 없습니다.',
      else: 'BNB Chain 주소가 아닙니다. 주소는 0x 뒤에 40자입니다.',
    },
    example: { title: '예시입니다', text: (link) => `지어낸 거래입니다. ${link} 그 거래가 여기에 나옵니다.`, link: '채팅창에서 페페를 10달러어치 사면' },
    own: { title: '방금 하신 연습 거래', text: '위 채팅창에서 하신 거래입니다. 진짜 돈이었다면 남이 이렇게 찾아냅니다.' },
    found: {
      facts: (since, sent, gave) =>
        [since && `${since}부터 쓰였습니다.`, sent ? `직접 남긴 기록은 ${sent.toLocaleString('en-US')}건입니다.` : !gave && '여기서 나간 돈은 없습니다.'].filter(Boolean).join(' '),
      reading: '지난 거래를 읽고 있습니다…',
      present: '지난 거래는 지금 읽을 수 없습니다. 그래서 오늘 가진 것만 나옵니다.',
      program: '프로그램(스마트 컨트랙트)의 주소입니다. 그래서 지금 가진 것만 나옵니다.',
      source: (link) => `방금 BNB Chain에서 읽었습니다. ${link}`,
      link: 'BscScan에서 전부 보기',
    },
    never: { title: '아직 아무것도 없습니다', text: (address) => `${address} 주소는 BNB Chain에서 아무것도 보낸 적이 없고, AnomaPay에 있는 코인도 들어 있지 않습니다. 아래는 다시 예시입니다.` },
    silent: { title: '지금은 답이 없습니다', text: (link) => `공개 서버가 지금 답하지 않습니다. 그래도 이 주소는 누구나 볼 수 있습니다(${link}). 아래는 다시 예시입니다.`, link: 'BscScan에서 보기' },
    pot: {
      link: '넣을 주소가 없으면 AnomaPay의 주소를 찾아보세요',
      title: 'AnomaPay의 주소',
      text: (address, link) => `BNB Chain에서 AnomaPay를 쓰는 모든 사람의 돈이 ${address} 주소에 있습니다. 방금 읽은 내용입니다. ${link}`,
      flow: { name: '들어오고 나간 돈', text: '한 건 한 건 전부' },
      whose: ['지금 누구 돈이 얼마인지', '어느 거래를 누가 했는지'],
      openNote: '방금 하신 것처럼 누구나 찾아볼 수 있습니다.',
      note: '내가 넣은 돈도 여기에 다른 돈과 함께 있습니다. 그중 어느 만큼이 누구 것인지는 공개 기록에 적혀 있지 않습니다.',
    },
    anyone: '누구나 여기서 찾아내는 것', nowhere: '여기에 적혀 있지 않은 것',
    ordinary: '보통 거래 봇을 썼다면', here: 'AnomaEASY를 썼다면',
    in: '들어온 돈', trades: '거래', did: '거래와 송금', holds: '지금 가진 것', result: '손익', worth: '모두 합쳐',
    into: (some) => (some ? `AnomaPay에 ${some} 넣음` : 'AnomaPay에 넣음'), gone: (some) => `${some} 보냄`, atLeast: (sum) => `${sum} 이상`, more: (n) => `외 ${n}가지`, andMore: (n) => ` 외 ${n}가지`,
    looking: '찾는 중…', none: '찾은 것 없음', noneOf: (n) => `최근 기록 ${n}건에는 없음`, glance: '찾아본 곳에는 없음',
    ordinaryNote: '이 주소를 찾은 사람은 전부를 계속 볼 수 있고, 거래할 때마다 따라 할 수 있습니다.',
    hereNote: 'AnomaPay에 돈이 들어간 것까지는 보입니다. 그다음 거래에는 이 주소가 남지 않습니다.',
    sameNote: '같은 일을 AnomaPay 안에서 했다면, 돈이 들어간 것까지만 보입니다. 그다음 거래에는 이 주소가 남지 않습니다.',
    copy: '따라 사는 일은 이미 자동입니다. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode의 공개 안내서</a>대로 하면, 정해 둔 지갑이 사는 것을 그대로 따라 사는 BNB Chain 봇이 만들어집니다.',
  },

  hide: {
    head: '얼마나 잘 숨었는지도<br>봇이 말해 줍니다',
    sub: '지갑 주소는 AnomaPay가 지웁니다. 시각과 금액은 남습니다. 그것만으로 누군지 짐작할 수 있는 거래라면, 승인하기 전에 봇이 말해 줍니다. 내가 넣은 뒤로 다른 열 명이 그만큼 넣으면 잘 숨습니다.',
    since: (n) => (n ? `내가 돈을 넣은 뒤로 <b>다른 ${n}명이</b> 이번에 거래하는 만큼 넣었습니다.` : '내가 돈을 넣은 뒤로 이번에 거래하는 만큼 넣은 사람이 <b>아무도 없습니다.</b>'),
    slider: '그만큼 넣은 다른 사람 수', ends: ['아무도 없음', '20명'],
    ask: '누가 했는지 남이 알 수 있을까요?',
    says: (n) => (!n ? '누구라도 나부터 떠올립니다.' : n < FEW ? `남이 ${n + 1}명까지 좁힐 수 있고, 그중 하나가 나입니다.` : `이 ${n + 1}명 가운데 누구일 수도 있습니다.`),
    meter: '얼마나 잘 숨었나',
    dots: (n) => (!n ? '연두색이 나입니다. 다른 사람은 없습니다.' : `연두색이 나입니다. 나머지 ${n}명도 그만큼 넣었습니다.`),
    find: '어느 것이 나일까요?',
    worst: (said) => `“${said}”라고 나오면요?`,
    worstSub: '남이 알아내는 것은 나만 쓰는 입금 주소까지입니다. 거래소에서 바로 넣은 돈이라면, 그 주소가 누구 것인지는 거래소만 압니다. 따라오거나 베낄 지갑은 그래도 없습니다.',
    today: '지금 BNB Chain에서는', then: '2026년 12월 BNB Chain에서는', people: (n) => (n ? `${n}명` : '아무도 없음'),
    pace: (soon) => (!soon ? '거래가 잘 숨기까지 얼마나 걸릴지는 지금 알 수 없습니다.' : soon.length ? `이 속도라면 ${soon.map(([sum, span]) => `${sum}까지는 ${span}`).join(', ')} 지나면 잘 숨습니다.` : '이 속도라면 작은 거래도 잘 숨기까지 한 달 넘게 걸립니다.'),
    counted: (cash) => `최근 4주 동안 그만큼 넣은 사람 수입니다. 방금 BNB Chain에서 읽었습니다. AnomaPay에는 지금 ${cash} USDT와 다른 코인들이 있습니다. 돈을 넣는 사람이 늘수록 모두가 더 잘 숨습니다.`,
    older: (cash) => `2026년 12월 28일까지 4주 동안 그만큼 넣은 사람 수입니다. 그날 AnomaPay에는 ${cash} USDT와 다른 코인들이 있었습니다. 돈을 넣는 사람이 늘수록 모두가 더 잘 숨습니다.`,
    rule: '봇도 같은 규칙을 씁니다. AnomaPay에 있는 돈은 모두 한 주소에 있어서, 얼마가 어느 주소에서 들어오는지 누구나 봅니다. 몇 번을 넣든 한 주소는 한 사람으로 셉니다. 어림짐작이라 틀릴 수 있습니다. 한 사람이 여러 주소를 쓸 수도 있습니다.',
  },

  steps: {
    head: '시작부터 첫 거래까지',
    sub: '가짜 돈이면 다섯 번 눌러 첫 거래를 합니다. 텔레그램이 화면을 열지 묻는 것까지 센 수입니다. 진짜 돈이면 24개 단어를 적어 두고 USDT를 넣는 일이 더 있습니다.',
    list: [
      ['계좌를 엽니다', '한 번 누르면 생깁니다. 이름도 이메일도 묻지 않습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 거기에만 있습니다. 채팅에 온 숫자 4개를 입력하면 봇과 이어집니다.'],
      ['USDT를 조금 넣습니다', '내 입금 주소로 보냅니다. 처음 한 번은 BNB도 조금 필요합니다. 한 번 누르면 비공개 계좌로 옮겨지고, 오래 둘수록 더 잘 숨습니다.'],
      ['채팅에서 주문하고 앱에서 승인합니다', '“페페 10달러 사”라고 보냅니다. 드는 돈과 남에게 보일 것이 앱에 나옵니다. 돈은 “승인”을 눌러야 움직입니다.'],
      ['남이 보는 것을 확인합니다', '1분쯤 뒤 거래가 끝납니다. 스위치를 누르면 내 계좌가 남에게 보이는 모습 그대로 나옵니다.'],
    ],
    care: '보안 감사를 받지 않은 새 앱입니다. 아주 적은 돈으로 시작하세요.',
    alt: ['계좌 만들기 버튼이 있는 앱의 첫 화면', 'QR 코드와 글자로 나온 입금 주소. 그 아래에 복사 버튼', '승인 화면. 남에게 보일 것, 수수료, 돈을 움직이는 버튼', '검은 유리로 가려진, 남에게 보이는 내 계좌. 그 뒤로 보통 봇이었다면 보였을 주소가 빨갛게 나와 있음'],
  },

  who: {
    head: '봇은 볼 수만 있습니다.<br>돈은 내 폰만 움직입니다.',
    sub: '봇 서버에는 보기 전용 열쇠가 있습니다. 그래서 잔고를 보고 제때 알려 줄 수 있습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 밖으로 나가지 않습니다.',
    cols: ['가진 것', '거래 내용', '내가 누구인지', '돈을 쓸 수\u00a0있나'],
    sees: '무엇을 보나',
    rows: [
      ['나', '전부 봅니다.', '전부', '전부', '나만 압니다', '예, 승인하면'],
      ['봇 서버', '잔고와 거래, 내 텔레그램 계정을 봅니다.', '제때 알리려고 봅니다', '봅니다', '내 텔레그램 계정', '아니요'],
      ['텔레그램', '채팅에 나온 것과 내 계정을 봅니다.', '채팅에 나온 만큼만', '채팅에 나온 만큼만', '내 텔레그램 계정', '서버에서는 못 씁니다'],
      ['AnomaPay 서버', '거래와 금액, 입금 주소, IP 주소를 봅니다. 그래서 가진 돈도 더해 볼 수 있습니다. 이름은 모릅니다.', '거래를 더하면 알 수 있습니다', '누가 했는지 가리느라 봅니다', '이름은 모르고, 입금 주소와 IP 주소는 압니다', '아니요'],
      ['앱이 물어보는 공개 서버', 'IP 주소를 보고, 그중 한 곳은 입금 주소도 봅니다. 다른 한 곳은 내가 거래 기록을 찾아볼 때만 어느 거래인지 압니다.', '입금 주소에 와 있는 돈만', '거래만, 누구 것인지는 모름', 'IP 주소, 그중 한 곳은 입금 주소도', '아니요'],
      ['그 밖의 모두', '거래만 봅니다. 누가 했는지는 모릅니다.', '#', '거래만, 누구 것인지는 모름', '#', '아니요'],
    ],
    broken: {
      head: '봇 서버나 텔레그램에 누가 침입하면',
      list: [
        ['봇 서버', '잔고를 읽을 수는 있어도 돈을 보낼 수는 없습니다. 하지만 봇 이름으로 메시지를 보내거나, 채팅에서 앱을 열 때 조작된 앱을 보여 줄 수 있습니다. 그 앱은 돈을 가져갈 수 있습니다. 이 페이지에서 여는 앱은 이 서버에서 오지 않습니다.'],
        ['텔레그램', '내 주문과 봇의 대답을 읽을 수 있습니다. 텔레그램도 볼 수 있습니다. 텔레그램 앱이 이 앱을 열면 내 열쇠도 거기에 보관되니, 폰을 믿는 만큼 텔레그램 앱도 믿는 셈입니다. 앱은 텔레그램 없이도 됩니다. 먼저 말을 거는 봇만 없습니다.'],
      ],
    },
    keepsHead: '봇 서버가 적어 두는 것',
    keeps: '텔레그램 ID, 언어, 시간대입니다. 계좌를 지켜보게 했다면 그 계좌의 주소와 보기 전용 열쇠, 거래, 한도, 알림, 예약 구매도 적어 둡니다. 이름과 메시지는 적지 않고, 이용 통계도 모으지 않습니다. 봇에게 <code>/forget</code>을 보내면 이 모두를 바로 지웁니다.',
    prove: '말로만 믿지 마세요',
    proveSub: '코드를 바꿀 때마다 시험이 하나 돕니다. 폰이 하는 그대로 계좌를 열고, 봇 서버에 있는 것을 전부 꺼내 그것으로 돈을 보내 봅니다. 보낼 수 없습니다. 그래도 침입한 사람이 할 수 있는 일은 <a href="#broken">아래</a>에 적었습니다.',
    proof: { test: '시험 코드', runs: '지금까지의 실행 기록' },
    cases: {
      head: '돈을 보낼 수 있는 봇에 생긴 일',
      list: [
        ['300만 달러', '2024년 9월, <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a> 이용자 11명에게서 빠져나감'],
        ['95만 3천 달러', '2026년 10월, <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> 이용자의 지갑 48개에서 빠져나감'],
      ],
      end: '봇이 내 돈을 보낼 수 있으면, 그 봇을 해킹한 사람도 보낼 수 있습니다. 두 곳 모두 돌려주겠다고 했습니다.',
    },
  },

  first: {
    head: '봇이 먼저 말하고,<br>결정은 내가 합니다',
    sub: '여기에는 지켜볼 주소가 없습니다. 그래서 지갑을 지켜보다 알려 주는 앱도 소용이 없습니다. 이 봇은 보기 전용 열쇠로 지켜보다가 알려 주고, 대답을 기다립니다.',
    fall: (coin, pct) => `채팅창에서 ${coin} ${pct}% 떨어뜨려 보기`, chat: '채팅창으로 돌아가기',
    note: '봇이 실제로 보내는 메시지 세 개를 잠긴 폰에 띄운 모습입니다. 숫자는 예시입니다. 내 코인에 대한 내용은 가려져서 오고, 누르면 보입니다.',
    now: '지금', yesterday: (time) => `어제 ${time}`,
  },

  shelf: {
    head: (n) => `거래할 수 있는 것 ${n}가지`, sub: '모두 AnomaPay 안에서 USDT로 사고팝니다. 누르면 채팅창에서 바로 해 볼 수 있습니다.', close: '닫기',
    memes: '밈코인', stocks: '주식 토큰', coins: '코인과 금',
  },

  limits: {
    head: '숨겨 주지 못하는 것',
    list: [
      ['거래 자체', '무엇을 얼마나 언제 바꿨는지는 공개 기록에 남습니다. 빠지는 것은 내 주소뿐입니다.'],
      ['들어오고 나가는 돈', '입금 주소와 돈을 보내는 주소는 보통 주소입니다. 주소도 금액도 누구나 볼 수 있습니다.'],
      ['아직 적은 사람 수', 'BNB Chain의 AnomaPay는 나온 지 얼마 안 됐습니다. # 적을수록 짐작하기 쉽습니다. 그래서 봇이 대신 세어 줍니다. 돈을 넣는 사람이 늘수록 모두가 더 잘 숨습니다.'],
      ['큰 금액', 'AnomaPay에 모두 얼마가 들어 있는지는 누구나 볼 수 있습니다. 그 가운데 큰 몫을 거래하면, 아무리 기다려도 눈에 띕니다.'],
      ['남들이 거의 갖지 않은 코인', '2026년 12월에는 거래할 수 있는 것의 대부분이 그랬습니다. 그런 코인을 사면 AnomaPay에 있는 그 코인이 거의 다 내 것입니다. 그래서 그 사람이 얼마나 가졌는지, 산 사람과 판 사람이 같다는 것까지 누구나 압니다. 누구인지는 모릅니다.'],
    ],
    few: (one, ten) => `최근 4주 동안 1 USDT 이상을 넣은 사람은 ${one}명이고, 10 USDT 이상은 ${ten ? `${ten}명뿐입니다` : '아무도 없었습니다'}.`,
    fewThen: (one, ten) => `2026년 12월 28일까지 4주 동안 1 USDT 이상을 넣은 사람은 ${one}명이고, 10 USDT 이상은 ${ten ? `${ten}명뿐이었습니다` : '아무도 없었습니다'}.`,
  },

  ask: {
    head: '자주 묻는 것',
    bot: '채팅에서 봇에게 물어보기', say: '질문',
    not: '여기에 없으면', else: 'GitHub에 남기기',
    list: [
      ['이 봇', [
        ['AnomaPay에도 앱이 있는데, 이 봇은 무엇이 다른가요?', '거래한 사람을 가리는 것은 AnomaPay 앱에서도 됩니다. 이 봇은 정말로 가려졌는지까지 말해 줍니다. 승인하기 전에, 누가 했는지 남이 얼마나 쉽게 알 수 있는지와 어떻게 하면 더 잘 숨는지 알려 줍니다. 가격과 비공개 계좌의 잔고를 지켜보다가 먼저 말을 겁니다. 주문은 채팅 한 줄이면 됩니다. Anoma도 <a href="https://anoma.net/blog/anomapay-v1-is-live" rel="noopener" target="_blank">텔레그램 봇을 예고했습니다</a>. 연락처와 돈을 주고받고 자산을 관리하는 봇입니다. 이 봇은 거래용입니다.'],
        ['AnomaPay가 무엇인가요?', 'Anoma가 만든, <a href="https://anomapay.app/" rel="noopener" target="_blank">거래한 사람을 가려 주는 결제 시스템</a>입니다. 보통 주소에서 돈을 넣습니다. 그 안에서 한 일은 공개 기록에 남지만, 누가 했는지는 적히지 않습니다.'],
        ['Anoma나 Binance가 만든 것인가요?', '아닙니다. AnomaEASY는 비공식 오픈소스 프로젝트입니다. Anoma의 오픈소스 도구를 쓰고, anomapay.app과 같은 서버를 씁니다. 그 서버는 로그인을 요구하지 않습니다.'],
        ['텔레그램이 이런 봇을 허용하나요?', '보통 봇이라면 허용합니다. <a href="https://core.telegram.org/bots/blockchain-guidelines" rel="noopener" target="_blank">텔레그램 규칙</a>은 텔레그램 안에서 열리는 화면(미니앱)에서만 코인을 TON 체인으로 제한합니다. 그런 화면이 없는 봇은 여기에 걸리지 않습니다. 그래서 이 봇의 버튼은 폰의 브라우저를 엽니다.'],
        ['규제를 피하는 도구인가요?', '아닙니다. 입금, 거래, 송금이 모두 AnomaPay의 서버를 거칩니다. <a href="https://docs.anoma.net/anoma-pay-trust-model" rel="noopener" target="_blank">Anoma의 설명</a>으로는 AnomaPay는 본인 확인과 자금세탁 방지 규정을 지키고, 서버를 운영하는 쪽이 그것을 확인합니다. 이 봇에는 그것을 피하는 길이 없습니다.'],
        ['어디서 쓸 수 있나요?', 'AnomaPay가 서비스하는 곳에서 됩니다. 예를 들어 미국에서는 안 됩니다. 연습은 어디서나 됩니다.'],
      ]],
      ['거래', [
        ['거래하기 전에 꼭 기다려야 하나요?', '아닙니다. 첫 거래부터, 금액이 얼마든, 남이 따라오거나 베낄 주소가 없습니다. 처음에 남이 짐작할 수 있는 것은 이 거래가 어느 입금에서 나왔는지입니다. 시각과 금액이 단서가 됩니다. 거래소에서 바로 넣은 돈이라면, 그 입금이 누구 것인지는 거래소만 압니다. 다른 열 명이 그만큼 넣고 나면 그 짐작도 통하지 않습니다.'],
        ['비용은 얼마인가요?', '봇은 아무것도 받지 않습니다. 거래를 처리하는 수수료를 AnomaPay가 받습니다. 보통 몇 센트입니다. 가격이 시장보다 조금 나쁠 수도 있습니다. 둘 다 승인하기 전에 앱에 나옵니다.'],
        ['거래는 얼마나 걸리나요?', '1분쯤 걸립니다. 진짜 돈으로 입금하고 거래했을 때 체인에 올라가기까지 그만큼 걸렸습니다. Anoma의 문서는 단순한 송금에 <a href="https://docs.anoma.net/transfers" rel="noopener" target="_blank">60초쯤</a>, 새 버전 소개 글은 <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">보통 13초</a>라고 합니다. 누가 했는지 가리는 데 드는 시간입니다. 그래서 남보다 먼저 사는 용도로는 맞지 않습니다. 앱을 닫아도 되고, 끝나면 봇이 알려 줍니다.'],
        ['주식 토큰은 진짜 주식인가요?', '주식 그 자체는 아니고, 갖게 되는 것은 토큰입니다. <a href="https://anoma.net/blog/introducing-tokenized-stocks-on-anomapay" rel="noopener" target="_blank">Anoma의 설명</a>으로는 토큰마다 진짜 주식 한 주를 수탁 기관이 보관합니다. 샌디스크만 토큰 하나가 여덟 주입니다.'],
      ]],
      ['안전', [
        ['봇 서버가 왜 내 잔고를 보나요?', '먼저 알려 주려면 볼 수밖에 없습니다. 봇 서버는 보기 전용 열쇠만 받고, 돈을 움직이는 열쇠는 받지 않습니다. 그것도 싫으면 싫다고 하세요. 그러면 아무 열쇠도 받지 않고 주문만 받습니다. 봇 없이 브라우저에서 앱만 써도 됩니다. 거래하기 전의 경고는 폰이 스스로 계산하고, 텔레그램도 봇 서버도 아무것도 모릅니다. 봇을 직접 돌릴 수도 있습니다. 봇에게 /forget을 보내면 나에 대해 아는 것을 모두 지웁니다.'],
        ['폰을 잃어버리면요?', '24개 단어가 있으면 새 폰에서 전부 되찾습니다. 단어가 없으면 봇도, 만든 사람도 되찾아 줄 수 없습니다. 주운 사람이 열지 못하도록, 앱을 지문이나 얼굴로 잠가 둘 수 있습니다.'],
        ['봇이 사라지면요?', '돈은 봇이 아니라 AnomaPay 안에 있습니다. 24개 단어가 있으면 봇 없이도 아무 브라우저에서나 같은 계좌를 엽니다. 단어가 없으면 돈을 꺼낼 수 없습니다. 폰에 있는 열쇠는 봇의 주소에서 연 화면만 꺼낼 수 있기 때문입니다. 그래서 앱은 단어를 적어 둔 다음에야 입금 주소를 보여 줍니다.'],
        ['AnomaPay가 멈추면요?', '다시 돌 때까지는 여기서 거래하거나 돈을 뺄 수 없습니다. <a href="https://docs.anoma.net/anoma-pay-protocol-adapter" rel="noopener" target="_blank">Anoma의 설명</a>으로는 누구나 그 서버를 직접 돌릴 수 있지만, 이 앱에는 그런 기능이 없습니다. 2026년 11월에는 고장을 고치는 동안 돈을 지키려고 <a href="https://anoma.net/blog/introducing-anomapay-v2" rel="noopener" target="_blank">한동안 계좌를 멈춘 일</a>이 있었습니다. 기다릴 수 있는 돈만 넣으세요.'],
        ['큰돈을 넣어도 되나요?', `아니요. 새로 만든 것이고 보안 감사를 받지 않았습니다. ${TRIED.ko} 그러니 아주 적은 돈으로 시작하세요.`],
      ]],
    ],
  },

  end: {
    head: '볼 테면 보라고 하세요.',
    sub: '거래는 누구에게나 보입니다. 누군지는 안 보입니다.',
    unofficial: '비공식 오픈소스입니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 봇은 아무것도 받지 않습니다. 거래를 처리하는 값으로 AnomaPay가 몇 센트를 받습니다. 만 18세 이상이 개인 용도로만 쓸 수 있습니다.',
    entry: 'BNB Chain Privacy Hackathon, AnomaPay 트랙 출품작입니다.',
    licence: 'MIT 라이선스',
    others: '오픈소스 라이선스',
  },
};

export const SITE: Record<Lang, SiteWords> = { en, ko };
