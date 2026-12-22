# AnomaEASY: a private trading bot for Telegram, on AnomaPay

A Telegram bot for buying and selling BNB Chain tokens **without exposing your wallet**.
Trades are private swaps inside [AnomaPay](https://anomapay.app)'s shielded pool, so the chain
shows that a swap happened but not who made it.

Entry for the BNB Chain Privacy Hackathon, AnomaPay track.

**Where it stands:** everything is built, from deposit to withdrawal. On 2026-12-22 a first
**real deposit (1 USDT) and a real private swap (0.1 USDT into PEPE) went through on BNB Chain**
from the stand-alone page, run from South Korea. Selling, sending out, and the same steps started
from the Telegram chat have not been run with real money yet. The table under [Status](#status)
says exactly what was run against what.

The bot is [@AnomaEASYbot](https://t.me/AnomaEASYbot). It answers once its server is running.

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
watch your holdings and **speak first**, when money arrives and when a price reaches the stop
line you set.

## What using it looks like

![Conversation preview](docs/preview-chat.png)

The picture is produced by the real bot code (`npm run preview:chat`), in practice mode.

1. Press **Start**, then **계좌 만들기**. The account is created on the phone in well under a
   second. There is no sign-up: an AnomaPay account is a set of keys.
2. The bot shows a deposit address. Send USDT to it on BNB Chain from an exchange or a wallet.
   The bot tells you when it arrives; one tap on the phone moves it into the hidden account.
3. Set your own limits: most per trade, most per day, stop line.
4. Type an order in plain words, e.g. `페페 30달러어치 사`. The bot shows the order; nothing
   happens until you press **승인**. Approval opens a phone screen that fetches AnomaPay's real
   price, shows exactly what is paid and received, signs, and sends. AnomaPay then needs about a
   minute to make the proof that hides who traded and to put the trade on the chain. Nobody has
   to watch that: the bot says in the chat that the order was sent, the phone screen may be
   closed, and the bot says so again when the trade is in the account.
5. `잔고` shows holdings and profit or loss, read from the chain with the see-only keys.
6. When a holding falls to your stop line, the bot tells you and asks. It never sells by itself.
7. `출금` opens the phone screen to send to a wallet address (public) or to another AnomaPay
   address (stays hidden). Sending out takes two presses: the first shows exactly what goes where.

If AnomaPay accepts a request and then never says how it ended, the phone keeps asking for five
minutes. If it still does not know, it says exactly that. It does not call the trade failed, it
sets the money in that request aside so the same money cannot be sent twice, and the bot tells you
to look at the balance in a few minutes instead of ordering again. The balance always comes from
the chain, so it shows what really happened. Because the server reads the hidden balance itself
with its see-only keys, it also reports a trade that the phone never reported: if the phone screen
was closed right after signing, "bought" still arrives in the chat, with the amount the chain shows.

### The phone screens, also usable without the bot

![Wallet screens](docs/preview-wallet.png)

The same screens open in an ordinary browser as a small stand-alone wallet: create or restore an
account (24 backup words), deposit, buy and sell, withdraw, and a diagnostics log that records
every server answer (never keys). `npm run site:build` puts that build in `docs/`, ready for a
static host such as GitHub Pages. The picture above is that build in a real browser, with a new,
empty account.

![Money screens](docs/preview-money.png)

The same screens with money in the account: holdings, the price before a buy, a chat order waiting
for approval, and the second press before sending out. These four pictures come from
`npm run walk:money`, where the balance, AnomaPay's transaction server and the chain node are
stand-ins. No real money is in them.

## Who holds what

| | Phone | Bot server | AnomaPay |
|---|---|---|---|
| Signing key (moves money) | yes, in the phone's secure storage | **never** | never |
| See-only keys (read balance) | yes | yes, encrypted at rest | its indexer gets the discovery key; its prover sees a transaction while handling it |
| Deposit address key | yes (derived from the same seed) | never | never |
| Orders | signs each one | proposes, checks limits | proves and submits |

What the server cannot do, even if it is taken over: move money, or make the bot show a balance
that is not on the chain. The balance the bot shows is read from the chain; what a phone reports
after an order is used for the chat message only.

What the server could do if taken over: see balances of its users, and propose misleading orders.
The phone screen shows AnomaPay's own price and the exact amounts before anything is signed, and
warns when that is worse than what the chat said.

## Status

| Part | State |
|---|---|
| Conversation: start, account, deposit, buy, sell, balance, limits, stop alert, withdrawal | Works in practice mode (made-up prices, no money) and in live mode against stand-ins. Tested. |
| Account creation, 24-word backup and restore | Works, in Node and in a real browser build. Tested. |
| Key split | Tested: the signing key is never in what the phone sends, nor in the diagnostics log. |
| Real money | **Run from South Korea on 2026-12-22**, on the stand-alone page: a first deposit of 1 USDT (the one approval transaction, then the Permit2 deposit) and a private swap of 0.1 USDT into PEPE. Both were accepted by AnomaPay's real server and are on BNB Chain. On the chain, the deposit landed 70 seconds after the approval, and the swap landed 86 seconds after the deposit (that includes opening the trade screen, asking for a price and approving). **Not yet run with real money:** selling, sending out, and orders started from the Telegram chat. |
| Deposit (Permit2 signature from the deposit address), private swap, withdrawal, hidden transfer | Built with the official toolkit the way the official app does it and signed on the device. Deposit and swap: accepted by AnomaPay's real server (row above). Withdrawal and hidden transfer: run end to end against **stand-in** servers only. |
| The money screens in a real browser | `npm run walk:money` opens the real screens with a stand-in balance and stand-in servers and presses through 39 checks: first deposit (approval, then deposit), buy, the wait (stage, seconds, AnomaPay's estimate), sell all, a price that runs out or gets worse, withdrawal with its second press, a failed transaction, a transaction whose outcome never comes, chat orders approved on the phone, and a phone screen closed right after signing (the bot reports the trade from the chain). All pass. This shows the screens, the wallet and the bot fit together. |
| Deposit signature | **Checked against the real Permit2 contract on BNB Chain** in a simulated call that moves nothing: the signature passes the contract's check when AnomaPay's forwarder is the caller, and a different key, caller, amount or deposit is rejected. |
| Requests compared with the official app | Every request this project sends was compared with the official app's own code in a separate review. What differed (how long to wait for an outcome, how keys are written for the indexer, when a price runs out, amounts typed with commas) is fixed and tested. |
| AnomaPay indexer (unknown key, hand over the key, read records, spent check, sync status) | **Run live** with throwaway keys, from Node, from a browser page and through the server's own reading code. Opening a real incoming payment is not run yet. |
| Public BNB Chain node (deposit address balance, allowance, gas price) | **Run live** from a browser page. The one approval transaction is built, signed and checked against a stand-in node (right token, right spender, signed by the deposit address); **not sent on the real chain yet.** |
| Live prices (DexScreener, by token address) | **Run live**: prices for all 35 listed tokens. |
| Watcher: balances from the chain, deposit notices, gas helper, stop alerts | Tested with stand-ins for the chain. |
| AnomaPay backend (settings, quote, fee, submit, result, receipt) | Answers HTTP 451 where this was developed, so it was run only in the real-money run above, from a browser in South Korea. Request formats are the official app's; they also match the Anoma team's own example for building on AnomaPay ([anoma-app-sdk pull request 90](https://github.com/anoma/anoma-app-sdk/pull/90)). The "how long will this take" question (`estimate-duration`) is written from the official app's code and has not been seen answering yet; without an answer the screen shows the official app's default of one minute. |
| Telegram | Wiring tested with captured calls. The bot was started against real Telegram with its real token: it connects, sets its profile texts and command menu, and listens. **A real conversation on a hosted server has not been run yet.** |
| Optional sentence helper (Claude) | Answer checking tested. The API call itself is not run. |
| Container file | Its steps were run by hand (install, build, start), and its start script was run as root against a root-owned folder. The image itself was not built. |

## Layout

```
src/core/      no Telegram, no server: used by the phone, the server and the tests
  config.ts      AnomaPay settings, token list (35 tradable tokens on BNB Chain)
  orders.ts      reads a typed sentence into an order; asks again instead of guessing
  rules.ts       the user's limits and the stop-line check
  ledger.ts      keeps cost and profit in step with what the chain shows
  account.ts     keys from a 32-byte seed; what the server may and may not receive
  backup.ts      the seed as 24 words
  deposit.ts     moves tokens from the deposit address into the hidden account
  swap.ts        builds and signs a private swap
  transfer.ts    withdrawal to a wallet address, hidden transfer to an AnomaPay address
  balance.ts     reads an account with see-only keys
  chain.ts       plain BNB Chain reads and the one-time approval
  market.ts      live prices
  anomapay.ts    client for AnomaPay's public servers (no login or key is sent)
src/bot/       the server
  engine.ts      the conversation, free of Telegram so it can be tested and previewed
  watcher.ts     reads balances with see-only keys; deposit notices; gas helper
  understand.ts  optional: names the order in a sentence the built-in reader did not understand
  telegram.ts    Telegram wiring (private chats only)
  server.ts      API for the phone screens; every call is checked against Telegram's signature
  store.ts       users, orders; see-only keys are encrypted at rest
miniapp/       the phone screens (inside Telegram, or stand-alone in a browser)
  src/wallet.ts  everything the phone does with money, and the diagnostics log
scripts/       preview-chat.ts plays a conversation without Telegram;
               walk-money-screens.ts presses through the money screens in a real browser
test/          89 tests
```

## Run

```bash
npm install
npm test              # 89 tests, no network
npm run preview:chat  # plays the conversation in the terminal
npm run miniapp:dev   # the phone screens in a browser, stand-alone
npm run walk:money    # presses through the money screens in a real browser (needs Playwright)
```

With a bot token from @BotFather:

```bash
cp .env.example .env   # fill in BOT_TOKEN
npm run miniapp:build
npm run bot
```

`MODE=practice` is the default and never touches money.

### Live mode

Live mode needs `MODE=live`, `DATA_KEY` and `MINIAPP_URL` (a public https address of this server:
Telegram opens the phone screens from it). `.env.example` explains each setting. `DATA_KEY` may be
32 random bytes in base64 or any phrase of 20 characters or more.

- The server may run anywhere. It needs only AnomaPay's indexer, a price source and Telegram; if
  AnomaPay's settings are not readable from where it runs, it uses the copy bundled in
  `src/core/anomapay-config.snapshot.json`.
- The **phone** must be in a region AnomaPay serves, because the phone is what talks to
  AnomaPay's transaction server.
- `GAS_FUNDER_KEY` (optional) lets the server pay each new account's one-time approval gas, so a
  user who deposits from an exchange never needs BNB. It pays only for an address that already
  holds a deposit, once per address, and for at most three addresses per Telegram user. Without
  it, the deposit screen asks the user to send a little BNB to the deposit address once.
- `AI_ORDERS=on` (optional) sends sentences the built-in reader does not understand to Claude
  through the Anthropic API. Only that sentence and the public token list are sent. The answer is
  checked against the real token list and then goes through the same limits and approval.

```bash
docker build -t private-trading-bot .
docker run --env-file .env -p 8787:8787 -v botdata:/data private-trading-bot
```

### Hosting it (Railway as the example)

Any host that runs a Docker image all the time, gives it an https address and keeps one folder
works. On [Railway](https://railway.com) it takes no command line:

1. **New Project → Deploy from GitHub repo**, pick this repository. Railway builds the `Dockerfile`.
2. In the service's **Variables**, add `BOT_TOKEN` (from @BotFather), `MODE` = `live`, `DATA_KEY`
   (any phrase of 20 characters or more, typed by you and kept), and `PORT` = `8787`.
3. Add a **Volume** to the service with mount path `/data`. Users, orders and the encrypted
   see-only keys live there; without a volume they are lost at every new version.
4. In **Settings → Networking → Public Networking**, press **Generate Domain** (port `8787`).
   `MINIAPP_URL` is not needed on Railway: the generated domain is used.
5. Deploy again so the server starts with its domain. The log should say
   `bot starting in live mode on bsc, phone screens at https://…`. `/health` answers `ok`.

The start script hands the freshly mounted `/data` to an unprivileged user and runs the server as
that user. Only one copy of the bot may run with a given token at a time.

## Limits worth knowing

- **What stays public.** The chain still shows the token, the amount and the time of each swap.
  What is hidden is who did it. Privacy is stronger the more people use the pool.
- **Deposits and withdrawals are public at the edges.** The deposit address is an ordinary
  address, and a withdrawal to a wallet address shows that address and the amount. What happens
  in between is not linked to either by the chain.
- **AnomaPay's operator.** AnomaPay's proving service sees the details of a transaction while it
  handles it. This is AnomaPay's own trust model, not something this bot adds or removes.
- **Speed.** A private trade takes about a minute, against a second or two for a public one.
  AnomaPay makes the proof that hides who traded on its own servers and then puts the trade on
  the chain; the official app waits the same way and assumes 60 seconds. This project cannot
  shorten that. What it does instead: the screen names the stage and counts the seconds, the
  order is out of the person's hands a second or two after pressing approve, and the bot
  reports the result in the chat. It is for positions you do not want tracked, not for sniping.
- **How many others.** Privacy inside a pool depends on how many people use it. AnomaPay on
  BNB Chain is still little used (public chain data), so time alone can link a deposit to the
  trade right after it. Depositing ahead of time, not just before trading, helps.
- **The server sees your balance.** That is what lets it alert you. It cannot spend.
- **The key is on one device.** Lose the phone without the 24 backup words and the money cannot
  be moved by anyone.
- **Stand-alone in a browser** the key sits in that browser's storage, which is weaker than a
  phone's secure storage. Meant for trying it out with small amounts.
- **Many small pieces.** AnomaPay's settings allow at most 50 records in one transaction. This
  project does not check that itself: a transaction over the limit is refused by AnomaPay.
- **Terms.** AnomaPay's terms allow personal use only. This project charges nothing.
