// The two languages everything is written in. English unless the person's own setting says Korean.
export type Lang = 'en' | 'ko';

/** From a language tag such as Telegram's `language_code` or the browser's `navigator.language`. */
export function langOf(tag: string | undefined | null): Lang {
  return /^ko\b/i.test(tag ?? '') ? 'ko' : 'en';
}

const kept = new Map<string, Intl.DateTimeFormat>();
/**
 * What writes a date in this language. To make one takes a dozen times as long as to use it, and the
 * bot looks at the clock of everybody every 30 seconds. So each is kept. There are some 600 time
 * zones, but whoever names one can spell it in many ways.
 */
export function datesIn(lang: Lang, how: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  const name = lang + JSON.stringify(how);
  const known = kept.get(name);
  if (known) return known;
  if (kept.size >= 1000) kept.clear();
  const made = new Intl.DateTimeFormat(lang === 'ko' ? 'ko-KR' : 'en-US', how);
  kept.set(name, made);
  return made;
}

/** Where a person's day starts, until the phone tells their real time zone. */
export const zoneOf = (lang: Lang): string => (lang === 'ko' ? 'Asia/Seoul' : 'UTC');
