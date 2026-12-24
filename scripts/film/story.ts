// What happens in the film, scene by scene. A scene is cut into parts, so that several computers'
// worth of work can be done side by side: whoever films a later part plays the earlier ones first,
// without taking pictures.
import { spawn } from 'node:child_process';
import { renderSVG } from 'uqr';
import { HOME_PAGE } from '../../src/core/places.js';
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
  await line.end(0.4);

  await c.cue('anyone');
  line = c.say('anyone');
  await c.run(0.3);
  await c.type('#typed', EXAMPLE.short, 0.07);
  await line.to('What', 0.25);
  await c.cue('found');
  await c.run(0.2);
  await c.cue('hold');
  await line.to('paid', 0.35);
  await c.cue('paid');
  await line.to('winning', 0.3);
  await c.cue('winning');
  await line.end(0.4);

  await c.cue('copy');
  line = c.say('copy');
  await line.to('copy');
  await c.cue('copies');
  await line.end(0.6);
  await c.wipe('cream');
};

// ---------- 2. black glass goes over you ----------

const glass: Play = async (c) => {
  await c.cue('start');
  await c.run(0.55);
  let line = c.say('glass');
  await line.to('behind', 0.05);
  await c.cue('strike');
  await line.to('Everyone', 0.45);
  await c.film('toggle', '.papers', 'away');
  await c.run(0.35);
  await c.cue('everyone');
  await line.to('Not', 0.1);
  await c.cue('noone');
  await line.end(0.4);
  await c.cue('name');
  line = c.say('what');
  await line.end(0.55);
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
/** Opens the app in the phone at an address the bot gave, or at its front door. */
const visit = (c: Camera, ready: string, query = '') => c.load(`${c.stage.web}?${query}&visit=${++visits}${c.stage.signedIn(ID, 'en', '9.1', undefined, 'Mina')}`, ready);
/** The address behind a button of the bot that opens the app. */
const behind = (replies: Array<{ buttons?: Array<Array<{ webApp?: string }>> }>) => new URL(replies.flatMap((r) => r.buttons ?? []).flat().find((b) => b.webApp)!.webApp!).search.slice(1);

const WHOLE = [1.03, 195, 382, 1080, 405] as const;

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
  await c.run(0.5);
  const line = c.say('open');
  await line.to('one', 0.75);
  await c.tap('#open');
  await c.until('.stampmark');
  await line.to('key', 0.5);
  await c.look(1.5, 195, 250, 1080, 405, 0.8);
  await line.end(0.5);
};

const deposit: Play = async (c) => {
  await c.cue('deposit');
  await hear(c);
  await c.look(...WHOLE, 0.6);
  await c.slide(false);
  await c.run(0.45);
  await visit(c, '.qr', 'screen=deposit');
  // The address is an example, see ../walk/example.ts. The code beside it opens the web page.
  await c.film('html', '.qr', renderSVG(HOME_PAGE, { border: 0, ecc: 'M' }), true);
  await c.slide(true);
  await c.run(0.3);
  const line = c.say('deposit');
  await line.to('exchange');
  Object.assign(c.world.deposit, { token: 100n * 10n ** 18n, gas: 10n ** 15n });
  await c.skip(7);
  await c.until('#move');
  await line.to('This', 0.3);
  await c.look(1.5, 195, 330, 1080, 405, 0.8);
  await line.end(0.3);
  await c.look(...WHOLE, 0.5);
  await c.run(0.3);
  await c.tap('#move');
  await c.run(0.35);
};

const write: Play = async (c) => {
  await c.skip(20);
  await c.until('#tellme, #when');
  // The new screen is all there before it goes down.
  for (const ms of [0, 400]) await c.film('step', ms, ms);
  await c.stage.look(ID, c.world);
  await c.cue('write');
  await c.slide(false);
  await hear(c);
  await c.run(0.45);
  const line = c.say('write');
  await c.look(1.32, 195, 520, 1080, 460, 0.6);
  await c.type('#line', 'buy 10 usdt of pepe', 0.06);
  await c.film('write', '#line', '');
  await c.film('me', 'buy 10 usdt of pepe');
  await c.run(0.25);
  await c.film('typing', true);
  for (const thing of ['pepe', 'tesla', 'gold']) {
    await line.to(thing, 0.1);
    await c.cue(thing);
  }
  await line.end(0.1);
};

const approve: Play = async (c) => {
  await c.cue('approve');
  await c.skip(150);
  const replies = await c.stage.engine.onText(ID, 'buy 10 usdt of pepe');
  await c.film('typing', false);
  for (const r of replies) await c.film('bot', r);
  await c.run(0.25);
  const line = c.say('approve');
  await line.to('You', 0.75);
  await visit(c, '#approve:not([disabled])', behind(replies));
  await c.tap('.keys [data-app]', { inApp: false, then: () => c.slide(true) });
  await c.look(...WHOLE, 0.6);
  await line.to('and', 0.2);
  await c.film('scrollApp', '.paper', 330, 900);
  await c.look(1.5, 195, 440, 1080, 405, 0.8);
  await line.to('before', 0.1);
  await c.look(1.2, 195, 480, 1080, 480, 0.6);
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
  await line.end(0.5);
};

