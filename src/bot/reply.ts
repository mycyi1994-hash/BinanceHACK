// What the bot says: a text, with buttons under it. No chat app is named here.
import type { Question } from '../core/orders.js';
import type { Rules } from '../core/rules.js';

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
  /** Only the reason in it, for a phone screen that has a heading of its own. */
  why?: string;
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
  /** The `data` of the button that a typed "yes" stands for, which is never one that moves money, and of the one for "no". */
  yes?: string;
  no?: string;
  /** This message asks for that limit: a number typed next is the answer. */
  rule?: keyof Rules;
  /** The message this answers gives a secret away: take it out of the chat first. If that fails, say this instead. */
  wipe?: string;
  /** Earlier messages that belong to it, by the numbers they came with. */
  wipeAlso?: number[];
  /** When it happened, if this tells of something that may be over for a while. */
  happened?: number;
  /** Arrives without a sound: nothing about it is urgent. */
  quiet?: boolean;
}

/** A question with two answers. Each has its button, and each may be typed. */
export const yesOrNo = (yes: Button, no: Button): Pick<Reply, 'yes' | 'no'> & { buttons: Button[][] } => ({ buttons: [[yes, no]], yes: yes.data, no: no.data });

/** Something the bot says by itself, without having been asked. */
export interface Word {
  userId: number;
  /** What it is about, such as a certain alert: while it is on its way to a person, it is not said to them again. */
  about: string;
  reply: Reply;
  /** To be called once the message has reached the chat. Until then the bot says it again next time. */
  told: () => void;
}

/** How much room a text takes on a button. A Korean sign and a picture are twice as wide as a Latin letter. */
export const widthOf = (text: string): number => [...text].reduce((n, c) => n + (/\p{Script=Hangul}|\p{Extended_Pictographic}/u.test(c) ? 2 : 1), 0);

/** Two in a row where both can be read in full there, otherwise one. */
export function rowsThatFit(buttons: Button[]): Button[][] {
  const rows: Button[][] = [];
  for (const b of buttons) {
    const last = rows.at(-1);
    if (last?.length === 1 && [...last, b].every((x) => widthOf(x.text) <= 18)) last.push(b);
    else rows.push([b]);
  }
  return rows;
}

/** Lays buttons out in rows of so many. */
export const rowsOf = <T>(items: T[], perRow: number): T[][] => Array.from({ length: Math.ceil(items.length / perRow) }, (_, i) => items.slice(i * perRow, (i + 1) * perRow));

/** The answer if it comes in time, otherwise nothing. */
export const within = <T>(ms: number, job: Promise<T> | undefined): Promise<T | undefined> =>
  Promise.race([Promise.resolve(job).catch(() => undefined), new Promise<undefined>((ok) => void setTimeout(() => ok(undefined), ms).unref?.())]);
