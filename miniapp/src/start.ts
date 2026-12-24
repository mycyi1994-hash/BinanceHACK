// The first thing that runs, and small on purpose: it loads the rest, and it is still there to
// say something when that does not work. A picture that stays for ever tells nobody what to do.
import toolkit from '@anomaorg/arm-bindings/generated/web/wasm-bindgen/index_bg.wasm?url';
import { langOf } from '../../src/core/lang';
import { checkClock } from './clock';
import faces from './fonts/coin-faces.woff2?url';
import latin from './fonts/nata-sans.woff2?url';
import few from './fonts/wanted-few.woff2?url';
import korean from './fonts/wanted-sans.woff2?url';
import { LANG_KEY, SEED_KEY, memory } from './memory';
import { byTelegram, loadTelegram } from './opened';

// What the app will wait for before its first screen is asked for at once, while the app is still
// on its way: the time, its letters, and for whoever has an account the toolkit that opens it.
void checkClock();
const early = (href: string, as: string, type: string) => document.head.append(Object.assign(document.createElement('link'), { rel: 'preload', href, as, type, crossOrigin: '' }));
for (const letters of [latin, langOf(memory.get(LANG_KEY) ?? navigator.language) === 'ko' ? korean : few, faces]) early(letters, 'font', 'font/woff2');
if (byTelegram || memory.get(SEED_KEY) !== null) early(toolkit, 'fetch', 'application/wasm');

try {
  // Before the app: its files look at once whether Telegram is there.
  await loadTelegram();
  await import('./main');
} catch (e) {
  console.error(e);
  const splash = document.querySelector('.splash');
  const button = document.createElement('button');
  button.textContent = '↻';
  button.className = 'pill';
  button.setAttribute('aria-label', 'Load again / 다시 불러오기');
  button.onclick = () => location.reload();
  splash?.classList.add('stuck');
  splash?.append(button);
}
