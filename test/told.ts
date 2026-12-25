// What the bot has written, as somebody reads it who has tapped the covers away. The covers
// themselves have tests of their own (covers.test.ts). What Telegram would not take, nobody reads.
import type { Reply } from '../src/bot/reply.js';
import { uncover } from '../src/core/html.js';
import { refusedBy } from './telegram-rules.js';

export const told = (replies: Array<Pick<Reply, 'text' | 'buttons'>>): string =>
  replies
    .map((r) => {
      const refused = refusedBy(r);
      if (refused) throw new Error(`Telegram would not take this: ${refused}\n${r.text}`);
      return uncover(r.text);
    })
    .join('\n---\n');

/** How the message about a trade begins that the person has made. */
export const receipt = (side: 'purchase' | 'sale', paid: string, got: string): string => `Your ${side} is done</b>\n${paid} → ${got}`;
/** And about one that nobody has told the bot of. */
export const elsewhere = (side: 'purchase' | 'sale', paid: string, got: string): string => `A ${side} was made. Was that you?</b>\n${paid} → ${got} (fee included)`;
