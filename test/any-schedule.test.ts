// A buy that is asked for every day, week or month comes when the clock on the person's wall shows the hour
// they have named: in every time zone there is, and also on the days on which the clocks are changed. What
// is right is looked up here minute by minute.
import { describe, expect, it } from 'vitest';
import { type PlanTime, clockIn, dayBegan, dayIn, nextDue } from '../src/core/schedule.js';
import { type Chance, chanceOf, seeds } from './chance.js';

const MINUTE = 60_000;
const DAY = 86_400_000;
const ZONES = Intl.supportedValuesOf('timeZone');

/** What a clock there shows, as one number, and the day of the week. Written with other means than the code itself. */
const formats = new Map<string, Intl.DateTimeFormat>();
function wall(zone: string, at: number): { day: string; time: string; weekday: number; date: number } {
  if (!formats.has(zone)) formats.set(zone, new Intl.DateTimeFormat('sv-SE', { timeZone: zone, dateStyle: 'short', timeStyle: 'short' }));
  const [day, time] = formats.get(zone)!.format(at).split(' ') as [string, string];
  return { day, time, weekday: new Date(`${day}T00:00:00Z`).getUTCDay(), date: Number(day.slice(8)) };
}
/** How far that clock is ahead of the one in Greenwich, in minutes. */
const ahead = (zone: string, at: number): number => {
  const { day, time } = wall(zone, at);
  return Math.round((Date.parse(`${day}T${time}:00Z`) - Math.floor(at / MINUTE) * MINUTE) / MINUTE);
};
/** A day on which the clocks there are changed, some time in these years, or any day where that is never done. */
function whenChanged(c: Chance, zone: string, from: number): number {
  const start = from + c.whole(0, 700) * DAY;
  for (let at = start; at < start + 370 * DAY; at += DAY) if (ahead(zone, at) !== ahead(zone, at + DAY)) return at;
  return start;
}
const pad = (n: number) => String(n).padStart(2, '0');

describe('when a scheduled buy is due', () => {
  it.each(seeds(150))('is when the clock on the wall shows it, and once each time (%i)', (seed) => {
    const c = chanceOf(seed);
    const zone = c.some(0.3) ? c.pick(['Asia/Seoul', 'America/New_York', 'Europe/Berlin', 'Australia/Lord_Howe', 'Asia/Kathmandu', 'America/Sao_Paulo', 'Africa/Cairo', 'Pacific/Apia', 'UTC']) : c.pick(ZONES);
    const change = whenChanged(c, zone, Date.UTC(2026, 0, 1));
    const begin = c.some(0.7) ? change - DAY + Math.floor(c.next() * 2 * DAY) : Date.UTC(2026, 0, 1) + Math.floor(c.next() * 1_000 * DAY);
    const every = c.pick(['day', 'day', 'week', 'month'] as const);
    const plan: PlanTime = { every, hour: c.some(0.5) ? c.whole(0, 3) : c.whole(0, 23), minute: c.pick([0, 0, 15, 30, 59]), ...(every === 'week' && { weekday: c.whole(0, 6) }), ...(every === 'month' && { monthday: c.whole(1, 28) }) };
    const time = `${pad(plan.hour)}:${pad(plan.minute)}`;
    const fits = (w: ReturnType<typeof wall>) => (every === 'week' ? w.weekday === plan.weekday : every === 'month' ? w.date === plan.monthday : true);
    const say = (at: number) => `${zone} ${JSON.stringify(plan)}: ${wall(zone, at).day} ${wall(zone, at).time} (${new Date(at).toISOString()})`;

    let last = begin;
    for (let round = 0; round < 3; round++) {
      const due = nextDue(plan, zone, last);
      expect(due, say(due)).toBeGreaterThan(last);
      const shows = wall(zone, due);
      expect(fits(shows), say(due)).toBe(true);
      // The one night on which that hour is left out it is as much later as the clocks have jumped.
      const jumped = ahead(zone, due) - ahead(zone, due - DAY);
      const isThere = Array.from({ length: 26 * 60 }, (_, i) => due - 25 * 60 * MINUTE + i * MINUTE).concat(due).some((at) => wall(zone, at).day === shows.day && wall(zone, at).time === time);
      if (isThere) expect(shows.time, say(due)).toBe(time);
      else expect(wall(zone, due - jumped * MINUTE).time === time || Date.parse(`2026-01-01T${shows.time}Z`) - Date.parse(`2026-01-01T${time}Z`) === jumped * MINUTE, say(due)).toBe(true);
      // None before it was passed over. The day of the last one is over: a clock that is set back shows the hour twice, and it is asked for once.
      for (let at = Math.ceil((last + 1) / MINUTE) * MINUTE; at < due && at < last + 40 * DAY; at += every === 'day' ? MINUTE : 15 * MINUTE) {
        const w = wall(zone, at);
        if (w.time === time && fits(w)) expect(round > 0 && w.day === wall(zone, last).day, `${say(at)} was passed over, and ${say(due)} was named`).toBe(true);
      }
      last = due;
    }
  });

  it.each(seeds(60))('a day begins when the clock shows midnight, or right after it where there is none (%i)', (seed) => {
    const c = chanceOf(seed);
    const zone = c.pick(ZONES);
    const at = whenChanged(c, zone, Date.UTC(2026, 0, 1)) + Math.floor(c.next() * 2 * DAY);
    const began = dayBegan(zone, at);
    const say = `${zone} ${new Date(at).toISOString()} -> ${new Date(began).toISOString()} ${wall(zone, began).day} ${wall(zone, began).time}`;
    expect(began, say).toBeLessThanOrEqual(at);
    expect(dayIn(zone, began), say).toBe(dayIn(zone, at));
    expect(wall(zone, began - MINUTE).day, say).not.toBe(wall(zone, at).day);
    expect(pad(clockIn(zone, at).hour), say).toBe(wall(zone, at).time.slice(0, 2));
  });
});
