<a href="https://mycyi1994-hash.github.io/BinanceHACK/"><img src="docs/pictures/1-cover.png" alt="The web page of AnomaEASY. On the left what everybody sees: a public record with the time, what was paid, what was bought, and black glass where the trader would be. On the right, behind a wall of black glass, the chat with the bot, which only you see."></a>

# AnomaEASY

**Everyone sees the trade. Not who made it.**

A Telegram bot that buys and sells memecoins, stock tokens and coins on BNB Chain. An ordinary trading bot
leaves your wallet address on every trade, so anyone can look you up, follow you and copy you. This one
trades inside [AnomaPay](https://anomapay.app): the public record shows what was traded, and nothing where
the trader would be.

### [Try it in your browser](https://mycyi1994-hash.github.io/BinanceHACK/) · [Watch the film, 2:19](https://mycyi1994-hash.github.io/BinanceHACK/#film)

No wallet, no sign-up, no money, any country. The chat on that page runs the bot's real code, with live
prices and pretend money. The bot itself is [@AnomaEASYbot](https://t.me/AnomaEASYbot); its server is not
hosted yet, so it does not answer there for now.

With real money it has made a deposit and a private swap on BNB Chain, in the phone app alone:
[what has been run, and against what](#what-has-been-run-and-against-what). If you came to read the code, start at
[how it uses AnomaPay](#how-it-uses-anomapay), which names the file for each part.

Entry to the BNB Chain Privacy Hackathon, AnomaPay track. Independent and open source (MIT), with no fee of
its own. Not made by Anoma, AnomaPay, Binance or Telegram.

## Three minutes with it

| Do this | and see this |
|---|---|
| On [the page](https://mycyi1994-hash.github.io/BinanceHACK/), press **buy 10 PEPE**, then **Approve** | You own PEPE. On the other side of the wall a slip comes out: with real money, that is what the public record would say |
| Press **Make PEPE fall 12%** | The bot speaks first. It asks, and sells nothing |
| Type **can you take my money?** | It says what it holds, why it cannot pay with that, and what could still go wrong |
| Press **Others see** | Your whole side of the page turns into black glass. **You see** brings it back |
| Go down to **Now look yourself up** and put in an address | What anyone finds there on BNB Chain, read just now, and next to it what would be left of that inside AnomaPay |
| Go down to **How well hidden?** and move the slider | The rule the bot uses, with numbers counted on BNB Chain just now |
| `npm install && npm run prove:server` | An intruder takes everything the bot's server has, tries to pay with it, and cannot |

## Who it is for

People who already trade from Telegram and whose wallet others watch. That is anyone whose address ever
became known: copying a wallet's trades is
[a public recipe](https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot) by now.

They have a second problem. A bot that can sign for you can be made to sign for someone else: attackers
drained [3 million dollars from 11 users of Banana Gun](https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m)
in September 2024 and
[953,000 dollars from 48 wallets of Bloom users](https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn)
in October 2026. Both promised to pay it back.

## What is different about it

### 1. One switch shows you what others see

![The same account twice: the way its owner sees it, and the way everybody else does](docs/pictures/2-two-pairs-of-eyes.png)

Privacy is hard to believe in, because it cannot be seen. Here one switch, **What others see**, shows your account
the way everybody else gets it: black glass over the trader, the balance, the coins and the trades, next to what an
ordinary bot would have given away, in red. Below that stands what a stranger **can** still find, and who sees more
than a stranger. Ask about your last trade, and its public record is fetched and searched for your address:
you see what was read, and whether you are in it.

### 2. It says how well you are hidden, and how to hide better

![A slider: money put in, and traded one day later. Could a stranger tell that it was you? With a lucky guess](docs/pictures/4-how-well-hidden.png)

Hiding is not a yes or a no. If you put money in and trade a minute later, the time gives you away. If you sell
exactly what you bought, the number does. So the bot reads your steps the way a stranger would and holds each
one against those before it. It also counts how many hidden records other users left in between, on a counter
that AnomaPay's contract keeps in public. A deposit leaves one of them, a trade about four; what other users do
there leaves about two each time, on average.

| What there is between two of your steps | Could a stranger link them? |
|---|---|
| the same odd number in both, or exactly a quarter, a half or three quarters of it, or just what was left | Easily |
| less than 30 minutes since the money came in, or fewer than 5 records by others (6 hours when nobody could count) | Easily |
| about the same amount, or fewer than 100 records by others | With a lucky guess |
| anything better | Hardly |

Then it follows these links back: a sale of just what you bought leads to the purchase, and a purchase minutes after
a deposit leads to your address. The whole way counts as easy only when each step of it is.

**It says so before you approve, right above the button,** and offers what would be better: to tell you when
enough others have used AnomaPay, or to keep a little back. The buttons for a half or most of a coin round the amount, so
that they never copy a number that is already in the public record. This is a rule of thumb and can be wrong, and
every screen that explains it says so.

### 3. It speaks first, and never trades alone

![Three messages of the bot: a coin fell to your line, a price was reached, it is time for a scheduled buy](docs/pictures/5-it-speaks-first.png)

Nobody can watch a hidden balance from outside, so apps that keep an eye on a wallet are blind here. The bot is not: it
tells you when money arrived, when a coin you bought has fallen or risen a lot, when a price was reached and when
a scheduled buy is due. Then it waits. Nothing is traded until you approve it on your phone.

What it says by itself names no coin and no amount until you tap it: they stand under Telegram's own cover, also on
the lock screen. Only the price alerts that you set yourself stand open: they tell what a coin costs, not that you
have any. One switch in the settings takes the covers away.

### 4. The bot can look. Only your phone can pay

![Who holds which key: all keys are made on the phone, the bot's server gets copies of the view-only keys, AnomaPay sees each trade with its amounts and gets your approval for it, and everyone else sees a trade without your address](docs/pictures/7-who-holds-which-key.png)

An AnomaPay account has view-only keys and one key that moves money. The bot's server gets the first kind, so
it can warn you in time. The key that moves money is made on your phone and never leaves it. The server does not
even load this project's code for building a payment.

You do not have to believe that. **`npm run prove:server`** runs the project's own parts, offline, in a few
seconds. A phone opens an account and trades, while a relay writes down every byte it sends. Then an intruder
takes all of that, the server's data file, its passwords and its memory, and builds finished payment requests
with Anoma's official toolkit. The two checks that AnomaPay's published
[audit report](https://github.com/anoma/anoma-app-sdk/blob/main/audits/2025-12-19_Informal_Systems_AnomaPay_Phase_I.pdf)
names for this are done over: a payment signed with any key the intruder has is refused, and none of the
thousands of stretches of 32 bytes in the loot is the right key or the secret behind it. The same payment
signed by the phone passes, so the checks work. It runs on every push.

And the phone app itself is watched. While the real screens are pressed through in a real browser
(`npm run walk:money`), every request it sends, to anybody, is searched for its key, its signing keys and its
24 words. None of them has ever been in one.

## From Start to the first trade

![Four screens of the app: the button that opens an account, the deposit address with a QR code, an order with what others will see and the button that approves it, and the account as others see it, covered with black glass](docs/pictures/8-from-start-to-trade.png)

1. **Open an account.** One tap. No name, no email, no waiting: an AnomaPay account is a set of keys.
2. **Put in a little USDT.** Send it to your own deposit address from an exchange or a wallet. The address
   stands on the phone alone, which works it out from its key; the chat never names one, so nobody can slip in
   another. The bot tells you when the money is there, and one tap moves it in. The first time only, that
   address also needs about a cent of BNB for the network fee. A bot that is
   [set up for it](#host-it) offers to pay that.
3. **Order in the chat, approve on the phone.** Type `buy 10 PEPE` or tap a button. The phone shows what you
   get, the fee, and what others will see. AnomaPay then needs about a minute to hide who did it. You can close
   the phone; the bot tells you when it is done.
4. **See what others see.** One switch, and your account looks the way it does to everybody else.

Counted on the real screens, and counted again on every push: a first practice trade takes **five taps** after
Start. With real money it is **seventeen**, besides the steps at your exchange: two for the account, six to
write down and prove the 24 words, four to put money in and five for the trade.

There are 31 things to trade, all paid in USDT: 11 memecoins, 8 coins, among them BNB, ETH and gold, and 12
stock tokens such as Tesla and NVIDIA, which are made to follow the share price and are not the shares
themselves. The list is AnomaPay's. When it adds a coin or stops trading one, the app and the bot follow by
themselves, and what you hold stays in sight either way.

The bot reads whole sentences in English and Korean:

```
buy 10 PEPE              sell half PEPE           alert BNB above 1000
buy 20 Tesla             what others see          buy 5 BNB every day at 9
페페 10달러 사             절반 팔아                  테슬라 5% 오르면 알려줘
```

It never guesses. An order is made only when every word was understood; otherwise the bot says what it read and
asks. `buy BNB at 800` becomes an alert, because the bot does not trade by itself. `cancel` closes whatever still
waits for your yes. And if the 24 words of an account end up in the chat by mistake, the bot takes the message
out at once and says what to do. It notices eight of them one after another, numbered or not, and also
when they come in pieces.

Everyone can **practise first**, inside the same bot: real prices, pretend money, nothing in the public record. The
phone app also works [on its own in any browser](https://mycyi1994-hash.github.io/BinanceHACK/app/), without
the bot and without Telegram.

## How it uses AnomaPay

Everything goes through AnomaPay's public servers and contracts on BNB Chain, with Anoma's official toolkit
([`@anomaorg/anoma-app-sdk`](https://github.com/anoma/anoma-app-sdk) 2.0.1), the way the official app does it:

- **Account:** all keys come from one 32-byte seed that is made on the phone, kept there (in the phone's secure
  storage where Telegram offers it) and written down as 24 words.
- **Deposit:** the phone also makes an ordinary address from that seed. Money sent there is moved in with one
  permission (once in the address's life) and a Permit2 signature.
- **Private swap:** quotes from the providers AnomaPay offers, signed on the phone, proved and submitted by
  AnomaPay, which also pays the gas.
- **The fee before your yes, your signature after it:** AnomaPay names its fee only for a whole request. So the
  phone shows it one that is signed with a key made up on the spot, and that nobody can carry out. Your own key
  signs once, after you have approved, and for at most a tenth more than the fee you saw.
- **Only contracts it knows:** AnomaPay's server says which contracts hold the money. The app has them written
  down, and moves nothing through any others before you have said yes to them.
- **One yes, one trade:** before the phone signs an order from the chat, it takes the order from the bot. Open
  on two devices, it is still traded once. If the bot does not answer, nothing is sent.
- **Sending out:** to an ordinary address (public) or to another AnomaPay address (hidden).
- **Reading:** balance, trades, cost and profit are worked out from the encrypted records alone, with the
  view-only keys. The bot's server does the same, so it reports a trade even if the phone was closed.

And this is where it stands. What this page calls a hidden record is a *resource* of the Anoma protocol:
AnomaPay's contract keeps a *commitment* for each one ever made and a *nullifier* for each one used up, and neither
says whose it is.

| What | Where |
|---|---|
| All keys, from one seed. `viewKeysOf` is all that the server may have: the discovery, the encryption and the nullifier key, never the authority key | [`core/account.ts`](src/core/account.ts) |
| Deposit: a Permit2 signature whose witness is the root of the action tree, so it is good for this one deposit only. Before the first one, the approval | [`core/deposit.ts`](src/core/deposit.ts), [`core/chain.ts`](src/core/chain.ts) |
| Private swap, from the best quote (`buildSwapCalls`, `SwapResolver`), and payments | [`core/swap.ts`](src/core/swap.ts), [`core/transfer.ts`](src/core/transfer.ts) |
| Which resources a request uses up | [`core/pieces.ts`](src/core/pieces.ts) |
| The fee, asked with a made-up key, and the one signature after your yes. `sign` in `wallet.ts` is the only place where the authority key signs | [`core/request.ts`](src/core/request.ts), [`miniapp/src/wallet.ts`](miniapp/src/wallet.ts) |
| Reading an account: AnomaPay's indexer finds its resources with the discovery key. The phone and the bot open them with the encryption key, leave out what only looks like money, work out the nullifiers and ask which of them are spent | [`core/balance.ts`](src/core/balance.ts) |
| Trades, payments, cost and profit, from those resources alone | [`core/history.ts`](src/core/history.ts), [`core/ledger.ts`](src/core/ledger.ts) |
| AnomaPay's servers: quotes, the fee, and each stage of a request until it stands on the chain | [`core/anomapay.ts`](src/core/anomapay.ts) |
| How many commitments the contract holds, asked in a way that tells nobody whom it is about | [`core/crowd.ts`](src/core/crowd.ts) |
| How well a step is hidden, and what would hide it better | [`core/hiding.ts`](src/core/hiding.ts), [`core/trail.ts`](src/core/trail.ts) |
| Whoever robs the server cannot pay | [`scripts/prove-server.ts`](scripts/prove-server.ts), [`scripts/walk/judge.ts`](scripts/walk/judge.ts) |
| The contracts, Permit2 and the list of coins, against the real chain | [`scripts/check-chain.ts`](scripts/check-chain.ts) |

On top of that come the view from outside, the count of how well you are hidden, alerts on a hidden balance and on
prices, scheduled buys, spending limits, orders as sentences, and practice.

## What it cannot hide

- **The trade itself.** What was swapped, how much and when stands in the public record. Only your address is
  missing.
- **Money going in and out.** Your deposit address and an ordinary address you send to are public, and so are
  the amounts.
- **A small crowd.** AnomaPay on BNB Chain is young. In December 2026 other users made about fifteen deposits
  and payments a day there, and now and then a trade. The fewer they are, the easier a guess. That is why the bot
  counts them for you.
- **A habit.** The same amount at the same time, again and again, is one person's. A scheduled buy is therefore
  asked for at another minute each time; the amount is yours to change.

And these see more than a stranger does:

| Who | What they see | What they cannot do |
|---|---|---|
| **AnomaPay's servers** | Your deposit address, and each trade and payment with its amounts, also those you only looked at, because they do the work that hides you. Together that is all the account holds. They also see your IP address, and which accounts the bot's server asks about | Move money on their own. They are not told a name |
| **The bot's server**, and the company it is hosted with | Everything that happens in your account, before and after you let it watch: balance, trades, payments. Also your orders, your Telegram ID, language and time zone, your deposit address and your IP address. What it writes down is encrypted, but the password lies on the same server. View-only keys cannot be changed, so whoever copied them goes on seeing until you open a new account. The app inside Telegram comes from this server, so whoever took it over could show a changed app to people who open it after that | Pay with anything it has |
| **Telegram** | What you and the bot write to each other: it keeps chats with bots on its servers | Pay from its servers. The Telegram app on your phone shows the screens and stores your key, so you trust it the way you trust the phone |
| **Public servers**: nodes of BNB Chain, and DexScreener for the prices | The IP address of whoever asks, which is your phone or the bot's server. Some of the nodes are asked about deposit addresses, so they know yours; those are never asked about trades | Tell which trades are yours, or pay |

Use the app without the bot, and neither Telegram nor the bot's server sees anything. Then nobody warns you
either. The other two still see what stands above.

What the project itself takes care not to give away:

- The bot gets an account's view-only keys only after you were told or asked. A link that somebody made with
  their own Telegram sign-in gives their bot nothing when you open it in a browser.
- The phone asks for all prices at once, never only for the coins you hold, and also when you hold none.
- What the phone writes down about its own work, for the day something goes wrong, leaves out keys, whole addresses
  and the numbers of transactions. It stays on the phone until you copy it.
- The bot asks a public node about the deposit addresses of everybody it looks after in one question, every half
  minute, whoever is here. So the node learns the list of them, but not who comes to trade, or when. Your own
  phone asks it about your address only while the account is empty or you are adding money.
- It counts other people's records at moments that are the same for everybody, never at the time of your own
  deposit or trade.
- It looks your own trade up in the public record only when you press a button for that. In a browser the
  node that answers then sees your IP address; inside Telegram the bot's server asks. It is never a
  node that is asked about your deposit address.
- The web page asks about an address only when you press the button. A public server run by Alchemy then learns the
  address and your IP address, or another public one if it does not answer, as it would be on any other site. What looks like secret words or a key is not sent, and
  is taken out of the field.
- The pages may talk only to the servers they need, and the browser enforces it. There is no analytics, and
  no script or font from elsewhere, except Telegram's own script when the app runs inside Telegram.
- The bot's log and its messages to the operator leave out addresses, transactions and Telegram IDs. With
  real money its data file is encrypted as a whole: a stolen copy without the password `DATA_KEY` says nothing
  about anybody. (A bot that only offers practice also runs without a password. Its file then holds Telegram
  IDs in the clear.)
- `/forget` makes the bot delete everything it knows about you, after asking once: at once, and from the older
  copies of its file next to it as well. Backups that the hosting company makes are out of its reach.
- When you move to a new account, the phone offers your other accounts in the send screen by itself. The money then
  goes from one hidden account to the other, and no stranger sees that both are yours.

Further limits:

- **A trade takes about a minute**, most of it for the calculation that hides who did it. This is not a tool for
  being first.
- **Nobody has audited this project.** Start with very little money. AnomaPay itself was audited (link above).
- **The key is on one phone, and inside Telegram only this bot can reach it.** Without the 24 words nobody can
  bring it back when the phone or the bot is gone. So the app shows no address to send money to before they are
  written down.
- **A bot that only looks like this one** can show you a copy of these screens and take what you type there.
  Look at the name above the chat, [@AnomaEASYbot](https://t.me/AnomaEASYbot), before you open an account or
  type your 24 words. The real screens lock themselves when another bot opens them.
- **There is no lock in the app.** Whoever holds your unlocked phone sees everything and can pay.
- **In a browser** the key sits in that browser's storage, which is weaker than a phone's secure storage. Any page
  published at the same address, `mycyi1994-hash.github.io`, could read it, so nothing else may be published there.
- **It depends on AnomaPay.** While its servers are down nobody can trade, pay or add money, and nothing else
  can open these accounts. The app then says first what has become of your money, and it still shows your balance as
  long as AnomaPay's reading server answers, which is another one. In November 2026 AnomaPay
  [froze accounts for a time](https://anoma.net/blog/introducing-anomapay-v2), to protect the money in them while a
  fault was being repaired.
- **Telegram draws the covers.** They hide coins and amounts from somebody who glances at your phone, not from
  somebody who holds it unlocked. Answers to what you have just typed or pressed are open.
- **An alert is only as good as the prices.** They come from one source, DexScreener. When a coin has had no price
  for half an hour, the bot tells everybody who relies on one for it.
- **AnomaPay is closed in some countries**, among them the United States. Practice works everywhere.
- AnomaPay's terms allow personal use by adults. This project charges nothing.

## What has been run, and against what

| Part | How it was tried |
|---|---|
| Deposit and a private swap into PEPE | **With real money on BNB Chain**, in the app without the bot, from a country AnomaPay serves. Very small amounts |
| Selling, sending out, an order started in the Telegram chat, every other coin and stock | Against stand-ins for AnomaPay's servers, where a test buys and sells all 31. They check signatures and sums strictly, but are kinder than the real ones: the fee is always the same, and what is in a block has never failed. **Not yet with real money** |
| Every request to AnomaPay | Compared with the official app's code and with the Anoma team's own [example](https://github.com/anoma/anoma-app-sdk/pull/90) |
| The deposit signature, AnomaPay's contracts, the list of coins | Against the real contracts on BNB Chain, in calls that move nothing: `npm run check:chain`, 12 checks. The right signature passes; another key, caller, amount or deposit is refused |
| Reading an account with view-only keys | Against AnomaPay's real reading server |
| Live prices, the count of hidden records, a public record read the way a stranger would | Against the real price source and real BNB Chain nodes |
| The server cannot pay | `npm run prove:server`: 14 checks, offline |
| The code | More than 1000 tests, no network needed |
| The phone app | Pressed through in a real browser: `npm run walk:money`, 366 checks |
| The web page | The same: `npm run walk:page`, 168 checks |
| The server | Its image is built and started on every push. The bot was connected to the real Telegram and set up there. **It has not yet run on a host with real people** |
| The gas helper, the sentence helper, AnomaPay's own time estimate | Written and tested with stand-ins, never seen working for real |
| How Telegram draws covered amounts, coloured buttons and silent messages | By its documentation. Not yet looked at on a real phone |
| The fee for a request signed with a made-up key | Written and tested with stand-ins, never seen working for real. If AnomaPay turns out to want your account's signature for that, it gets it, as it does from the official app, and the last screen before your yes says so |

## Run it

Needs [Node](https://nodejs.org) 22.9 or newer.

```bash
npm install
npm test               # the tests
npm run prove:server   # an intruder takes the bot's server and tries to pay
npm run check:chain    # asks the real contracts on BNB Chain, moves nothing
npm run site:dev       # the web page
npm run miniapp:dev    # the phone app, in a browser
npm run preview:chat   # a conversation, in the terminal
```

These press through the screens in a real browser and need [Playwright](https://playwright.dev):

```bash
npm run walk:money     # the phone app
npm run walk:page      # the web page, after npm run site:build
npm run pictures       # draws the pictures on this page
```

The film is made in the same way, from the real app and the bot's real code (it also needs `ffmpeg`, and the
voice first, see [`scripts/film/speak.py`](scripts/film/speak.py)):

```bash
npm run film
```

Your own bot, with a token from [@BotFather](https://t.me/BotFather):

```bash
cp .env.example .env   # put BOT_TOKEN into it
npm run miniapp:build
npm run bot
```

That is practice only and never touches money. [`.env.example`](.env.example) explains every setting.

### Host it

Any host works that runs a Docker image all the time, gives it an https address and keeps one folder. On
[Railway](https://railway.com) it takes no command line:

1. Sign in with GitHub: a trial account that Railway has not verified gets limited outgoing connections, and
   the bot has to reach Telegram. Then **New Project → GitHub repo**, and pick this repository. Railway
   builds the `Dockerfile`. The trial stops after 30 days or when its 5 dollars are spent.
2. Under **Variables**, add `BOT_TOKEN`, `MODE` = `live`, `PORT` = `8787` and `DATA_KEY`: let a password manager
   make one of 20 characters or more, and keep it there. Add `RAILWAY_DEPLOYMENT_DRAINING_SECONDS` = `15` as well.
   With it an old version may finish its last messages when a new one goes up; by itself Railway gives it no time
   at all.
3. Add a **Volume** with the mount path `/data`. What the bot knows about people lies there in one file,
   encrypted with `DATA_KEY`. Without the volume it is gone with every new version, and without the key nobody
   can read it, you neither.
4. Under **Settings → Networking → Public Networking**, press **Generate Domain** (port `8787`).
5. Deploy again, so that the server starts with its domain. The log should end with
   `bot starting in live mode on bsc, phone screens at https://…`, and `/health` answers `ok`. If something is
   not set rightly, the log says what, in one line.
6. Send the bot `/id`, and put the number it answers into the variable `OPERATOR_CHAT_ID`. It greets you there
   at every start, and tells you when something breaks.
7. In `site/index.html`, change `<meta name="bot" content="no"` to `yes` and the address behind `data-link` to
   that of your bot, run `npm run site:build` and push `docs/`. The web page then leads to the bot.

Two settings are optional. `GAS_FUNDER_KEY` is the key of an ordinary address with a few dollars of BNB. With it
the bot offers to pay the one network fee of a new deposit address, so nobody needs BNB to begin. All these
payments come from one address in the open, so anyone can list the deposit addresses it has helped. That is why it
pays only for whoever has read this on the phone and pressed the button. It pays only an address that holds a
deposit and has never sent anything, at most 0.0003 BNB for one, about three a day for one person and 0.002 BNB a day in
all, and tells you when it runs dry. `AI_ORDERS=on`, together with an
`ANTHROPIC_API_KEY`, lets the bot ask Claude about sentences it does not understand. Each person is asked first,
once, and can change their mind under Help. Only that sentence, as it was typed, and the public list of coins are
sent; anything long or copied, and anything that looks like the words of an account, never is. Every answer Claude
had a part in says so. An order it has read comes back as a question first; the same limits and the same approval
on the phone apply after that.

The server may run anywhere. The phone has to be in a country AnomaPay serves, because it is the phone that
talks to AnomaPay.

The bot sits out an outage of Telegram, of AnomaPay or of the price list, and goes on by itself. What happened to
somebody's money in the meantime is kept until it stands in their chat, and says when it was. Only one copy may
run with one token and one data file: a second one waits until the first has stopped, so a new version takes over
with everything the old one knew. If the file is ever damaged, the bot goes on with the copy from its last start,
keeps the damaged one, and tells you. The phones go by the server's clock when their own is wrong, so you also
hear of it when the server's clock does not agree with the chain's.

That one file is good for a few thousand people. It is written anew as a whole after changes, and nobody gets an
answer meanwhile: with made-up accounts that took less than a tenth of a second for 1,000 people and half a second
for 5,000. More would need a database. The records of an account are decrypted once and then kept in memory: 1,000
people with 40 records each cost about 11 seconds of work after a start, in small pieces between the answers, and
100 MB.

## Where things are

```
src/core/     the parts that need no Telegram and no server: used by the phone, the bot, the page and the tests
  account     keys from one seed, and what the server may be given
  deposit, swap, transfer     build, on the phone only
  request     what AnomaPay is shown before your yes, and the one signature after it
  anomapay    AnomaPay's public servers
  balance, history            read an account with the view-only keys
  sentence, orders            take a typed sentence apart, and turn it into an order or a question
  hiding, trail, crowd        how well a trade is hidden
  onlooker    looks an address up the way a stranger would: "Now look yourself up"
  outside     whether an address stands in the public record of a trade
  rules, schedule, ledger     limits, alerts, scheduled buys, profit
src/bot/      the server
  main, settings              start it, and all that can be set
  engine      the conversation; its parts: menus, choosing, ordering, standing, eye
  telegram, listen, post      what comes in from Telegram, and what goes out
  watcher, chain-news         looks at the hidden accounts, and tells what has happened there
  under-way, phone-news       orders between the chat and the phone
  server, phone-api           what the phone may ask
  records, store              what is remembered, and the encrypted file
  gas         the gas helper
miniapp/src/  the phone app, inside Telegram or alone in a browser
  keys        where the seed lies on the phone
  wallet, practice            real money and pretend money, behind one interface (purse)
  live, job, closing          a step before it is signed, on its way, and once it has ended
  screens/    one file for each screen
site/         the web page, with the bot's own code in it
scripts/      prove-server, check-chain, the walks through the screens, the pictures, the film
docs/         what GitHub Pages serves: the page, the app in docs/app, the pictures, the film
```

## Licence

[MIT](LICENSE). The fonts are [Nata Sans](https://github.com/dnlzqn/nata-sans),
[Wanted Sans](https://github.com/wanteddev/wanted-sans) for Korean, and the coin faces from
[Noto Emoji](https://github.com/googlefonts/noto-emoji), all under the
[SIL Open Font License](miniapp/src/fonts/OFL.txt) and cut down to the signs used here. Whose code the built page
and the built app carry besides is listed in `licences.txt` next to each of them. The voice in the film is
made by the open model [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0).
