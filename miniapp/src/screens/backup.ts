// The 24 words: showing them, checking that they were written down right, the lock that is offered then, and typing them back in.
// They are drawn only while they are on the screen, and never sent, copied or stored anywhere.
import { finishedWordsIn, oddWord, proposed, putWord, seedToWords, spaced, wordsIn, wordsToSeed } from '../../../src/core/backup';
import { setWordsChecked } from '../link';
import { type Screen, back, backOver, go, needsArrow, readOut, show, toast } from '../nav';
import { forgetful } from '../opened';
import { couldLock, lockAccount, lockedBeside, openWallet } from '../session';
import { inBrowser, state, t } from '../state';
import { buzz, inBrowserTelegram, inTelegram } from '../telegram';
import { closeKeyboard } from '../touch';
import { bound, esc, fit, grow, icon, pill, remark, sentences, sign, topRow } from '../ui';
import { deposit, goHome, restored } from './ways';

/**
 * One screen for all that is to be said before somebody writes them down: why, that nobody else should look on, and then
 * how. The key can get lost with the phone, with a browser's storage, and inside Telegram with the bot, for no other can
 * open the drawer that it lies in. `first`: nothing else can be done before this, and putting money in comes next. `then`:
 * they were asked for by something else, and with the words proved this goes back to it.
 */
