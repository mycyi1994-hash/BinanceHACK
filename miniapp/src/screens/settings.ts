// Everything that is set once and then left alone.
import { shortAddress } from '../../../src/core/format';
import type { Rules } from '../../../src/core/rules';
import { type Screen, copyText, go, needsArrow, redraw, sheet, show } from '../nav';
import { setLang, setRule, wordsChecked } from '../session';
import { state, t } from '../state';
import { buzz, openLink } from '../telegram';
import { esc, icon, pill, segments, topRow } from '../ui';
import { restore, words } from './backup';
import { leavePractice, startPractice } from './home';
import { logSheet } from './progress';
import { welcome } from './welcome';

export const SOURCE = 'https://github.com/mycyi1994-hash/BinanceHACK';

const row = (act: string, title: string, sub = '', value = '') => `<button class="row" data-do="${act}"><span><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span>${value ? `<span class="value num">${value}</span>` : ''}${icon('chev', 18)}</button>`;

/** The same choices the chat offers. */
const CHOICES: Array<[keyof Rules, Array<number | null>]> = [
  ['maxPerTrade', [30, 50, 100, 300, null]],
  ['maxPerDay', [100, 300, 500, 1000, null]],
  ['stopLossPct', [5, 10, 20, 30, null]],
  ['takeProfitPct', [20, 50, 100, 200, null]],
];
function ruleText(rule: keyof Rules, value: number | null | undefined): string {
  const w = t().settings;
  if (value === null || value === undefined) return rule.startsWith('max') ? w.none : w.off;
  return rule === 'stopLossPct' ? `−${value}%` : rule === 'takeProfitPct' ? `+${value}%` : `${value} USDT`;
}

export function settings(): void {
  const w = t().settings;
  const { me, wallet, practice } = state;
  const names: Record<keyof Rules, string> = { maxPerTrade: w.perBuy, maxPerDay: w.perDay, stopLossPct: w.fall, takeProfitPct: w.rise };
  const page = show(`${topRow({ back: needsArrow() })}<h1>${w.head}</h1>
    <div class="list" style="margin-top:14px">
      <div class="row"><span><b>${w.language}</b></span>${segments('lang', ['English', '한국어'], state.lang === 'ko' ? 1 : 0)}</div>
      ${wallet ? row('words', w.words, '', wordsChecked() ? w.checked : w.unchecked) : ''}
      ${row('practice', w.practice, '', practice ? w.practiceOn : w.practiceOff)}
      ${wallet ? '' : row('open', w.open)}
    </div>
    ${me ? `<h2 class="part">${w.limits}</h2><p class="said">${w.limitsNote}</p><div class="list">${CHOICES.map(([rule]) => row('rule', names[rule], '', ruleText(rule, me.rules[rule])).replace('data-do="rule"', `data-do="rule" data-with="${rule}"`)).join('')}</div>` : ''}
    ${wallet ? `<h2 class="part">${w.accountHead}</h2><div class="list">${row('account', w.account, w.accountSub, shortAddress(wallet.payAddress))}${row('address', w.address, w.addressSub, shortAddress(wallet.depositAccount.address))}${row('restore', w.restore)}${row('log', w.log)}</div>` : ''}
    <h2 class="part">${w.aboutHead}</h2><p class="said">${t().unofficial}</p>
    <button class="link" data-do="source" style="margin-top:8px">${w.source} ${icon('out', 15)}</button><div style="height:32px"></div>`);
  const showAddress = (title: string, sub: string, address: string) => {
    const s = sheet(`<h2>${title}</h2><p class="said">${sub}</p><p class="long" style="margin:14px 0">${esc(address)}</p><div class="foot">${pill('copy', t().copy)}</div>`, title);
    s.on('copy', () => void copyText(address));
  };
  page.el('lang').addEventListener('click', async (e) => {
    const to = (e.target as HTMLElement).closest<HTMLElement>('[data-at]')?.dataset.at;
    const lang = to === '1' ? 'ko' : 'en';
    if (to === undefined || (e.target as HTMLElement).id === 'lang' || lang === state.lang) return;
    buzz('tap');
    await setLang(lang);
    redraw();
  });
  page.acts({
    words: () => go(words()),
    practice: () => void (practice ? leavePractice() : startPractice()),
    open: () => go(welcomeAgain),
    rule: (rule) => {
      const found = CHOICES.find(([r]) => r === rule)!;
      const s = sheet(`<h2>${names[found[0]]}</h2><div class="picks">${found[1].map((v) => `<button class="chip num" data-do="set" data-with="${v ?? ''}" aria-pressed="${(me!.rules[found[0]] ?? null) === v}">${ruleText(found[0], v)}</button>`).join('')}</div>`, names[found[0]]);
      s.acts({
        set: async (value) => {
          buzz('pick');
          await setRule(found[0], value === '' ? null : Number(value));
          s.close();
          redraw();
        },
      });
    },
    account: () => showAddress(w.account, w.accountSub, wallet!.payAddress),
    address: () => showAddress(w.address, w.addressSub, wallet!.depositAccount.address),
    restore: () => go(restore),
    log: logSheet,
    source: () => openLink(SOURCE),
  });
}

/** From practice to a real account: the first screen, with a way back. */
const welcomeAgain: Screen = () => welcome();
