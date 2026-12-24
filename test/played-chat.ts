// One person's chat with the bot, with a hidden account on a played chain behind it: whatever the
// chain and the phone tell the bot, and what then stands in the chat. For the tests of the messages.
import { Engine, type EngineOptions, type Reply } from '../src/bot/engine.js';
import { Post } from '../src/bot/post.js';
import { Sealer, Store } from '../src/bot/store.js';
import { depositAccountFromSeed, keyringFromSeed, newSeed, payAddressOf, viewKeysOf } from '../src/core/account.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { PracticePrices } from '../src/core/prices.js';
import { PlayedAccount } from './played-account.js';
import { phoneOf } from './played-phone.js';

const MINUTE = 60_000;

/** Person 7 has an account with 1,000 USDT in it that came in ten minutes ago, has read about it, and will find in the chat whatever the bot says by itself from now on. */
export async function chatOf(lang: 'en' | 'ko' = 'en', extra: Partial<EngineOptions> = {}) {
  let now = Date.UTC(2026, 11, 22, 3);
  const chain = structuredClone(chainOf(SNAPSHOT));
  const [store, prices] = [new Store(), new PracticePrices()];
  const engine = new Engine({ store, sealer: new Sealer(), chain, prices, mode: 'live', miniAppUrl: 'https://example.test/', now: () => now, random: () => 0, ...extra });
  const chat: Reply[] = [];
  const post = new Post(store, async (_user, reply) => !!chat.push(reply), (e) => { throw e; }, () => now);
  const account = new PlayedAccount(() => now);
  const read = async () => (post.tell(7, await engine.onBalances(7, ...account.look())), post.idle());
  const round = async () => (post.say([...(await engine.tick()), ...engine.moments()]), post.idle());
  const seed = newSeed();
  const keyring = keyringFromSeed(seed);
  engine.see(7, lang);
  engine.onAccount(7, { payAddress: payAddressOf(keyring), depositAddress: depositAccountFromSeed(seed).address, viewKeys: viewKeysOf(keyring) });
  account.receive('USDT', 1000);
  await read();
  chat.length = 0;
  now += 10 * MINUTE;
  /** The messages since the last look into the chat. */
  const came = (): Reply[] => chat.splice(0);
  return {
    chain, store, prices, engine, post, account, read, round, phone: phoneOf(engine, store, 7),
    came,
    /** Only what they say. */
    news: () => came().map((r) => r.text),
    say: (text: string) => engine.onText(7, text),
    press: (data: string) => engine.onButton(7, data),
    order: async (text: string): Promise<string> => {
      const [card] = await engine.onText(7, text);
      const link = card.buttons?.flat().find((b) => b.webApp?.includes('?order='))?.webApp;
      if (!link) throw new Error(`no order: ${card.text}`);
      return new URL(link).searchParams.get('order')!;
    },
    tell: async (replies: Reply[]) => (post.tell(7, replies), post.idle()),
    wait: (ms: number) => (now += ms),
    at: () => now,
  };
}
export type World = Awaited<ReturnType<typeof chatOf>>;
