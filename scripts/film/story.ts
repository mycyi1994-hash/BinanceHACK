// What happens in the film, scene by scene. A scene is cut into parts, so that several computers'
// worth of work can be done side by side: whoever films a later part plays the earlier ones first,
// without taking pictures.
import { spawn } from 'node:child_process';
import { encodeQR } from 'qr';
import type { Reply } from '../../src/bot/reply';
import { tailOf } from '../../src/core/format.js';
import { HOME_PAGE } from '../../src/core/places.js';
import { COUNTED } from '../walk/counted.js';
import { EXAMPLE } from '../walk/example.js';
import { ROOT } from '../walk/stage.js';
import type { Camera } from './camera.js';

const ID = 7;
type Play = (c: Camera) => Promise<void>;

// ---------- 1. an ordinary bot ----------

const record: Play = async (c) => {
  // The very first picture already says what this is about.
  await c.cue('start');
  for (const ms of [0, 1500]) await c.film('step', ms, 0);
  await c.cue('asked');
  await c.run(0.55);
  let line = c.say('record');
  await line.to('Telegram');
  await c.cue('bought');
  await line.to('trade', 0.1);
  await c.cue('public');
  await line.to('your', 0.1);
  await c.film('toggle', '#who', 'lit');
  await line.end(0.25);

  await c.cue('anyone');
  line = c.say('anyone');
  await c.run(0.3);
  await c.type('#typed', EXAMPLE.short, 0.07);
  await line.to('and', 0.2);
  await c.cue('found');
  await line.to('all', 0.3);
  for (const row of ['hold', 'paid', 'winning']) {
    await c.cue(row);
    await c.run(0.3);
  }
  await line.end(0.35);

  await c.cue('copy');
  line = c.say('copy');
  await line.to('copy');
  await c.cue('copies');
  await line.end(0.4);
  await c.wipe('cream');
};

// ---------- 2. black glass goes over you ----------

const glass: Play = async (c) => {
  await c.cue('start');
  await c.run(0.45);
  let line = c.say('glass');
  await line.to('black', 0.05);
  await c.cue('strike');
  await line.to('Everyone', 0.45);
  await c.film('toggle', '.papers', 'away');
  await c.run(0.35);
  await c.cue('everyone');
  await line.to('Not', 0.1);
  await c.cue('noone');
  await line.end(0.3);
  await c.cue('name');
  line = c.say('what');
  await line.to('tells', 0.35);
  await c.cue('tells');
  await line.end(0.45);
  await c.wipe('mine');
};

// ---------- 3. the phone ----------

/** The chat gets whatever the bot has said since. */
let told = 0;
async function hear(c: Camera): Promise<void> {
  for (const { reply } of c.stage.sent.slice(told)) await c.film('bot', reply);
  told = c.stage.sent.length;
}
let visits = 0;
/** Opens the app in the phone's browser, at an address the bot gave or at its front door. Telegram has added who that is. */
const visit = (c: Camera, ready: string, query = '') => c.load(`${c.stage.web}?${query}${query && '&'}${c.stage.loggedIn(ID, 'Mina')}#${++visits}`, ready);
/** The address behind a button of the bot that opens the app. */
const behind = (replies: Reply[]) => new URL(replies.flatMap((r) => r.buttons ?? []).flat().find((b) => b.webApp)!.webApp!).search.slice(1);

const WHOLE = [1.03, 195, 382, 1080, 405] as const;

/** What is ordered, twice: minutes after the deposit, and once ten others have put in as much. */
const ORDER = 'buy $10 PEPE';
const DAY = 86_400;
/** The bot has counted the others anew, as its server does every ten minutes. Now it may have something to say. */
async function counted(c: Camera) {
  const words = c.stage.engine.moments();
  if (words.length) await c.film('answered');
  for (const { reply, told: said } of words) {
    await c.film('bot', reply);
    said();
  }
  return words.map((w) => w.reply);
}
/** A finger presses a button of the bot, and the bot answers. */
async function press(c: Camera, button: string): Promise<void> {
  const does = await c.film('does', button);
  await c.tap(button, {
    inApp: false,
    then: async () => {
      for (const r of await c.stage.engine.onButton(ID, does)) await c.film('bot', r);
    },
  });
}
/** The order goes into the chat, and the bot starts to write. */
async function order(c: Camera, each: number): Promise<void> {
  await c.type('#line', ORDER, each);
  await c.film('write', '#line', '');
  await c.film('me', ORDER);
  await c.run(0.2);
  await c.film('typing', true);
}
async function answer(c: Camera) {
  const replies = await c.stage.engine.onText(ID, ORDER);
  await c.film('typing', false);
  for (const r of replies) await c.film('bot', r);
  return replies;
}

