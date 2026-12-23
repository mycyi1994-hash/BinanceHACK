// The 24 words: showing them, checking that they were written down right, and typing them back in.
// They are drawn only while they are on the screen, and never sent, copied or stored anywhere.
import { finishedWordsIn, oddWord, seedToWords, wordsIn, wordsToSeed } from '../../../src/core/backup';
import { type Screen, back, go, needsArrow, readOut, restart, show } from '../nav';
import { openWallet, setWordsChecked } from '../session';
import { state, t } from '../state';
import { buzz } from '../telegram';
import { esc, fit, icon, pill, remark, topRow } from '../ui';
import { deposit } from './deposit';
import { home } from './home';
import { opened } from './welcome';

/** `first`: the next step is putting money in, so the way leads there afterwards. */
export const words = (first = false): Screen => () => {
  const w = t().backup;
  // Under the glass there is nothing: the words come into the page when somebody asks for them.
  const list = (known?: string[]) => `<div class="words"><ol${known ? '' : ' aria-hidden="true"'}>${Array.from({ length: 24 }, (_, i) => `<li><i class="num">${i + 1}</i><span>${known ? esc(known[i]) : '·····'}</span></li>`).join('')}</ol>
    ${known ? '' : `<button class="veil" data-do="show">${icon('eye', 30)}<span>${w.veil}</span></button>`}</div>`;
  const page = show(`${topRow({ back: needsArrow() })}<h1>${w.head}</h1><p class="sub">${w.sub} ${w.only}</p>
    <div id="list">${list()}</div>
    <div class="foot" id="foot">${pill('show', w.show)}${first ? pill('later', t().later, 'bare') : ''}</div>`);
  const later = () => restart(home, undefined, 'forward');
  page.acts({
    later,
    show: () => {
      buzz('tap');
      page.el('list').innerHTML = list(seedToWords(state.wallet!.seed).split(' '));
      page.el('foot').innerHTML = pill('wrote', w.wrote) + (first ? pill('later', t().later, 'bare') : '');
      fit(page.root.querySelector('ol')!);
      readOut(page.root.querySelector('ol'));
    },
    wrote: () => go(quiz(first)),
  });
};

const pickSome = <T>(from: T[], n: number): T[] => {
  const left = [...from];
  return Array.from({ length: Math.min(n, left.length) }, () => left.splice(Math.floor(Math.random() * left.length), 1)[0]);
};

/**
 * Three words asked, four answers each. The wrong answers are words of the same list, so guessing
 * by looks does not help. Neither does trying: a wrong answer starts over with other questions.
 */
const quiz = (first: boolean): Screen => () => {
  const w = t().backup;
  const all = seedToWords(state.wallet!.seed).split(' ');
  const ask = () => pickSome(all.map((_, i) => i), 3).sort((a, b) => a - b);
  let asked = ask();
  let at = 0;
  let waiting = false;
  const page = show(`${topRow({ back: needsArrow() })}<div id="ask"></div><p id="hint" class="hint" role="alert"></p><div class="foot">${pill('again', w.again, 'soft')}${pill('skip', w.skip, 'bare')}</div>`);
  const draw = () => {
    const right = all[asked[at]];
    const answers = pickSome([right, ...pickSome([...new Set(all)].filter((x) => x !== right), 3)], 4);
    page.el('ask').innerHTML = `<p class="dots num">${asked.map((_, i) => `<i${i <= at ? ' class="on"' : ''}></i>`).join('')}<span>${w.of(at + 1, asked.length)}</span></p><h1>${w.ask(asked[at] + 1)}</h1><p class="sub">${w.askSub}</p>
      <div class="choices">${answers.map((x) => `<button class="pill" data-do="answer" data-with="${esc(x)}">${esc(x)}</button>`).join('')}</div>`;
  };
  /** The next question, after the answer was seen for a moment. Taps in between count for nothing. */
  const next = (go: () => void) => {
    waiting = true;
    setTimeout(() => {
      waiting = false;
      if (page.live) go();
    }, 420);
  };
  const again = () => {
    draw();
    readOut(page.root.querySelector('h1'));
  };
  page.acts({
    answer: (word, button) => {
      if (waiting) return;
      const wrong = word !== all[asked[at]];
      buzz(wrong ? 'error' : 'pick');
      button.classList.add(wrong ? 'shake' : 'right');
      page.el('hint').textContent = wrong ? w.wrong(asked[at] + 1) : '';
      if (wrong) {
        [asked, at] = [ask(), 0];
        next(again);
      } else if (++at < asked.length) next(again);
      else {
        setWordsChecked();
        next(() => restart(home, right(first), 'forward'));
      }
    },
  });
  page.on('again', back);
  page.on('skip', () => restart(home));
  draw();
};

const right = (first: boolean): Screen => () => {
  const w = t().backup;
  buzz('success');
  const page = show(`${topRow()}<div class="word"><span class="stampmark">${icon('check', 32, 3.2)}</span><h1>${w.okHead}</h1><p class="sub">${w.okSub}</p></div>
    <div class="foot">${first ? pill('add', t().created.addMoney) + pill('home', t().created.home, 'bare') : pill('home', t().done)}</div>`, 'saying');
  page.on('home', () => restart(home));
  page.on('add', () => restart(home, deposit, 'forward'));
};

/** Typing 24 words back in. What was typed stays while the person looks something up, and goes with this screen. */
export function restore(): Screen {
  let typed = '';
  return () => {
    const w = t().restore;
    const page = show(`${topRow({ back: needsArrow() })}<h1>${w.head}</h1><p class="sub">${w.sub}</p>
      ${state.wallet ? `<div class="notices">${remark('alert', w.aside, 'warn')}<button id="see" class="link">${w.seeWords}${icon('chev', 16)}</button></div>` : ''}
      <textarea id="words" class="field below" rows="6" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${w.placeholder}" aria-label="${w.head}">${esc(typed)}</textarea>
      <p class="said below num" id="count"></p><p id="hint" class="hint below" role="alert"></p>
      <div class="foot">${pill('go', w.go)}</div>`);
    const field = page.el<HTMLTextAreaElement>('words');
    // Said once: a line that is written again and again is read out again and again.
    const say = (what: string) => {
      if (page.el('hint').textContent !== what) page.el('hint').textContent = what;
    };
    const odd = (list: string[]) => {
      const one = oddWord(list);
      return one ? w.badWord(one.place, one.word) : '';
    };
    const count = () => {
      typed = field.value;
      const n = wordsIn(typed).length;
      page.el('count').textContent = w.count(n);
      // A slip of the pen is named as soon as the word is finished, not after all 24.
      say(odd(finishedWordsIn(typed)));
      page.el<HTMLButtonElement>('go').disabled = n !== 24;
    };
    field.addEventListener('input', count);
    count();
    page.on('see', () => go(words()));
    page.on('go', async () => {
      const seed = wordsToSeed(field.value);
      if (!seed) {
        buzz('error');
        say(odd(wordsIn(field.value)) || w.bad);
        return;
      }
      await openWallet(seed);
      typed = '';
      if (page.live) opened('typed');
    });
  };
}
