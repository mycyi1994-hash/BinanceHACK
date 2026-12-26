// The Telegram side: turns chat updates into engine calls and engine replies into messages.
import { Bot } from 'grammy';
import { secretIn } from '../core/backup.js';
import { NoAnswer, inTime } from '../core/patience.js';
import type { Engine } from './engine.js';
import { Lately } from './lately.js';
import { Limiter } from './limiter.js';
import { HOLD_S } from './listen.js';
import { Operator } from './operator.js';
import { outbox } from './outbox.js';
import { press } from './presses.js';
import { walletButtons } from './profile.js';
import type { Records } from './records.js';
import { wordsOf } from './written.js';
import { WORDS } from './texts.js';
import { Lines } from './turns.js';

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

/** An answer that takes longer than this is worth a "typing …". */
const TYPING_MS = 700;
/** After so long without an answer, one question to Telegram counts as failed. The question for news is one that Telegram holds open by itself. */
const LIMIT_MS = 20_000;
/** When one has failed like that, the next ones may take as long as this. A Telegram that is only slow has taken the message, and would get it again and again. */
const SLOW_MS = 60_000;
/** Whoever corrects what they typed last is answered anew, within this time. */
const CORRECTED_MS = 10 * 60_000;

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
  const { send, announce, takeOut, gate, idle: allSent } = outbox(bot, store, { ...o, operator });
  const { nameWalletButton, moved } = walletButtons(bot, store, { beside: o.miniApp ? o.appUrl : undefined, gate, inTurn: (id, job) => updates.run(id, job) });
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
    if (unreadable.take(ctx.from.id)) await send(ctx.chat.id, [{ text: onlyText, buttons: [[{ text: b.menu, data: press.menu }]] }]);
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
    await allSent();
  };
  return { bot, send, announce, idle, moved };
}