const open: Play = async (c) => {
  const { engine } = c.stage;
  engine.see(ID, 'en');
  engine.setZone(ID, 'Asia/Seoul');
  await c.film('look', 1.03, 195, 382, 1080, 1300, 0);
  for (const r of await engine.onStart(ID)) await c.film('bot', r);
  await visit(c, '#open', 'screen=create');
  await c.slide(true);
  await c.run(0.03);
  await c.look(...WHOLE, 0.7);
  await c.cue('open');
  await c.run(0.3);
  const line = c.say('open');
  await line.to('one', 0.75);
  await c.tap('#open', {
    then: async () => {
      await c.film('click', '#open', true);
      // The bot writes four digits into the chat, and whoever has the phone types them. This is left out, and the small print says so.
      const digits = () => /<code>(\d{4})<\/code>/.exec(c.stage.sent.at(-1)?.text ?? '')?.[1];
      await c.until('#digits');
      while (!digits()) await c.skip(0.1);
      await c.film('enter', '#digits', digits()!);
      await c.until('.stampmark');
    },
  });
  await line.to('key', 0.5);
  await c.look(1.5, 195, 250, 1080, 405, 0.8);
  await line.end(0.35);
};

const deposit: Play = async (c) => {
  await c.cue('deposit');
  await hear(c);
  await c.look(...WHOLE, 0.6);
  await c.slide(false);
  await c.run(0.4);
  // The 24 words are written down before that. This is left out, and the small print says so.
  await c.film('keep', 'words-checked-v1', tailOf(c.stage.store.user(ID).account!.payAddress));
  await visit(c, '.qr', 'screen=deposit');
  // The address is an example, see ../walk/example.ts. The code beside it opens the web page.
  await c.film('html', '.qr', encodeQR(HOME_PAGE, 'svg', { border: 4, ecc: 'medium' }), true);
  await c.slide(true);
  await c.run(0.3);
  const line = c.say('deposit');
  Object.assign(c.world.deposit, { token: 100n * 10n ** 18n, gas: 10n ** 15n });
  await line.to('USDT', -0.5);
  await c.skip(7);
  await c.until('#move');
  await line.to('This', 0.3);
  await c.look(1.5, 195, 330, 1080, 405, 0.7);
  await line.end(0.2);
  // It takes about a minute, and the film shows how that begins.
  c.world.stages = Array(500).fill('proofGeneration');
  await c.tap('#move');
  await c.run(0.3);
};

const write: Play = async (c) => {
  // The app says that it takes about a minute, and the receipt will name the time it took.
  await c.skip(50);
  c.world.stages = [];
  await c.skip(20);
  await c.until('#tellme, #when');
  // The new screen is all there before it goes down.
  for (const ms of [0, 400]) await c.film('step', ms, ms);
  await c.stage.look(ID, c.world);
  await c.cue('write');
  await c.look(...WHOLE, 0.5);
  await c.slide(false);
  await hear(c);
  await c.run(0.35);
  const line = c.say('write');
  await c.look(1.32, 195, 520, 1080, 460, 0.6);
  await order(c, 0.07);
  for (const thing of ['pepe', 'tesla', 'gold']) {
    await line.to(thing, 0.1);
    await c.cue(thing);
  }
  await line.end(0.1);
};

const warn: Play = async (c) => {
  await c.cue('warn');
  await c.skip(150);
  await answer(c);
  await c.run(0.25);
  const line = c.say('warn');
  await c.look(1.5, 195, 500, 1080, 405, 0.8);
  await line.to('match', 0.15);
  await c.film('mark', 'link', 'bad');
  await line.end(0.25);
};

const wait: Play = async (c) => {
  await c.cue('wait');
  const line = c.say('wait');
  await line.to('tell', 0.35);
  await press(c, '.keys [data-does^="wait:"]');
  await line.end(0.65);
};

