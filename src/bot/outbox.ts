// Brings messages into a chat: in their order, no faster than Telegram takes them, in the place of the message
// they stand for, and once more when a line broke or Telegram is in trouble.
import { Bot, GrammyError, InlineKeyboard } from 'grammy';
import type { InlineKeyboardButton } from 'grammy/types';
import { uncover } from '../core/html.js';
import { pause } from '../core/patience.js';
import type { Button, Reply } from './engine.js';
import { Operator, reasonOf } from './operator.js';
import type { Announce } from './post.js';
import type { Records } from './records.js';
import { Gate, Lines } from './turns.js';

/**
 * How the phone screens open. `inside`: as a Mini App of Telegram. `signedIn`: in the phone's browser, and Telegram adds
 * who it is that opens them, if they agree. `plain`: without that, where Telegram does not know the address for the bot's.
 */
type Opens = 'inside' | 'signedIn' | 'plain';

function buttonOf(b: Button, opens: Opens): InlineKeyboardButton {
  const style = b.style ? { style: b.style } : {};
  if (b.webApp) return { text: b.text, ...{ inside: { web_app: { url: b.webApp } }, signedIn: { login_url: { url: b.webApp } }, plain: { url: b.webApp } }[opens], ...style };
  if (b.url) return { text: b.text, url: b.url, ...style };
  return { text: b.text, callback_data: b.data ?? 'menu', ...style };
}

function keyboardOf(reply: Reply, opens: Opens): InlineKeyboard | undefined {
  const rows = (reply.buttons ?? []).filter((row) => row.length > 0);
  return rows.length ? new InlineKeyboard(rows.map((row) => row.map((b) => buttonOf(b, opens)))) : undefined;
}

const code = (e: unknown): number => (e instanceof GrammyError ? e.error_code : 0);
/** Telegram does not know the token. That is no word about the message, and may be over in a minute (see listen.ts). */
const isStranger = (e: unknown) => code(e) === 401 || code(e) === 404;
/** What Telegram has refused stays refused, however often it is asked. "Too many requests" is no refusal. */
export const isRefusal = (e: unknown) => code(e) >= 400 && code(e) < 500 && code(e) !== 429 && !isStranger(e);
/** Nobody was there to take it, so it does not stand in the chat. Where a line breaks in the middle, it may. */
const isAway = (e: unknown) => isStranger(e) || code(e) >= 500 || /ECONNREFUSED|ENOTFOUND|EAI_AGAIN|ENETUNREACH|EHOSTUNREACH/.test(reasonOf(e));
/** For the bot there is no such chat: the person has blocked it, or never pressed Start. */
const isClosed = (e: unknown) => code(e) === 403 || (code(e) === 400 && /chat not found/i.test(String(e)));
/** Telegram signs people in only at the address that @BotFather has for this bot. */
const isStrange = (e: unknown) => /DOMAIN_INVALID/.test(String(e));
/** Telegram takes about thirty messages a second from one bot. */
const APART_MS = 40;
/** So long it is tried to bring one message into a chat. */
const PATIENCE_MS = 60_000;
/** The same while Telegram itself names a time to wait, or is not there at all: a question that it has handed over right before is not dropped for that. */
const AWAY_MS = 15 * 60_000;
/** It is never asked more seldom than this, so that nobody waits long once it is back. */
const SELDOM_MS = 30_000;

/**
 * Asks Telegram, and once more when that was too much at once, after as long as Telegram says.
 * `patient`: also when the line broke or Telegram is in trouble, after one second, three, nine and
 * so on. If only the answer was lost, a message comes twice that way. Better than never, for a minute.
 */
export async function insist<T>(ask: () => Promise<T>, patient: boolean): Promise<T> {
  const began = performance.now();
  for (let next = 1_000; ; next = Math.min(next * 3, SELDOM_MS)) {
    try {
      return await ask();
    } catch (e) {
      const asked = e instanceof GrammyError ? e.parameters.retry_after : undefined;
      const rest = asked !== undefined ? Math.max(asked, 1) * 1000 : patient && !isRefusal(e) ? next : Infinity;
      if (performance.now() - began + rest > (patient && (asked !== undefined || isAway(e)) ? AWAY_MS : PATIENCE_MS)) throw e;
      await pause(rest);
    }
  }
}

interface OutboxOptions {
  operator: Operator;
  /** Public address of the phone screens, and whether they open inside Telegram. */
  appUrl?: string;
  miniApp?: boolean;
  /** Milliseconds between two messages going out. */
  apartMs?: number;
}

