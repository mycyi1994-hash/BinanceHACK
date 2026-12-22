// Plays a whole conversation through the real bot engine in practice mode, without Telegram.
//   npm run preview:chat                 prints the conversation
//   npm run preview:chat -- --html FILE  also writes it as a page of three chat panels
// Prices are the made-up practice prices; no money and no network are involved.
import { writeFileSync } from 'node:fs';
import { Engine, type Reply } from '../src/bot/engine.js';
import { Sealer, Store } from '../src/bot/store.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { PRACTICE_PRICES, PracticePrices } from '../src/core/prices.js';

type Line = { who: 'me' | 'bot' | 'note'; text: string; buttons?: string[][]; pressed?: string };
const USER = 1;
const prices = new PracticePrices();
const engine = new Engine({ store: new Store(), sealer: new Sealer(), chain: chainOf(SNAPSHOT), prices, mode: 'practice' });

const scenes: Array<{ title: string; lines: Line[] }> = [];
let lines: Line[] = [];
let last: Reply[] = [];

const scene = (title: string) => scenes.push({ title, lines: (lines = []) });
const bot = (replies: Reply[]) => {
  last = replies;
  for (const r of replies) lines.push({ who: 'bot', text: r.text, buttons: r.buttons?.map((row) => row.map((b) => b.text)) });
};
const say = async (text: string) => {
  lines.push({ who: 'me', text });
  bot(text === '/start' ? await engine.onStart(USER) : await engine.onText(USER, text));
};
const press = async (label: string) => {
  const button = last.flatMap((r) => r.buttons ?? []).flat().find((b) => b.text.startsWith(label));
  if (!button?.data) throw new Error(`no button "${label}"`);
  [...lines].reverse().find((l) => l.who === 'bot' && l.buttons)!.pressed = button.text;
  bot(await engine.onButton(USER, button.data));
};

scene('① 시작하고 돈 넣기');
await say('/start');
await press('계좌 만들기');
await press('입금');
await press('연습용');

scene('② 사기, 그리고 내가 정한 한도');
await say('페페 30달러어치 사');
await press('승인');
await say('테슬라 150달러어치 사');
await say('잔고');

scene('③ 봇이 먼저 알려 주고, 내가 정한다');
prices.set('PEPE', PRACTICE_PRICES.PEPE * 0.88);
lines.push({ who: 'note', text: '몇 시간 뒤, 페페 가격이 12% 내렸다 (연습용으로 바꾼 값)' });
bot((await engine.checkStops()).map((a) => a.reply));
await press('전부 팔기');
await press('승인');

for (const s of scenes) {
  console.log(`\n=== ${s.title} ===`);
  for (const l of s.lines) {
    const tag = l.who === 'me' ? '나 ▸ ' : l.who === 'bot' ? '봇 ▸ ' : '   ※ ';
    console.log(`\n${tag}${l.text.split('\n').join('\n     ')}`);
    for (const row of l.buttons ?? []) console.log(`     ${row.map((b) => (b === l.pressed ? `[▶ ${b}]` : `[${b}]`)).join(' ')}`);
  }
}

const htmlAt = process.argv.indexOf('--html');
if (htmlAt > 0 && process.argv[htmlAt + 1]) {
  const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]!);
  const panel = (s: (typeof scenes)[number]) => `
    <section><h2>${esc(s.title)}</h2><div class="chat">${s.lines
      .map((l) =>
        l.who === 'note'
          ? `<div class="note">${esc(l.text)}</div>`
          : `<div class="${l.who}"><div class="bubble">${esc(l.text)}</div>${(l.buttons ?? [])
              .map((row) => `<div class="buttons">${row.map((b) => `<span class="${b === l.pressed ? 'pressed' : ''}">${esc(b)}</span>`).join('')}</div>`)
              .join('')}</div>`,
      )
      .join('')}</div></section>`;
  writeFileSync(
    process.argv[htmlAt + 1],
    `<!doctype html><html lang="ko"><meta charset="utf-8"><title>대화 미리보기</title><style>
    body{margin:0;padding:28px;background:#e9edf2;color:#111418;font:15px/1.5 -apple-system,"Apple SD Gothic Neo","Noto Sans KR","Noto Sans CJK KR",system-ui,sans-serif}
    header{margin-bottom:18px}h1{font-size:22px;margin:0 0 4px}header p{margin:0;color:#5b6572}
    main{display:flex;gap:22px;align-items:flex-start}section{flex:1;min-width:0}
    h2{font-size:16px;margin:0 0 10px}
    .chat{background:#fff;border-radius:18px;padding:14px;display:flex;flex-direction:column;gap:10px}
    .bubble{white-space:pre-wrap;padding:9px 12px;border-radius:14px;max-width:92%;width:fit-content;overflow-wrap:anywhere}
    .bot .bubble{background:#f1f3f5}.me{display:flex;justify-content:flex-end}.me .bubble{background:#1f7ae0;color:#fff}
    .buttons{display:flex;gap:6px;margin-top:6px;max-width:92%}
    .buttons span{flex:1;text-align:center;padding:7px 8px;border-radius:10px;background:#e4e9ef;font-weight:600;font-size:14px}
    .buttons span.pressed{background:#1f7ae0;color:#fff}
    .note{text-align:center;color:#5b6572;font-size:13px;padding:4px 0}
    </style><header><h1>대화 미리보기 (연습 모드)</h1><p>실제 봇 코드가 만든 메시지입니다. 텔레그램 화면이 아니라 미리보기이고, 가격은 지어낸 값이며 돈은 움직이지 않습니다. 파란 버튼은 누른 버튼입니다.</p></header>
    <main>${scenes.map(panel).join('')}</main></html>`,
  );
  console.log(`\nwrote ${process.argv[htmlAt + 1]}`);
}
