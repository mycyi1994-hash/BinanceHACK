// The other side of the switch on the home screen: the account as everybody else sees it, next to
// what an ordinary bot would have shown them, and an honest word on what can still be guessed.
import { WORDS } from '../../../src/bot/texts';
import { CASH_SYMBOL } from '../../../src/core/config';
import type { Crowd } from '../../../src/core/crowd';
import { dollars, shortAddress } from '../../../src/core/format';
import { fetchRecord } from '../../../src/core/outside';
import { type Verdict, assess, lastTrade } from '../../../src/core/trail';
import { noteOf } from '../notes';
import { type Look, sourcesOf } from '../session';
import { state, t } from '../state';
import { api, inTelegram } from '../telegram';
import { bar, coin, icon, label, leg, paper, pill, segments, wait, when } from '../ui';
import { log } from '../wallet';

/** Stands where somebody's own address would be while practising. */
export const EXAMPLE_ADDRESS = '0x1234567890abcdef1234567890abcdef12345678';
export const ownAddress = () => (state.practice ? EXAMPLE_ADDRESS : state.wallet!.depositAccount.address);

/** What is found out step by step while the view is open. `null`: could not be found out. */
export interface Findings {
  verdict?: Verdict | null;
  crowd?: Crowd | null;
  /** Whether the own deposit address stands in the public record of the last trade. */
  search?: 'asking' | 'found' | 'clean' | 'failed';
}

const open = (text: string) => `<span class="open">${text}</span>`;

function comparison(l: Look, ordinary: boolean): string {
  const w = t().eye;
  const coins = l.picture.holdings.filter((h) => h.symbol !== CASH_SYMBOL).map((h) => label(coin(h.symbol, h.token)));
  const trades = l.bal.past.filter((s) => s.kind === 'trade').length;
  const rows: Array<[string, string]> = ordinary
    ? [
        [w.address, `${open(shortAddress(ownAddress()))}${state.practice ? `<small class="ex">${w.example}</small>` : ''}`],
        [w.balance, open(dollars(l.picture.total))],
        [w.coins, open(coins.length > 3 ? `${coins.slice(0, 3).join(', ')} +${coins.length - 3}` : coins.join(', ') || w.noCoins)],
        [w.trades, open(w.tradesCount(trades))],
      ]
    : [
        [w.address, bar(9)],
        [w.balance, bar(4.6)],
        [w.coins, bar(6.8)],
        [w.trades, bar(3.4)],
      ];
  return `${segments('compare', [w.here, w.ordinary], ordinary ? 1 : 0, 'wide')}
    <div class="${ordinary ? '' : 'draw'}" style="margin:14px 0 12px">${paper(rows)}</div>
    <p class="said">${ordinary ? w.ordinaryNote : w.hereNote}</p>`;
}

/** What really is in the open, newest first: deposits, trades without a name, payments to ordinary addresses. */
function traces(l: Look): string {
  const w = t().eye;
  const rows = [...l.bal.past].reverse().flatMap((s) => {
    const n = noteOf(s.hash);
    // A payment inside AnomaPay leaves nothing that names an amount or a person.
    if (s.kind === 'out' && n?.kind === 'hidden') return [];
    const what =
      s.kind === 'trade'
        ? [`${s.paid ? leg(n?.paid ?? s.paid.amount, s.paid.symbol) : '?'} → ${s.got ? leg(s.got.amount, s.got.symbol) : '?'}`, `${t().paper.trader} ${bar(5)}`]
        : s.kind === 'in'
          ? [w.in(s.got ? leg(s.got.amount, s.got.symbol) : ''), state.practice || n?.kind === 'deposit' ? `${t().paper.from} ${open(shortAddress(ownAddress()))}` : w.maybe]
          : [w.out(s.paid ? leg(s.paid.amount, s.paid.symbol) : ''), n?.to ? `${t().paper.to} ${open(shortAddress(n.to))}` : state.practice ? '' : w.maybe];
    return [`<div class="trace"><span class="num">${when(s.at)}</span><span><b class="num">${what[0]}</b><small>${what[1]}</small></span></div>`];
  });
  return `<h2 class="part">${w.find}</h2>
    ${state.practice && rows.length ? `<p class="said">${w.findPractice}</p>` : ''}
    ${rows.length ? `<div class="list">${rows.slice(0, 6).join('')}</div>` : `<p class="said">${w.findNothing}</p>`}`;
}

