// The lock on the account: the screen that stands before a locked one, and the sheet that puts it on.
import { watch } from '../job';
import { setWordsChecked, wordsChecked } from '../link';
import { type Page, type Screen, go, needsArrow, sheet, show, toast } from '../nav';
import { lockAccount, otherAccounts, unlockAccount } from '../session';
import { state, t } from '../state';
import { buzz } from '../telegram';
import { isTrouble } from '../trouble';
import { brand, facts, icon, pill, sentences, sign, topRow } from '../ui';
import { restore } from './backup';

/** The account is here, and locked. `then`: what comes afterwards, with this account, another one, or none. */
export const locked = (then: () => unknown): Screen => () => {
  const w = t().lock;
  // A page that asks for 24 words has to say whose it is. The way past the door has its place from the start, so that nothing moves under a finger.
  const page = show(`${topRow({ back: needsArrow(), left: brand() })}<div class="word">${sign('lock', 'calm')}<h1>${w.head}</h1><p class="sub" id="why" aria-live="assertive">${sentences(w.sub)}</p>
    <button class="link" id="other" disabled>${w.other}</button></div>
    <div class="foot">${pill('unlock', w.open)}${pill('words', w.words, 'bare')}</div>`, 'saying');
  // A step that goes on behind this screen says nothing of itself until somebody has opened it. The screen after that shows it.
  let closed = true;
  watch({ get live() { return closed; } } as Page, () => undefined);
  const goOn = async () => {
    closed = false;
    await then();
  };
  page.on('unlock', async () => {
    // Refused once more, the same words come once more. Whoever listens would not hear them if they had never gone.
    page.fill('why', sentences(w.sub));
    try {
      await unlockAccount();
    } catch (e) {
      if (!isTrouble(e, 'notOpened')) throw e;
      if (!page.live) return;
      buzz('error');
      // It stays there, and the buttons where they are: whoever tries again presses the same place.
      page.fill('why', sentences(w.unknown));
      // Nobody who cannot open it is to stand before a closed door for ever.
      if (!state.wallet) page.el<HTMLButtonElement>('other').disabled = false;
      return;
    }
    buzz('success');
    await goOn();
  });
  // Where the phone does not open it any more, the words do.
  page.on('words', () => go(restore(async () => {
    setWordsChecked();
    await goOn();
    toast(`${icon('check', 18, true)} ${t().created.headBack}`);
  })));
  page.on('other', () => {
    state.missing = undefined;
    return goOn();
  });
};

/** What the lock does, and what it asks for in return. `done`: called once it is on. `prove`: the 24 words come first. */
export function lockSheet(done: () => void, prove: () => void): void {
  const w = t().lock;
  const safe = wordsChecked();
  const s = sheet(`<h2>${w.title}</h2>${facts([['lock', ...w.asks], ['blind', ...w.kept], ['key', ...w.lost]])}<div id="beside"></div>
    <div class="foot">${safe ? pill('lock', w.put) : pill('check', t().settings.removeWords)}<p class="said center tiny">${safe ? w.twice : w.andBack}</p></div>`, w.title);
  void otherAccounts().then(({ wallets }) => wallets.length && s.fill('beside', `<p class="said below">${w.onlyThis}</p>`), () => undefined);
  s.on('lock', async () => {
    await lockAccount();
    s.close();
    buzz('success');
    toast(`${icon('lock', 18)} ${w.on}`);
    done();
  });
  s.on('check', () => {
    s.close();
    prove();
  });
}
