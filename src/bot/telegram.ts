// The Telegram side: turns chat updates into engine calls and engine replies into messages.
import { Bot, InlineKeyboard } from 'grammy';
import type { Engine, Reply } from './engine.js';

type BotInfo = NonNullable<ConstructorParameters<typeof Bot>[1]>['botInfo'];

export function keyboardOf(reply: Reply): InlineKeyboard | undefined {
  if (!reply.buttons?.length) return undefined;
  const kb = new InlineKeyboard();
  for (const row of reply.buttons) {
    for (const b of row) {
      if (b.webApp) kb.webApp(b.text, b.webApp);
      else kb.text(b.text, b.data ?? 'menu');
    }
    kb.row();
  }
  return kb;
}

/** `botInfo` skips the start-up call to Telegram; tests pass it so they need no network. */
export function createBot(token: string, engine: Engine, botInfo?: BotInfo) {
  const bot = new Bot(token, botInfo ? { botInfo } : undefined);

  const send = async (chatId: number, replies: Reply[]): Promise<void> => {
    for (const r of replies) await bot.api.sendMessage(chatId, r.text, { reply_markup: keyboardOf(r) });
  };

  // Money talk belongs in a private chat only: groups and channels are ignored.
  const chat = bot.chatType('private');
  chat.command('start', async (ctx) => send(ctx.chat.id, await engine.onStart(ctx.from.id)));
  chat.on('message:text', async (ctx) => send(ctx.chat.id, await engine.onText(ctx.from.id, ctx.message.text)));
  chat.on('callback_query:data', async (ctx) => {
    await ctx.answerCallbackQuery();
    await send(ctx.chat.id, await engine.onButton(ctx.from.id, ctx.callbackQuery.data));
  });
  bot.catch((err) => console.error('update failed:', err.error));

  return { bot, send };
}
