// Questions typed into the chat, and what people paste there: which answer they get, and that none
// of it is ever taken for an order.
import { wordlist } from '@scure/bip39/wordlists/english';
import { describe, expect, it } from 'vitest';
import { SITE } from '../site/src/texts.js';
import { Engine, type EngineOptions, type Reply } from '../src/bot/engine.js';
import { ORDER_LIFETIME_MS } from '../src/bot/records.js';
import { Sealer, Store } from '../src/bot/store.js';
import { TRIED, WORDS } from '../src/bot/texts.js';
import { seedToWords } from '../src/core/backup.js';
import { SNAPSHOT, SNAPSHOT_AT, chainOf, findToken, tradableTokens } from '../src/core/config.js';
import { textOf } from '../src/core/html.js';
import { parseIntent } from '../src/core/intent.js';
import { DexScreenerPrices } from '../src/core/market.js';
import { MadeUpPrices } from '../src/core/prices.js';
import { TOPICS, type Topic } from '../src/core/questions.js';
import type { Intent, Question } from '../src/core/wishes.js';
import { refusedBy } from './telegram-rules.js';

const chain = chainOf(SNAPSHOT);
const PEPE = findToken(chain, 'PEPE')!;
/** The pool in which the price of PEPE is made, as charts show it. */
const POOL = '0xdD82975ab85E745c84e497FD75ba409Ec02d4739';
const STRANGER = '0x1111111111111111111111111111111111111111';
const coinAt = (pool: string) => (pool.toLowerCase() === POOL.toLowerCase() ? 'PEPE' : undefined);

/** What was understood, in a few words. */
function line(i: Intent): string {
  switch (i.kind) {
    case 'about': return `about ${i.topic}`;
    case 'coin': return `coin ${i.token.symbol}`;
    case 'buy': return `buy ${i.token.symbol} ${i.spend}`;
    case 'pick': return ['pick', i.purpose, i.token?.symbol].filter(Boolean).join(' ');
    case 'unsure': return `sure? ${line(i.guess)} (${i.odd.join(' ')})`;
    case 'unknown': return `? ${i.reason}${i.word ? ` ${i.word}` : ''}`;
    default: return i.kind;
  }
}
const read = (text: string, asked?: Question) => line(parseIntent(chain, text, asked, coinAt));
const all = (understood: string, texts: string[]) => expect(texts.map((t) => [t, read(t)])).toEqual(texts.map((t) => [t, understood]));

