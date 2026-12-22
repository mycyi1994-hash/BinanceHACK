// What can go wrong with money, as codes. The wallet throws them; the screens turn them into one
// sentence a person can act on. The raw detail always stays in the diagnostics log.
import { InsufficientResourcesError } from '@anomaorg/anoma-app-sdk';
import { ApiError, PendingError } from '../../src/core/anomapay';
import { esc } from '../../src/bot/texts';
import type { Lang } from '../../src/core/lang';
import { PHONE, type PhoneWords } from './texts';

type Simple = { [K in keyof PhoneWords['trouble']]: PhoneWords['trouble'][K] extends string ? K : never }[keyof PhoneWords['trouble']];

export type Problem =
  | { code: Simple }
  | { code: 'listed'; coin: string }
  | { code: 'failed'; reason: string }
  | { code: 'notEnough'; coin: string; have: string }
  | { code: 'feeShort'; fee: string }
  | { code: 'orderOutdated'; coin: string; have: string; wanted: string };

export class Trouble extends Error {
  constructor(readonly problem: Problem) {
    super(Object.values(problem).join(' '));
    this.name = 'Trouble';
  }
}

/** Any failure as one sentence (HTML). */
export function explain(e: unknown, lang: Lang): string {
  const t = PHONE[lang].trouble;
  if (e instanceof Trouble) {
    const p = e.problem;
    switch (p.code) {
      case 'listed': return t.listed(esc(p.coin));
      case 'failed': return t.failed(esc(p.reason));
      case 'notEnough': return t.notEnough(esc(p.coin), p.have);
      case 'feeShort': return t.feeShort(esc(p.fee));
      case 'orderOutdated': return t.orderOutdated(esc(p.coin), p.have, p.wanted);
      default: return t[p.code];
    }
  }
  if (e instanceof PendingError) return t.pending;
  if (e instanceof InsufficientResourcesError) return t.short;
  if (e instanceof ApiError) {
    if (e.regionBlocked) return t.region;
    return t.server(e.status, typeof e.body === 'object' && e.body ? esc(JSON.stringify(e.body).slice(0, 200)) : '');
  }
  // Chain-library errors carry a short summary next to a very long message.
  const short = (e as { shortMessage?: unknown } | null)?.shortMessage;
  const message = typeof short === 'string' ? short : e instanceof Error ? e.message : String(e);
  if (/Failed to fetch|NetworkError|Load failed/i.test(message)) return t.offline;
  if (/^Not a plain number/.test(message)) return t.number;
  return esc(message);
}
