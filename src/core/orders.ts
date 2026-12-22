// Reads what a person typed in the chat and turns it into an order. No guessing: when the
// sentence is unclear the answer is "unknown" and the bot asks again.
import { type ChainSettings, type TokenInfo, CASH_SYMBOL, findToken } from './config.js';

export type Intent =
  | { kind: 'buy'; token: TokenInfo; spend: string }
  | { kind: 'sell'; token: TokenInfo; fraction: number }
  | { kind: 'balance' }
  | { kind: 'deposit' }
  | { kind: 'withdraw' }
  | { kind: 'rules' }
  | { kind: 'tokens' }
  | { kind: 'help' }
  | { kind: 'unknown'; reason: 'no-token' | 'no-amount' | 'not-tradable' | 'cash-token' | 'unclear'; word?: string };

const BUY = /(사줘|사자|살래|매수|사|buy)(?![a-z])/i;
const SELL = /(팔아줘|팔아|팔자|팔래|매도|sell)(?![a-z])/i;
/** A word that states an amount of cash: "30", "30달러", "$30", "30달러어치", "12.5usdt". */
const CASH_WORD = /^\$?(\d+(?:\.\d+)?)(달러|불|usdt|usd|어치|달러어치|불어치|\$)?$/i;
/** Any word that is only a number with a unit, so it is never taken for a token name. */
const NUMBER_WORD = /^\$?[\d.,]+(달러|불|usdt|usd|개|%|퍼센트|프로|어치|달러어치|불어치|\$)?$/i;

const SIMPLE: Array<[RegExp, Intent['kind']]> = [
  [/^(잔고|잔액|내\s*잔고|balance|portfolio)$/i, 'balance'],
  [/^(입금|충전|deposit)$/i, 'deposit'],
  [/^(출금|인출|withdraw)$/i, 'withdraw'],
  [/^(규칙|한도|설정|rules|settings)$/i, 'rules'],
  [/^(목록|코인|종목|토큰|tokens|list)$/i, 'tokens'],
  [/^(도움말|도움|help|\?)$/i, 'help'],
];

/** Words that are never a token name. */
const FILLER = new Set([
  '사', '사줘', '사자', '살래', '매수', 'buy', '팔아', '팔아줘', '팔자', '팔래', '매도', 'sell', 'of', 'for', 'worth',
  '달러어치', '불', '불어치', '어치', 'usd', '$', '전부', '다', '전량', '모두', 'all', '절반', '반', 'half', '만', '좀', '코인',
]);

const wordsOf = (text: string) => text.split(/[\s,]+/).filter(Boolean);

function tokenIn(chain: ChainSettings, text: string): { token?: TokenInfo; word?: string } {
  const words = wordsOf(text).filter((w) => !FILLER.has(w.toLowerCase()) && !NUMBER_WORD.test(w));
  let cash: TokenInfo | undefined;
  // Longest words first, so "베이비도지" is tried before a shorter word that is part of it.
  for (const w of [...words].sort((a, b) => b.length - a.length)) {
    const bare = w.replace(/(을|를|은|는|이|가|도|로|으로)$/u, '');
    for (const candidate of [w, bare, bare.replace(/(코인|토큰)$/u, '')]) {
      const t = candidate ? findToken(chain, candidate) : undefined;
      // "usdt" or "달러" next to another token is the unit of the amount, not the thing to trade.
      if (t?.symbol === CASH_SYMBOL) cash = t;
      else if (t) return { token: t };
    }
  }
  return cash ? { token: cash } : { word: words[0] };
}

export function parseIntent(chain: ChainSettings, raw: string): Intent {
  // "1,000" is one thousand. Any other comma inside a number is unclear, so the bot asks again.
  const text = raw.trim().replace(/(\d),(?=\d{3}(?!\d))/g, '$1');
  for (const [re, kind] of SIMPLE) if (re.test(text)) return { kind } as Intent;

  const wantsSell = SELL.test(text);
  const wantsBuy = !wantsSell && BUY.test(text);
  if (!wantsBuy && !wantsSell) return { kind: 'unknown', reason: 'unclear' };

  const { token, word } = tokenIn(chain, text);
  if (!token) return { kind: 'unknown', reason: 'no-token', word };
  if (token.symbol === CASH_SYMBOL) return { kind: 'unknown', reason: 'cash-token' };
  if (token.swapProviders.length === 0) return { kind: 'unknown', reason: 'not-tradable', word: token.symbol };

  if (wantsBuy) {
    if (/\d,\d/.test(text)) return { kind: 'unknown', reason: 'no-amount' };
    const m = wordsOf(text).map((w) => CASH_WORD.exec(w)).find(Boolean);
    if (!m) return { kind: 'unknown', reason: 'no-amount' };
    return { kind: 'buy', token, spend: m[1] };
  }

  if (/(전부|전량|모두|다\s|다$|all)/i.test(text)) return { kind: 'sell', token, fraction: 1 };
  if (/(절반|반\s|반$|half)/i.test(text)) return { kind: 'sell', token, fraction: 0.5 };
  const pct = /(\d+(?:\.\d+)?)\s*(%|퍼센트|프로)/.exec(text);
  if (pct) {
    const f = Number(pct[1]) / 100;
    if (f > 0 && f <= 1) return { kind: 'sell', token, fraction: f };
  }
  return { kind: 'unknown', reason: 'no-amount' };
}
