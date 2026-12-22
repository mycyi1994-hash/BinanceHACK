# Private trading bot for Telegram, on AnomaPay (working title)

A Telegram bot for buying and selling BNB Chain tokens **without exposing your wallet**.
Trades are private swaps inside [AnomaPay](https://anomapay.app)'s shielded pool, so the chain
shows that a swap happened but not who made it.

Entry for the BNB Chain Privacy Hackathon, AnomaPay track. **This is an early skeleton**: the
whole conversation runs in practice mode; the real-money path is written but has not been run yet.

## Why

Telegram trading bots are how many people trade on BNB Chain, and they have two problems:

1. **Everything you do is public.** Anyone who knows your wallet sees what you bought, how much
   and when. Wallet trackers and copy-trading tools are built on exactly that.
2. **The bot holds your private key.** Most bots keep users' keys on their servers, and several
   have been drained.

This bot answers both:

| | Usual Telegram trading bot | This bot |
|---|---|---|
| Where the trade happens | From your public wallet | Inside AnomaPay's shielded pool |
| Who can move your money | The bot's server (it holds your key) | Only your phone (the signing key never leaves it) |
| What the server holds | Your private key | See-only keys: it can read your balance, not spend it |
| Who decides a trade | You, or the bot's automation | Always you: the bot proposes, you approve |

Because the server can read the hidden balance, it can do what AnomaPay's own app does not:
watch your holdings and **speak first** when a price reaches the stop line you set.

## What using it looks like

![Conversation preview](docs/preview-chat.png)

The picture is produced by the real bot code (`npm run preview:chat`), in practice mode.

1. Press **Start**, then **계좌 만들기**. The account is created on the phone in well under a
   second. There is no sign-up: an AnomaPay account is a set of keys.
2. Deposit USDT.
3. Set your own limits: most per trade, most per day, stop line.
4. Type an order in plain words, e.g. `페페 30달러어치 사`. The bot shows the order; nothing
   happens until you press **승인**.
5. `잔고` shows holdings and profit or loss.
6. When a holding falls to your stop line, the bot tells you and asks. It never sells by itself.

## Status

| Part | State |
|---|---|
| Conversation: start, account, deposit, buy, sell, balance, limits, stop alert | Works in practice mode (made-up prices, no money). Covered by tests. |
| Account creation with the official AnomaPay toolkit | Works offline, in Node and in a real browser build of the mini app. |
| Key split: server gets see-only keys, signing key stays on the device | Implemented and tested (the signing key is never in what the phone sends). |
| Building and signing a private swap request | Works offline with the official toolkit, against AnomaPay's real settings for BNB Chain. |
| Sending that request to AnomaPay, real deposits, withdrawals | Written from the official app's steps. **Not run yet.** |
| Reading the hidden balance with see-only keys from the live indexer | Written. **Not run yet.** |
| Telegram | Wiring tested with captured calls. **Not run with a real bot yet.** |
| Backup of the on-device key | Not built. |

AnomaPay does not serve every region (its server answers HTTP 451 where it is blocked), so live
tests have to be run from a region it serves.

## Layout

```
src/core/      no Telegram, no server: usable on the phone and in tests
  config.ts      AnomaPay settings, token list (35 tradable tokens on BNB Chain)
  orders.ts      reads a typed sentence into an order; asks again instead of guessing
  rules.ts       the user's limits, cost tracking, stop-line check
  account.ts     keys from a 32-byte seed; what the server may and may not receive
  swap.ts        builds and signs a private swap (official toolkit)
  balance.ts     reads an account with see-only keys
  anomapay.ts    client for AnomaPay's public servers (no login or key is sent)
src/bot/       the server
  engine.ts      the conversation, free of Telegram so it can be tested and previewed
  telegram.ts    Telegram wiring (private chats only)
  server.ts      API for the mini app; every call is checked against Telegram's signature
  store.ts       users, orders; see-only keys are encrypted at rest
miniapp/       the screens that open inside Telegram: create account, approve order
scripts/       preview-chat.ts plays a conversation without Telegram
test/          24 tests
```

## Run

```bash
npm install
npm test              # 24 tests, no network
npm run preview:chat  # plays the conversation in the terminal
```

With a bot token from @BotFather:

```bash
cp .env.example .env   # fill in BOT_TOKEN
npm run miniapp:build
npm run bot
```

`MODE=practice` is the default and never touches money. Real keys and order approval on the
phone need `MINIAPP_URL`, a public https address for this server.

## Limits worth knowing

- **What stays public.** The chain still shows the token, the amount and the time of each swap.
  What is hidden is who did it. Privacy is stronger the more people use the pool.
- **AnomaPay's operator.** AnomaPay's proving service sees the details of a transaction while it
  handles it. This is AnomaPay's own trust model, not something this bot adds or removes.
- **Speed.** A private transaction typically takes about 13 seconds. This is not a sniping tool.
- **The server sees your balance.** That is what lets it alert you. It cannot spend.
- **Terms.** AnomaPay's terms allow personal use only. This project charges nothing.