export const words = (first = false, then?: () => void): Screen => () => {
  const w = t().backup;
  const why = w.why[!inBrowser() ? 'telegram' : inBrowserTelegram ? 'page' : forgetful() ? 'week' : 'browser'];
  // Each word lies under a piece of glass of its own, and under that there is nothing: the words come into the page when somebody
  // asks for them. No browser may translate them, as many do with every page in a foreign language: whoever wrote those down would have nothing.
  const list = (known?: string[]) => `<div class="words" translate="no"><ol${known ? '' : ' aria-hidden="true"'}>${(known ?? Array<string>(24).fill('·····')).map((word, i) => `<li style="--n:${i}"><i class="num">${i + 1}</i><span>${esc(word)}</span></li>`).join('')}</ol>
    ${known ? '' : `<button class="veil" data-do="show" aria-label="${w.show}" translate="yes"></button>`}</div>`;
  const page = show(`${topRow({ back: needsArrow() })}<h1 id="head">${first ? w.first : w.head}</h1><p class="sub" id="say">${why}</p>
    <div id="list">${list()}</div><p class="said below" id="only"></p>
    <div class="foot stick" id="foot"><p class="guide">${sentences(w.veil)}</p>${pill('show', w.show)}${first ? pill('later', t().later, 'bare') : ''}</div>`);
  const later = () => goHome(undefined, 'forward');
  page.acts({
    later,
    show: () => {
      buzz('tap');
      page.fill('head', w.how);
      page.fill('say', w.rules);
      page.fill('only', w.only);
      page.el('list').innerHTML = list(seedToWords(state.wallet!.seed).split(' '));
      const foot = page.el('foot');
      foot.innerHTML = bound(pill('wrote', w.wrote) + (first ? pill('later', t().later, 'bare') : ''));
      // Over the glass it may lie on a low screen. Over the words it may not: whoever writes them down is to see all of them.
      foot.classList.remove('stick');
      fit(page.root.querySelector('ol')!);
      readOut(page.el('head'));
    },
    wrote: () => go(quiz(first, then)),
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
const quiz = (first: boolean, then?: () => void): Screen => () => {
  const w = t().backup;
  const all = seedToWords(state.wallet!.seed).split(' ');
  /** The word that is asked for, and which one of the 24 it is. */
  const ask = () => pickSome(all.map((word, i) => ({ word, no: i + 1 })), 3).sort((a, b) => a.no - b.no);
  let asked = ask();
  let at = 0;
  let waiting = false;
  // Asked now, so that nobody has to wait for it after the last answer.
  const lock = couldLock();
  const page = show(`${topRow({ back: needsArrow() })}<div id="ask"></div><div class="foot">${pill('again', w.again, 'soft')}${pill('skip', w.skip, 'bare')}</div>`);
  /** What was wrong with the last answer. It takes the place of the advice below the question, so that no answer moves under the finger. */
  let missed = '';
  const below = () => `<p class="${missed ? 'hint' : 'sub'}">${missed || w.askSub}</p>`;
  /** `heard`: how the last answer was. The eye sees that below the next question, and whoever listens hears it before that. */
  const draw = (heard = '') => {
    const { word: wanted, no } = asked[at]!;
    const question = w.ask(no);
    const answers = pickSome([wanted, ...pickSome([...new Set(all)].filter((x) => x !== wanted), 3)], 4);
    page.el('ask').innerHTML = bound(`<p class="dots num">${asked.map((_, i) => `<i${i <= at ? ' class="on"' : ''}></i>`).join('')}<span>${w.of(at + 1, asked.length)}</span></p><h1>${heard && `<span class="quiet">${heard} </span>`}${question}</h1><div id="hint">${below()}</div>
      <div class="choices" translate="no">${answers.map((x) => `<button class="pill" data-do="answer" data-with="${esc(x)}">${esc(x)}</button>`).join('')}</div>`);
  };
  /** The next question, after the answer was seen for a moment. Taps in between count for nothing. */
  const next = (go: () => unknown) => {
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
      missed = wrong ? how : '';
      page.fill('hint', below());
      if (wrong) {
        [asked, at] = [ask(), 0];
        next(() => again(how));
      } else if (++at < asked.length) next(() => again(how));
      else {
        setWordsChecked();
        next(async () => {
          buzz('success');
          const goOn = () => goHome(first ? deposit : undefined, 'forward');
          if (then) {
            backOver(2);
            then();
          } else if (await lock) goHome(offerLock(goOn), 'forward');
          else goOn();
          toast(`${icon('check', 18, true)} ${w.ok}`);
        });
      }
    },
  });
  page.on('again', back);
  page.on('skip', () => (then ? backOver(2) : goHome()));
  again();
};

/**
 * Offered right after the 24 words were proved: from now on nothing can lock their owner out, and the next thing to come is
 * money. Anoma advises against leaving a key in a browser as it is. `then`: what comes next, whether it is locked or not.
 */
const offerLock = (then: () => void): Screen => () => {
  const w = t().lock;
  const page = show(`${topRow({ back: needsArrow() })}<div class="word">${sign('lock', 'calm')}<h1>${w.offer}</h1><p class="sub">${sentences(w.offerSub)}</p></div>
    <div class="foot">${pill('lock', w.put)}<p class="said center tiny">${w.twice}</p>${pill('later', t().later, 'bare')}</div>`, 'saying');
  page.on('lock', async () => {
    await lockAccount();
    buzz('success');
    if (page.live) then();
    toast(`${icon('lock', 18)} ${w.on}`);
  });
  page.on('later', then);
};

/**
 * Typing 24 words back in. What was typed stays while the person looks something up, and goes with
 * this screen. All of the words come from one list, so they need not be typed to the end, and for a
 * slip of the pen there is a guess at what was meant.
 */
export function restore(then: () => unknown = restored): Screen {
  let typed = '';
  return () => {
    const w = t().restore;
    const page = show(`${topRow({ back: needsArrow() })}<h1>${w.head}</h1><p class="sub">${w.sub}</p>
      ${state.wallet ? `<div class="notices">${remark('alert', w.aside, 'warn')}<button id="see" class="link">${w.seeWords}${icon('chev', 16)}</button></div>` : ''}
      <div class="ask counted"><textarea id="words" class="field" rows="6" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${w.placeholder}" aria-label="${w.head}">${esc(typed)}</textarea>
        <p class="said num" id="count"></p></div>
      <p id="hint" class="hint below" aria-live="assertive" aria-atomic="true"></p><div id="near" class="chips" role="group" aria-label="${w.near}" translate="no"></div>
      <div class="foot">${pill('go', w.go)}</div>
      ${state.wallet || inTelegram ? '' : `<h2 class="part">${w.without}</h2><p class="said">${w.withoutSub}</p>`}`);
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
      // Copied from a place that has dropped the spaces: put back, so that each word can be seen and compared.
      field.value = spaced(field.value) ?? field.value;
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
      const were = lockedBeside().length;
      await openWallet(seed);
      typed = '';
      if (!page.live) return;
      await then();
      // Its key lies open now, and nobody is to think that it is still locked.
      if (lockedBeside().length < were) toast(`${icon('check', 18, true)} ${t().lock.isOff}`, true);
    });
  };
}
