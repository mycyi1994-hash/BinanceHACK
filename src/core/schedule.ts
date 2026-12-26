// Scheduled buys and price alerts: what a person asked to be reminded of, and when it is due.
// Reaching the time or the price only makes the bot ask. Buying still needs the phone.
import { pad } from './format.js';
import { datesIn } from './lang.js';

export type Every = 'day' | 'week' | 'month';

export interface PlanTime {
  every: Every;
  /** The person's own clock. */
  hour: number;
  minute: number;
  /** 0 = Sunday. For `week`. */
  weekday?: number;
  /** 1 to 28. For `month`. */
  monthday?: number;
}

export interface Plan extends PlanTime {
  id: string;
  symbol: string;
  /** Cash per buy. */
  amount: number;
  /** The next time the person's clock shows that hour. */
  nextAt: number;
  /** So much later the bot asks: another moment each time, within SPREAD_MS. */
  late?: number;
  /** When it asked last, and the order that came of that. */
  askedAt?: number;
  order?: string;
  practice?: boolean;
}

/** A trade that is asked for later: once a price is there, or once it is better hidden. For how much, and how much of a holding in percent, as far as that was said. */
export interface Later {
  side: 'buy' | 'sell';
  amount?: number;
  share?: number;
}

export interface PriceAlert {
  id: string;
  symbol: string;
  when: 'above' | 'below';
  price: number;
  /** What the person wants to do at that price. The bot then asks for their yes to it, and never does it by itself. */
  then?: Later;
  /** That trade is one with pretend money. */
  practice?: boolean;
  /** The price when the alert was set, to say how far it has moved. */
  from: number;
  /** When it was reached. Set until the person has been told, even if the price turns again before that. */
  hitAt?: number;
}

/**
 * A buy that comes at the same minute day after day is easy to recognise in the public record, and
 * all of them belong to one person then. So the bot asks some time within the hour that was named.
 */
export const SPREAD_MS = 3600_000;
export const asksAt = (p: Plan): number => p.nextAt + (p.late ?? 0);

interface Clock {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
}

/** Whether this name is a time zone this machine knows. */
export function isZone(zone: string): boolean {
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: zone });
    return true;
  } catch {
    return false;
  }
}

/** What a clock on the wall in `zone` shows at this moment. */
export function clockIn(zone: string, at: number): Clock {
  const parts = datesIn('en', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(at);
  const get = (type: string) => parts.find((p) => p.type === type)!.value;
  return { year: +get('year'), month: +get('month'), day: +get('day'), hour: +get('hour'), minute: +get('minute') };
}

/** The calendar day in `zone`, as 2026-12-22. */
export function dayIn(zone: string, at: number): string {
  const c = clockIn(zone, at);
  return `${c.year}-${pad(c.month)}-${pad(c.day)}`;
}

/** The moment at which a clock in `zone` shows this date and time. */
function momentOf(zone: string, year: number, month: number, day: number, hour: number, minute: number): number {
  const wanted = Date.UTC(year, month - 1, day, hour, minute);
  const missing = (at: number) => {
    const c = clockIn(zone, at);
    return wanted - Date.UTC(c.year, c.month - 1, c.day, c.hour, c.minute);
  };
  // One night a year has two of them. Looked for from the day before on, it is the first one, as in every calendar.
  let at = wanted - 86_400_000;
  // Two rounds are enough also on the days the clocks change.
  for (let i = 0; i < 2; i++) at += missing(at);
  // One night a year has no 2:30: the clocks jump over it. Then it is 3:30, as in every calendar, and not 1:30.
  return at + Math.max(0, missing(at));
}

/** When the day began in `zone` in which `at` lies. */
export function dayBegan(zone: string, at: number): number {
  const { year, month, day } = clockIn(zone, at);
  return momentOf(zone, year, month, day, 0, 0);
}

/** The first due moment after `after`. */
export function nextDue(p: PlanTime, zone: string, after: number): number {
  const today = clockIn(zone, after);
  for (let add = 0; add <= 62; add++) {
    const date = new Date(Date.UTC(today.year, today.month - 1, today.day + add));
    if (p.every === 'week' && date.getUTCDay() !== (p.weekday ?? 1)) continue;
    if (p.every === 'month' && date.getUTCDate() !== (p.monthday ?? 1)) continue;
    const at = momentOf(zone, date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate(), p.hour, p.minute);
    if (at > after) return at;
  }
  throw new Error('no due date found');
}

/** Alerts whose price has been reached, now or earlier without the person having been told, and what the coin costs now. */
export function alertsReached(alerts: readonly PriceAlert[], priceOf: (symbol: string) => number | undefined): Array<{ alert: PriceAlert; price: number }> {
  return alerts.flatMap((alert) => {
    const price = priceOf(alert.symbol);
    if (price === undefined) return [];
    return alert.hitAt !== undefined || (alert.when === 'above' ? price >= alert.price : price <= alert.price) ? [{ alert, price }] : [];
  });
}
