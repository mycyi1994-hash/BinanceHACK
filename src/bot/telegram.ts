// The Telegram side: turns chat updates into engine calls and engine replies into messages.
import { existsSync } from 'node:fs';
import { Bot, GrammyError, InlineKeyboard, InputFile } from 'grammy';
import type { InlineKeyboardButton } from 'grammy/types';
import { secretIn } from '../core/backup.js';
import { uncover } from '../core/html.js';
import type { Lang } from '../core/lang.js';
import { NoAnswer, inTime, pause } from '../core/patience.js';
import type { Button, Engine, Reply } from './engine.js';
import { Lately } from './lately.js';
import { Limiter } from './limiter.js';
import { HOLD_S } from './listen.js';
import { Operator } from './operator.js';
import type { Announce } from './post.js';
import type { Records, UserRecord } from './records.js';
import { wordsOf } from './said.js';
import { WORDS } from './texts.js';
import { Gate, Lines } from './turns.js';

type BotInfo = NonNullable<ConstructorParameters<typeof Bot>[1]>['botInfo'];

interface BotOptions {
  /** Skips the start-up call to Telegram; tests pass it so they need no network. */
  botInfo?: BotInfo;
  /** Where Telegram's Bot API answers, if not at its usual address. */
  apiRoot?: string;
  operator?: Operator;
  /** Messages and presses one person may send at once, and how fast they come back. */
  limiter?: Limiter;
  /** Public address of the phone screens. */
  appUrl?: string;
  /** They open inside Telegram, and the button next to the message box leads there, too. Otherwise in the phone's browser. */
  miniApp?: boolean;
  /** Told whenever a person writes or presses something. */
  onHere?: (userId: number) => void;
  /** Milliseconds between two messages going out. */
  apartMs?: number;
}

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
/** What Telegram has refused stays refused, however often it is asked. "Too many requests" is no refusal. */
const isRefusal = (e: unknown) => code(e) >= 400 && code(e) < 500 && code(e) !== 429;
/** For the bot there is no such chat: the person has blocked it, or never pressed Start. */
const isClosed = (e: unknown) => code(e) === 403 || (code(e) === 400 && /chat not found/i.test(String(e)));
/** Telegram signs people in only at the address that @BotFather has for this bot. */
const isStrange = (e: unknown) => /DOMAIN_INVALID/.test(String(e));
/** Telegram takes about thirty messages a second from one bot. */
const APART_MS = 40;
/** So long it is tried to bring one message into a chat. */
const PATIENCE_MS = 60_000;
/** When Telegram itself names a time to wait, it will take the message after that. So long nobody's question is dropped. */
const FLOOD_MS = 15 * 60_000;
/** An answer that takes longer than this is worth a "typing …". */
const TYPING_MS = 700;
/** After so long without an answer, one question to Telegram counts as failed. The question for news is one that Telegram holds open by itself. */
const LIMIT_MS = 20_000;
/** When one has failed like that, the next ones may take as long as this. A Telegram that is only slow has taken the message, and would get it again and again. */
const SLOW_MS = 60_000;
/** Whoever corrects what they typed last is answered anew, within this time. */
const CORRECTED_MS = 10 * 60_000;

/**
 * Asks Telegram, and once more when that was too much at once, after as long as Telegram says.
 * `patient`: also when the line broke or Telegram is in trouble, after one second, three, nine and
 * so on. If only the answer was lost, a message comes twice that way. Better than never.
 */
async function insist<T>(ask: () => Promise<T>, patient: boolean): Promise<T> {
  const began = performance.now();
  for (let next = 1_000; ; next *= 3) {
    try {
      return await ask();
    } catch (e) {
      const asked = e instanceof GrammyError ? e.parameters.retry_after : undefined;
      const rest = asked !== undefined ? Math.max(asked, 1) * 1000 : patient && !isRefusal(e) ? next : Infinity;
      if (performance.now() - began + rest > (patient && asked !== undefined ? FLOOD_MS : PATIENCE_MS)) throw e;
      await pause(rest);
    }
  }
}