export function outbox({ api }: Pick<Bot, 'api'>, store: Records, { operator, appUrl, miniApp, apartMs = APART_MS }: OutboxOptions) {
  /** What the bot says by itself waits in a line of its own: while that does not get through, a pressed button is still answered. */
  const answers = new Lines();
  const news = new Lines();
  const gate = new Gate(apartMs);

  const opens: Opens = miniApp ? 'inside' : 'signedIn';
  const look = (r: Reply, how: Opens = opens) => ({
    parse_mode: 'HTML' as const,
    reply_markup: keyboardOf(r, how),
    // A picture goes along as a large link preview: unlike a photo, such a message can still take the place of any other.
    link_preview_options: r.picture ? { url: r.picture, prefer_large_media: true, show_above_text: true } : { is_disabled: true },
  });

  /** Better a page that does not know who opens it than no answer at all. Whoever runs the bot hears what is missing. */
  const evenIfStrange = <T>(ask: (how: Opens) => Promise<T>): Promise<T> =>
    ask(opens).catch((e) => {
      if (!isStrange(e)) throw e;
      operator.report('Telegram does not know that the address of the phone screens belongs to this bot, so nobody is signed in there', `Send /setdomain to @BotFather, choose this bot and send ${appUrl}`);
      return ask('plain');
    });

  /** Shows one reply, in place of the message it stands for or as a new one. */
  const show = async (chatId: number, r: Reply, patient: boolean, pressed?: number): Promise<void> => {
    const over = r.replaces ? store.order(r.replaces)?.messageId : r.edit ? pressed : undefined;
    const stands = over !== undefined && (await insist(() => evenIfStrange((how) => api.editMessageText(chatId, over, r.text, look(r, how))), patient).then(
      () => true,
      (e: unknown) => {
        // A line that broke is no reason to leave the old message as it is and write a second one.
        if (code(e) !== 400) throw e;
        // "Not modified": it says exactly this already. Anything else, such as deleted: a new message.
        return /not modified/i.test(String(e));
      },
    ));
    const id = stands ? over : (await insist(() => evenIfStrange((how) => api.sendMessage(chatId, r.text, { ...look(r, how), ...(r.quiet && { disable_notification: true }) })), patient)).message_id;
    if (r.card) store.updateOrder(r.card, (x) => (x.messageId = id));
  };

  /** False: they do not all stand in the chat, because it is closed to the bot or they are not wanted any more. Rejects when Telegram did not take one. */
  const deliver = async (chatId: number, replies: Reply[], how: { first: boolean; patient: boolean; pressed?: number; wanted?: () => boolean }): Promise<boolean> => {
    for (const r of replies) {
      await gate.pass(how.first);
      if (how.wanted && !how.wanted()) return false;
      try {
        await show(chatId, r, how.patient, how.pressed);
      } catch (e) {
        if (isClosed(e)) {
          // The bot stops looking after them until they write again.
          store.update(chatId, (x) => (x.blocked = true));
          return false;
        }
        if (code(e) !== 400) throw e;
        // Telegram will never take this one, and the fault is the bot's. Whatever comes after it does not wait for that.
        operator.report('Telegram refuses a message', e);
      }
    }
    return true;
  };
  /**
   * Answers go out in the order they were given, whoever gives them. Nothing in them is covered:
   * whoever has just written or pressed something is looking at the chat.
   */
  const send = async (chatId: number, replies: Reply[], pressed?: number): Promise<void> => {
    const open = replies.map((r) => ({ ...r, text: uncover(r.text) }));
    if (open.length) await answers.run(chatId, () => deliver(chatId, open, { first: true, patient: true, pressed }));
  };
  /** What the bot says by itself is not insisted on here: it comes again (see post.ts). */
  const announce: Announce = (chatId, reply, first, wanted) => news.run(chatId, () => deliver(chatId, [reply], { first, patient: false, wanted }));

  /** Takes messages out of the chat. False: one of them is still there. */
  const takeOut = async (chatId: number, messages: number[]): Promise<boolean> => {
    const isGone = (e: unknown) => /message to delete not found/i.test(String(e));
    return (await Promise.all(messages.map((m) => insist(() => api.deleteMessage(chatId, m), true).then(() => true, isGone)))).every(Boolean);
  };

  return { send, announce, takeOut, gate, idle: () => answers.idle() };
}
