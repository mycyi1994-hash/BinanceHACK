// What the bot says: a text, with buttons under it. No chat app is named here.
import type { Question } from '../core/orders.js';

/**
 * Put before a button's `data`: the answer then comes below the message the button is on, instead of
 * taking its place. For messages that tell what has happened to the money: they stay to be read again.
 */
export const BELOW = '+';

export interface Button {
  text: string;
  /** Sent back to the bot when pressed. */
  data?: string;
  /** Opens the phone screens at this address instead. */
  webApp?: string;
  /** Opens a web page. */
  url?: string;
  /**
   * At most one coloured button under a message, and one meaning for each colour: green moves money
   * or leads to its approval, blue is the one next step, red deletes. A question with several good
   * answers has none, so that the bot pushes nobody.
   */
  style?: 'success' | 'danger' | 'primary';
}

export interface Reply {
  /** Telegram HTML. */
  text: string;
  /** Address of a picture that is shown above the text. */
  picture?: string;
  buttons?: Button[][];
  /** Take the place of the message whose button was pressed, instead of adding another one. */
  edit?: boolean;
  /** This message shows that order: where it stands is remembered. */
  card?: string;
  /** Take the place of the message that shows that order. */
  replaces?: string;
  /** What this message asks. The next thing typed may be the answer. */
  asks?: Question;
  /** The message this answers gives a secret away: take it out of the chat first. If that fails, say this instead. */
  wipe?: string;
  /** Earlier messages that belong to it, by the numbers they came with. */
  wipeAlso?: number[];
  /** When it happened, if this tells of something that may be over for a while. */
  happened?: number;
}

/** Something the bot says by itself, without having been asked. */
export interface Word {
  userId: number;
  /** What it is about, such as a certain alert: while it is on its way to a person, it is not said to them again. */
  about: string;
  reply: Reply;
  /** To be called once the message has reached the chat. Until then the bot says it again next time. */
  told: () => void;
}

/** Lays buttons out in rows of so many. */
export const rowsOf = <T>(items: T[], perRow: number): T[][] => Array.from({ length: Math.ceil(items.length / perRow) }, (_, i) => items.slice(i * perRow, (i + 1) * perRow));

/** The answer if it comes in time, otherwise nothing. */
export const within = <T>(ms: number, job: Promise<T> | undefined): Promise<T | undefined> =>
  Promise.race([Promise.resolve(job).catch(() => undefined), new Promise<undefined>((ok) => void setTimeout(() => ok(undefined), ms).unref?.())]);
