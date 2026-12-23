// The Telegram side: turns chat updates into engine calls and engine replies into messages.
import { Bot, GrammyError, InlineKeyboard, InputFile } from 'grammy';
import type { InlineKeyboardButton } from 'grammy/types';
import type { Lang } from '../core/lang.js';
import { inTime } from '../core/patience.js';
import type { Button, Engine, Reply } from './engine.js';
import { Limiter } from './limiter.js';
import { HOLD_S } from './listen.js';
import type { Operator } from './operator.js';
import type { Records } from './records.js';
import { WORDS } from './texts.js';

type BotInfo = NonNullable<ConstructorParameters<typeof Bot>[1]>['botInfo'];

export interface BotOptions {
  /** Skips the start-up call to Telegram; tests pass it so they need no network. */
  botInfo?: BotInfo;
  /** Where Telegram's Bot API answers, if not at its usual address. */
  apiRoot?: string;
  operator?: Operator;
  /** Messages and presses one person may send at once, and how fast they come back. */
  limiter?: Limiter;
  /** Public address of the phone screens, for the button next to the message box. */
  miniAppUrl?: string;
  /** Told whenever a person writes or presses something. */
  onHere?: (userId: number) => void;
  /** Milliseconds between two messages going out. */
  apartMs?: number;
}

function buttonOf(b: Button): InlineKeyboardButton {
  const style = b.style ? { style: b.style } : {};
  if (b.webApp) return { text: b.text, web_app: { url: b.webApp }, ...style };
  if (b.url) return { text: b.text, url: b.url, ...style };
  return { text: b.text, callback_data: b.data ?? 'menu', ...style };
}

export function keyboardOf(reply: Reply): InlineKeyboard | undefined {
  const rows = (reply.buttons ?? []).filter((row) => row.length > 0);
  return rows.length ? new InlineKeyboard(rows.map((row) => row.map(buttonOf))) : undefined;
}

const code = (e: unknown): number => (e instanceof GrammyError ? e.error_code : 0);
const wait = (ms: number) => new Promise((ok) => setTimeout(ok, ms));
/** Telegram takes about thirty messages a second from one bot. */
const APART_MS = 40;
/** How long one message may be held up by "too many requests" before it counts as not delivered. */
const PATIENCE_S = 60;
/** After so long without an answer, one question to Telegram counts as failed. The question for news is one that Telegram holds open by itself. */
const LIMIT_MS = 20_000;

/** One line per chat: what belongs to one person happens in order, and nobody waits for anybody else. */
export class Lines {
  private open = new Map<number, Promise<unknown>>();

  run<T>(chat: number, job: () => Promise<T>): Promise<T> {
    const turn = (this.open.get(chat) ?? Promise.resolve()).then(job, job);
    const end = turn.catch(() => undefined).then(() => {
      if (this.open.get(chat) === end) this.open.delete(chat);
    });
    this.open.set(chat, end);
    return turn;
  }

  /** When everything that was begun is done. */
  async idle(): Promise<void> {
    while (this.open.size) await Promise.all(this.open.values());
  }
}

