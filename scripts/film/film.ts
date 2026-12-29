// Makes the film about AnomaEASY from the real app, the real bot code and the web page's drawings.
//     npm run film                       all of it, about six minutes: film/AnomaEASY.mp4
//     npm run film -- approve proof      only these parts again, then joined with the others
//     npm run film -- --join             no filming: joins the parts there are, say with another voice
//     npm run film -- --draft            two pictures a second into film/draft, to look at the scenes quickly
// The copies made of it (for the web page, for X, the subtitles) are in versions.ts.
// The voice comes first, see speak.py. Needs Playwright with Chromium, and ffmpeg.
//
// Real in it: every screen of the app, every message of the bot, what `npm run prove:server` prints.
// Not real: the money, AnomaPay's servers and the prices, see scripts/walk/stage.ts.
import { execFileSync, spawn } from 'node:child_process';
import { once } from 'node:events';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { COUNTED } from '../walk/counted.js';
import { ROOT, newWorld, openStage } from '../walk/stage.js';
import { Camera, DIR, LINES, type Part, PARTS as PLACE, TIMES, stopTheClocks } from './camera.js';
import { PARTS, STORY } from './story.js';
import { type Said, forThePage, square, subtitles } from './versions.js';

const args = process.argv.slice(2);
const draft = args.includes('--draft');
const only = args.filter((a) => PARTS.includes(a));
const unknown = args.filter((a) => !a.startsWith('--') && !PARTS.includes(a));
if (unknown.length) {
  console.error(`There is no part called ${unknown.join(', ')}. The parts are: ${PARTS.join(', ')}`);
  process.exit(2);
}

/** The time in the story when the film begins, in Seoul. It ends more than a month later: so long it takes until ten others have put in as much. */
const START = Date.parse('2026-11-24T18:36:00+09:00');
/** Until then hardly anybody has put in as much, as on the real chain. See `others` in story.ts. */
COUNTED.pace = 0.05;

/** The page is 1440 points wide and the film 2560 pixels, so that small letters stay sharp. */
const SCALE = draft ? 1 : 16 / 9;

/** Every stage of drawing is over before a picture counts as drawn, and nothing is drawn on the side. */
const STILL = ['--run-all-compositor-stages-before-draw', '--disable-threaded-animation', '--disable-threaded-scrolling', '--disable-checker-imaging', '--disable-image-animation-resync', '--disable-new-content-rendering-timeout'];

// ---------- one worker: films the parts it was given ----------

async function work(number: number): Promise<void> {
  // The fee is about as large as in practice, see PRACTICE_FEE.
  const world = newWorld({ holds: [], outcome: 'completed', expiryIn: 90, fee: 0.03 });
  let camera: Camera | undefined;
  const now = () => camera?.story ?? START;
  world.now = now;
  const page = `<!doctype html><html lang="en"><head><meta charset="utf-8"></head><body><script type="module" src="/@fs${ROOT}/scripts/film/page.ts"></script></body></html>`;
  const stage = await openStage(
    { web: 5220 + number, api: 8820 + number },
    {
      now,
      browser: STILL,
      // The bot is not set up to pay the first network fee for anybody.
      helper: false,
      vite: {
        // Each worker has its own, so that they do not get in each other's way.
        cacheDir: `${ROOT}/node_modules/.vite-film-${number}`,
        plugins: [
          {
            name: 'film-page',
            // The app refuses to run inside another page, see `framed` in welcome.ts. Here the other page is the film.
            transform(code: string, id: string) {
              if (!id.endsWith('/miniapp/src/main.ts')) return undefined;
              const open = code.replace('window.top !== window.self', 'false');
              if (open === code) throw new Error('main.ts no longer asks whether it is inside another page in the words that are looked for here');
              return open;
            },
            configureServer(server: any) {
              server.middlewares.use(async (req: any, res: any, next: any) => {
                if (req.url !== '/film.html') return next();
                res.setHeader('content-type', 'text/html; charset=utf-8');
                res.end(await server.transformIndexHtml(req.url, page));
              });
            },
          },
        ],
      },
    },
  );
  const p = await stage.phone(world, { lang: 'en', width: 1440, height: 810, scale: SCALE });
  // tsx names functions with a helper that is not there in the window.
  await p.context().addInitScript('window.__name = (f) => f');
  await p.context().addInitScript(stopTheClocks, START);
  await p.goto(`${stage.web}film.html`);
  for (let i = 0; i < 400 && !(await p.evaluate(() => 'film' in window)); i++) await new Promise((r) => setTimeout(r, 50));
  await p.evaluate(async () => void (await Promise.all(['"Nata Sans"', '"Wanted Few"'].flatMap((name) => [500, 600, 700, 800, 900].map((w) => document.fonts.load(`${w} 20px ${name}`, 'a→'))).concat(document.fonts.load('20px "Coin Faces"', '🐸')))));

  camera = new Camera(p, stage, world, START, { fps: draft ? 2 : 30, scale: SCALE, only: new Set(only) });
  for (const { scene, parts } of STORY) {
    const wanted = Object.keys(parts).filter((name) => only.includes(name));
    if (!wanted.length) continue;
    await camera.film('open', scene);
    for (const [name, play] of Object.entries(parts)) {
      await camera.begin(name);
      await play(camera);
      await camera.end();
      if (name === wanted.at(-1)) break;
    }
  }
  if (world.errors.length) console.log('errors in the window:', world.errors);
  await stage.close();
  process.exit(world.errors.length ? 1 : 0);
}

