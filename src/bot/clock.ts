// Whether this server knows what time it is. A phone whose own clock is wrong goes by the server that
// its page came from (miniapp/src/clock.ts), and a trade is good for one minute only. So a clock that
// is wrong here spoils the trades of phones whose own one is right.

/**
 * What to tell whoever runs the bot, if something is wrong. `block`: the time of the chain's newest
 * block, `now`: the time here, both in milliseconds. The nodes that name the block were at most two
 * seconds behind the chain (measured on 23 December 2026). One of them may fall further behind for a
 * while. So Telegram is heard as well: `ahead` is how far this clock is ahead of the time that it has
 * put on the last message, in milliseconds. While only one of the two says so, the clock is right.
 */
export function clockTrouble(block: number, now: number, ahead: number | undefined): string | undefined {
  const seconds = Math.round((now - block) / 1000);
  if (seconds > -20 && seconds < 120) return undefined;
  if (ahead === undefined || (ahead > -20_000 && ahead < 120_000)) return undefined;
  const off = Math.abs(seconds);
  return `It is about ${off < 120 ? `${off} seconds` : `${Math.round(off / 60)} minutes`} ${seconds < 0 ? 'behind' : 'ahead'}. The phones go by it, and a trade is good for one minute only, so trades fail. Let the server set its clock by itself (NTP)`;
}
