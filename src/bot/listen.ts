// Fetches what people write, with one long question to Telegram after another, until it is told to
// stop. Telegram being out of reach is no reason to end, and neither is a second program that uses
// the same token: the wallet's pages are served all the while, and Telegram is asked again, each
// time a little later, but never after more than half a minute.
import { setTimeout as pause } from 'node:timers/promises';
import { type Bot, GrammyError } from 'grammy';
import { reasonOf } from './operator.js';

/** Telegram holds the line for so many seconds, and then answers even if there is nothing new. */
export const HOLD_S = 30;
/** The pause after so many failures in a row. */
export const pauseAfter = (failed: number, firstMs = 1_000): number => Math.min(30_000, firstMs * 2 ** (failed - 1));
/** After so many refusals in a row, about a minute, a second program is not just on its way out. */
const TWIN_STAYS = 7;
/** A token that Telegram has known counts as taken back only after it was refused for so long: the wallet's pages end with the bot. */
const DOUBT_MS = 15 * 60_000;

export interface Listening {
  /** Ends it, also in the middle of a question or a pause. */
  stop: AbortSignal;
  /** Telegram has answered for the first time. */
  onReady?: () => void;
  /** An update that could not be handled. */
  onTrouble: (error: unknown) => void;
  /** Another program listens with the same token, and it stays. */
  onTwin: () => void;
  log?: (line: string) => void;
  /** The pause before the second try. */
  firstPauseMs?: number;
  /** So long a token that was good may be refused before it counts as taken back. */
  doubtMs?: number;
}

/** Ends when told to. Throws only when Telegram does not know the token. */
export async function listen(bot: Bot, { stop, onReady, onTrouble, onTwin, log = console.log, firstPauseMs, doubtMs = DOUBT_MS }: Listening): Promise<void> {
  const signal = stop as unknown as Parameters<Bot['api']['getMe']>[0];

  let failed = 0;
  /** Whether Telegram has known the token, and since when it does not any more. */
  let known = false;
  let doubted: number | undefined;
  /** Asks until there is an answer. None if it is told to stop first. */
  const answerTo = async <T>(question: () => Promise<T>): Promise<T | undefined> => {
    while (!stop.aborted) {
      try {
        const answer = await question();
        if (failed) log('Telegram answers again.');
        failed = 0;
        doubted = undefined;
        return answer;
      } catch (e) {
        if (stop.aborted) break;
        const { error_code: code, parameters } = e instanceof GrammyError ? e : { error_code: 0, parameters: undefined };
        if (code === 401 || code === 404) {
          doubted ??= performance.now();
          if (!known || performance.now() - doubted > doubtMs) throw new Error('Telegram rejected BOT_TOKEN. Copy the token again from @BotFather.');
        } else doubted = undefined;
        failed += 1;
        if (failed === 1) log(code === 409 ? 'Another program is listening with this BOT_TOKEN. Waiting for it to stop.' : `Telegram does not answer: ${reasonOf(e)} Trying again.`);
        if (failed === TWIN_STAYS && code === 409) onTwin();
        await pause(Math.max(pauseAfter(failed, firstPauseMs), (parameters?.retry_after ?? 0) * 1000), undefined, { signal: stop }).catch(() => undefined);
      }
    }
    return undefined;
  };

  const me = await answerTo(() => bot.api.getMe(signal));
  if (!me) return;
  bot.botInfo = me;
  known = true;
  onReady?.();
  await answerTo(() => bot.api.deleteWebhook({}, signal));
  let offset = 0;
  while (!stop.aborted) {
    const updates = await answerTo(() => bot.api.getUpdates({ offset, timeout: HOLD_S, allowed_updates: ['message', 'edited_message', 'callback_query'] }, signal));
    for (const update of updates ?? []) {
      offset = update.update_id + 1;
      await bot.handleUpdate(update).catch(onTrouble);
    }
  }
  // What was fetched last must not come again to whoever listens next.
  if (offset) await bot.api.getUpdates({ offset, limit: 1, timeout: 0 }).catch(() => undefined);
}