// ---------- all of them: side by side, then joined ----------

/** Who films what. Each list takes about as long as the others. */
const SHARES = [['record', 'glass', 'crowd', 'limits'], ['open', 'deposit', 'write', 'warn', 'wait'], ['approve', 'proof', 'done', 'flip', 'ordinary'], ['watch', 'prove', 'end']];
if (SHARES.flat().sort().join() !== [...PARTS].sort().join()) throw new Error('A part of the story is filmed by nobody, or twice: see SHARES');

async function film(): Promise<void> {
  if (!args.includes('--join')) await shootAll();
  if (draft) return;
  const said = join();
  subtitles(said);
  forThePage();
  await square(said);
}

async function shootAll(): Promise<void> {
  const shares = SHARES.map((s) => s.filter((part) => !only.length || only.includes(part))).filter((s) => s.length);
  const codes = await Promise.all(
    shares.map(async (parts, i) => {
      const run = spawn(process.execPath, ['--import', 'tsx', fileURLToPath(import.meta.url), `--worker=${i}`, ...parts, ...(draft ? ['--draft'] : [])], { stdio: 'inherit', env: { ...process.env, SIGN_IN: 'browser' } });
      return (await once(run, 'close'))[0] as number;
    }),
  );
  if (codes.some(Boolean)) process.exit(1);
}

/** Puts the parts one after the other and lays the voice under them. Hands back what is said when. */
function join(): Said[] {
  const parts = PARTS.map((name) => ({ name, ...(JSON.parse(readFileSync(`${PLACE}/${name}.json`, 'utf8')) as Part) }));
  let at = 0;
  const said: Said[] = parts.flatMap((p) => {
    const from = at;
    at += p.frames / p.fps;
    return p.said.map((s) => ({ ...LINES.find((l) => l.id === s.id)!, at: from + s.at, until: from + s.at + TIMES[s.id].seconds }));
  });
  writeFileSync(`${DIR}/parts.txt`, parts.map((p) => `file 'parts/${p.name}.mp4'`).join('\n'));
  const voices = said.map((s, i) => `[${i + 1}:a]aresample=48000,adelay=${Math.round(s.at * 1000)}:all=1[v${i}]`).join(';');
  execFileSync('ffmpeg', [
    '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', `${DIR}/parts.txt`, ...said.flatMap((s) => ['-i', `${DIR}/voice/${s.id}.wav`]),
    '-filter_complex', `${voices};${said.map((_, i) => `[v${i}]`).join('')}amix=inputs=${said.length}:normalize=0,apad,atrim=0:${at.toFixed(3)},loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000[a]`,
    '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ac', '2', '-movflags', '+faststart', `${DIR}/AnomaEASY.mp4`,
  ], { stdio: 'inherit' });
  console.log(`film/AnomaEASY.mp4, ${Math.floor(at / 60)}:${String(Math.floor(at % 60)).padStart(2, '0')}`);
  return said;
}

const worker = args.find((a) => a.startsWith('--worker='));
await (worker ? work(Number(worker.slice(9))) : film());