const flip: Play = async (c) => {
  await c.cue('flip');
  await hear(c);
  await c.look(...WHOLE, 0.6);
  await c.slide(false);
  await c.run(0.75);
  await visit(c, '[data-do=coin]');
  await c.slide(true);
  await c.run(0.3);
  const line = c.say('flip');
  await line.to('one', 0.6);
  await c.tap('#eyes [data-at="1"]', { stay: true });
  await c.film('on', 'night');
  await c.film('lift');
  await line.end(0.4);
};

const ordinary: Play = async (c) => {
  await c.until('.level');
  await c.cue('ordinary');
  await c.film('scrollApp', '#versus', 210, 700);
  await c.look(1.5, 195, 340, 1080, 405, 0.7);
  const line = c.say('ordinary');
  await line.to('ordinary', 0.1);
  await c.film('on', 'naked');
  await line.end(0.7);
};

const honest: Play = async (c) => {
  await c.cue('honest');
  const line = c.say('honest');
  await c.film('on', 'night');
  await c.film('scrollApp', '.level', 230, 900);
  await c.look(1.5, 195, 380, 1080, 405, 0.9);
  await line.end(0.65);
  await c.wipe('cream');
};

// ---------- 4. the crowd ----------

const crowd: Play = async (c) => {
  await c.cue('start');
  await c.run(0.5);
  let line = c.say('crowd');
  await line.to('bot', 0.2);
  await c.film('wait', 2, 700);
  await line.to('BNB', 0.4);
  await c.film('wait', 4, 700);
  await line.end(0.3);
  line = c.say('week');
  await line.to('week', 0.3);
  await c.film('wait', 6, 1000);
  await line.to('Which', 0.35);
  await c.cue('which');
  await c.film('toggle', '#crowd', 'others');
  await line.end(0.9);
  await c.wipe('mine');
};

// ---------- 5. it speaks first ----------

const watch: Play = async (c) => {
  await c.cue('start');
  await c.run(0.5);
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
  await line.end(1);
  await c.wipe('night');
};

// ---------- 6. it cannot pay ----------

/** Runs the command for real and hands back what it printed. */
async function proveServer(): Promise<string[]> {
  const run = spawn(process.execPath, ['--disable-warning=DEP0151', '--import', 'tsx', 'scripts/prove-server.ts'], { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] });
  let out = '';
  for await (const chunk of run.stdout) out += chunk;
  const lines = out.split('\n').map((l) => l.trimEnd());
  return lines.slice(0, lines.findIndex((l) => l.startsWith('What this does not show'))).filter(Boolean);
}
const shown = (l: string) =>
  /^\d\./.test(l) ? `<b>${l}</b>` : l.startsWith('   ok') ? `   <i>ok</i>${l.slice(5)}` : l.startsWith('The server can look') ? `<mark>${l}</mark>` : l;

const prove: Play = async (c) => {
  const output = await proveServer();
  await c.cue('start');
  await c.run(0.5);
  let line = c.say('cannot');
  await line.to('bot\'s', 0.2);
  await c.cue('server');
  await line.to('The', 0);
  await line.to('moves', 0.7);
  await c.cue('pays');
  await line.end(0.6);

  await c.cue('command');
  line = c.say('prove');
  await c.run(0.3);
  await c.type('#typed', 'npm run prove:server', 0.035);
  const rest = output.slice(0, -1);
  for (const l of rest) {
    await c.film('print', shown(l));
    await c.run(2.6 / rest.length);
  }
  await line.to('cannot', 0.1);
  await c.film('print', shown(output.at(-1)!));
  await line.end(0.8);
  await c.wipe('naked');
};

// ---------- 7. what it cannot hide ----------

const limits: Play = async (c) => {
  await c.cue('start');
  await c.run(0.45);
  const line = c.say('limits');
  await line.to('in', 0.6);
  await c.cue('in');
  await line.to('out', 0.6);
  await c.cue('out');
  await line.to('crowd', 0.4);
  await c.cue('small');
  await line.end(0.7);
  await c.wipe('end');
};

// ---------- 8. the end ----------

const end: Play = async (c) => {
  await c.film('html', '#qr', renderSVG(HOME_PAGE, { border: 0, ecc: 'M' }));
  await c.cue('start');
  await c.run(0.5);
  let line = c.say('try');
  await line.to('Or', 0.2);
  await c.cue('yours');
  await line.end(0.8);
  await c.cue('look');
  await c.run(0.25);
  line = c.say('look');
  await line.to('The', 0.15);
  await c.cue('there');
  await line.to('Who', 0.15);
  await c.cue('not');
  await line.end(2.4);
};

export const STORY: Array<{ scene: string; parts: Record<string, Play> }> = [
  { scene: 'record', parts: { record } },
  { scene: 'glass', parts: { glass } },
  { scene: 'phone', parts: { open, deposit, write, approve, proof, done, flip, ordinary, honest } },
  { scene: 'crowd', parts: { crowd } },
  { scene: 'watch', parts: { watch } },
  { scene: 'prove', parts: { prove } },
  { scene: 'limits', parts: { limits } },
  { scene: 'end', parts: { end } },
];
export const PARTS = STORY.flatMap((s) => Object.keys(s.parts));
