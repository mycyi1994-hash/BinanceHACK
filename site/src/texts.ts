// Every word on the web page, in both languages. `ko` must have every text `en` has: the compiler
// checks it. Texts are HTML. What the bot itself says is not repeated here: the page runs the bot's
// own code and shows its own messages (src/bot/texts.ts).
import type { Lang } from '../../src/core/lang';

const en = {
  title: 'AnomaEASY: everyone sees the trade, not who made it',
  about: 'A Telegram bot for private trading on BNB Chain. The public record shows what was traded, how much and when, never who did it. Try the real bot on this page with pretend money.',
  otherLang: '한국어', langLabel: 'Change language', menu: 'Menu',
  nav: { seen: 'What others see', how: 'How it works', limits: 'What it cannot hide' },
  source: 'Source code',
  wallet: { have: 'Your wallet is in this browser.', open: 'Open it' },
  paper: { cap: 'BNB Chain public record', anyone: 'anyone can read', time: 'Time', paid: 'Paid', got: 'Got', trader: 'Trader', hidden: 'hidden' },
  eyes: { mine: 'You see', others: 'Others see' },
  /** What the three colours of the page stand for. */
  key: { mine: 'Yours', naked: 'Exposed', glass: 'Hidden' },

  film: { name: 'The film about AnomaEASY', close: 'Close', subtitles: { en: 'English', ko: 'Korean' } },

  hero: {
    one: 'Everyone sees the trade.', two: ['Not ', 'who', ' made it.'],
    sub: 'A Telegram bot that buys and sells memecoins, stocks and coins on BNB Chain. Other bots leave your wallet address on every trade. This one covers it.',
    telegram: 'Open in Telegram', app: 'Open the app', film: 'Watch the film', length: '2:16',
    soon: 'The bot’s server is not switched on yet. Its real code already runs in the chat on this page, and the app works on its own.',
    out: 'This is what the public record says', outYours: 'You just traded. With real money, the public record would say this',
    outNote: 'An ordinary bot writes your wallet address where this one covers it.',
    example: 'example', now: 'just now',
    own: 'Your chat and balance: not on the public record',
    shut: 'This is how much of it a stranger sees',
    real: 'This is the bot’s real code, running inside this page.',
  },

  chat: {
    label: 'Try the bot',
    prices: { none: 'pretend money', live: 'live prices, pretend money', made: 'example prices, pretend money' },
    madeUp: 'The price source does not answer right now, so this page uses example prices.',
    again: 'Start over', placeholder: 'Type to the bot', send: 'Send', typing: 'The bot is typing', failed: 'Something went wrong here. Please try that again.',
    first: ['buy 10 PEPE', 'buy 25 Tesla', 'alert BNB +5%'],
    traded: ['stranger', 'balance'],
    fallen: ['stranger', 'buy 5 BNB every day at 9', 'limits'],
    fall: (coin: string, pct: number) => `Make ${coin} fall ${pct}%`,
    fell: (coin: string, pct: number) => `You made ${coin} fall ${pct}%, on this page only`,
  },

  look: {
    head: 'Now look yourself up',
    sub: 'Anyone can search any address on BNB Chain. No login, no permission, and you never find out who did.',
    example: 'This is an example. Make a trade in the chat above, and your own will be here.',
    yours: 'These are the practice trades you just made above. With real money it would look like this.',
    address: 'example address',
    ordinary: 'With an ordinary trading bot', here: 'With AnomaEASY',
    in: 'Money in', bought: 'Trades', holds: 'Holds now', result: 'Winning or losing',
    into: (n: string) => `${n} USDT into AnomaPay`, came: (n: string) => `${n} USDT`,
    ordinaryNote: 'Whoever finds this address sees all of it, forever, and can copy each trade as it happens.',
    hereNote: 'They see that money went into AnomaPay. The trades after that do not carry this address.',
    copy: 'Copying is automatic by now. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode’s public guide</a> builds a BNB Chain bot that repeats the purchases of any wallet you point it at.',
  },

  hide: {
    head: 'How well hidden?<br>The bot tells you.',
    sub: 'Hiding is not yes or no. If you put money in and trade a minute later, a stranger can guess that it was you. Wait, and others use AnomaPay in the meantime.',
    put: 'I put in 100 USDT and trade', later: 'later',
    amounts: ['10 USDT', 'All of it'],
    waits: ['1 minute', '10 minutes', '1 hour', '6 hours', '1 day', '3 days', '1 week'],
    wait: 'How long you wait', amount: 'How much you trade',
    ask: 'Could a stranger tell that it was me?',
    /** `steps`: so many deposits, payments and trades leave that many records. `each`: so many of them stand behind one dot. */
    dots: (records: string, steps: number, each: number) =>
      records === '0' ? 'Nobody else leaves a hidden record in that time.'
      : steps < 2 ? `Other people leave about ${records === '1' ? 'one hidden record' : `${records} hidden records`} in that time, with a single deposit or payment. That is the other dot.`
      : `Other people leave about ${records} hidden records in that time, with some ${steps} deposits, payments and trades. Each dot is ${each > 1 ? `${each} of them` : 'one of them'}.`,
    find: 'Which one is you?',
    counted: (total: string, day: string, week: string) => `Counted on BNB Chain just now: ${total} hidden records, ${day} from the last 24 hours, ${week} from the last 7 days.`,
    older: (total: string, day: string, week: string) => `Counted on BNB Chain on December 22, 2026: ${total} hidden records, ${day} from 24 hours, ${week} from 7 days.`,
    rule: 'This is the same rule the bot uses. It is a rule of thumb, not a proof: it counts records, not people.',
  },

  steps: {
    head: 'From Start to your first trade',
    sub: 'Five taps to a first practice trade. With real money it is seventeen, besides the steps at your exchange. Six of them are for writing down and proving your 24 words.',
    list: [
      ['Open an account', 'One tap. No name, no email, no waiting. The key that moves money is made on your phone and stays there.'],
      ['Put in a little USDT', 'Send it to your own deposit address from an exchange or a wallet. The bot tells you when it is there, and one tap moves it in. The first time, that address also needs about a cent of BNB for the network fee.'],
      ['Order in the chat, approve on the phone', 'Type “buy 10 PEPE” or tap a button. The phone shows what you get, what it costs and what others will see. Money moves only when you press “Approve”.'],
      ['Look back as a stranger', 'About a minute later the trade is done. One switch shows your account the way everyone else sees it.'],
    ] as Array<[string, string]>,
    alt: ['The first screen of the app, with the button that opens an account', 'The deposit screen', 'The approval screen, with the button that moves the money', 'The account as others see it, covered with black glass'],
  },

  who: {
    head: 'The bot can look.<br>Only your phone can pay.',
    sub: 'The bot’s server keeps keys that open your balance, so it can warn you in time. The key that signs a payment is made on your phone and never leaves it.',
    cols: ['What you have', 'What you trade', 'Who you are', 'Can spend it'],
    rows: [
      ['You', 'all of it', 'all of it', 'only you know', 'Yes, by approving'],
      ['The bot’s server', 'sees it, to warn you in time', 'sees it', 'your Telegram account', 'No'],
      ['Telegram', 'only what the chat says', 'only what the chat says', 'your Telegram account', 'Not from its servers'],
      ['AnomaPay’s servers', 'can add it up from your trades', 'see it, to make the proof', 'no name, but your deposit address and internet address', 'No'],
      ['Public servers the app asks', 'only what waits at your deposit address', 'the trade, without a name', 'your internet address, and one of them your deposit address', 'No'],
      ['Everyone else', '#', 'the trade, without a name', '#', 'No'],
    ],
    prove: 'Do not take our word for it',
    proveSub: '<code>npm run prove:server</code> opens an account the way a phone does, takes everything the server was given, and tries to spend with it. It cannot.',
    cases: {
      head: 'What happens to bots that can pay',
      list: [
        ['$3 million', 'drained from 11 users of <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a>, September 2024'],
        ['$953,000', 'drained from 48 wallets of <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> users, October 2026'],
      ] as Array<[string, string]>,
      end: 'A bot that can sign for you can be made to sign for someone else. Both promised to pay it back.',
    },
  },

  first: {
    head: 'It speaks first.<br>It never trades alone.',
    sub: 'Prices move while you work and while you sleep. The bot watches, tells you, and waits for your answer.',
    note: 'Three of its real messages, with example numbers.',
    shelf: (n: number) => `${n} things to trade`, shelfSub: 'All paid in USDT, all inside AnomaPay. Tap one to try it in the chat.',
    memes: 'Memecoins', stocks: 'Stocks', coins: 'Coins and gold',
  },

  limits: {
    head: 'What it cannot hide',
    sub: 'Better to hear it here than to find out later.',
    list: [
      ['The trade itself', 'What was swapped, how much and when stands in the public record. Only the name is missing.'],
      ['Money going in and out', 'Your deposit address and the address you send to are ordinary ones. Everyone can see them, and the amounts.'],
      ['A small crowd', 'AnomaPay on BNB Chain is young. In December 2026 other people made about fifteen deposits and payments a day there, and now and then a trade. The fewer they are, the easier a guess. That is why the bot counts them for you.'],
      ['AnomaPay’s own servers', 'They make the proof that hides you. So they see each trade and payment with its amounts, know your deposit address, and can add up what you have. They get no name, and no key that signs.'],
      ['The bot’s server', 'It can read your balance, and the app inside Telegram comes from it. Someone who breaks in cannot pay with what is there, but could show you a changed app the next time you open it.'],
      ['Telegram', 'It keeps chats with bots on its servers, so it could read your orders and the bot’s answers. Its app on your phone also keeps your key, so you trust it the way you trust the phone. If you use the app without the bot, neither Telegram nor the bot’s server sees anything. Then nobody warns you either.'],
    ] as Array<[string, string]>,
  },

  ask: {
    head: 'Questions',
    list: [
      ['Did Anoma or Binance make this?', 'No. AnomaEASY is an independent, open-source project. It uses AnomaPay’s public servers and Anoma’s open-source toolkit. The stock tokens are Binance’s.'],
      ['What does it cost?', 'The bot takes nothing. AnomaPay charges a fee for putting a trade on the chain. It was about 0.03 USDT when we traded for real. The app shows the fee before you approve.'],
      ['How long does a trade take?', 'About a minute. That is how long AnomaPay needs for the proof that hides you, so this is not a tool for being first. You can close the app, and the bot tells you when it is done.'],
      ['What if I lose my phone?', 'Your 24 words bring everything back on a new one. Without the words nobody can do that: not the bot, and not us.'],
      ['What if the bot disappears?', 'Your money is in AnomaPay, not with the bot. The app works without it in any browser, and all of the code is public.'],
      ['Where does it work?', 'Wherever AnomaPay serves. It does not serve the United States, for example. Practice works everywhere.'],
      ['Should I use a lot of money?', 'No. This is new and nobody has audited it. A real deposit and a real trade have gone through, with very little money. Start like that.'],
    ] as Array<[string, string]>,
  },

  end: {
    head: 'Let them look.',
    sub: 'The trade is there for everyone. You are not.',
    unofficial: 'Independent and open source, with no fee of its own. Not made by Anoma, AnomaPay, Binance or Telegram. For adults (18+) and personal use.',
    entry: 'An entry to the BNB Chain Privacy Hackathon, AnomaPay track.',
    licence: 'MIT licence',
  },
};