export function createBot(token: string, engine: Engine, store: Records, o: BotOptions = {}) {
  const bot = new Bot(token, { ...(o.botInfo && { botInfo: o.botInfo }), ...(o.apiRoot && { client: { apiRoot: o.apiRoot } }) });
  let limit = LIMIT_MS;
  bot.api.config.use(async (ask, method, payload, signal) => {
    const [began, held] = [performance.now(), method === 'getUpdates'];
    try {
      const said = await inTime(limit + (held ? HOLD_S * 1000 : 0), (mine) => ask(method, payload, mine as unknown as typeof signal), signal as AbortSignal | undefined);
      if (!held && performance.now() - began < LIMIT_MS) limit = LIMIT_MS;
      return said;
    } catch (e) {
      if (e instanceof NoAnswer) limit = SLOW_MS;
      throw e;
    }
  });
  const limiter = o.limiter ?? new Limiter(20, 20_000);
  const warned = new Limiter(1, 20_000);
  const wheels = new Limiter(20, 20_000);
  /** Answers to a typed secret, and to what cannot be read. The five photos of an album get one. */
  const secrets = new Limiter(5, 20_000);
  const unreadable = new Limiter(1, 3_000);
  const typed = new Lately<{ message: number; text: string }>(CORRECTED_MS);
  store.whenLeaving((id) => typed.drop(id));
  const words = (userId: number) => WORDS[store.user(userId).lang ?? 'en'];

  const operator = o.operator ?? new Operator(undefined, async () => undefined);
  const notAnswered = (e: unknown) => operator.report('A message could not be answered', e);
  const updates = new Lines();
  /** What the bot says by itself waits in a line of its own: while that does not get through, a pressed button is still answered. */
  const answers = new Lines();
  const news = new Lines();
  const gate = new Gate(o.apartMs ?? APART_MS);

  const opens: Opens = o.miniApp ? 'inside' : 'signedIn';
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
      operator.report('Telegram does not know that the address of the phone screens belongs to this bot, so nobody is signed in there', `Send /setdomain to @BotFather, choose this bot and send ${o.appUrl}`);
      return ask('plain');
    });

  /** Shows one reply, in place of the message it stands for or as a new one. */
  const show = async (chatId: number, r: Reply, patient: boolean, pressed?: number): Promise<void> => {
    const over = r.replaces ? store.order(r.replaces)?.messageId : r.edit ? pressed : undefined;
    const stands = over !== undefined && (await insist(() => evenIfStrange((how) => bot.api.editMessageText(chatId, over, r.text, look(r, how))), patient).then(
      () => true,
      (e: unknown) => {
        // A line that broke is no reason to leave the old message as it is and write a second one.
        if (code(e) !== 400) throw e;
        // "Not modified": it says exactly this already. Anything else, such as deleted: a new message.
        return /not modified/i.test(String(e));
      },
    ));
    const id = stands ? over : (await insist(() => evenIfStrange((how) => bot.api.sendMessage(chatId, r.text, { ...look(r, how), ...(r.quiet && { disable_notification: true }) })), patient)).message_id;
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
    return (await Promise.all(messages.map((m) => insist(() => bot.api.deleteMessage(chatId, m), true).then(() => true, isGone)))).every(Boolean);
  };

  /** Answers what somebody typed. `gone`: that message is being taken out already. */
  const answerText = async (chatId: number, userId: number, text: string, message: number, gone?: Promise<boolean>): Promise<void> => {
    const replies = await engine.onText(userId, text, message);
    for (const r of replies) {
      if (!r.wipe) continue;
      typed.drop(userId);
      if (!(await (gone ?? takeOut(chatId, [message, ...(r.wipeAlso ?? [])])))) r.text = r.wipe;
    }
    await send(chatId, replies);
  };

  /** Reading the chain or a price can take a moment. Then the chat shows that something is on its way, unless many others wait for their answers. */
  const patiently = <T>(chatId: number, answer: () => Promise<T>): Promise<T> => {
    const typing = setTimeout(() => void (gate.crowded || bot.api.sendChatAction(chatId, 'typing').catch(() => undefined)), TYPING_MS);
    return answer().finally(() => clearTimeout(typing));
  };

  // Money talk belongs in a private chat only: groups and channels are ignored.
  const chat = bot.chatType('private');
  /** Where the button next to the message box leads: only into Telegram itself. Otherwise it is the list of commands, which needs no words. */
  const beside = o.miniApp ? o.appUrl : undefined;
  /**
   * It speaks the person's language too. Until then it is the one that every chat has, in English, see `setProfile`.
   * One of its own opens the address it was made with, so it is made anew when the bot has moved. `was`: what this chat
   * had. For somebody who is forgotten, and where the screens open in the browser by now, it goes back to that of a stranger.
   */
  const nameWalletButton = async (id: number, was: Pick<UserRecord, 'buttonLang' | 'buttonUrl'>): Promise<void> => {
    const url = beside;
    if (!url || !store.has(id)) {
      if (was.buttonLang) await bot.api.setChatMenuButton({ chat_id: id });
      if (store.has(id) && was.buttonLang) store.update(id, (x) => void Object.assign(x, { buttonLang: undefined, buttonUrl: undefined }));
      return;
    }
    const { lang = 'en' } = store.user(id);
    if (was.buttonLang ? was.buttonLang === lang && was.buttonUrl === url : lang === 'en') return;
    await bot.api.setChatMenuButton({ chat_id: id, menu_button: walletButton(lang, url) });
    store.update(id, (x) => void Object.assign(x, { buttonLang: lang, buttonUrl: url }));
  };
  /**
   * The same for everybody whose button still opens an address that the bot has left, whether they write or not.
   * Rejects when Telegram did not answer. Whoever has closed the chat gets theirs once they write again.
   */
  const moved = async (): Promise<void> => {
    for (const { id, buttonLang, buttonUrl, blocked } of store.users()) {
      if (!buttonLang || buttonUrl === beside || blocked) continue;
      await gate.pass(false);
      // In their turn, and as they are by then: they may just have chosen another language, or be forgotten.
      await updates.run(id, () => insist(() => nameWalletButton(id, store.user(id)), false)).catch((e) => {
        if (!isRefusal(e)) throw e;
      });
    }
  };

  chat.use(async (ctx, next) => {
    if (!ctx.from) return;
    const { id, language_code } = ctx.from;
    // Not waited for: an answer that takes seconds, such as a balance read from the chain, must
    // not hold up the next person's message.
    const inTurn = (job: () => Promise<void>): void => {
      void updates.run(ctx.chat.id, async () => {
        // In their turn as well: what was written after "forget me" comes from somebody new.
        engine.see(id, language_code);
        o.onHere?.(id);
        const { buttonLang, buttonUrl } = store.user(id);
        await job();
        await nameWalletButton(id, { buttonLang, buttonUrl });
      }).catch(notAnswered);
    };
    const written = ctx.message ?? ctx.editedMessage;
    const text = wordsOf(written);
    if (written && secretIn(text)) {
      // The secret of an account leaves the chat at once: before the limit, before its turn, and
      // whatever kind of message it came in.
      const gone = takeOut(ctx.chat.id, [written.message_id]);
      if (secrets.take(id)) inTurn(() => answerText(ctx.chat.id, id, text, written.message_id, gone));
      return;
    }
    if (ctx.editedMessage) {
      // What was typed last and reads otherwise now is answered again. Telegram also reports changes that nobody made.
      const last = typed.of(id);
      if (last?.message !== ctx.editedMessage.message_id || last.text === text) return;
    }
    if (!limiter.take(id)) {
      // Without an answer the pressed button would go on spinning. Whoever presses without end is no person.
      if (ctx.callbackQuery && wheels.take(id)) void ctx.answerCallbackQuery().catch(() => undefined);
      if (warned.take(id)) void send(ctx.chat.id, [{ text: words(id).tooFast }]).catch(notAnswered);
      return;
    }
    if (written?.text || written?.rich_message) typed.note(id, { message: written.message_id, text });
    inTurn(next);
  });
  chat.command('start', async (ctx) => send(ctx.chat.id, await engine.onStart(ctx.from.id, ctx.match)));
  chat.command('id', async (ctx) => send(ctx.chat.id, [{ text: words(ctx.from.id).yourId(ctx.from.id) }]));
  // For whoever runs the bot. For anyone else it is a word the bot does not know.
  chat.command('stats', async (ctx, next) => {
    if (!operator.is(ctx.from.id)) return next();
    const { accounts, trades, practising, practiceTrades } = engine.totals();
    await send(ctx.chat.id, [{ text: `${accounts} accounts, ${trades} trades\n${practising} people tried practice, ${practiceTrades} practice trades` }]);
  });
  chat.on(['message:text', 'edited_message:text', 'message:rich_message', 'edited_message:rich_message'], async (ctx) => {
    await patiently(ctx.chat.id, () => answerText(ctx.chat.id, ctx.from.id, wordsOf(ctx.msg), ctx.msg.message_id));
  });
  // A photo, a voice message, a sticker: say so instead of staying silent. What Telegram itself
  // writes into a chat, such as "message pinned", needs no answer.
  chat.on(['message:file', 'message:paid_media', 'message:story', 'message:contact', 'message:location', 'message:poll', 'message:dice', 'message:game', 'message:checklist', 'message:widget'], async (ctx) => {
    const { onlyText, b } = words(ctx.from.id);
    if (unreadable.take(ctx.from.id)) await send(ctx.chat.id, [{ text: onlyText, buttons: [[{ text: b.menu, data: 'menu' }]] }]);
  });
  chat.on('callback_query:data', async (ctx) => {
    // The wheel on the button is gone with that.
    void ctx.answerCallbackQuery().catch(() => undefined);
    const replies = await patiently(ctx.chat.id, () => engine.onButton(ctx.from.id, ctx.callbackQuery.data));
    await send(ctx.chat.id, replies, ctx.callbackQuery.message?.message_id);
  });
  bot.catch((err) => notAnswered(err.error));

  /** When every message that came in has been answered. */
  const idle = async () => {
    await updates.idle();
    await answers.idle();
  };
  return { bot, send, announce, idle, moved };
}