export function createBot(token: string, engine: Engine, store: Records, o: BotOptions = {}) {
  const bot = new Bot(token, { ...(o.botInfo && { botInfo: o.botInfo }), ...(o.apiRoot && { client: { apiRoot: o.apiRoot } }) });
  bot.api.config.use((ask, method, payload, signal) =>
    inTime(LIMIT_MS + (method === 'getUpdates' ? HOLD_S * 1000 : 0), (mine) => ask(method, payload, mine as unknown as typeof signal), signal as AbortSignal | undefined),
  );
  const limiter = o.limiter ?? new Limiter(20, 20_000);
  const warned = new Limiter(1, 20_000);
  const words = (userId: number) => WORDS[store.user(userId).lang ?? 'en'];

  const updates = new Lines();
  const messages = new Lines();
  let free = 0;
  /** Waits for this message's turn among all that go out. */
  const pace = async () => {
    const at = Math.max(Date.now(), free);
    free = at + (o.apartMs ?? APART_MS);
    if (at > Date.now()) await wait(at - Date.now());
  };

  const look = (r: Reply) => ({
    parse_mode: 'HTML' as const,
    reply_markup: keyboardOf(r),
    // A picture goes along as a large link preview: unlike a photo, such a message can still take the place of any other.
    link_preview_options: r.picture ? { url: r.picture, prefer_large_media: true, show_above_text: true } : { is_disabled: true },
  });

  /** Shows one reply. `over`: the message it takes the place of, if that is still possible. */
  const show = async (chatId: number, r: Reply, over?: number): Promise<void> => {
    await pace();
    let id = over;
    if (over !== undefined) {
      const done = await bot.api.editMessageText(chatId, over, r.text, look(r)).then(
        () => true,
        // "Not modified" means it already says exactly this. Anything else (too old, deleted): a new message.
        (e: unknown) => code(e) === 400 && /not modified/i.test(String(e)),
      );
      if (!done) id = undefined;
    }
    id ??= (await bot.api.sendMessage(chatId, r.text, look(r))).message_id;
    if (r.card) store.updateOrder(r.card, (x) => (x.messageId = id));
  };

  const deliver = async (chatId: number, replies: Reply[], pressed?: number): Promise<void> => {
    for (const r of replies) {
      const over = r.replaces ? store.order(r.replaces)?.messageId : r.edit ? pressed : undefined;
      try {
        await show(chatId, r, over);
      } catch (e) {
        // The person blocked the bot: stop looking after them until they write again.
        if (code(e) === 403) return void store.update(chatId, (x) => (x.blocked = true));
        const later = e instanceof GrammyError ? e.parameters.retry_after : undefined;
        if (later === undefined || later > PATIENCE_S) throw e;
        await wait(later * 1000);
        await show(chatId, r, over);
      }
    }
  };
  /** Messages into one chat go out in the order they were given, whoever gives them. */
  const send = (chatId: number, replies: Reply[], pressed?: number): Promise<void> => (replies.length ? messages.run(chatId, () => deliver(chatId, replies, pressed)) : Promise.resolve());

  // Money talk belongs in a private chat only: groups and channels are ignored.
  const chat = bot.chatType('private');
  /**
   * The button next to the message box speaks the person's language too. It is English until told
   * otherwise. `was`: what it spoke before. For somebody who is forgotten it goes back to that of a stranger.
   */
  const nameWalletButton = async (id: number, was: Lang = 'en'): Promise<void> => {
    if (!o.miniAppUrl) return;
    if (!store.has(id)) return was === 'en' ? undefined : void (await bot.api.setChatMenuButton({ chat_id: id }));
    const { lang = 'en' } = store.user(id);
    if (lang === was) return;
    await bot.api.setChatMenuButton({ chat_id: id, menu_button: walletButton(lang, o.miniAppUrl) });
    store.update(id, (x) => (x.buttonLang = lang));
  };

  const trouble = (e: unknown) => (o.operator ? o.operator.report('A message could not be answered', e) : console.error('update failed:', e));
  chat.use(async (ctx, next) => {
    if (!ctx.from) return;
    const { id, language_code } = ctx.from;
    if (!limiter.take(id)) {
      // Without an answer the pressed button would go on spinning.
      if (ctx.callbackQuery) void ctx.answerCallbackQuery().catch(() => undefined);
      if (warned.take(id)) void send(ctx.chat.id, [{ text: words(id).tooFast }]).catch(trouble);
      return;
    }
    // Not waited for: an answer that takes seconds, such as a balance read from the chain, must
    // not hold up the next person's message.
    void updates.run(ctx.chat.id, async () => {
      // In their turn as well: what was written after "forget me" comes from somebody new.
      engine.see(id, language_code);
      o.onHere?.(id);
      const { buttonLang } = store.user(id);
      await next();
      await nameWalletButton(id, buttonLang);
    }).catch(trouble);
  });
  chat.command('start', async (ctx) => send(ctx.chat.id, await engine.onStart(ctx.from.id, ctx.match)));
  chat.command('id', async (ctx) => send(ctx.chat.id, [{ text: words(ctx.from.id).yourId(ctx.from.id) }]));
  // For whoever runs the bot. For anyone else it is a word the bot does not know.
  chat.command('stats', async (ctx, next) => {
    if (!o.operator?.is(ctx.from.id)) return next();
    const { accounts, trades, practising, practiceTrades } = engine.totals();
    await send(ctx.chat.id, [{ text: `${accounts} accounts, ${trades} trades\n${practising} people tried practice, ${practiceTrades} practice trades` }]);
  });
  chat.on('message:text', async (ctx) => {
    // Reading the chain or a price can take a moment; the chat shows that something is happening.
    void ctx.replyWithChatAction('typing').catch(() => undefined);
    const replies = await engine.onText(ctx.from.id, ctx.message.text);
    const secret = replies.find((r) => r.wipe);
    if (secret && !(await ctx.deleteMessage().catch(() => false))) secret.text = secret.wipe!;
    await send(ctx.chat.id, replies);
  });
  // A photo, a voice message, a sticker: say so instead of staying silent.
  chat.on('message', async (ctx) => {
    if (!ctx.message.pinned_message) await send(ctx.chat.id, [{ text: words(ctx.from.id).onlyText, buttons: [[{ text: words(ctx.from.id).b.menu, data: 'menu' }]] }]);
  });
  chat.on('callback_query:data', async (ctx) => {
    void ctx.answerCallbackQuery().catch(() => undefined);
    await send(ctx.chat.id, await engine.onButton(ctx.from.id, ctx.callbackQuery.data), ctx.callbackQuery.message?.message_id);
  });
  bot.catch((err) => trouble(err.error));

  /** When every message that came in has been answered. */
  const idle = async () => {
    await updates.idle();
    await messages.idle();
  };
  return { bot, send, idle };
}

const walletButton = (lang: Lang, url: string) => ({ type: 'web_app' as const, text: WORDS[lang].profile.menuButton, web_app: { url: `${url}/` } });

/**
 * What people read before they press Start, the command list, and the button next to the message
 * box, in both languages. `picture`: a JPG file for a bot that has no picture yet. One that whoever
 * runs the bot has chosen stays. Throws if a part could not be set; the others are set all the same,
 * and only what is still missing is set when it is called again.
 */
export async function setProfile({ api }: Pick<Bot, 'api'>, miniAppUrl?: string, picture?: string): Promise<void> {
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
  if (miniAppUrl) {
    const button = walletButton('en', miniAppUrl);
    parts.push(make(button, () => api.getChatMenuButton(), () => api.setChatMenuButton({ menu_button: button })));
  }
  if (picture) {
    parts.push(async () => {
      const { id } = await api.getMe();
      if ((await api.getUserProfilePhotos(id, { limit: 1 })).total_count === 0) await api.setMyProfilePhoto({ type: 'static', photo: new InputFile(picture) });
    });
  }
  let failed: unknown;
  // One after another: sent at the same moment, Telegram kept the texts but lost the list.
  for (const part of parts) await part().catch((e) => (failed ??= e));
  if (failed) throw failed;
}