export type SiteWords = typeof en;

const ko: SiteWords = {
  title: 'AnomaEASY: 거래는 보여도, 당신은 안 보입니다',
  about: 'BNB Chain에서 신원을 남기지 않고 거래하는 텔레그램 봇입니다. 공개 기록에는 무엇을 얼마나 언제 거래했는지가 남고, 누가 했는지는 남지 않습니다. 이 페이지에서 가짜 돈으로 진짜 봇을 써 보세요.',
  otherLang: 'English', langLabel: '언어 바꾸기', menu: '메뉴',
  nav: { seen: '남에게 보이는 것', how: '쓰는 순서', limits: '숨겨 주지 못하는 것' },
  source: '소스 코드',
  wallet: { have: '이 브라우저에 내 지갑이 있습니다.', open: '지갑 열기' },
  paper: { cap: 'BNB Chain 공개 기록', anyone: '누구나 봄', time: '시각', paid: '낸 것', got: '받은 것', trader: '거래한 사람', hidden: '가려짐' },
  eyes: { mine: '내 눈', others: '남의 눈' },
  key: { mine: '내 것', naked: '드러난 것', glass: '가려진 것' },

  film: { name: 'AnomaEASY 소개 영상', close: '닫기', subtitles: { en: '영어', ko: '한국어' } },

  hero: {
    one: '거래는 보여도,', two: ['', '당신', '은 안 보입니다.'],
    sub: 'BNB Chain에서 밈코인, 주식, 코인을 사고파는 텔레그램 봇입니다. 다른 봇은 거래마다 내 지갑 주소를 남깁니다. 이 봇은 그 자리를 가립니다.',
    telegram: '텔레그램에서 열기', app: '앱 열기', film: '영상 보기', length: '2분 16초',
    soon: '봇 서버는 아직 켜지 않았습니다. 진짜 봇 코드는 이 페이지의 대화창에서 이미 돌고 있고, 앱은 혼자서도 됩니다.',
    out: '공개 기록에는 이렇게 남습니다', outYours: '방금 거래하셨습니다. 진짜 돈이었다면 공개 기록에 이렇게 남습니다',
    outNote: '보통 봇은 여기 가려진 자리에 내 지갑 주소를 적습니다.',
    example: '예시', now: '방금',
    own: '대화와 잔고는 공개 기록에 없습니다',
    shut: '남에게는 이쪽이 이만큼 보입니다',
    real: '진짜 봇 코드가 이 페이지 안에서 돌고 있습니다.',
  },

  chat: {
    label: '봇 써 보기',
    prices: { none: '가짜 돈', live: '진짜 가격, 가짜 돈', made: '예시 가격, 가짜 돈' },
    madeUp: '지금 가격을 받아 오지 못해서, 이 페이지는 예시 가격을 씁니다.',
    again: '처음부터', placeholder: '봇에게 보내기', send: '보내기', typing: '봇이 쓰는 중', failed: '여기서 문제가 생겼습니다. 다시 한 번 해 주세요.',
    first: ['페페 10달러 사', '테슬라 25달러 사', '비앤비 5% 오르면 알려줘'],
    traded: ['남의 눈', '잔고'],
    fallen: ['남의 눈', '매일 9시 비앤비 5달러 사줘', '한도'],
    fall: (coin, pct) => `${coin} ${pct}% 떨어뜨려 보기`,
    fell: (coin, pct) => `${coin} 가격을 ${pct}% 떨어뜨렸습니다. 이 페이지에서만 그렇습니다`,
  },

  look: {
    head: '이제 나를 검색해 보세요',
    sub: 'BNB Chain에서는 누구나 아무 주소나 검색할 수 있습니다. 로그인도 허락도 필요 없고, 누가 봤는지 나는 알 수 없습니다.',
    example: '이것은 예시입니다. 위 대화창에서 거래해 보면 그 거래가 여기에 나옵니다.',
    yours: '위에서 방금 하신 연습 거래입니다. 진짜 돈이었다면 이렇게 보입니다.',
    address: '예시 주소',
    ordinary: '보통 거래 봇을 썼다면', here: 'AnomaEASY를 썼다면',
    in: '들어온 돈', bought: '거래', holds: '지금 가진 것', result: '손익',
    into: (n) => `AnomaPay에 ${n} USDT 넣음`, came: (n) => `${n} USDT`,
    ordinaryNote: '이 주소를 찾은 사람은 전부를 계속 볼 수 있고, 거래할 때마다 따라 할 수 있습니다.',
    hereNote: 'AnomaPay에 돈이 들어간 것까지는 보입니다. 그다음 거래에는 이 주소가 남지 않습니다.',
    copy: '따라 사는 일은 이미 자동입니다. <a href="https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot" rel="noopener" target="_blank">Quicknode의 공개 안내서</a>대로 하면, 정해 둔 지갑이 사는 것을 그대로 따라 사는 BNB Chain 봇이 만들어집니다.',
  },

  hide: {
    head: '얼마나 잘 숨었는지도<br>봇이 말해 줍니다',
    sub: '숨는다는 것은 되고 안 되고의 문제가 아닙니다. 돈을 넣고 1분 뒤에 거래하면 남이 나라고 짐작할 수 있습니다. 기다리면 그사이 다른 사람들도 AnomaPay를 씁니다.',
    put: '100 USDT를 넣고, 거래는', later: '뒤에',
    amounts: ['10 USDT', '전부'],
    waits: ['1분', '10분', '1시간', '6시간', '하루', '3일', '일주일'],
    wait: '기다리는 시간', amount: '거래하는 금액',
    ask: '남이 나라는 것을 알 수 있을까요?',
    dots: (records, steps, each) =>
      records === '0' ? '그사이 숨은 기록을 남기는 다른 사람이 없습니다.'
      : steps < 2 ? `그사이 다른 사람들이 숨은 기록을 ${records}개쯤 남깁니다. 입금이나 송금 한 건입니다. 나머지 점 하나가 그것입니다.`
      : `그사이 다른 사람들이 숨은 기록을 ${records}개쯤 남깁니다. 입금, 송금, 거래를 합쳐 ${steps}건쯤입니다. 점 하나가 그중 ${each > 1 ? `${each}건` : '한 건'}입니다.`,
    find: '어느 것이 나일까요?',
    counted: (total, day, week) => `방금 BNB Chain에서 센 숫자입니다. 숨은 기록 ${total}개, 그중 최근 24시간 ${day}개, 최근 7일 ${week}개.`,
    older: (total, day, week) => `2026년 12월 22일에 BNB Chain에서 센 숫자입니다. 숨은 기록 ${total}개, 그중 24시간 ${day}개, 7일 ${week}개.`,
    rule: '봇이 쓰는 것과 같은 규칙입니다. 사람 수가 아니라 기록 수를 센 어림셈이지 증명은 아닙니다.',
  },

  steps: {
    head: '시작부터 첫 거래까지',
    sub: '첫 연습 거래까지 다섯 번 누릅니다. 진짜 돈이면 거래소에서 누르는 것을 빼고 열일곱 번이고, 그중 여섯 번은 24개 단어를 적고 확인하는 데 씁니다.',
    list: [
      ['계좌를 엽니다', '한 번 누르면 됩니다. 이름도 이메일도 기다림도 없습니다. 돈을 움직이는 열쇠는 내 폰에서 만들어지고 거기에만 있습니다.'],
      ['USDT를 조금 넣습니다', '거래소나 지갑에서 내 입금 주소로 보냅니다. 도착하면 봇이 알려 주고, 한 번 누르면 숨은 계좌로 옮겨집니다. 처음 한 번은 네트워크 수수료로 BNB도 1센트어치쯤 필요합니다.'],
      ['대화창에서 주문하고 폰에서 승인합니다', '“페페 10달러 사”라고 보내거나 버튼을 누릅니다. 받을 것, 드는 돈, 남에게 보일 것이 폰에 나옵니다. 돈은 “승인”을 눌러야 움직입니다.'],
      ['남의 눈으로 돌아봅니다', '1분쯤 뒤 거래가 끝납니다. 스위치를 한 번 누르면 내 계좌가 남들에게 보이는 모습 그대로 나옵니다.'],
    ],
    alt: ['계좌 만들기 버튼이 있는 앱의 첫 화면', '입금 화면', '돈을 움직이는 버튼이 있는 승인 화면', '검은 유리로 가려진, 남에게 보이는 내 계좌'],
  },

  who: {
    head: '봇은 볼 수만 있습니다.<br>돈은 내 폰만 움직입니다.',
    sub: '봇 서버에는 잔고를 열어 보는 열쇠가 있습니다. 그래서 제때 알려 줄 수 있습니다. 돈을 보내는 서명 열쇠는 내 폰에서 만들어지고 밖으로 나가지 않습니다.',
    cols: ['가진 것', '거래 내용', '내가 누구인지', '돈을 쓸 수 있나'],
    rows: [
      ['나', '전부', '전부', '나만 압니다', '예, 승인하면'],
      ['봇 서버', '제때 알리려고 봅니다', '봅니다', '내 텔레그램 계정', '아니요'],
      ['텔레그램', '대화에 나온 만큼만', '대화에 나온 만큼만', '내 텔레그램 계정', '서버에서는 못 씁니다'],
      ['AnomaPay 서버', '거래를 더하면 알 수 있습니다', '증명을 만드느라 봅니다', '이름은 모르고, 입금 주소와 인터넷 주소는 압니다', '아니요'],
      ['앱이 물어보는 공개 서버', '입금 주소에 와 있는 돈만', '이름 없는 거래만', '인터넷 주소, 그중 한 곳은 입금 주소도', '아니요'],
      ['그 밖의 모두', '#', '이름 없는 거래만', '#', '아니요'],
    ],
    prove: '말로만 믿지 마세요',
    proveSub: '<code>npm run prove:server</code>는 폰이 하는 그대로 계좌를 열고, 서버가 받은 것을 전부 꺼내 그것으로 돈을 써 보려 합니다. 쓸 수 없습니다.',
    cases: {
      head: '돈을 보낼 수 있는 봇에 생긴 일',
      list: [
        ['300만 달러', '2024년 9월, <a href="https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m" rel="noopener" target="_blank">Banana Gun</a> 이용자 11명에게서 빠져나감'],
        ['95만 3천 달러', '2026년 10월, <a href="https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn" rel="noopener" target="_blank">Bloom</a> 이용자의 지갑 48개에서 빠져나감'],
      ],
      end: '나 대신 서명할 수 있는 봇은 남을 위해 서명하게 될 수도 있습니다. 두 곳 모두 돌려주겠다고 했습니다.',
    },
  },

  first: {
    head: '먼저 말을 걸지만,<br>혼자 거래하지는 않습니다',
    sub: '가격은 일할 때도 잘 때도 움직입니다. 봇은 지켜보다가 알려 주고, 대답을 기다립니다.',
    note: '봇이 실제로 보내는 메시지 세 개입니다. 숫자는 예시입니다.',
    shelf: (n) => `거래할 수 있는 것 ${n}가지`, shelfSub: '모두 USDT로 값을 치르고, 모두 AnomaPay 안에서 거래합니다. 누르면 대화창에서 바로 해 볼 수 있습니다.',
    memes: '밈코인', stocks: '주식', coins: '코인과 금',
  },

  limits: {
    head: '숨겨 주지 못하는 것',
    sub: '나중에 알게 되는 것보다 여기서 듣는 편이 낫습니다.',
    list: [
      ['거래 자체', '무엇을 얼마나 언제 바꿨는지는 공개 기록에 남습니다. 빠지는 것은 이름뿐입니다.'],
      ['들어오고 나가는 돈', '입금 주소와 돈을 보내는 주소는 보통 주소입니다. 주소도 금액도 누구나 볼 수 있습니다.'],
      ['아직 적은 사람 수', 'BNB Chain의 AnomaPay는 나온 지 얼마 안 됐습니다. 2026년 12월에 다른 사람들이 한 일은 하루에 입금과 송금 열다섯 건쯤, 거래는 어쩌다 한 건입니다. 사람이 적을수록 짐작하기 쉽습니다. 그래서 봇이 대신 세어 줍니다.'],
      ['AnomaPay 서버', '나를 가리는 증명을 만드는 곳입니다. 그래서 거래와 송금을 금액까지 하나하나 보고, 입금 주소를 알고, 가진 돈도 더해 볼 수 있습니다. 이름과 서명 열쇠는 받지 않습니다.'],
      ['봇 서버', '내 잔고를 읽을 수 있고, 텔레그램 안의 앱도 여기서 옵니다. 누가 침입해도 거기 있는 것으로 돈을 보낼 수는 없지만, 다음에 열 때 가짜 앱을 보여 줄 수는 있습니다.'],
      ['텔레그램', '봇과의 대화는 텔레그램 서버에 남으므로, 텔레그램은 내 주문과 봇의 대답을 볼 수 있습니다. 내 열쇠도 폰의 텔레그램 앱이 보관하니, 폰을 믿는 만큼 그 앱도 믿는 셈입니다. 봇 없이 앱만 쓰면 봇 서버도 텔레그램도 아무것도 못 봅니다. 대신 제때 알려 주는 사람도 없습니다.'],
    ],
  },

  ask: {
    head: '자주 묻는 것',
    list: [
      ['Anoma나 Binance가 만든 것인가요?', '아닙니다. AnomaEASY는 독립적으로 만든 공개 소스 프로젝트입니다. AnomaPay의 공개 서버와 Anoma의 공개 도구를 씁니다. 주식 토큰은 Binance의 것입니다.'],
      ['비용은 얼마인가요?', '봇은 아무것도 받지 않습니다. 거래를 체인에 올리는 수수료를 AnomaPay가 받습니다. 진짜 돈으로 거래해 봤을 때 0.03 USDT쯤이었습니다. 승인하기 전에 앱이 수수료를 보여 줍니다.'],
      ['거래는 얼마나 걸리나요?', '1분쯤 걸립니다. 나를 가리는 증명을 AnomaPay가 만드는 시간입니다. 그래서 남보다 먼저 사는 용도로는 맞지 않습니다. 앱을 닫아도 되고, 끝나면 봇이 알려 줍니다.'],
      ['폰을 잃어버리면요?', '24개 단어가 있으면 새 폰에서 전부 되찾습니다. 단어가 없으면 봇도, 만든 사람도 되찾아 줄 수 없습니다.'],
      ['봇이 사라지면요?', '돈은 봇이 아니라 AnomaPay 안에 있습니다. 앱은 봇 없이도 아무 브라우저에서나 되고, 코드는 전부 공개되어 있습니다.'],
      ['어디서 쓸 수 있나요?', 'AnomaPay가 서비스하는 곳에서 됩니다. 예를 들어 미국에서는 안 됩니다. 연습은 어디서나 됩니다.'],
      ['큰돈을 넣어도 되나요?', '아니요. 새로 만든 것이고 보안 감사를 받지 않았습니다. 아주 적은 돈으로 진짜 입금과 진짜 거래까지는 해 봤습니다. 그 정도로 시작하세요.'],
    ],
  },

  end: {
    head: '볼 테면 보라고 하세요.',
    sub: '거래는 누구에게나 보입니다. 당신은 안 보입니다.',
    unofficial: '독립적으로 만든 공개 소스이며, 따로 받는 수수료가 없습니다. Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다. 성인(18세 이상)의 개인 용도로만 쓸 수 있습니다.',
    entry: 'BNB Chain Privacy Hackathon, AnomaPay 트랙 출품작입니다.',
    licence: 'MIT 라이선스',
  },
};

export const SITE: Record<Lang, SiteWords> = { en, ko };
