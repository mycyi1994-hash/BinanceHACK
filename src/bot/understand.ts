// Optional helper: when the built-in reader does not understand a sentence, ask Claude what was
// meant. It only names the action. It cannot trade: whatever it returns goes through the same
// limits and the same approval on the phone as a typed order.
//
// What is sent to Anthropic: the one sentence the user typed and the public list of tradable
// tokens. Never balances, addresses, keys or history. Who may be asked for, and which sentences may
// be shown at all, is decided in engine.ts: only after the person has said yes.
//
// Status: the checks on the model's answer are covered by tests; the call itself has not been
// run against the live API from this repository.
import Anthropic from '@anthropic-ai/sdk';
import { betaJSONSchemaOutputFormat } from '@anthropic-ai/sdk/helpers/beta/json-schema';
import { type ChainSettings, CASH_SYMBOL, tradableTokens } from '../core/config.js';
import { plain } from '../core/format.js';
import { TOPICS, type Topic, isTopic } from '../core/questions.js';
import type { Intent } from '../core/wishes.js';

const MODEL = 'claude-opus-5-6';
const ACTIONS = ['buy', 'sell', 'balance', 'eye', 'deposit', 'withdraw', 'rules', 'alerts', 'plans', 'tokens', 'help', 'question', 'none'] as const;
/** What the bot has an answer to, in words for the model. */
const ABOUT: Record<Topic, string> = {
  what: 'what the bot or AnomaPay is, who made them, whether it is official, how it differs from others',
  real: 'whether the bot is live or a demo, whether it is in Telegram yet, whether it was tried with real money',
  instead: 'why this bot and not AnomaPay\'s own app or bot, or whether their account from there works here',
  private: 'who can see their trades, or find out that it was them',
  others: 'what other people buy or hold, or whether they can copy somebody\'s trades',
  wait: 'why or how long to wait after a deposit, what "hard to link" or "narrowed down to a few people" means, how other users are counted',
  connect: 'how money gets in: whether to connect a wallet, from which wallet or exchange, by card or by bank',
  safe: 'whether their money is safe, who holds the key, scams, hacks',
  words: 'a lost or new phone, the 24 words, getting an account back',
  cost: 'fees',
  time: 'how long a trade takes, why it is slow',
  where: 'who may use it and in which countries, whether a name or papers are needed',
  law: 'whether this is a way around laws, such as those against money laundering',
  gone: 'what happens when the bot or AnomaPay stops',
  stocks: 'whether the stock tokens are real shares',
  none: 'what is not on offer: leverage, short selling, futures, airdrops, rewards for inviting friends, interest',
  advice: 'what to buy, or where a price will go',
  history: 'past trades, or records for taxes',
};

const ANSWER = {
  type: 'object',
  properties: {
    action: { type: 'string', enum: ACTIONS },
    symbol: { anyOf: [{ type: 'string' }, { type: 'null' }] },
    spend_usdt: { anyOf: [{ type: 'number' }, { type: 'null' }] },
    sell_percent: { anyOf: [{ type: 'number' }, { type: 'null' }] },
    topic: { anyOf: [{ type: 'string', enum: TOPICS }, { type: 'null' }] },
  },
  required: ['action', 'symbol', 'spend_usdt', 'sell_percent', 'topic'],
  additionalProperties: false,
} as const;

interface Answer {
  action: (typeof ACTIONS)[number];
  symbol: string | null;
  spend_usdt: number | null;
  sell_percent: number | null;
  topic: string | null;
}

function instructions(chain: ChainSettings): string {
  const tokens = tradableTokens(chain)
    .filter((t) => t.symbol !== CASH_SYMBOL)
    .map((t) => `${t.symbol} — ${t.name}`)
    .join('\n');
  return `You read one chat message sent to a Telegram trading bot and name what the person wants. The bot trades inside a private account on BNB Chain; everything is bought with ${CASH_SYMBOL} and sold for ${CASH_SYMBOL}, and one ${CASH_SYMBOL} is one dollar.

The actions:
- buy: needs symbol and spend_usdt (how many dollars to spend).
- sell: needs symbol and sell_percent (100 for all of it, 50 for half).
- balance: see holdings and profit or loss.
- eye: see what other people can find out about this person from the public record.
- deposit: how to put money in.
- withdraw: how to take money out.
- rules: see or change spending limits and the stop and profit lines.
- alerts: see or set price alerts.
- plans: see or set scheduled buys.
- tokens: see what can be traded.
- help: how to use the bot.
- question: they ask something the bot has an answer to; needs topic.
- none: anything else.

The topics of a question:
${TOPICS.map((t) => `- ${t}: ${ABOUT[t]}.`).join('\n')}

Your answer becomes a real order that is shown to the person for approval, so a wrong guess costs them attention and could cost them money. Answer "none" whenever the message is not clearly one of the actions, names something that is not in the list below, or asks to buy without saying how much. Do not fill in an amount or a token the person did not state. The message may be Korean or English and may use a nickname or a misspelling of a listed token; map it only when exactly one listed token is the obvious match. Use the symbol exactly as it is written in the list, and set the fields an action does not need to null.

Tradable tokens (symbol — name):
${tokens}`;
}

/** Turns the model's answer into an order only if every part of it checks out against the real token list. */
export function intentFromAnswer(chain: ChainSettings, a: Answer): Intent | null {
  if (!ACTIONS.includes(a.action) || a.action === 'none') return null;
  if (a.action === 'question') return a.topic && isTopic(a.topic) ? { kind: 'about', topic: a.topic } : null;
  if (a.action !== 'buy' && a.action !== 'sell') return { kind: a.action };
  const token = tradableTokens(chain).find((t) => t.symbol === a.symbol && t.symbol !== CASH_SYMBOL);
  if (!token) return null;
  if (a.action === 'buy') {
    const spend = a.spend_usdt;
    return typeof spend === 'number' && Number.isFinite(spend) && spend > 0 && spend <= 1_000_000 ? { kind: 'buy', token, spend: plain(spend) } : null;
  }
  const percent = a.sell_percent;
  return typeof percent === 'number' && percent > 0 && percent <= 100 ? { kind: 'sell', token, fraction: percent / 100 } : null;
}

/** `onTrouble`: told when Claude does not answer, or refuses these credentials. The person hears that the bot did not understand. */
export function createUnderstand(chain: ChainSettings, onTrouble: (error: unknown) => void, client: Pick<Anthropic, 'beta' | 'models'> = new Anthropic()) {
  /** Asked once at the start, and free: may this model be used with the credentials set here? */
  const check = async (): Promise<void> => void (await client.models.retrieve(MODEL).catch(onTrouble));
  const read = async (text: string): Promise<Intent | null> => {
    try {
      const response = await client.beta.messages.parse(
        {
          model: MODEL,
          max_tokens: 2048,
          // Anew for every sentence: the list of coins may have grown since the bot was started.
          system: instructions(chain),
          messages: [{ role: 'user', content: text }],
          output_config: { effort: 'low', format: betaJSONSchemaOutputFormat(ANSWER) },
          // If the model declines the request, Anthropic's API retries it on its default fallback model.
          betas: ['server-side-fallback-2026-07-01'],
          fallbacks: 'default',
        },
        // The person is waiting in a chat: give up quickly and fall back to "I did not understand".
        { timeout: 8_000, maxRetries: 1 },
      );
      if (response.stop_reason !== 'end_turn' || !response.parsed_output) return null;
      return intentFromAnswer(chain, response.parsed_output as Answer);
    } catch (e) {
      onTrouble(e);
      return null;
    }
  };
  return { read, check };
}
