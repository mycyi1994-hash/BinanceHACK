// The 24 words: showing them, checking that they were written down right, and typing them back in.
// They are drawn only while they are on the screen, and never sent, copied or stored anywhere.
import { finishedWordsIn, oddWord, proposed, putWord, seedToWords, wordsIn, wordsToSeed } from '../../../src/core/backup';
import { type Screen, back, go, needsArrow, readOut, restart, show } from '../nav';
import { openWallet, setWordsChecked } from '../session';
import { state, t } from '../state';
import { buzz } from '../telegram';
import { closeKeyboard } from '../touch';
import { bound, esc, fit, grow, icon, pill, remark, sentences, topRow } from '../ui';
import { deposit } from './deposit';
import { home } from './home';
import { opened } from './welcome';

/** `first`: the next step is putting money in, so the way leads there afterwards. */
export const words = (first = false): Screen => () => {
  const w = t().backup;
  // Under the glass there is nothing: the words come into the page when somebody asks for them. No browser may translate
  // them, as many do with every page in a foreign language: whoever wrote those down would have nothing.
  const list = (known?: string[]) => `<div class="words" translate="no"><ol${known ? '' : ' aria-hidden="true"'}>${(known ?? Array<string>(24).fill('·····')).map((word, i) => `<li><i class="num">${i + 1}</i><span>${esc(word)}</span></li>`).join('')}</ol>
    ${known ? '<span class="veil off" aria-hidden="true"></span>' : `<button class="veil" data-do="show" translate="yes">${icon('eye', 30)}<span>${w.veil}</span></button>`}</div>`;
  const page = show(`${topRow({ back: needsArrow() })}<h1>${w.head}</h1><p class="sub">${w.sub}</p>
    <div id="list">${list()}</div><p class="said below">${w.only}</p>
    <div class="foot" id="foot">${pill('show', w.show)}${first ? pill('later', t().later, 'bare') : ''}</div>`);
  const later = () => restart(home, undefined, 'forward');
  page.acts({
    later,
    show: () => {
      buzz('tap');
      page.el('list').innerHTML = list(seedToWords(state.wallet!.seed).split(' '));
      page.el('foot').innerHTML = bound(pill('wrote', w.wrote) + (first ? pill('later', t().later, 'bare') : ''));
      fit(page.root.querySelector('ol')!);
      readOut(page.root.querySelector('ol'));
    },
    wrote: () => go(quiz(first)),
  });
};

const pickSome = <T>(from: T[], n: number): T[] => {
  const left = [...from];
  return Array.from({ length: Math.min(n, left.length) }, () => left.splice(Math.floor(Math.random() * left.length), 1)).flat();
};

/**
 * Three words asked, four answers each. The wrong answers are words of the same list, so guessing
 * by looks does not help. Neither does trying: a wrong answer starts over with other questions.
 */
const quiz = (first: boolean): Screen => () => {
  const w = t().backup;
  const all = seedToWords(state.wallet!.seed).split(' ');
  /** The word that is asked for, and which one of the 24 it is. */
  const ask = () => pickSome(all.map((word, i) => ({ word, no: i + 1 })), 3).sort((a, b) => a.no - b.no);
  let asked = ask();
  let at = 0;
  let waiting = false;
  const page = show(`${topRow({ back: needsArrow() })}<div id="ask"></div><p id="hint" class="hint"></p><div class="foot">${pill('again', w.again, 'soft')}${pill('skip', w.skip, 'bare')}</div>`);
  /** `heard`: how the last answer was. The eye sees that beside the next question, and whoever listens hears it before that. */
  const draw = (heard = '') => {
    const { word: wanted, no } = asked[at]!;
    const question = w.ask(no);
    const answers = pickSome([wanted, ...pickSome([...new Set(all)].filter((x) => x !== wanted), 3)], 4);
    page.el('ask').innerHTML = bound(`<p class="dots num">${asked.map((_, i) => `<i${i <= at ? ' class="on"' : ''}></i>`).join('')}<span>${w.of(at + 1, asked.length)}</span></p><h1>${heard && `<span class="quiet">${heard} </span>`}${question}</h1><p class="sub">${w.askSub}</p>
      <div class="choices" translate="no">${answers.map((x) => `<button class="pill" data-do="answer" data-with="${esc(x)}">${esc(x)}</button>`).join('')}</div>`);
  };
  /** The next question, after the answer was seen for a moment. Taps in between count for nothing. */
  const next = (go: () => void) => {
    waiting = true;
    setTimeout(() => {
      waiting = false;
      if (page.live) go();
    }, 420);
  };
  const again = (heard?: string) => {
    draw(heard);
    readOut(page.root.querySelector('h1'));
  };
  page.acts({
    answer: (word, button) => {
      if (waiting) return;
      const { word: wanted, no } = asked[at]!;
      const wrong = word !== wanted;
      buzz(wrong ? 'error' : 'pick');
      button.classList.add(wrong ? 'shake' : 'right');
      const how = wrong ? w.wrong(no) : w.right;
      page.fill('hint', wrong ? how : '');
      if (wrong) {
        [asked, at] = [ask(), 0];
        next(() => again(how));
      } else if (++at < asked.length) next(() => again(how));
      else {
        setWordsChecked();
        next(() => restart(home, right(first), 'forward'));
      }
    },
  });
  page.on('again', back);
  page.on('skip', () => restart(home));
  again();
};

