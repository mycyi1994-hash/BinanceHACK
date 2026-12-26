// Plays a whole conversation through the real bot, in practice mode and without Telegram, and
// prints it. Prices are made up here so that they can be moved; no money and no network.
//   npm run preview:chat          in English
//   npm run preview:chat -- ko    in Korean
import { Engine, type Reply } from '../src/bot/engine.js';
import { Records } from '../src/bot/records.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { textOf } from '../src/core/html.js';
import { langOf } from '../src/core/lang.js';
import { MADE_UP_PRICES, MadeUpPrices } from '../src/core/prices.js';
import { asksAt } from '../src/core/schedule.js';
import { marksAgo } from './walk/counted.js';

const ME = 1;
const lang = langOf(process.argv[2]);
const say = (en: string, ko: string) => (lang === 'ko' ? ko : en);
let now = Date.UTC(2026, 11, 22, 3);
const prices = new MadeUpPrices();
const crowd = { get marks() { return marksAgo(now); } };
const store = new Records();
const engine = new Engine({ store, sealer: { seal: (s) => s }, chain: chainOf(SNAPSHOT), prices, mode: 'practice', crowd, now: () => now });

/** What stands on the buttons that were shown. */
const labels = new Map<string, string>();
const show = (replies: Reply[]) => {
  for (const r of replies) {
    for (const b of r.buttons?.flat() ?? []) if (b.data) labels.set(b.data, b.text);
    if (r.wipe) console.log(`\n${' '.repeat(40)}(the message above is deleted)`);
    console.log(`\n🤖 ${textOf(r.text).split('\n').join('\n   ')}`);
    for (const row of r.buttons ?? []) console.log(`   ${row.map((b) => `[ ${b.text} ]`).join(' ')}`);
  }
};
const type = async (text: string) => {
  console.log(`\n${' '.repeat(40)}${text}  ◂`);
  show(text === '/start' ? await engine.onStart(ME) : await engine.onText(ME, text));
};
/** Presses a button by what it stands for, so the same walk works in both languages. What is printed is what stands on it. */
const press = async (data: string) => {
  console.log(`\n${' '.repeat(40)}( ${labels.get(data) ?? data} )  ◂`);
  show(await engine.onButton(ME, data));
};
const lastOrder = async (text: string) => {
  const [card] = await engine.onText(ME, text);
  console.log(`\n${' '.repeat(40)}${text}  ◂`);
  show([card]);
  await press(card.buttons![0][0].data!);
};
/** What the bot says by itself. */
const listen = async () => {
  for (const { reply, told } of await engine.tick()) {
    show([reply]);
    told();
  }
};
const scene = (title: string) => console.log(`\n\n━━━ ${title} ━━━`);

console.log(say('This is the real code of the bot. The prices are made up, so that they can fall on cue.', '실제 봇 코드가 대답합니다. 가격은 제때 떨어뜨려 보려고 지어낸 것입니다.'));
engine.see(ME, lang);
scene(say('Start, and try it with pretend money', '시작하고, 가짜 돈으로 해 보기'));
await type('/start');
await press('practice:on');
scene(say('Buy without typing', '글을 쓰지 않고 사 보기'));
await press('buy:c:PEPE');
await lastOrder(say('buy $10 PEPE', '페페 10달러 사'));
await type(say('balance', '잔고'));
scene(say('What others see', '남이 보는 것'));
await type(say('what others see', '남이 보는 것'));
scene(say('The bot speaks first', '봇이 먼저 말하기'));
prices.set('PEPE', MADE_UP_PRICES.PEPE * 0.88);
await listen();
await type(say('alert BNB above 1000', '비앤비 1000 넘으면 알려줘'));
await type(say('buy $5 BNB every day at 9', '매일 9시에 비앤비 5달러 사'));
now = asksAt(store.user(ME).plans![0]);
await listen();
scene(say('It asks when it is not sure, and never guesses', '모르면 짐작하지 않고 되묻기'));
await type(say('buy 10 pepe pronto', '페페 10달러 빨랑 사줘'));
await press('drop');
await type(say('buy', '사줘'));
await type(say('tesla', '테슬라'));
await type('15');
await type(say('cancel', '취소'));
await type(say('buy bnb at 800', '비앤비 800달러에 사줘'));
await type('abandon ability able about above absent absorb abstract absurd abuse access accident');
scene(say('Settings', '설정'));
await type(say('buy 150 tesla', '테슬라 150달러 사'));
await type(say('limits', '한도'));
await type(say('help', '도움말'));
