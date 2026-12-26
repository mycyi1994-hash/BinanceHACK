// Where a trade or a payment stands, in the words that the bot and the phone share: what the phone says of
// a step, what the bot makes of that together with what the chain shows, and what becomes of an order
// that was made in the chat.

/** What the phone can say of a step that it has the yes for. */
export const SAID = ['handed', 'going', 'unknown', 'done', 'failed'] as const;

/**
 * `handed`: the phone is handing it over, and nobody knows yet whether it arrives. `going`:
 * AnomaPay has it. `unknown`: the phone could not learn how it ended. `lost`: it did not show up
 * in time, and the person was told so. `done` and `failed`: the phone says so. `seen`: the chain
 * has shown it, and that is the last word on it.
 */
export type Stand = (typeof SAID)[number] | 'lost' | 'seen';

/**
 * `pending`: it waits for the yes. `handed`: one phone has been given it and is handing it over at this
 * moment. `sent`: AnomaPay took it, and needs about a minute to finish. `unknown`: the phone could not
 * learn how it ended; the chain will tell.
 */
export type OrderStatus = 'pending' | 'handed' | 'sent' | 'filled' | 'failed' | 'cancelled' | 'expired' | 'unknown';

/** AnomaPay has it, or may have it: nobody can stop it any more, and nobody knows yet how it ends. */
export const isOnItsWay = (at: Stand | OrderStatus): boolean => at === 'handed' || at === 'going' || at === 'sent' || at === 'unknown';
