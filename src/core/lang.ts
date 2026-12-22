// The two languages everything is written in. English unless the person's own setting says Korean.
export type Lang = 'en' | 'ko';

/** From a language tag such as Telegram's `language_code` or the browser's `navigator.language`. */
export function langOf(tag: string | undefined | null): Lang {
  return /^ko\b/i.test(tag ?? '') ? 'ko' : 'en';
}

/** Where a person's day starts, until the phone tells their real time zone. */
export const zoneOf = (lang: Lang): string => (lang === 'ko' ? 'Asia/Seoul' : 'UTC');