function guess(f: Findings): string {
  const w = t().eye;
  if (f.verdict === undefined) return `<h2 class="part">${wait(13)}</h2><p>${wait(18)}</p>`;
  if (f.verdict === null) return '';
  const { about, hiding } = f.verdict;
  return `<h2 class="part">${about === 'trade' ? w.askTrade : w.askNow}</h2>
    <p class="level" data-level="${hiding.level}">${w.levels[hiding.level]}</p>
    <div class="meter" data-level="${hiding.level}" aria-hidden="true"><i></i><i></i><i></i></div>
    <p>${WORDS[state.lang].eye.why(hiding, about)}</p>
    <p class="said">${w.rule}</p>
    ${hiding.level === 'hard' ? '' : `<h3 class="tipshead">${w.tipsHead}</h3><ul class="ticks">${w.tips.map((x) => `<li>${icon('check', 18, 2.6)}${x}</li>`).join('')}</ul>`}`;
}

function lookup(l: Look, f: Findings): string {
  const w = t().eye;
  if (state.practice || !lastTrade(l.bal.past)?.hash) return '';
  if (f.search === 'clean' || f.search === 'found') return `<div class="note${f.search === 'found' ? ' bad' : ''}" style="margin-top:22px">${icon('search')}<span>${f.search === 'clean' ? w.checkNo : w.checkYes}</span></div>`;
  // Inside Telegram the bot looks it up, so this phone is not seen asking for its own trade.
  if (inTelegram) return '';
  return `<h2 class="part">${w.check}</h2><p class="said" style="margin-bottom:12px">${f.search === 'failed' ? w.checkFail : w.checkNote}</p>${pill('lookup', w.checkDo, 'soft', f.search === 'asking')}`;
}

/** The ones that are no strangers: what the services behind this app get to see. */
function helpers(): string {
  const w = t().eye;
  const list = inTelegram ? [w.helpers.bot, w.helpers.telegram, w.helpers.anomaPay] : [w.helpers.anomaPay];
  return `<h2 class="part">${w.more}</h2><div class="list">${list.map(([who, what]) => `<div class="row"><span><b>${who}</b><small>${what}</small></span></div>`).join('')}</div>`;
}

export function eyePanel(l: Look, f: Findings, ordinary: boolean): string {
  const count = (n: number) => n.toLocaleString('en-US');
  return `${comparison(l, ordinary)}
    ${ordinary ? '' : `${traces(l)}${guess(f)}${lookup(l, f)}${f.crowd ? `<p class="said crowd">${t().eye.crowd(count(f.crowd.total), count(f.crowd.day))}</p>` : ''}${helpers()}`}`;
}

/** Finds out what the panel cannot know by itself. `changed` is called whenever something came in. */
export function investigate(l: Look, f: Findings, changed: () => void): void {
  const { crowd } = sourcesOf(l.chain);
  const set = (part: Findings) => {
    Object.assign(f, part);
    changed();
  };
  // Without the count, time and amount still tell something: assess() does without it by itself.
  void assess(l.bal.past, Date.now(), (a, b) => crowd.between(a, b)).then((v) => set({ verdict: v ?? null }));
  if (!f.crowd) void crowd.read().then((c) => set({ crowd: c })).catch(() => set({ crowd: null }));
  if (inTelegram && !state.practice && !f.search && lastTrade(l.bal.past)) {
    void api<{ record?: { mineFound: boolean } }>('/api/eye').then(({ data }) => data.record && set({ search: data.record.mineFound ? 'found' : 'clean' })).catch(() => undefined);
  }
}

/** In a browser: reads the public record of the last trade and searches it, because the person asked for it. */
export async function lookUpLastTrade(l: Look, f: Findings, changed: () => void): Promise<void> {
  const hash = lastTrade(l.bal.past)?.hash;
  if (!hash) return;
  f.search = 'asking';
  changed();
  try {
    f.search = (await fetchRecord(hash, l.chain, [ownAddress()])).mineFound ? 'found' : 'clean';
  } catch (e) {
    log(`public record: ${String(e)}`);
    f.search = 'failed';
  }
  changed();
}
