// The first thing that runs, and small on purpose: it loads the rest, and it is still there to
// say something when that does not work. A picture that stays for ever tells nobody what to do.
import { loadTelegram } from './opened';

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
