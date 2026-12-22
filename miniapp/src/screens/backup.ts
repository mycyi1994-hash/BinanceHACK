// The 24 words: showing them, checking that they were written down right, and typing them back in.
// They are drawn only while they are on the screen, and never sent, copied or stored anywhere.
import { newSeed } from '../../../src/core/account';
import { seedToWords, wordsToSeed } from '../../../src/core/backup';
import { type Screen, atHome, back, go, needsArrow, restart, show, turnInto } from '../nav';
import { linkBot, openWallet, setWordsChecked } from '../session';
import { state, t } from '../state';
import { buzz } from '../telegram';
import { esc, icon, note, pill, topRow } from '../ui';
import { deposit } from './deposit';
import { home } from './home';
import { chooseAccount, created } from './welcome';

/** `first`: right after the account was opened; then the next step is putting money in. */
export const words = (first = false): Screen => () => {
  const w = t().backup;
  const list = (known?: string[]) => `<ol class="words${known ? '' : ' covered'}">${Array.from({ length: 24 }, (_, i) => `<li><i class="num">${i + 1}</i><span>${known ? esc(known[i]) : '·····'}</span></li>`).join('')}</ol>`;
  const page = show(`${topRow({ back: needsArrow() })}<h1>${w.head}</h1><p class="sub">${w.sub}</p>
    <div id="list" style="margin:22px 0 10px">${list()}</div>
    <div class="foot" id="foot">${pill('show', w.show)}${first ? pill('later', t().later, 'bare') : ''}</div>`);
  const later = () => restart(home, undefined, 'forward');
  page.on('later', later);
  page.on('show', () => {
    buzz('tap');
    page.el('list').innerHTML = list(seedToWords(state.wallet!.seed).split(' '));
    page.el('foot').innerHTML = pill('wrote', w.wrote) + (first ? pill('later', t().later, 'bare') : '');
    page.on('wrote', () => go(quiz(first)));
    page.on('later', later);
  });
};

const pickSome = <T>(from: T[], n: number): T[] => {
  const left = [...from];
  return Array.from({ length: Math.min(n, left.length) }, () => left.splice(Math.floor(Math.random() * left.length), 1)[0]);
};

/** Three words asked, four answers each. The wrong answers are words of the same list, so guessing by looks does not help. */
const quiz = (first: boolean): Screen => () => {
  const w = t().backup;
  const all = seedToWords(state.wallet!.seed).split(' ');
  const asked = pickSome(all.map((_, i) => i), 3).sort((a, b) => a - b);
  let at = 0;
  const page = show(`${topRow({ back: needsArrow() })}<div id="ask"></div><div class="foot">${pill('again', w.again, 'soft')}${pill('skip', w.skip, 'bare')}</div>`);
  const draw = () => {
    const right = all[asked[at]];
    const answers = pickSome([right, ...pickSome([...new Set(all)].filter((x) => x !== right), 3)], 4);
    page.el('ask').innerHTML = `<p class="sub num" style="margin-bottom:8px">${w.of(at + 1, asked.length)}</p><h1>${w.ask(asked[at] + 1)}</h1><p class="sub">${w.askSub}</p>
      <div class="choices" style="margin-top:28px">${answers.map((x) => `<button class="pill soft" data-do="answer" data-with="${esc(x)}">${esc(x)}</button>`).join('')}</div><p id="hint" class="hint center" style="margin-top:16px" role="alert"></p>`;
  };
  page.acts({
    answer: (word, button) => {
      if (word !== all[asked[at]]) {
        buzz('error');
        page.el('hint').textContent = w.wrong(asked[at] + 1);
        button.classList.remove('shake');
        void button.offsetWidth;
        button.classList.add('shake');
        return;
      }
      buzz('pick');
      button.classList.add('right');
      setTimeout(() => {
        if (!page.live) return;
        if (++at < asked.length) return draw();
        setWordsChecked();
        turnInto(right(first));
      }, 320);
    },
  });
  page.on('again', back);
  page.on('skip', () => restart(home));
  draw();
};

const right = (first: boolean): Screen => () => {
  const w = t().backup;
  buzz('success');
  const page = show(`${topRow()}<span class="stampmark">${icon('check', 28, 3)}</span><h1 style="margin-top:18px">${w.okHead}</h1><p class="sub">${w.okSub}</p>
    <div class="foot">${first ? pill('add', t().created.addMoney) + pill('home', t().created.home, 'bare') : pill('home', t().done)}</div>`);
  page.on('home', () => restart(home));
  page.on('add', () => {
    restart(home);
    go(deposit);
  });
};

export function restore(): void {
  const w = t().restore;
  const page = show(`${topRow({ back: needsArrow() || !atHome() })}<h1>${w.head}</h1><p class="sub">${w.sub}</p>
    ${state.wallet ? `<div class="notices">${note('alert', w.wipe, { kind: 'warn' })}<button id="see" class="link">${w.seeWords}</button></div>` : ''}
    <textarea id="words" class="field" rows="6" style="margin-top:20px" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${w.placeholder}" aria-label="${w.head}"></textarea>
    <p class="said num" id="count" style="margin-top:8px">${w.count(0)}</p><p id="hint" class="hint" role="alert"></p>
    <div class="foot">${pill('go', w.go, 'main', true)}</div>`);
  const field = page.el<HTMLTextAreaElement>('words');
  field.addEventListener('input', () => {
    const n = field.value.trim() ? field.value.trim().split(/\s+/).length : 0;
    page.el('count').textContent = w.count(n);
    page.el('hint').textContent = '';
    page.el<HTMLButtonElement>('go').disabled = n !== 24;
  });
  page.on('see', () => go(words()));
  page.on('go', async () => {
    const seed = wordsToSeed(field.value);
    if (!seed) {
      buzz('error');
      page.el('hint').textContent = w.bad;
      return;
    }
    field.value = '';
    await openAccount(seed, true);
  });
}

/** Opens an account on this phone, new or typed back in, and tells the bot. `replace`: the person chose to switch the bot over. */
export async function openAccount(seed = newSeed(), restored = false, replace = false): Promise<void> {
  await openWallet(seed);
  // Whoever just typed all 24 words has them.
  if (restored) setWordsChecked();
  const theirs = await linkBot(replace);
  if (theirs !== undefined) return restart(chooseAccount(theirs), undefined, 'forward');
  state.practice = null;
  restart(created(restored), undefined, 'forward');
}
