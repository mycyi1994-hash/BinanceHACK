// What is made out of the finished film: subtitles, a smaller copy for the web page, and square
// copies for X. Films start there without a sound, so the words stand under the picture.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { ROOT, openBrowser } from '../walk/stage.js';
import { DIR, type Line, TIMES } from './camera.js';

/** A line of the voice, and when it is heard in the finished film. */
export interface Said extends Line {
  at: number;
  until: number;
}
type Lang = 'en' | 'ko';

const FILM = `${DIR}/AnomaEASY.mp4`;
/** What the web page shows. It is served with the page, so it belongs to the repository. */
const PAGE = `${ROOT}/docs/film`;
const LANGS: Lang[] = ['en', 'ko'];
/** So many letters fit into two rows. */
const MOST = { en: 62, ko: 34 };

// ---------- subtitles ----------

/** Cuts a line where one takes a breath: after a sentence, and at the comma nearest to the middle. */
function pieces(line: string, most: number): string[] {
  const halve = (s: string): string[] => {
    const breaths = [...s.matchAll(/[,:] /g)].map((m) => m.index + 1);
    if (s.length <= most || !breaths.length) return [s];
    const middle = breaths.reduce((a, b) => (Math.abs(b - s.length / 2) < Math.abs(a - s.length / 2) ? b : a));
    return [...halve(s.slice(0, middle)), ...halve(s.slice(middle + 1))];
  };
  const out: string[] = [];
  for (const s of line.split(/(?<=[.?!]) /).flatMap(halve)) {
    // A very short one stands together with what comes next.
    if (out.length && out.at(-1)!.length < most * 0.42 && out.at(-1)!.length + s.length < most) out.push(`${out.pop()} ${s}`);
    else out.push(s);
  }
  return out;
}

export interface Caption {
  from: number;
  to: number;
  text: string;
}
/** English follows the words that are heard. Korean gets its share of the time by length. */
function captions(said: Said[], lang: Lang): Caption[] {
  const all = said.flatMap((s) => {
    const line = lang === 'en' ? s.say : s.ko;
    let gone = 0;
    return pieces(line, MOST[lang]).map((text) => {
      const words = line.slice(0, gone).split(' ').length - 1;
      const at = lang === 'en' ? TIMES[s.id].words[words] : (gone / line.length) * TIMES[s.id].seconds;
      gone += text.length + 1;
      return { from: s.at + at, to: s.until + 0.3, text };
    });
  });
  return all.map((c, i) => ({ ...c, to: Math.min(c.to, all[i + 1]?.from ?? c.to) }));
}

const clock = (s: number, comma: string) => {
  const ms = Math.round(s * 1000);
  const two = (n: number, width = 2) => String(Math.floor(n)).padStart(width, '0');
  return `${two(ms / 3_600_000)}:${two((ms / 60_000) % 60)}:${two((ms / 1000) % 60)}${comma}${two(ms % 1000, 3)}`;
};
export function subtitles(said: Said[]): void {
  mkdirSync(PAGE, { recursive: true });
  for (const lang of LANGS) {
    const list = captions(said, lang);
    writeFileSync(`${DIR}/AnomaEASY.${lang}.srt`, list.map((c, i) => `${i + 1}\n${clock(c.from, ',')} --> ${clock(c.to, ',')}\n${c.text}\n`).join('\n'));
    writeFileSync(`${PAGE}/${lang}.vtt`, `WEBVTT\n\n${list.map((c) => `${clock(c.from, '.')} --> ${clock(c.to, '.')}\n${c.text}\n`).join('\n')}`);
  }
}

// ---------- for the web page ----------