const right = (first: boolean): Screen => () => {
  const w = t().backup;
  buzz('success');
  const page = show(`${topRow()}<div class="word"><span class="stampmark">${icon('check', 32, true)}</span><h1>${w.okHead}</h1><p class="sub">${sentences(w.okSub)}</p></div>
    <div class="foot">${first ? pill('add', t().created.addMoney) + pill('home', t().created.home, 'bare') : pill('home', t().done)}</div>`, 'saying');
  page.on('home', () => restart(home));
  page.on('add', () => restart(home, deposit, 'forward'));
};

/**
 * Typing 24 words back in. What was typed stays while the person looks something up, and goes with
 * this screen. All of the words come from one list, so they need not be typed to the end, and for a
 * slip of the pen there is a guess at what was meant.
 */
export function restore(): Screen {
  let typed = '';
  return () => {
    const w = t().restore;
    const page = show(`${topRow({ back: needsArrow() })}<h1>${w.head}</h1><p class="sub">${w.sub}</p>
      ${state.wallet ? `<div class="notices">${remark('alert', w.aside, 'warn')}<button id="see" class="link">${w.seeWords}${icon('chev', 16)}</button></div>` : ''}
      <div class="ask counted"><textarea id="words" class="field" rows="6" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${w.placeholder}" aria-label="${w.head}">${esc(typed)}</textarea>
        <p class="said num" id="count"></p></div>
      <p id="hint" class="hint below" aria-live="assertive" aria-atomic="true"></p><div id="near" class="chips" role="group" aria-label="${w.near}" translate="no"></div>
      <div class="foot">${pill('go', w.go)}</div>`);
    const field = page.el<HTMLTextAreaElement>('words');
    const say = (what: string) => page.fill('hint', esc(what));
    /** Names the first slip of the pen, and lies the words to choose from below. False when there is no slip. */
    const help = (text: string): boolean => {
      const slip = oddWord(finishedWordsIn(text));
      const { place, words: near } = proposed(text, field.selectionStart);
      say(slip ? `${w.badWord(slip.place, slip.word)}\n${near.length ? w.meant : w.spell}` : '');
      page.fill('near', near.map((x) => `<button class="chip" data-do="take" data-with="${place} ${x}">${x}</button>`).join(''));
      return !!slip;
    };
    const count = () => {
      typed = field.value;
      grow(field);
      const n = wordsIn(typed).length;
      page.fill('count', w.count(n));
      // A slip is named as soon as the word is finished, not after all 24.
      help(typed);
      page.el<HTMLButtonElement>('go').disabled = n !== 24;
      if (n === 24 && wordsToSeed(typed)) closeKeyboard(field);
    };
    field.addEventListener('input', count);
    count();
    // The keyboard stays where it is while a word is taken.
    page.el('near').addEventListener('pointerdown', (e) => e.preventDefault());
    page.acts({
      take: (what) => {
        const [place, word = ''] = what.split(' ');
        const { text, cursor } = putWord(field.value, Number(place), word);
        field.value = text;
        field.focus();
        field.setSelectionRange(cursor, cursor);
        buzz('pick');
        count();
      },
    });
    page.on('see', () => go(words()));
    page.on('go', async () => {
      const seed = wordsToSeed(field.value);
      if (!seed) {
        buzz('error');
        // The last word counts now, even with nothing behind it.
        if (!help(`${field.value} `)) say(w.bad);
        return;
      }
      await openWallet(seed);
      typed = '';
      if (page.live) opened('typed');
    });
  };
}