/**
 * Others put money in, about three times as often as on BNB Chain in December 2026. So ten of them take a bit more
 * than a month, as the bot has said. After three of them it says that it is better already, and is asked to go on
 * until there are ten. That is left out, and the small print says so.
 */
async function others(c: Camera): Promise<void> {
  const { engine } = c.stage;
  COUNTED.pace = 5 / 7;
  for (const days of [14, 4.2]) {
    await c.leap(days * DAY);
    await c.stage.look(ID, c.world);
    for (const { told: said } of engine.moments()) said();
  }
  await engine.onButton(ID, 'wait:on');
  await c.leap(11.2 * DAY);
  if (engine.moments().length) throw new Error('The bot has already said that there are ten');
  await c.leap(3.85 * DAY);
}

const approve: Play = async (c) => {
  await others(c);
  await c.cue('approve');
  await c.film('day', 'Ten others later');
  const replies = await counted(c);
  await c.run(0.2);
  const line = c.say('approve');
  await line.to('any', 0.2);
  await c.film('mark', 'hidden', 'good');
  await line.to('You', 0.75);
  await visit(c, '#approve:not([disabled])', behind(replies));
  await c.cue('yes');
  await c.tap('.keys [data-app]', { inApp: false, then: () => c.slide(true) });
  await c.look(...WHOLE, 0.6);
  await line.to('and', 0.2);
  await c.look(1.5, 195, 372, 1080, 405, 0.8);
  await line.to('before', 0.1);
  await c.look(1.2, 195, 460, 1080, 460, 0.6);
  await line.end(0.1);
  c.world.outcome = 'pending';
  c.world.stages = Array(2).fill('validating').concat(Array(200).fill('proofGeneration'));
  await c.tap('#approve');
  // The next part may be filmed by another worker, so both have to be on the new screen here.
  await c.until('#fill');
  await c.run(0.3);
};

const proof: Play = async (c) => {
  await c.cue('proof');
  await c.look(...WHOLE, 0.6);
  await c.run(0.3);
  await c.cue('fast');
  c.speed = 8;
  const line = c.say('proof');
  // The glass closes over the address while this is said.
  await c.look(1.4, 195, 330, 1080, 405, 0.9);
  await line.end(-0.5);
  c.world.stages = Array(200).fill('broadcast');
  await c.run(0.9);
  c.speed = 1;
};

const done: Play = async (c) => {
  c.world.stages = [];
  c.world.outcome = 'completed';
  await c.until('.gotten');
  // The cut is on the way from one screen to the next, not on the empty moment between them.
  for (const ms of [0, 70]) await c.film('step', ms, ms);
  await c.cue('done');
  await c.run(0.35);
  const line = c.say('done');
  await line.to('this', 0.3);
  await c.look(1.5, 195, 420, 1080, 420, 0.8);
  await line.end(0.4);
};

const flip: Play = async (c) => {
  await c.cue('flip');
  await hear(c);
  await c.look(...WHOLE, 0.6);
  await c.slide(false);
  await c.run(0.55);
  await visit(c, '[data-do=coin]');
  await c.slide(true);
  await c.run(0.3);
  const line = c.say('flip');
  await line.to('one', 0.6);
  await c.tap('#eyes [data-at="1"]', { stay: true });
  await c.film('on', 'night');
  await c.film('lift');
  await line.end(0.45);
};

const ordinary: Play = async (c) => {
  await c.until('[data-do=answer]');
  await c.cue('ordinary');
  await c.look(1.4, 195, 330, 1080, 405, 0.7);
  const line = c.say('ordinary');
  await line.to('ordinary', 0.45);
  await c.tap('#versus .naked .apart', { stay: true });
  await c.film('on', 'naked');
  await c.film('lift');
  await line.end(0.65);
  await c.wipe('cream');
};

// ---------- 4. the crowd ----------

const crowd: Play = async (c) => {
  await c.cue('start');
  await c.run(0.35);
  let line = c.say('crowd');
  await line.to('bot', 0.2);
  await c.film('come', 2, 700);
  await line.to('BNB', 0.4);
  await c.film('come', 4, 700);
  await line.end(0.3);
  line = c.say('once');
  await line.to('Or', 0.2);
  await c.film('come', 6, 1000);
  await line.to('Which', 0.35);
  await c.cue('which');
  await c.film('toggle', '#crowd', 'others');
  await line.end(0.65);
  await c.wipe('mine');
};