const X264 = ['-c:v', 'libx264', '-preset', 'slow', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv', '-pix_fmt', 'yuv420p', '-movflags', '+faststart'];
const ffmpeg = (...args: string[]) => void execFileSync('ffmpeg', ['-y', '-v', 'error', ...args], { stdio: 'inherit' });

export function forThePage(said: Said[]): void {
  ffmpeg('-i', FILM, '-vf', 'scale=1920:1080:flags=lanczos', ...X264, '-crf', '26', '-c:a', 'aac', '-b:a', '96k', `${PAGE}/AnomaEASY.mp4`);
  // The moment when the name stands next to what it does. WebP counts its colours in another way than
  // a film does, so it is made from the finished picture.
  ffmpeg('-ss', String(said.find((s) => s.id === 'what')!.at + 3), '-i', FILM, '-frames:v', '1', '-vf', 'scale=1280:720:flags=lanczos', `${DIR}/thumbnail.png`);
  ffmpeg('-i', `${DIR}/thumbnail.png`, '-quality', '86', `${PAGE}/poster.webp`);
}

// ---------- for X ----------

const HEAD = 118;
const PICTURE = 608;
const WHAT = { en: 'Private trading in Telegram', ko: '누군지 드러나지 않는 거래 봇' };

export async function square(said: Said[]): Promise<void> {
  const font = readFileSync(`${ROOT}/miniapp/src/fonts/wanted-sans.woff2`).toString('base64');
  const browser = await openBrowser();
  const page = await browser.window({ width: 1080, height: 1080, lang: 'en' });
  for (const lang of LANGS) {
    const work = `${DIR}/square-${lang}`;
    rmSync(work, { recursive: true, force: true });
    mkdirSync(work);
    await page.setContent(`<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>
      @font-face { font-family: W; src: url(data:font/woff2;base64,${font}); font-weight: 400 700; }
      * { margin: 0; box-sizing: border-box; }
      body { width: 1080px; height: 1080px; background: #131417; color: #f4f4f1; font-family: W; word-break: keep-all; }
      header { height: ${HEAD}px; padding: 0 60px; display: flex; align-items: center; gap: 13px; font-size: 31px; letter-spacing: -.03em; font-weight: 700; }
      header span { margin-left: auto; font-size: 25px; letter-spacing: -.015em; font-weight: 500; color: #a3a7ae; }
      p { position: absolute; left: 0; top: ${HEAD + PICTURE}px; width: 1080px; height: ${1080 - HEAD - PICTURE}px; padding: 54px 60px 0; font-size: 60px; line-height: 1.17; letter-spacing: -.035em; font-weight: 650; text-wrap: balance; }
    </style><header><svg viewBox="0 0 64 64" width="44" height="44"><path d="M12 6h40a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H30L16 60V50h-4a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z" fill="#ffe11c"/><path d="M15 22l34-1 .4 13.4L15.4 35.4z" fill="#131417"/></svg>AnomaEASY<span>${WHAT[lang]}</span></header><p></p>`);
    await page.evaluate(() => Promise.all([500, 650, 700].map((w) => document.fonts.load(`${w} 40px W`, 'a가'))));
    await page.screenshot({ path: `${work}/back.png` });

    // One picture after the other, each for as long as it is to be seen.
    const list: string[] = [];
    let at = 0;
    const show = async (text: string, until: number) => {
      if (until - at < 0.02) return;
      const name = `${String(list.length).padStart(3, '0')}.png`;
      await page.evaluate((t: string) => void (document.querySelector('p')!.textContent = t), text);
      await page.locator('p').screenshot({ path: `${work}/${name}` });
      list.push(`file '${name}'\nduration ${(until - at).toFixed(3)}`);
      at = until;
    };
    const all = captions(said, lang);
    for (const [i, c] of all.entries()) {
      const next = all[i + 1]?.from ?? c.to + 5;
      await show('', c.from);
      // A short gap would only flicker.
      await show(c.text, next - c.to < 0.9 ? next : c.to);
    }
    // Longer than the film, which decides when it is over.
    await show('', at + 5);
    list.push(list.at(-1)!.split('\n')[0]);
    writeFileSync(`${work}/list.txt`, `${list.join('\n')}\n`);
    const drawn = 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p';
    ffmpeg(
      '-loop', '1', '-framerate', '30', '-i', `${work}/back.png`, '-i', FILM, '-f', 'concat', '-i', `${work}/list.txt`,
      '-filter_complex', `[0:v]${drawn}[back];[1:v]scale=1080:${PICTURE}:flags=lanczos,setsar=1[film];[2:v]${drawn}[words];[back][film]overlay=0:${HEAD}:shortest=1[a];[a][words]overlay=0:${HEAD + PICTURE}:shortest=1[v]`,
      '-map', '[v]', '-map', '1:a', '-r', '30', ...X264, '-crf', '18', '-c:a', 'copy', `${DIR}/AnomaEASY.square.${lang}.mp4`,
    );
    rmSync(work, { recursive: true, force: true });
  }
  await browser.close();
}
