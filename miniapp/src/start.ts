// The first thing that runs, and small on purpose: it loads the rest, and it is still there to
// say something when that does not work. A picture that stays for ever tells nobody what to do.
import toolkit from '@anomaorg/arm-bindings/generated/web/wasm-bindgen/index_bg.wasm?url';
import { langOf } from '../../src/core/lang';
import { checkClock } from './clock';
import faces from './fonts/coin-faces.woff2?url';
import latin from './fonts/nata-sans.woff2?url';
import few from './fonts/wanted-few.woff2?url';
import korean from './fonts/wanted-sans.woff2?url';
import { LANG_KEY, LOCKED_KEY, SEED_KEY, memory } from './memory';
import { byTelegram, loadTelegram } from './opened';

// What the app will wait for before its first screen is asked for at once, while the app is still
// on its way: the time, its letters, and for whoever has an account the toolkit that opens it.
void checkClock();
// Safari asks for letters of its own address without `crossorigin`, and would fetch them again if they had been asked for with it. All others ask with it.
const how = /^Apple/.test(navigator.vendor) ? {} : { crossOrigin: '' };
for (const href of [latin, langOf(memory.get(LANG_KEY) ?? navigator.language) === 'ko' ? korean : few, faces])
  document.head.append(Object.assign(document.createElement('link'), { rel: 'preload', as: 'font', type: 'font/woff2', href }, how));
if (byTelegram || [SEED_KEY, LOCKED_KEY].some((x) => memory.get(x) !== null)) handOver(toolkit);

/**
 * Asks for a file now and hands it to whoever asks for it first. The toolkit does that by itself, and later. Safari does
 * not take from a `preload` what a program asks for: it would load this half of a megabyte twice.
 */
function handOver(file: string): void {
  const ask = window.fetch;
  const ahead = ask(file);
  // If it fails, that is told to whoever asks for it, and until then to nobody.
  ahead.catch(() => undefined);
  window.fetch = (what, how) => {
    if (new URL(what instanceof Request ? what.url : what, location.href).href !== new URL(file, location.href).href) return ask(what, how);
    window.fetch = ask;
    return ahead;
  };
}

/** Without it there are no keys, and nothing that the app could do. An iPhone in Lockdown Mode takes it away. */
const counts = 'WebAssembly' in globalThis;
try {
  if (!counts) throw new Error('This browser has no WebAssembly');
  // Before the app: its files look at once whether Telegram is there.
  await loadTelegram();
  await import('./main');
} catch (e) {
  console.error(e);
  const splash = document.querySelector('.splash');
  // What a browser cannot even read is too new for it. Then it is no use to load it again.
  const old = !counts || e instanceof SyntaxError;
  splash?.classList.add(old ? 'old' : 'stuck');
  if (!old) {
    const button = document.createElement('button');
    button.textContent = '↻';
    button.className = 'pill';
    button.setAttribute('aria-label', 'Load again / 다시 불러오기');
    button.onclick = () => location.reload();
    splash?.append(button);
  }
}
