// The Telegram side: turns chat updates into engine calls and engine replies into messages.
import { Bot, GrammyError, InlineKeyboard } from 'grammy';
import type { InlineKeyboardButton } from 'grammy/types';
import type { Button, Engine, Reply } from './engine.js';
import { Limiter } from './limiter.js';
import type { Operator } from './operator.js';
import type { Records } from './records.js';
import { WORDS } from './texts.js';

type BotInfo = NonNullable<ConstructorParameters<typeof Bot>[1]>['botInfo'];

export interface BotOptions {
  /** Skips the start-up call to Telegram; tests pass it so they need no network. */
  botInfo?: BotInfo;
  operator?: Operator;
  /** Messages and presses one person may send at once, and how fast they come back. */
  limiter?: Limiter;
}

function buttonOf(b: Button): InlineKeyboardButton {
  const style = b.style ? { style: b.style } : {};
  if (b.webApp) return { text: b.text, web_app: { url: b.webApp }, ...style };
  if (b.url) return { text: b.text, url: b.url, ...style };
  if (b.copy) return { text: b.text, copy_text: { text: b.copy }, ...style };
  return { text: b.text, callback_data: b.data ?? 'menu', ...style };
}

export function keyboardOf(reply: Reply): InlineKeyboard | undefined {
  const rows = (reply.buttons ?? []).filter((row) => row.length > 0);
  return rows.length ? new InlineKeyboard(rows.map((row) => row.map(buttonOf))) : undefined;
}

const code = (e: unknown): number => (e instanceof GrammyError ? e.error_code : 0);

export function createBot(token: string, engine: Engine, store: Records, o: BotOptions = {}) {
  const bot = new Bot(token, o.botInfo ? { botInfo: o.botInfo } : undefined);
  const limiter = o.limiter ?? new Limiter(20, 20_000);
  const warned = new Limiter(1, 20_000);

  const look = (r: Reply) => ({ parse_mode: 'HTML' as const, reply_markup: keyboardOf(r), link_preview_options: { is_disabled: true } });

  /** Shows one reply. `over`: the message it takes the place of, if that is still possible. */
  const show = async (chatId: number, r: Reply, over?: number): Promise<void> => {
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
        const wait = e instanceof GrammyError ? e.parameters.retry_after : undefined;
        if (wait === undefined || wait > 30) throw e;
        await new Promise((ok) => setTimeout(ok, wait * 1000));
        await show(chatId, r, over);
      }
    }
  };
  const send = (chatId: number, replies: Reply[]) => deliver(chatId, replies);

  // Money talk belongs in a private chat only: groups and channels are ignored.
  const chat = bot.chatType('private');
  chat.use(async (ctx, next) => {
    if (!ctx.from) return;
    engine.see(ctx.from.id, ctx.from.language_code);
    if (limiter.take(ctx.from.id)) return next();
    if (warned.take(ctx.from.id)) await send(ctx.chat.id, [{ text: WORDS[store.user(ctx.from.id).lang ?? 'en'].tooFast }]);
  });
  chat.command('start', async (ctx) => send(ctx.chat.id, await engine.onStart(ctx.from.id, ctx.match)));
  chat.command('id', async (ctx) => send(ctx.chat.id, [{ text: WORDS[store.user(ctx.from.id).lang ?? 'en'].yourId(ctx.from.id) }]));
  // For whoever runs the bot. For anyone else it is a word the bot does not know.
  chat.command('stats', async (ctx, next) => {
    if (!o.operator?.is(ctx.from.id)) return next();
    const { accounts, trades, practising, practiceTrades } = engine.totals();
    await send(ctx.chat.id, [{ text: `${accounts} accounts, ${trades} trades\n${practising} people tried practice, ${practiceTrades} practice trades` }]);
  });
  chat.on('message:text', async (ctx) => {
    // Reading the chain or a price can take a moment; the chat shows that something is happening.
    void ctx.replyWithChatAction('typing').catch(() => undefined);
    await send(ctx.chat.id, await engine.onText(ctx.from.id, ctx.message.text));
  });
  chat.on('callback_query:data', async (ctx) => {
    await ctx.answerCallbackQuery().catch(() => undefined);
    await deliver(ctx.chat.id, await engine.onButton(ctx.from.id, ctx.callbackQuery.data), ctx.callbackQuery.message?.message_id);
  });
  bot.catch((err) => (o.operator ? o.operator.report('A message could not be answered', err.error) : console.error('update failed:', err.error)));

  return { bot, send };
}

/**
 * What people read before they press Start, the command list, and the button next to the message
 * box, in both languages. Set one after another: sent at the same moment, Telegram kept the
 * texts but lost the list.
 */
export async function setProfile(bot: Pick<Bot, 'api'>, miniAppUrl?: string): Promise<void> {
  for (const [lang, language_code] of [['en', undefined], ['ko', 'ko']] as const) {
    const { short, about, commands } = WORDS[lang].profile;
    await bot.api.setMyCommands(Object.entries(commands).map(([command, description]) => ({ command, description })), { language_code });
    await bot.api.setMyShortDescription(short, { language_code });
    await bot.api.setMyDescription(about, { language_code });
  }
  if (miniAppUrl) await bot.api.setChatMenuButton({ menu_button: { type: 'web_app', text: WORDS.en.profile.menuButton, web_app: { url: `${miniAppUrl}/` } } });
}
