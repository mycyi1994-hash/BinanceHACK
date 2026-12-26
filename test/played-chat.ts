// One person's chat with the bot, with a hidden account on a played chain behind it: whatever the
// chain and the phone tell the bot, and what then stands in the chat. For the tests of the messages.
import { Engine, type EngineOptions, type Reply } from '../src/bot/engine.js';
import { Post } from '../src/bot/post.js';
import { Sealer, Store } from '../src/bot/store.js';
import { depositAccountFromSeed, keyringFromSeed, newSeed, payAddressOf, viewKeysOf } from '../src/core/account.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { MadeUpPrices } from '../src/core/prices.js';
import { PlayedAccount } from './played-account.js';
import { type Yes, phoneOf } from './played-phone.js';

const MINUTE = 60_000;

/**
 * Person 7 has an account with 1,000 USDT in it that came in ten minutes ago, has read about it, and will find in the chat whatever
 * the bot says by itself from now on. `file`: where the bot keeps what it knows, for one that is to be started again.
 */
export async function chatOf(lang: 'en' | 'ko' = 'en', extra: Partial<EngineOptions> = {}, file?: string) {
  let now = Date.UTC(2026, 11, 22, 3);
  const chain = structuredClone(chainOf(SNAPSHOT));
  const [prices, sealer, yeses] = [new MadeUpPrices(), new Sealer(), new Map<string, Yes>()];
  const chat: Reply[] = [];
  const begin = () => {
    const store = new Store(file, sealer);
    const engine = new Engine({ store, sealer, chain, prices, mode: 'live', appUrl: 'https://example.test/', now: () => now, random: () => 0, ...extra });
    const post = new Post(store, async (_user, reply) => !!chat.push(reply), (e) => { throw e; }, () => now);
    return { store, engine, post, phone: phoneOf(engine, store, 7, yeses) };
  };
  let bot = begin();
  const account = new PlayedAccount(() => now);
  const read = async () => (bot.post.tell(7, await bot.engine.onBalances(7, ...account.look())), bot.post.idle());
  const round = async () => (bot.post.say([...(await bot.engine.tick()), ...bot.engine.moments()]), bot.post.idle());
  const seed = newSeed();
  const keyring = keyringFromSeed(seed);
  bot.engine.see(7, lang);
  bot.engine.onAccount(7, { payAddress: payAddressOf(keyring), depositAddress: depositAccountFromSeed(seed).address, viewKeys: viewKeysOf(keyring) });
  account.receive('USDT', 1000);
  await read();
  chat.length = 0;
  now += 10 * MINUTE;
  /** The messages since the last look into the chat. */
  const came = (): Reply[] => chat.splice(0);
  return {
    chain, prices, account, read, round,
    get store() { return bot.store; },
    get engine() { return bot.engine; },
    get post() { return bot.post; },
    get phone() { return bot.phone; },
    /** The bot is stopped the way a host does it, and started again. */
    restart: () => {
      bot.store.flush();
      bot = begin();
    },
    came,
    /** Only what they say. */
    news: () => came().map((r) => r.text),
    say: (text: string) => bot.engine.onText(7, text),
    press: (data: string) => bot.engine.onButton(7, data),
    order: async (text: string): Promise<string> => {
      const [card] = await bot.engine.onText(7, text);
      const link = card.buttons?.flat().find((b) => b.webApp?.includes('?order='))?.webApp;
      if (!link) throw new Error(`no order: ${card.text}`);
      return new URL(link).searchParams.get('order')!;
    },
    tell: async (replies: Reply[]) => (bot.post.tell(7, replies), bot.post.idle()),
    wait: (ms: number) => (now += ms),
    at: () => now,
  };
}
export type World = Awaited<ReturnType<typeof chatOf>>;