// ---------- 5. it speaks first ----------

const watch: Play = async (c) => {
  await c.cue('start');
  await c.run(0.4);
  const line = c.say('watch');
  await line.to('This', 0.3);
  await c.cue('phone');
  await line.to('speaks', 0.3);
  await c.cue('speaks');
  await c.cue('fall');
  await line.to('never', 0.4);
  await c.cue('alone');
  await c.tap('#woke .veil', { inApp: false, stay: true, then: () => c.film('reveal', '#woke') });
  await c.film('lift');
  await line.end(0.6);
  await c.wipe('night');
};

// ---------- 6. it cannot pay ----------

/** Of what it prints, these can be read in the time there is. The small print says that there is more. */
const READ = [/^\d\./, /does not find the key that signs/, /Signed with each of the/, /^The server can look/];
/** Runs the command for real and hands back what it printed. */
async function proveServer(): Promise<string[]> {
  const run = spawn(process.execPath, ['--disable-warning=DEP0151', '--import', 'tsx', 'scripts/prove-server.ts'], { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] });
  let out = '';
  for await (const chunk of run.stdout) out += chunk;
  const lines = out.split('\n').map((l) => l.trimEnd());
  const shown = READ.flatMap((what) => lines.filter((l) => what.test(l))).sort((a, b) => lines.indexOf(a) - lines.indexOf(b));
  if (shown.length !== 7) throw new Error(`prove:server prints something else now:\n${out}`);
  return shown;
}
const shown = (l: string) =>
  /^\d\./.test(l) ? `<b>${l}</b>` : l.startsWith('   ok') ? `   <i>ok</i>${l.slice(5)}` : l.startsWith('The server can look') ? `<mark>${l}</mark>` : l;

const prove: Play = async (c) => {
  const output = await proveServer();
  await c.cue('start');
  await c.run(0.4);
  let line = c.say('cannot');
  await line.to('bot\'s', 0.2);
  await c.cue('server');
  await line.to('The', 0);
  await line.to('moves', 0.7);
  await c.cue('pays');
  await line.end(0.45);

  await c.cue('command');
  line = c.say('prove');
  await c.run(0.3);
  await c.type('#typed', 'npm run prove:server', 0.035);
  const rest = output.slice(0, -1);
  for (const l of rest) {
    await c.film('print', shown(l));
    await c.run(2.8 / rest.length);
  }
  await line.to('cannot', 0.1);
  await c.film('print', shown(output.at(-1)!));
  await line.end(0.45);
  await c.wipe('naked');
};

// ---------- 7. what it cannot hide ----------

const limits: Play = async (c) => {
  await c.cue('start');
  await c.run(0.4);
  const line = c.say('limits');
  await line.to('in', 0.6);
  await c.cue('in');
  await line.to('out', 0.6);
  await c.cue('out');
  await line.to('crowd', 0.4);
  await c.cue('small');
  await line.end(0.45);
  await c.wipe('end');
};

// ---------- 8. the end ----------

const end: Play = async (c) => {
  await c.film('html', '#qr', encodeQR(HOME_PAGE, 'svg', { border: 4, ecc: 'medium' }));
  await c.cue('start');
  await c.run(0.4);
  let line = c.say('try');
  await line.end(0.6);
  await c.cue('look');
  await c.run(0.25);
  line = c.say('look');
  await line.to('The', 0.15);
  await c.cue('there');
  await line.to('Who', 0.15);
  await c.cue('not');
  await line.end(1.7);
};

export const STORY: Array<{ scene: string; parts: Record<string, Play> }> = [
  { scene: 'record', parts: { record } },
  { scene: 'glass', parts: { glass } },
  { scene: 'phone', parts: { open, deposit, write, warn, wait, approve, proof, done, flip, ordinary } },
  { scene: 'crowd', parts: { crowd } },
  { scene: 'watch', parts: { watch } },
  { scene: 'prove', parts: { prove } },
  { scene: 'limits', parts: { limits } },
  { scene: 'end', parts: { end } },
];
export const PARTS = STORY.flatMap((s) => Object.keys(s.parts));