describe('a question', () => {
  it.each<[Topic, string[]]>([
    ['what', ['are you real?', 'are you a real person', 'hackathon?', 'who is the team', 'roadmap', 'how does anoma work', '개발자 누구야', '오픈소스야?', '진짜 사람이야?', 'what is this?', 'what’s this', 'who made you', 'Are you official?', 'are you binance?', 'is this open source', 'what is anoma', 'what is AnomaPay?', 'why should I use this', '이 봇 뭐야', '너 누구야', '공식이야?', '누가 만든 거야', '아노마가 뭐야', '다른 봇이랑 뭐가 달라']],
    ['real', [
      'Are you live on Telegram?', 'Did you test this with real money?', 'are you live?', 'is it live', 'is the bot live yet?', 'is this a demo?', 'is this only a mockup', 'does it really work?', 'does this work with real money', 'has anyone used this with real money?', 'has it been tested', 'when does it launch?', 'is it in production?', 'mainnet?', 'testnet?', 'can I use it now?', 'can i find you on telegram', 'where is the telegram bot?', 'how many real trades have you done?', 'is this real?', 'is this for real',
      '데모야?', '텔레그램에서 돼?', '텔레그램에 정말 열려 있어?', '텔레그램 봇 어디 있어?', '진짜 돈으로 해 봤어?', '진짜 돈으로 거래해 봤나요?', '실제로 작동해?', '정말 되는 거야?', '지금 쓸 수 있어?', '출시했어?', '언제 열려?', '베타야?', '메인넷이야?', '테스트 해 봤어?', '이거 진짜야?', '이거 실화냐',
    ]],
    ['private', ['zk?', 'is it zero knowledge', 'are my trades public', 'do you log my ip', '영지식이야?', '내 정보 보여?', '내 거래 숨겨졌어?', 'is it really private?', 'can binance see my trades', 'can others see that I bought PEPE?', 'does the tax office know', 'is this traceable', '진짜 익명이야?', '남들이 내 거래 볼 수 있어?', '페페 산 거 남이 볼 수 있어?', '추적당해?', '내 주소 보여?']],
    ['others', [
      'what are others buying', 'what do whales buy?', 'what is everyone trading right now', 'copy trade', 'copy trading', 'can I copy a whale', 'follow smart money', 'can others copy my trades?', 'most traded coins', 'top held tokens',
      '남들은 뭐 사', '남들은 요즘 뭐 사?', '다들 뭘 샀어', '고래는 뭐 사?', '고래 따라 사고 싶어', '남들 따라 살래', '남이 내 거래 따라 할 수 있어?', '카피 트레이딩 돼?', '뭐가 많이 거래돼', '제일 많이 산 코인', '가장 많이 거래된 코인',
    ]],
    ['connect', ['bsc?', 'connect wallet', 'how do i connect my wallet?', 'metamask', 'can I pay with a card', 'can i send from binance', 'can i buy with my credit card', '지갑 연결해줘', '지갑 연결 어떻게 해', '메타마스크 돼?', '카드로 살 수 있어?', '원화로 살 수 있어?', '업비트에서 보내도 돼?', '바이낸스에서 보내면 돼?', '계좌이체 돼?']],
    ['none', ['do you have a token', '너네 토큰 있어?', 'leverage?', 'buy 10 pepe with leverage', 'short pepe 10', 'long bnb', 'futures', 'any airdrop?', 'referral', '레버리지 돼?', '페페 레버리지로 사줘', '공매도', '선물 거래 돼?', '페페 숏', '에어드랍 있어?', '추천인 코드', '친구 초대', '스테이킹']],
    ['safe', ['what if you run away', '너네 튀면 어떡해', 'is it safe?', 'got scammed', 'can you steal my money', 'Can you spend my money?', 'is this a scam', 'what if your server gets hacked', 'who holds my keys', 'should I use a lot of money', '안전해?', '사기 아니야?', '봇이 내 돈 가져갈 수 있어?', '해킹당하면 어떻게 돼', '열쇠는 어디 있어']],
    ['words', ['I lost my phone', 'seed phrase', 'how do I restore my account', 'i got a new phone', 'where are my 24 words?', '폰 잃어버리면', '개인키', '새 폰으로 옮기려면', '비밀번호 까먹었어']],
    ['cost', ['how do you make money', 'what’s your business model', 'mev', 'can i be front run?', '수익 모델', '프론트러닝 막아줘?', 'what is the minimum?', 'minimum trade', '최소 금액 있어?', '최소 얼마부터 살 수 있어', 'fees?', 'what does it cost', 'how much do you charge', 'is it free?', 'what does it cost to buy 10 USDT of PEPE', '수수료 얼마야', '공짜야?', '가스비', '페페 10달러 사면 수수료 얼마야', '페페 살 때 수수료']],
    ['time', ['is my trade live?', 'how long does it take', 'How long does it take to buy PEPE?', 'why is it so slow', 'my trade is stuck', '얼마나 걸려', '페페 사는데 얼마나 걸려', '거래가 안 끝나요', '왜 이렇게 느려']],
    ['where', ['do I need kyc', 'does it work in the US', 'is this legal', 'does telegram allow this', '텔레그램이 이런 봇 허용해?', 'do I have to sign up', '가입해야 돼?', '미국에서 돼?', '본인인증 해야 돼?', '미성년자도 돼?']],
    ['law', ['is this tornado cash', '토네이도 캐시 같은 거야?', 'is this a way around the rules?', 'is this for money laundering', 'can criminals use it', 'does it help with tax evasion', 'is it a mixer', '규제 피하는 거야?', '자금세탁 아니야?', '범죄에 쓰이는 거 아냐?', '탈세 되는 거야?']],
    ['gone', ['what if the bot disappears', 'what happens when AnomaPay stops', 'is anomapay down?', '봇이 멈추면', '아노마페이가 망하면', '서비스 종료되면']],
    ['stocks', ['are the stocks real?', 'do I get dividends', '진짜 주식이야?', '배당 나와?']],
    ['advice', ['what’s hot', 'what is pumping', 'popular coins', '요즘 핫한 코인', '제일 많이 오른 코인 뭐야', '뭐가 제일 잘 나가', '오늘 장 어때', 'how is the market', 'when moon', '100배 갈 코인', 'what should I buy?', 'recommend a coin', 'which coin is best', 'top gainers', 'buy me something good', 'not sure what to buy', 'should I buy PEPE or Tesla?', '뭐 살까', '뭐 사야 돼', '추천해줘', '추천 코인 10달러 사줘', '좋은 코인 알려줘', '지금 사도 될까', '언제 사야 돼', '언제 팔면 돼?', 'when should i sell', 'when can i sell?']],
    ['history', ['my last trade', '마지막 거래', 'history', 'my trades', 'where can I see my trades', 'taxes', '거래내역', '내 거래 보여줘', '세금 신고 어떻게 해']],
  ])('about "%s" is known in many words', (topic, texts) => all(`about ${topic}`, texts));

  it('about others takes no order for one, and no question about who sees what', () => {
    for (const [text, means] of [
      ['페페 너무 많이 산 거 같아 절반 팔아줘', 'sure? sell'],
      ['요즘 사람들이 페페 많이 사는 거 같던데 10달러만 사줘', 'sure? buy PEPE 10'],
      ['what do others see when I buy PEPE', 'about private'],
      ['what do people see if I sell half my PEPE', 'about private'],
      ['can others see what I buy', 'about private'],
    ] as const) expect(read(text).replace(/ \(.*$/, ''), text).toBe(means);
    // What somebody has bought most is a matter of their own, and an address is no trade that one could follow.
    for (const text of ['내가 제일 많이 산 코인 뭐야', 'copy my wallet address', 'copy wallet address', 'copy the trade hash', '제일 많이 산 거 팔아줘', 'sell my most traded coin']) expect(read(text), text).not.toBe('about others');
  });

  it('is known in the words of the buttons, of the answers’ own headings and of the web page', () => {
    for (const lang of ['en', 'ko'] as const) {
      const { asks, answers } = WORDS[lang];
      for (const topic of TOPICS) {
        expect(read(asks[topic]), asks[topic]).toBe(`about ${topic}`);
        const heading = /<b>(.*?)<\/b>/.exec(answers[topic])![1];
        expect(read(heading), heading).toBe(`about ${topic}`);
      }
      for (const [question] of SITE[lang].ask.list.flatMap(([, all]) => all)) expect(read(question), question).toMatch(/^about/);
    }
  });

  it('about a coin gets its price and no advice, and is no order', () => {
    all('coin PEPE', ['is PEPE safe?', 'should I buy PEPE?', 'should I sell my pepe now', 'will pepe go up?', 'what is pepe?', 'how much does pepe cost', 'is it safe to buy pepe', '페페 어때', '페페 오를까?', '페페 사도 돼?', '페페 안전하죠~', '페페가 뭐야', '페페 살까 말까', '페페 추천해?', '페페 오를 것 같아']);
    all('coin TSLAB', ['what is tesla?', 'is tesla a good buy']);
    // On AnomaPay's list, but with nobody who would swap it.
    const listedOnly = { ...chain, tokens: chain.tokens.map((t) => (t.symbol === 'PEPE' ? { ...t, swapProviders: [] } : t)) };
    for (const text of ['is PEPE safe?', 'should I buy PEPE?', 'what is pepe?']) expect(line(parseIntent(listedOnly, text)), text).toBe('? not-tradable PEPE');
  });

  it('leads to the screen that shows it, if there is one', () => {
    all('deposit', ['my deposit did not arrive', 'my deposit didn’t arrive', 'where do I get USDT?', 'I sent USDT but it is not here', 'how do I deposit', 'which network do I send on', 'my address', '입금했는데 안 들어와', '돈이 안 들어왔어요', '어느 네트워크로 보내', '내 주소']);
    all('withdraw', ['withdraw 20 usdt to my metamask', '메타마스크로 20달러 보내줘', '바이낸스로 50달러 보내줘', '100달러 빼줘', '돈 빼줘', 'how do I get my money out', 'how can I withdraw', '돈 어떻게 빼', '출금하려면']);
    all('balance', ['where is my money', '/positions', 'my open positions', 'can you show me my balance', '내 포지션', '나 얼마 벌었어', 'how much did I make', 'am i in profit', 'what did i buy', 'my coins', '내가 뭐 가지고 있어', '내가 산 거 보여줘', '오늘 뭐 샀지', '내 코인']);
    // Of one coin, too: how many there are, what they are worth and what they had cost stands there.
    all('balance', ['how is my pepe doing', 'how much is my pepe worth', '내 페페 지금 얼마야', '페페 평단 얼마야', '페페 얼마에 샀지', '페페 수익 얼마야']);
    all('coin PEPE', ['내일 페페 어때?', '페페 수익 날까?', '페페 얼마까지 갈까']);
    all('eye', ['prove it', '증거 있어?', 'am I hidden?', 'how private am I', 'who can see my trades']);
    all('forget', ['계좌 지우고 싶어', '탈퇴하고 싶어', '데이터 지우면 돈은?', 'I want to delete my account', 'stop watching me', 'how do I delete my data?', '계정 삭제', '내 계좌 지워줘']);
    all('rules', ['how much can I spend per day', '하루에 얼마까지 살 수 있어', '한 번에 얼마까지 돼', '한도 있어?', 'max per day 500', 'tp 50% sl 10%', 'sl 5', 'how do I change my limits']);
    all('tokens', ['what coins do you have', 'which stocks can I buy', '어떤 코인 있어', '뭐 살 수 있어', 'new coins', "what's new", 'any new listings', 'newest coins', '새 코인', '신규 코인', '새로 나온 코인', '갓 나온 코인 있어?', '새로 상장된 코인 뭐야', '새로 출시된 코인']);
    all('help', ['support', 'I need help', 'can you help me', '고객센터', '도와줘요']);
    all('questions', ['questions', 'FAQ', 'I have a question', 'can I ask you something?', 'what can I ask you?', '질문', '질문 있어요', '질문이요!', '뭐 물어봐도 돼?', '물어볼 게 있어요', '궁금한 게 있어요', '자주 묻는 질문']);
    // Where the way to an account of one's own stands.
    all('menu', ['다시', '이전으로', 'good morning', 'hello there', 'ㅎㅇ', 'account', 'my account']);
    // The name of a button that opens the phone. Whoever types it is shown the button (instead.test.ts).
    expect(read('내 지갑 열기')).toMatch(/^\?/);
    all('practice', ['paper trading', '모의투자', 'test', 'try it out', '테스트 해볼래']);
    // Whoever practises leaves it so, and everybody else gets the menu, where the button for it stands.
    all('leave', ['real money', 'I want to trade with real money', 'use real money', '진짜 돈으로 할래', '진짜로 할래', 'real account', 'create an account', 'open an account', 'i want to open a real account', '계좌 만들어줘', '계좌 어떻게 만들어', '진짜 계좌 만들래', '계좌 열고 싶어', '진짜 계좌']);
    all('alerts', ['내 알림', '알림 목록', '알림 뭐 있어', 'my alerts']);
    all('plans', ['내 예약 보여줘', '예약 뭐 있어', '예약 목록', 'my plans']);
    all('language', ['speak korean', '한국말로 해줘']);
    all('pick buy', ['how do I buy?', 'how to buy', '어떻게 사', '코인 사는 법']);
    all('pick sell', ['how can I sell', '어떻게 팔아', '코인 파는 법']);
    all('pick buy PEPE', ['how do I buy PEPE', 'chart pepe', '페페 사는 법', '페페 차트']);
  });

  it('never makes an order of its own, and never changes one', () => {
    const orders = ['buy 10 usdt of pepe', 'sell half of my pepe', 'buy 5 bnb every day at 9', '페페 10달러 사줘', '페페 절반 팔아줘', '매일 9시 비앤비 5달러 사줘'];
    for (const order of orders) {
      const whole = parseIntent(chain, order);
      for (const word of ['privately', 'safely', 'free', 'secret', 'history', 'legal', '몰래', '안전하게', '무료로', '익명으로', '추적', '기록']) {
        const intent = parseIntent(chain, `${order} ${word}`);
        expect(intent.kind, `${order} ${word}`).toBe('unsure');
        if (intent.kind === 'unsure') expect(intent.guess, `${order} ${word}`).toEqual(whole);
      }
    }
    all('sure? buy PEPE 10 (privately)', ['can you buy 10 pepe privately?', 'could you please buy 10 pepe privately']);
    all('pick buy PEPE', ['can you use my usdt to buy pepe']);
    // None of these asks what others do.
    all('buy PEPE 10', ['buy 10 usdt of pepe', '페페 10달러 사줘']);
    expect(['sell all my pepe', '페페 다 팔아줘'].map((x) => parseIntent(chain, x).kind)).toEqual(['sell', 'sell']);
    for (const text of ['copy my address', 'follow the price of pepe', 'the people at anoma', '페페 많이 사줘', '남은 페페 다 팔아줘', '남은 돈 얼마야', '가격 따라 사줘', '다른 코인 사고 싶어', '많이 올랐어?', 'what is the most I can buy'])
      expect(read(text), text).not.toBe('about others');
    all('coin PEPE', ['can you move my usdt to pepe']);
    expect(read('buy 10 pepe with no fee')).toMatch(/^sure\? buy PEPE 10/);
  });

  it('is no reason to forget that everything is paid in USDT', () => all('? only-usdt', ['1000원어치', '€50', '10만원']));

  it('about what is to be had here is answered with the name that was asked for, and only where it looks like one', () => {
    for (const [text, name] of [['do you have doge?', 'doge'], ['is doge available', 'doge'], ['got any solana?', 'solana'], ['도지 있어?', '도지'], ['비트코인 있나요', '비트코인'], ['솔라나는 없어?', '솔라나'], ['btc price', 'btc'], ['비트 얼마야', '비트'], ['how much is bitcoin', 'bitcoin']]) expect(read(text!), text).toBe(`? no-token ${name}`);
    all('? unclear', ['do you have an app?', 'any news?', 'got it', 'app 있어?', '문제 있어', '시간 있어?']);
    all('coin TSLAB', ['is tesla listed']);
    // What else is asked of a coin stands behind the way to its chart, on its card.
    all('coin PEPE', ['pepe contract address', 'ca pepe', 'pepe market cap', 'holders of pepe', 'pepe news', '페페 컨트랙트 주소', '페페 시총', '페페 호재 있어?', 'pepe ath', '페페 신고가 갈까', '페페 사면 돈 벌어?', '페페 사면 벌 수 있어?']);
    // Which of two is not for the bot to say. An order or an alert for both is another matter.
    all('about advice', ['pepe or floki?', '페페 vs 플로키', '페페랑 플로키 중에 뭐가 나아', 'is bnb better than pepe']);
    all('? one-at-a-time', ['buy pepe or floki', 'tell me when pepe or floki goes up', '페페 아니면 플로키 사줘']);
    all('? only-usdt', ['환율', '오늘 환율 얼마야']);
    all('about wait', ['지금 거래해도 돼?', 'how many users', 'how big is the crowd', 'anonymity set', '사용자 몇 명이야', '몇 명이나 써']);
    // Nor is a curse said back.
    all('? unclear', ['fuck', 'wtf', '시발', 'ㅅㅂ']);
  });

  it('is not seen in a name nobody knows, nor in a row of words that may be somebody’s secret', () => {
    all('? no-token gas', ['buy 10 gas', 'sell all my gas']);
    all('? unclear', ['private secret phone', 'risk cost history trade', 'secret phone sign identify region', 'swap abandon', 'abandon']);
    // Nor in what says nothing by itself.
    all('? unclear', ['what', 'why?', '왜', '뭐', '🚀', '…']);
    // All 24 in one breath, or somebody who laughs.
    all('? unclear', [seedToWords(new Uint8Array(32).fill(7)).replace(/ /g, ''), 'ha'.repeat(20)]);
  });
});

describe('a question about what the bot itself says', () => {
  it('how long to wait is not how long a trade takes, and "hard to link" is about no coin', () => {
    all('about wait', ['how long do I have to wait?', 'how long after a deposit?', 'when should I trade?', 'when can I trade?', 'why should i wait a week?', 'how long until i am hidden?', 'what does hard to link mean?', 'what is a lucky guess?', 'how do you count the others?', 'do I have to wait before every trade?', 'tell me when I am better hidden']);
    all('about wait', ['얼마나 기다려야 해?', '며칠 기다려야 돼?', '언제 거래하면 돼?', '입금하고 얼마나 있다가 사야 돼?', '돈 넣고 바로 사면 어떻게 돼?', '왜 기다려야 해?', '언제 숨겨져?', '어떻게 셌어?', '짐작으로 맞힌다는 게 뭐야', '더 잘 숨을 때 알려줘']);
    all('about time', ['how long does a trade take?', 'how long do I wait until it is done?', '입금하면 얼마나 걸려?', '거래 언제 끝나?']);
    all('deposit', ['입금하고 기다리는데 안 들어와요', '3일 전에 입금했는데 안 보여']);
  });

  it('why it looks at a balance is a question about safety, and no wish to see it', () => {
    all('about safe', ['why should a bot’s server see my balance?', 'why does the bot see my balance', 'why do you know my balance?', '봇 서버가 왜 내 잔고를 보나요?', '왜 내 잔고를 봐?', '내 거래를 왜 아는 거야?']);
    all('balance', ['my balance', 'show me my balance', '잔고 보여줘', '내 잔고']);
  });

  it('why not AnomaPay itself, in both languages', () => {
    all('about instead', ['why not use anomapay directly?', 'does anoma have its own telegram bot?', 'can i use my anomapay account here?', '아노마페이 앱이랑 뭐가 달라?', '아노마페이 있는데 왜 이걸 써?', 'anomapay 계좌 여기서 돼?']);
    all('about what', ['what is anoma?', '아노마페이가 뭐야']);
    all('buy LINK 10', ['buy 10 LINK', '링크 10달러 사']);
    all('buy XAN 10', ['XAN 10달러 사']);
  });
});

describe('a question about the person’s own affairs', () => {
  it('"am I hidden?" is answered by what others see', () => {
    all('eye', ['how well am I hidden?', 'am i really hidden', 'how anonymous am i', 'am i still private', '나 잘 숨었어?', '얼마나 잘 숨었어?', '나 얼마나 숨겨져 있어?', '들켰어?', '남이 뭘 볼 수 있어?']);
    // LINK is a coin, too.
    all('about private', ['could someone find me', 'can somebody link this to me', 'can this be linked to me', 'could a stranger tell it was me', '내가 한 거 티 나?']);
    all('coin LINK', ['is link safe?', 'what is link']);
  });

  it('"did it work?" cancels nothing', () => {
    all('about time', ['is my trade done?', 'did it work?', 'did it go through', 'is it done?', '거래 됐어?', '거래 끝났어?', '주문 완료됐나요?', '완료됐어?', '체결됐나요?']);
    all('deposit', ['입금 됐어?', '돈 들어왔어?', 'where do I send money?', 'where should I send the USDT', '어디로 보내면 돼?', '돈 어디로 보내']);
    // By itself it says "never mind".
    all('cancel', ['됐어', '됐어요']);
  });

  it('gets the place where it can be seen', () => {
    all('balance', ['what’s in my wallet?', 'is this real money?', 'is it pretend money', 'is it real cash', 'is that actually real dollars?', 'is it real money or pretend?', 'is my balance real?', 'are these USDT real', '진짜 돈이야?', '이거 진짜 돈이야?']);
    // Whether it can be used at all, and not whether money is safe in it.
    all('about real', ['is this real?', 'is this for real', '이거 진짜야?', '이거 실화냐']);
    all('about safe', ['is this legit?', 'can you really not take my money', '사기 아니야?']);
    all('about cost', ['how much?', 'how much is it', '얼마야?', '얼마예요?']);
    all('menu', ['start over', 'start again', 'restart', 'reset', '처음부터 다시', '다시 시작', '초기화']);
    all('help', ['how do I use this?', 'how to use this bot', 'how does the bot work', '어떻게 작동해?', '어떻게 써?']);
    all('no', ['nah forget it', 'no, not now', 'no, never mind']);
  });
});

describe('something pasted', () => {
  it('names the coin of the list that lies behind an address, or in the pool behind it', () => {
    const { address } = PEPE;
    all('pick buy PEPE', [
      address, address.toUpperCase().replace('0X', '0x'), `ca: ${address}`, `Contract address: ${address}`, `주소: ${address}`, POOL,
      `https://dexscreener.com/bsc/${POOL}`, `dexscreener.com/bsc/${POOL.toLowerCase()}`, `https://bscscan.com/token/${address}?a=1`,
      `https://pancakeswap.finance/swap?inputCurrency=${findToken(chain, 'USDT')!.address}&outputCurrency=${address}`,
      `https://pancakeswap.finance/swap?inputCurrency=${address}&outputCurrency=${findToken(chain, 'USDT')!.address}`,
      `https://pancakeswap.finance/swap?inputCurrency=${findToken(chain, 'WBNB')!.address}&outputCurrency=${address}`,
      // What the app of such a site puts into the clipboard.
      `PEPE $0.000003954 - PEPE / WBNB on BNB Chain / PancakeSwap https://dexscreener.com/bsc/${POOL}`,
      `PEPE $0.000003954 - Pepe / USDT on BNB Chain / PancakeSwap https://dexscreener.com/bsc/${POOL}`,
      `PEPE now $0.000003954 on PancakeSwap https://dexscreener.com/bsc/${POOL}`,
      `look at this one!! up 40% today 🚀 https://dexscreener.com/bsc/${POOL}`,
      `up 40% https://dexscreener.com/bsc/${POOL}`,
      `40% 넘게 올랐네 ㄷㄷ https://dexscreener.com/bsc/${POOL}`,
    ]);
    all('sure? buy PEPE 10 ()', [`10 usdt https://dexscreener.com/bsc/${POOL}`, `https://dexscreener.com/bsc/${POOL} 10달러`]);
    all('buy PEPE 10', [`buy ${address} 10`, `buy ca ${address} with 10`, `buy 10 https://dexscreener.com/bsc/${POOL}`, `이거 10달러 사줘 https://dexscreener.com/bsc/${POOL}`]);
  });

  it('answers the question which coin, whatever stands around it', () => {
    const link = `https://dexscreener.com/bsc/${POOL}`;
    expect([link, `this one! ${link}`, `up 40%!! ${link}`].map((text) => read(text, { purpose: 'buy', spend: '10' }))).toEqual(Array(3).fill('buy PEPE 10'));
  });

  it('is said to be unknown when it is, and shown in the short form of every address', () => {
    all('? address 0x1111…1111', [STRANGER, `what is ${STRANGER}?`]);
    all('? no-token 0x1111…1111', [`buy ${STRANGER}`, `buy 10 ${STRANGER}`, `${STRANGER} 10달러 사줘`]);
    all('? address 7GCi…W2hr', ['7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr']);
    all('? link', [`https://dexscreener.com/bsc/${STRANGER}`, `buy 10 https://dexscreener.com/bsc/${STRANGER}`, 'https://dexscreener.com/solana/7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr', `https://bscscan.com/tx/0x${'1'.repeat(64)}`]);
    all('? unclear', ['https://t.me/somebody', 'https://example.com/a/b?c=d']);
    // Words that were not understood, like any others.
    expect(read('buy 10 pepe https://t.me/somebody')).toMatch(/^sure\? buy PEPE 10/);
    // One sign too many, and it is nobody's.
    expect(read(`buy 10 ${PEPE.address}1`)).toMatch(/^\? no-token/);
  });

  it('may have anybody’s words around it, but names one coin', () => {
    all('pick buy PEPE', [`${PEPE.address} to the moon!!`, `gm, ${POOL} looks nice`]);
    all('coin PEPE', [`what is ${PEPE.address}?`, `is this one good? https://dexscreener.com/bsc/${POOL}`]);
    expect(read(`${PEPE.address} ${findToken(chain, 'FLOKI')!.address}`)).toBe('? unclear');
    expect(read(`buy ${PEPE.address} ${findToken(chain, 'FLOKI')!.address}`)).toBe('? one-at-a-time');
    // Two links, and one of them says nothing: which one is meant?
    const [known, unknown] = [POOL, STRANGER].map((pool) => `https://dexscreener.com/bsc/${pool}`);
    all('? link', [`${unknown} ${known}`, `${known} ${unknown}`]);
  });

  it('is found through the pool that the price came from, whatever became of the prices since', async () => {
    const pair = (base: string, pool: unknown, usd = 1e6) => ({ pairAddress: pool, baseToken: { address: base }, priceUsd: '2', liquidity: { usd } });
    let answer: unknown[] = [pair(PEPE.address, POOL), pair(PEPE.address, '0xAb'.padEnd(66, '1'), 5), pair(STRANGER, '0xCc'), pair(PEPE.address, 7)];
    let now = 1000;
    const prices = new DexScreenerPrices(chain, (async (url: string) => new Response(JSON.stringify(url.includes(PEPE.address) ? answer : []))) as unknown as typeof fetch, 20_000, () => now);
    expect(prices.coinAt(POOL)).toBeUndefined();
    await prices.prices(['PEPE']);
    expect([POOL, POOL.toLowerCase(), '0xab'.padEnd(66, '1'), '0xCc', ''].map((p) => prices.coinAt(p))).toEqual(['PEPE', 'PEPE', 'PEPE', undefined, undefined]);
    answer = [];
    now += 30_000;
    await prices.prices(['PEPE']);
    expect(prices.coinAt(POOL)).toBe('PEPE');
    // The most money lies in another pool now. Nothing grows with the hours.
    answer = [pair(PEPE.address, '0xDd')];
    now += 30_000;
    await prices.prices(['PEPE']);
    expect([prices.coinAt('0xdd'), prices.coinAt(POOL)]).toEqual(['PEPE', undefined]);
  });
});

const ME = 1;
async function talk({ lang = 'en', practice = true, ...rest }: Partial<EngineOptions> & { lang?: 'en' | 'ko'; practice?: boolean } = {}) {
  const store = new Store();
  const prices = Object.assign(new MadeUpPrices(), { coinAt });
  const engine = new Engine({ store, sealer: new Sealer(), chain, prices, mode: 'practice', ...rest });
  engine.see(ME, lang);
  if (practice) await engine.onStart(ME, 'practice');
  // Practice begins with a question of its own.
  await engine.onButton(ME, 'menu');
  return { store, say: (text: string) => engine.onText(ME, text), press: (data: string) => engine.onButton(ME, data) };
}
const said = (replies: Reply[]) => textOf(replies.at(-1)!.text);
const keys = (replies: Reply[]) => (replies.at(-1)!.buttons ?? []).flat().map((b) => b.data ?? b.webApp ?? '');

describe('the answers', () => {
  it('stand behind a button each, get through to Telegram, and lead back to the others', async () => {
    for (const lang of ['en', 'ko'] as const)
      for (const o of [{ practice: true }, { practice: false }, { practice: true, mode: 'live' as const, appUrl: 'https://bot.example' }]) {
        const { press } = await talk({ lang, ...o });
        expect(keys(await press('help'))).toContain('ask');
        const list = await press('ask');
        expect(keys(list)).toEqual([...TOPICS.map((t) => `ask:${t}`), 'help']);
        expect(refusedBy(list[0])).toBeUndefined();
        for (const topic of TOPICS) {
          const reply = await press(`ask:${topic}`);
          expect(refusedBy(reply[0]), `${lang} ${topic}`).toBeUndefined();
          expect(reply[0].text).toBe(WORDS[lang].answers[topic]);
          expect(keys(reply).slice(-2)).toEqual(['ask', 'menu']);
          // Whoever has nothing here yet is offered the practice, and nothing that would only send them away again.
          if (!o.practice) expect(keys(reply)).toEqual(['practice:on', 'ask', 'menu']);
        }
      }
  });

  it('about what others buy hold the sum of it, for that is all there is to see: the largest first, and no cash', async () => {
    const there = { USDT: 1831, USDC: 1446, PEPE: 25_524_000, WBNB: 0.01, XAUM: 2, TSLAB: 0.5, NVDAB: 1, AAPLB: 0.001, FLOKI: 0, NOBODY: 5 };
    const { say, press } = await talk({ crowd: { marks: [{ at: 1, total: 5 }, { at: 2, total: 9, there }] } });
    const text = said(await say('what are others buying?'));
    const lines = text.split('\n').slice(4);
    expect(lines[0]).toBe('All that anyone can count is the total. In AnomaPay lie right now:');
    expect(lines.slice(1, 6).map((l) => /^\S+ (.+?):? /.exec(l)?.[1])).toHaveLength(5);
    expect(lines.at(-1)).toBe('and 1 more');
    expect(text).not.toMatch(/USDC|USDT:|FLOKI|NOBODY/);
    const worth = lines.slice(1, 6).map((l) => Number(/: ([\d,.]+) USDT$/.exec(l)![1].replaceAll(',', '')));
    expect(worth).toEqual([...worth].sort((a, b) => b - a));
    expect(said(await press('ask:others'))).toBe(text);
    // Nobody has counted: then nothing is said about it.
    expect(said(await (await talk()).say('copy trading'))).toBe('What do others buy?\n\nThe public record does not say who buys what. So you cannot copy anybody here, and nobody can copy you.');
  });

  it('go to the same place typed or pressed, also before there is an account', async () => {
    const { say, press } = await talk({ practice: false });
    for (const [text, topic] of [['fees?', 'cost'], ['can you steal my money', 'safe'], ['what if I lose my phone', 'words']] as const) expect(said(await say(text)), text).toBe(said(await press(`ask:${topic}`)));
  });

  it('lead on to what they are about, where there is such a place', async () => {
    const [plain, wallet] = [await talk(), await talk({ mode: 'live', appUrl: 'https://bot.example' })];
    const on = async (topic: Topic, { press } = plain) => keys(await press(`ask:${topic}`)).slice(0, -2);
    // Practice has nothing to wait for, so there is only the way to what others see.
    expect([await on('wait'), await on('instead')]).toEqual([['eye'], []]);
    expect(await Promise.all((['private', 'stocks', 'advice', 'history', 'words', 'cost'] as const).map((t) => on(t)))).toEqual([['eye'], ['pick:buy:stock'], ['tokens', 'pick:alert'], [], [], []]);
    expect([await on('history', wallet), await on('words', wallet)]).toEqual([['https://bot.example/?screen=records&practice=1'], ['https://bot.example/']]);
  });

  it('say the same as the web page', () => {
    const facts = {
      en: [TRIED.en, 'usually a few cents', 'a little worse than the market’s', 'bout a minute', 'hide who did it', 'racing others to a coin', 'November 2026', 'the United States', '24 words bring everything back', 'nobody has audited it', 'each is backed by one real share', 'Put in only what you can wait for', 'not made by Anoma, AnomaPay, Binance or Telegram'],
      ko: [TRIED.ko, '보통 몇 센트', '시장보다 조금 나쁠', '1분쯤 걸립니다', '누가 했는지 가리는 데', '남보다 먼저 사는', '2026년 11월', '미국에서는 안 됩니다', '24개 단어가 있으면', '보안 감사를 받지 않았습니다', '토큰마다 진짜 주식 한 주를 수탁 기관이 보관합니다', '기다릴 수 있는 돈만 넣으세요', 'Anoma, AnomaPay, Binance, Telegram이 만든 것이 아닙니다'],
    };
    for (const lang of ['en', 'ko'] as const) {
      const [bot, page] = [JSON.stringify(WORDS[lang].answers), JSON.stringify(SITE[lang])];
      for (const fact of facts[lang]) expect([bot.includes(fact), page.includes(fact)], fact).toEqual([true, true]);
    }
  });

  it('to "are you live?" depend on where that is asked', async () => {
    const [chat, page, both] = [await talk(), await talk({ onPage: {} }), await talk({ onPage: { bot: 'https://t.me/AnomaEASYbot' } })];
    const [here, onPage, inBoth] = await Promise.all([chat, page, both].map(async ({ say }) => said(await say('Are you live on Telegram?'))));
    expect(here).toMatch(/^Does it really work\?\n\nYes\. You are talking to me in Telegram/);
    expect(onPage).toMatch(/I am not in Telegram yet\. This chat on the web page runs my real code, with pretend money\./);
    expect(inBoth).toMatch(/Yes, and in Telegram, too: t\.me\/AnomaEASYbot\s+This chat on the web page runs the same code, with pretend money\./);
    for (const answer of [here, onPage, inBoth]) expect(answer).toContain(TRIED.en);
    // Behind its button, too, and in the other language.
    expect(said(await page.press('ask:real'))).toBe(onPage);
    await page.press('lang:ko');
    expect(said(await page.say('진짜 돈으로 해 봤어?'))).toMatch(/텔레그램에는 아직 열지 않았습니다[^]*한 번 입금하고 한 번 거래해 봤습니다/);
  });

  it('come for a link to a chart, too, by the pool that its price came from', async () => {
    const { say } = await talk();
    expect(said(await say(`look https://dexscreener.com/bsc/${POOL}`))).toMatch(/Pepe \(PEPE\)[\s\S]*How much would you like to spend/);
    expect(said(await say(`https://dexscreener.com/bsc/${STRANGER}`))).toMatch(/^I do not know the coin behind that link/);
  });

  it('about a coin say that a stock token is no share, and give no advice', async () => {
    const { say, press } = await talk();
    expect(said(await say('is tesla a good buy?'))).toMatch(/Price now 402 USDT[\s\S]*not the share itself[\s\S]*for you to decide/);
    const pepe = await say('will pepe go up?');
    expect(said(pepe)).not.toContain('share');
    expect(keys(pepe)).toEqual(['buy:c:PEPE', 'alert:c:PEPE', 'menu']);
    // Whoever has some may sell it from there.
    const [card] = await say('buy 10 pepe');
    await press(`ok:${card.card}`);
    expect(keys(await say('will pepe go up?'))).toEqual(['buy:c:PEPE', 'sell:c:PEPE', 'alert:c:PEPE', 'menu']);
  });

  it('leave a question of the bot open', async () => {
    const { say } = await talk();
    await say('buy pepe');
    expect(said(await say('fees?'))).toContain('I take nothing');
    expect(said(await say('how long does it take?'))).toContain('About a minute');
    expect(said(await say('10'))).toContain('Buy Pepe (PEPE) with 10 USDT');
  });
});

describe('a word that nobody knows', () => {
  it('is named, when it stands alone', async () => {
    const { say } = await talk();
    expect(said(await say('wumbology'))).toMatch(/^“wumbology” is not a coin on AnomaPay’s list, and not a word I know/);
    expect(said(await say('lev er age'))).toMatch(/^I did not understand that/);
    expect(keys(await say('lev er age'))).toEqual(['help', 'ask', 'menu']);
    await say('buy 10 usdt');
    expect(said(await say('wumbology'))).toMatch(/^“wumbology” is not on AnomaPay’s list, so it cannot be traded there/);
    expect(said(await say('/wumbology'))).toMatch(/^I did not understand that/);
  });

  it('may be a coin that was added since, for a bot that has an older list only', async () => {
    const oldList = () => SNAPSHOT_AT;
    const { say } = await talk({ oldList });
    const day = 'December 22, 2026, the newest I have';
    expect(said(await say('wumbology'))).toMatch(`“wumbology” is not a coin on AnomaPay’s list of ${day}, and not a word I know.`);
    expect(said(await say('buy $10 WIF'))).toBe(`“wif” is not on AnomaPay’s list of ${day}. It may have been added since.`);
    expect(said(await say(STRANGER))).toBe(`0x1111…1111 is not the address of a coin on AnomaPay’s list of ${day}. It may have been added since.`);
    expect(said(await say('what can I buy?'))).toMatch(new RegExp(`This is AnomaPay’s list of ${day}\\.$`));
    const { say: ko } = await talk({ lang: 'ko', oldList });
    const list = '제가 가진 가장 새로운 AnomaPay 목록(2026년 12월 22일)';
    expect(said(await ko('WIF 10달러 사'))).toBe(`“wif”: ${list}에는 없습니다. 그 뒤에 추가되었을 수도 있습니다.`);
    expect(said(await ko(STRANGER))).toBe(`0x1111…1111: ${list}에는 이 주소의 코인이 없습니다. 그 뒤에 추가되었을 수도 있습니다.`);
    expect(said(await ko('뭐 살 수 있어?'))).toMatch(`${list}입니다.`);
    // As soon as it can be read there is no day to it any more.
    let at: number | undefined = SNAPSHOT_AT;
    const both = await talk({ oldList: () => at });
    at = undefined;
    expect(said(await both.say('buy $10 WIF'))).toBe('“wif” is not on AnomaPay’s list, so it cannot be traded there.');
  });

  it('but never one of the 2,048 that the 24 words of an account are made of', async () => {
    for (const lang of ['en', 'ko'] as const) {
      const { say } = await talk({ lang });
      for (const word of wordlist) {
        const answer = said(await say(word));
        expect(answer, word).not.toContain(`“${word}”`);
        await say('hi there, bot');
      }
    }
  });

  it('is no reason to point to a wallet that this bot does not have', async () => {
    const without = await talk();
    const plain = await without.say(STRANGER);
    expect([said(plain), keys(plain)]).toEqual(['0x1111…1111 is not the address of a coin on AnomaPay’s list, so there is nothing to trade there.', ['tokens', 'menu']]);
    const { say } = await talk({ mode: 'live', appUrl: 'https://bot.example' });
    const reply = await say(STRANGER);
    expect(said(reply)).toContain('open “Send” in the app and paste it');
    expect(keys(reply)).toEqual(['tokens', `want:0x${'1'.repeat(40)}`, 'wd', 'menu']);
  });
});

it('answers in the language that was asked for', async () => {
  const { say } = await talk();
  // Asked for twice, it is not taken back.
  for (const text of ['한국말로 해줘', '한국말로 해줘']) await say(text);
  expect(said(await say('fees?'))).toContain('저는 아무것도 받지 않습니다');
  await say('speak english');
  expect(said(await say('수수료 얼마야'))).toContain('I take nothing');
});

describe('"yes", typed', () => {
  it('answers a question of the bot that has a button for it', async () => {
    const { say, store } = await talk();
    await say('buy 10 pepe pronto');
    // Asked in between, the question stays open.
    await say('fees?');
    expect(said(await say('yes'))).toContain('Buy Pepe (PEPE) with 10 USDT');
    expect(store.pending(ME)).toHaveLength(1);
    // The price of PEPE is about 0.0000094.
    expect(said(await say('alert pepe above 5'))).toMatch(/far|really/i);
    expect(store.user(ME).alerts ?? []).toEqual([]);
    await say('yep');
    expect(store.user(ME).alerts).toMatchObject([{ symbol: 'PEPE', price: 5 }]);
  });

  it('never approves an order: that takes the button, which it shows again', async () => {
    for (const order of ['buy 10 pepe', 'sell half my pepe', 'sell all my pepe']) {
      let now = Date.UTC(2026, 11, 22, 3);
      const { say, press, store } = await talk({ now: () => now });
      const [first] = await say('buy 20 pepe');
      await press(`ok:${first.card}`);
      const [shown] = await say(order);
      if (order.startsWith('sell')) expect(shown.text).toMatch(/\n[−+]?[\d.]+% compared with what you paid/);
      const yeses = ['yes', 'ok', '네', '👍', 'go ahead', 'confirm'];
      for (const yes of yeses) {
        const [again] = await say(yes);
        expect(store.pending(ME).map((o) => o.id), yes).toEqual([shown.card]);
        const says = 'Please press “Approve” below. A typed yes does not count, so that nothing happens by mistake.\n\n';
        expect([again.text.includes(says), again.text.replace(says, '')]).toEqual([true, shown.text]);
        expect([again.card, again.buttons]).toEqual([shown.card, shown.buttons]);
      }
      now += ORDER_LIFETIME_MS + 1;
      for (const yes of yeses) expect(said(await say(yes))).toMatch(/^If something is waiting for your yes/);
    }
  });

  it('is about the order that came last, if several wait', async () => {
    const { say } = await talk();
    await say('buy 10 pepe');
    const [last] = await say('buy 5 bnb');
    expect((await say('yes'))[0].card).toBe(last.card);
  });

  it('lets Claude read the sentence, where the bot has asked for that', async () => {
    const heard: string[] = [];
    const { say } = await talk({ understand: async (t) => (heard.push(t), { kind: 'about', topic: 'cost' }) });
    expect(said(await say('grab thirty smackers of the frog'))).toContain('May I ask Claude');
    expect(heard).toEqual([]);
    expect(said(await say('yes'))).toContain('I take nothing');
    expect(heard).toEqual(['grab thirty smackers of the frog']);
  });

  it('names the button of the wallet where the wallet approves', async () => {
    const { say } = await talk({ mode: 'live', appUrl: 'https://bot.example' });
    const [card] = await say('buy 10 pepe');
    expect(said(await say('yes'))).toContain(`Please press “${card.buttons![0][0].text}” below`);
  });

  it('asks once more what is still open, and deletes nothing', async () => {
    const { say, store } = await talk();
    expect(said(await say('yes'))).toMatch(/^If something is waiting for your yes, please press its button/);
    const question = await say('buy pepe');
    expect(said(await say('ok'))).toBe(said(question));
    const [asked] = await say('delete my data');
    for (const typed of ['yes', 'Delete everything']) {
      const [again] = await say(typed);
      expect([again.text, again.buttons], typed).toEqual([`Please press “Delete everything” below. A typed yes does not count, so that nothing happens by mistake.\n\n${asked.text}`, asked.buttons]);
    }
    expect(store.user(ME).practice).toBeDefined();
  });
});

describe('the coins of the list', () => {
  it('are each known by their address, with the letters large or small', () => {
    for (const { address, symbol } of tradableTokens(chain).filter((t) => t.symbol !== 'USDT'))
      for (const text of [address, address.toLowerCase(), `https://dexscreener.com/bsc/${address}`]) expect(read(text), text).toBe(`pick buy ${symbol}`);
    all('? cash-token', ['usdt', findToken(chain, 'USDT')!.address, 'what is USDT?', `what is ${findToken(chain, 'USDT')!.address}`]);
    // On the list, only not to be bought.
    expect(read(`gm ${findToken(chain, 'USDT')!.address} looks nice`)).toBe('? unclear');
  });
});