const walletButton = (lang: Lang, url: string) => ({ type: 'web_app' as const, text: WORDS[lang].profile.menuButton, web_app: { url: `${url}/` } });

/** What a bot can be asked in besides its own chat, and in topics. This one has no answers there, and would seem to be broken. */
const UNUSED = { can_join_groups: false, supports_inline_queries: false, supports_guest_queries: false, can_connect_to_business: false, has_topics_enabled: false };

/**
 * What people read before they press Start, the command list, and the button next to the message
 * box, in both languages. `picture`: a JPG file for a bot that has no picture yet. One that whoever
 * runs the bot has chosen stays, and without the file there is none. Throws if a part could not be set; the others are set all the same,
 * and only what is still missing is set when it is called again. `inside`: the phone screens open
 * inside Telegram, at this address.
 */
export async function setProfile({ api }: Pick<Bot, 'api'>, inside?: string, picture?: string): Promise<void> {
  /** Telegram lets these be changed only now and then. So what is right already is left alone. */
  const make = (wanted: unknown, now: () => Promise<unknown>, set: () => Promise<unknown>) => async () => {
    if (JSON.stringify(await now()) !== JSON.stringify(wanted)) await set();
  };
  const parts: Array<() => Promise<unknown>> = [];
  for (const [lang, language_code] of [['en', undefined], ['ko', 'ko']] as const) {
    const { short, about, commands } = WORDS[lang].profile;
    const list = Object.entries(commands).map(([command, description]) => ({ command, description }));
    parts.push(
      make(list, () => api.getMyCommands({ language_code }), () => api.setMyCommands(list, { language_code })),
      make({ short_description: short }, () => api.getMyShortDescription({ language_code }), () => api.setMyShortDescription(short, { language_code })),
      make({ description: about }, () => api.getMyDescription({ language_code }), () => api.setMyDescription(about, { language_code })),
    );
  }
  const button = inside ? walletButton('en', inside) : { type: 'commands' as const };
  parts.push(make(button, () => api.getChatMenuButton(), () => api.setChatMenuButton({ menu_button: button })));
  parts.push(async () => {
    const now = await api.getMe();
    if (Object.keys(UNUSED).some((x) => now[x as keyof typeof UNUSED])) await api.setMySettings(UNUSED);
  });
  if (picture && existsSync(picture)) {
    parts.push(async () => {
      const { id } = await api.getMe();
      if ((await api.getUserProfilePhotos(id, { limit: 1 })).total_count === 0) await api.setMyProfilePhoto({ type: 'static', photo: new InputFile(picture) });
    });
  }
  const failed: unknown[] = [];
  // One after another: sent at the same moment, Telegram kept the texts but lost the list.
  for (const part of parts) await part().catch((e) => failed.push(e));
  if (failed.length) throw failed[0];
}
