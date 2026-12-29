<a href="https://mycyi1994-hash.github.io/BinanceHACK/"><img src="docs/pictures/1-cover.png" alt="The web page of AnomaEASY. On the left what everybody sees: a public record with the time, what was paid, what was bought, and black glass where the trader would be. On the right, behind a wall of black glass, the chat with the bot, which only you see."></a>

# AnomaEASY

**Everyone sees the trade. Not who made it.**

<sub>BNB Chain · AnomaPay · privacy · Telegram bot · private swaps · self-custody · TypeScript</sub>

A Telegram bot that buys and sells memecoins, stock tokens and coins on BNB Chain. An ordinary trading bot
leaves your wallet address on every trade, so anyone can look you up, follow you and copy you. This one
trades inside [AnomaPay](https://anomapay.app): the public record shows what was traded, and nothing where
the trader would be.

AnomaPay's own app can trade like that, too. It takes your address off the trade. The time and the amount stay. What
this bot adds: **if those would give you away, it tells you before you approve,** and what would hide you better. It
keeps an eye on balances that nobody can watch from outside. It takes orders as plain sentences. And it cannot pay with
anything it knows.

### [Try it in your browser](https://mycyi1994-hash.github.io/BinanceHACK/) · [Watch the film, 2:19](https://mycyi1994-hash.github.io/BinanceHACK/#film) · [Open the app](https://mycyi1994-hash.github.io/BinanceHACK/app/)

No wallet, no sign-up, no money, any country. The chat on that page runs the bot's real code, with live
prices and pretend money. The bot itself is `@AnomaEASYbot`. Its server is not hosted yet, so nobody answers
there for now, and what stands on its page in Telegram is from an early version.

With real money it has made a deposit and a private swap on BNB Chain, in the phone app alone:
[what has been run, and against what](#what-has-been-run-and-against-what). If you came to read the code, start at
[how it uses AnomaPay](#how-it-uses-anomapay), which names the file for each part.

Entry to the BNB Chain Privacy Hackathon, AnomaPay track. Independent and open source (MIT), with no fee of
its own. Not made by Anoma, AnomaPay, Binance or Telegram.

## Three minutes with it

| Do this | and see this |
|---|---|
| On [the page](https://mycyi1994-hash.github.io/BinanceHACK/), press **buy $10 PEPE** | The pretend money has only just come in, so the bot warns you before you approve: this trade is easy to link to you |
| Press **Let 10 others put in as much**, then **Approve** | Now it is hard: it could be any of eleven people. On the other side of the wall a slip comes out: with real money, that is what the public record would say |
| Press **Make PEPE fall 12%** | The bot speaks first. It asks, and sells nothing |
| Press **Sell all** below that, and read before you approve | It has found out what this sale would give away: everyone can tell that buyer and seller are the same person. Not who that is |
| Type **can you take my money?** | It says what it holds, why it cannot pay with that, and what could still go wrong |
| Press **Others see** | Your whole side of the page turns into black glass. **You see** brings it back |
| Go down to **Now look yourself up** and put in an address | What anyone finds there on BNB Chain, read just now, and next to it what would be left of that inside AnomaPay |
| Go down to **How well hidden?** and move the slider | The rule that the bot goes by, and up to which sum a trade would be hidden today, counted on BNB Chain just now |
| `npm install && npm run prove:server` | An intruder takes everything the bot's server has, tries to pay with it, and cannot |

## Who it is for

People who already trade from Telegram and whose wallet others watch. That is anyone whose address ever
became known: copying a wallet's trades is
[a public recipe](https://www.quicknode.com/guides/quicknode-products/streams/copytrading-bot) by now. A fresh wallet
does not help for long: the transfer that fills it leads back to the old one.

**From the first trade on, at any amount, there is no address left to follow or copy.** What a patient stranger can
still try is to match a trade with a deposit, by time and amount. How well you are hidden from that depends on the
others in AnomaPay. In December 2026 a trade of a dollar was hidden within weeks, and a trade of a hundred not at all.
The bot says how it is before each one.

They have a second problem. A bot that can sign for you can be made to sign for someone else: attackers
drained [3 million dollars from 11 users of Banana Gun](https://cointelegraph.com/news/banana-gun-crypto-bot-refunds-3m)
in September 2024 and
[953,000 dollars from 48 wallets of Bloom users](https://cointelegraph.com/news/bloom-bot-hackers-953k-faster-popcorn)
in October 2026. Both promised to pay it back.

## What is different about it

### 1. One switch shows you what others see

![The same account three times: the way its owner sees it, covered with black glass the way everybody else sees it, and in red the way an ordinary bot would show it to them](docs/pictures/3-three-pairs-of-eyes.png)

Privacy is hard to believe in, because it cannot be seen. Here one switch, **Others see**, shows your account
the way everybody else gets it: black glass over the balance, the coins and the trader. From behind that page a red
one peeks out: what an ordinary bot would have shown. One press lays it on top, with your address in every line. Below
the black one is what a stranger **can** still find, and who sees more than a stranger. Ask about your last trade,
and its public record is fetched and searched for your address.

### 2. It says how well you are hidden, and how to hide better

![Three phones. Minutes after the deposit, the last look before a purchase says in red that it is easy to link to you. Then how a stranger would find you: from a sale back to the purchase, and from there to your address. Ten others later the same purchase is hard to link to you](docs/pictures/2-too-soon-ten-others-later.png)

Hiding is not a yes or a no. If you put money in and trade a minute later, the time gives you away. If you sell
exactly what you bought, the number does. So the bot reads your steps the way a stranger would and holds each
one against those before it.

And it asks what the stranger would ask: **who else could have made this trade?** Whoever has put in as much. All
money in AnomaPay lies at one address, so everybody can see it grow, and from which address it comes. For a trade over
5 dollars the bot counts how many others have put in 5 or more since your money came in. If nobody has, the first guess
is you. **You are hidden once ten others have put in as much since you did.**

Each address counts as one person, however often it puts something in: nobody can make you look hidden by paying in ten
times. That one person may have several addresses is what nobody can see. As long as no public node has told which
address some money came from, it counts for nobody, and where it could change the answer, the bot says that it cannot
tell. What others take out does not count either: they have it there no longer, and so they hide nobody. In the four
weeks before December 28, 2026, that made all the difference: 10 dollars or more were taken out 20 times, and only 4
people put in as much.

| What there is to go by | Could a stranger link two of your steps? |
|---|---|
| the same odd number in both, or exactly a quarter, a half or three quarters of it, or, of a coin, just what was left | Easily |
| more of the coin than all other users together have in AnomaPay | Easily, however long you wait |
| less than 30 minutes since the money came in, or nobody else has put in as much since (6 hours when nobody can tell) | Easily |
| so much of the coin that fewer than ten others could have had it | Not for certain, but down to a few people |
| about the same amount as came in, or fewer than ten others have put in as much | Not for certain, but down to a few people |
| more than 6 hours since the money came in, and nobody can tell how many others there are | The bot says that it does not know, and that it might be possible |
| anything better | Hardly |

Then it follows these links back: a sale of just what you bought leads to the purchase, and a purchase minutes after
a deposit leads to your address. The whole way counts as easy only when each step of it is.

So the answer depends on how much you trade, and the home screen gives it sum by sum: up to so much you are hidden
right now, up to so much a stranger is down to a few people, and anything larger is easy to link to you. Small sums
are hidden sooner, because more people put in as much. You wait once, after you put money in, and not before every
trade. At the pace of those four weeks that takes about ten days for 1 dollar, two and a half weeks for 2, and more
than a month for 5. That is long, and it is the truth: AnomaPay is young on BNB Chain, and an app that called you hidden
after a day would be flattering you. Everyone who puts money in shortens the wait for all the others.

![A slider: so many others have put in as much since you did. Could a stranger tell that it was you? Next to it a coin for each of them, and below them how many people have put in 1, 2, 5, 10 and 25 dollars or more in the last four weeks](docs/pictures/5-how-well-hidden.png)

**It says so before you approve,** right below what you pay and what you get. Nobody has to scroll for it, not even on
a small phone, unless there is more to warn of. And it offers what would be better: the largest sum that is hidden
right now, or to tell you when enough others have put in as much, and then to bring back the order you put off. The
buttons for a half or most of a coin round the amount, so that they never copy a number that is already in the public
record. This is a rule of thumb and can be wrong, and every screen that explains it says so. And there is no picture of
your profit to show around: with every amount in the open, a single percentage would lead anyone to your trade.

### 3. It speaks first, and you decide

![Three messages of the bot: a coin fell to your line, a price was reached, it is time for a scheduled buy](docs/pictures/6-it-speaks-first.png)

Nobody can watch a hidden balance from outside, so apps that keep an eye on a wallet are blind here. The bot is not: it
tells you when money arrived, when a coin you bought has fallen or risen a lot, when a price was reached and when
a scheduled buy is due. Say what you want to do at a price, such as `buy $10 PEPE at 0.0000025` or
`sell half my PEPE at 2x`, and it asks you when that price is there, with the trade ready. Ask for a coin that AnomaPay
does not trade, and it offers to tell you once it does. Then it waits. Nothing is traded until you approve it on your
phone.

What it says by itself names no coin and no amount until you tap it: they are under Telegram's own cover, also on
the lock screen. Only what you have asked to hear of is open, a price or a coin that AnomaPay did not have: that says
nothing of what you own. One switch in the settings takes the covers away.

### 4. The bot can look. Only your phone can pay

![Who holds which key: all keys are made on the phone, the bot's server gets copies of the view-only keys, AnomaPay sees each trade with its amounts and gets your approval for it, and everyone else sees a trade without your address](docs/pictures/8-who-holds-which-key.png)

An AnomaPay account has view-only keys and one key that moves money. The bot's server gets the first kind, so
it can warn you in time. The key that moves money is made on your phone and never leaves it. The server does not
even load this project's code for building a payment.

You do not have to believe that. **`npm run prove:server`** runs the project's own parts, offline, in a few
seconds. A phone opens an account and trades, while a relay writes down every byte it sends. Then an intruder
takes all of that, the server's data file, its passwords and its memory, and builds finished payment requests
with Anoma's official toolkit. The two checks that AnomaPay's published
[audit report](https://github.com/anoma/anoma-app-sdk/blob/main/audits/2025-12-19_Informal_Systems_AnomaPay_Phase_I.pdf)
names for this are run again here: a payment signed with any key the intruder has is refused, and none of the
thousands of 32-byte pieces of the loot is the right key or the secret behind it. The same payment signed by the
phone passes, so the checks work. It ends with **The server can look. It cannot pay.** and runs on
[every push](https://github.com/mycyi1994-hash/BinanceHACK/actions/workflows/checks.yml).

What it does not show is the day after. Whoever took over the server, or got hold of the bot's token, could write
to you as the bot and show you a changed app, and that one could take your money. What they could not do is rob somebody
who opens nothing, as happened to users of the two bots above.

And the phone app itself is watched. While the real screens are pressed through in a real browser
(`npm run walk:money`), every request it sends, to anybody, is searched for its key, its signing keys and its
24 words. None of them has ever been in one.

## From Start to the first trade

![Four screens of the app: the button that opens an account, the deposit address with a QR code, an order with what others will see and the button that approves it, and the account as others see it, covered with black glass](docs/pictures/9-from-start-to-trade.png)

1. **Open an account.** One tap. No name, no email, no waiting: an AnomaPay account is a set of keys. Four digits that
   the bot writes into your chat connect the two.
2. **Put in a little USDT.** Send it to your own deposit address, best from an exchange: then no stranger can
   tell whose address that is. If it comes from a wallet that people know, everyone sees that this wallet put money
   in. Only the phone shows the address, which it works out from its key; the chat never names one, so nobody can
   slip in another. The bot tells you when the money is there, and one tap moves it in. The first time only, that
   address also needs a little BNB for the network fee: about a cent, so the least your exchange allows. A bot that is
   [set up for it](HOSTING.md#two-optional-settings) offers to pay that.
3. **Order in the chat, approve on the phone.** Type `buy $10 PEPE` or tap a button. The phone shows what you get, the
   fee, and what others will see. You get what it shows, at most half a percent less, or nothing is traded. AnomaPay
   then needs about a minute to hide who did it. You can close the phone; the bot tells you when it is done.
4. **See what others see.** One switch, and your account looks the way it does to everybody else.

Counted on the real screens, and counted again on every push: a first practice trade takes **four taps** after
Start. With real money it is **fourteen**, besides the steps at your exchange: two for the account, five to
write down and prove the 24 words, three to put money in and four for the trade. One more comes from Telegram, which
asks the first time whether the page may know who you are, and a real account is connected with your chat by four digits.

There are 31 things to trade, all paid in USDT: 11 memecoins, 8 coins, among them BNB (as WBNB), ETH and gold, and 12
stock tokens such as Tesla and NVIDIA. Those are tokens and not the shares themselves; [Anoma
says](https://anoma.net/blog/introducing-tokenized-stocks-on-anomapay) that each is backed by one real share, kept by
a custodian. Only a Sandisk token stands for eight. The list is AnomaPay's. When it adds a coin or stops trading one,
the app and the bot follow by themselves, and what you hold stays in sight either way.

The bot reads whole sentences in English and Korean:

```
buy $10 PEPE             sell half PEPE           sell half PEPE at 2x
buy $20 Tesla            what others see          buy $5 BNB every day at 9
페페 10달러 사             절반 팔아                  테슬라 5% 오르면 알려줘
```

It never guesses. An order is made only when every word was understood; otherwise the bot says what it read and
asks. `buy $10 BNB at 800` is kept until that price is there. Then the bot asks you, because it does not trade by
itself. "At 2x" and "stop loss 20%" count from what you paid, "if it falls 20%" from the price now, and the answer
says which. `cancel` closes whatever still waits for your yes. And if the 24 words of an account end up in the chat by
mistake, the bot takes the message out at once and says what to do. It notices eight of them one after another,
numbered or not, and also when they come in pieces.

Everyone can **practise first**, inside the same bot: real prices, pretend money, nothing in the public record. That
money has only just come in, too, so the first thing you meet is the warning. One press lets ten others put in as
much. The phone app also works [on its own in any browser](https://mycyi1994-hash.github.io/BinanceHACK/app/), without
the bot and without Telegram.

## How it uses AnomaPay

Everything goes through the servers that [anomapay.app](https://anomapay.app/) itself uses, which ask for no login, and
AnomaPay's contracts on BNB Chain. It is built with Anoma's official toolkit
([`@anomaorg/anoma-app-sdk`](https://github.com/anoma/anoma-app-sdk) 2.0.1), the way the official app does it:

- **Account:** all keys come from one 32-byte seed that is made on the phone, kept there in the browser's
  storage, and written down as 24 words.
- **Deposit:** the phone also makes an ordinary address from that seed. Money sent there is moved in with one
  permission (once in the address's life) and a Permit2 signature. Whoever does not want deposits to be linked to each
  other can make further addresses. The same 24 words bring them all back, in the same order.
- **Private swap:** quotes from the providers AnomaPay offers, signed on the phone, proved and submitted by
  AnomaPay, which also pays the gas.
- **The fee before your yes, your signature after it:** AnomaPay names its fee only for a whole request. So the
  phone shows it one that is signed with a key made up on the spot, and that nobody can carry out. Your own key
  signs once, after you have approved, for at most a tenth more than the fee you saw and a price at most half a
  percent worse. If either is more, you are asked again.
- **Only contracts it knows:** AnomaPay's server says which contracts hold the money. The app has them written
  down, and signs for no others before you have said yes to them. Where the swap itself is made comes with each price.
  All of a trade happens in one step or not at all, so there is nothing to lose there.
- **One yes, one trade:** before the phone signs an order from the chat, it takes the order from the bot. Open
  on two devices, it is still traded once. If the bot does not answer, nothing is sent.
- **One payment, once:** if the line breaks while you pay, nobody knows whether the payment went out. You can send it
  again at once: the second one uses up the same record as the first, and the chain takes a record only once. Where
  that record cannot be used again, nothing is sent until it is known how the first one ended.
- **Sending out:** to an ordinary address (public) or to another AnomaPay address (hidden). In the hidden account BNB
  lies as WBNB. On its way to an ordinary address AnomaPay's own contract unwraps it, so that BNB arrives.
- **Reading:** balance, trades, cost and profit are worked out from the encrypted records alone, with the
  view-only keys. A record counts as money only if AnomaPay's contract has made it, whatever it says of itself.
  AnomaPay's own node is asked for that. If it cannot say three times in a row, the record is believed, as in the
  official app, and asked about again every hour. The bot's server does the same, so it reports a trade even if the
  phone was closed.

And this is where to find it in the code. What this page calls a hidden record is a *resource* of the Anoma protocol:
AnomaPay's contract keeps a *commitment* for each one ever made and a *nullifier* for each one used up, and neither
says whose it is.

| What | Where |
|---|---|
| All keys, from one seed. `viewKeysOf` is all that the server may have: the discovery, the encryption and the nullifier key, never the authority key | [`core/account.ts`](src/core/account.ts) |
| Deposit: a Permit2 signature whose witness is the root of the action tree, so it is good for this one deposit only. Before the first one, the approval | [`core/deposit.ts`](src/core/deposit.ts), [`core/chain.ts`](src/core/chain.ts) |
| Private swap, from the best quote (`buildSwapCalls`, `SwapResolver`), and payments | [`core/swap.ts`](src/core/swap.ts), [`core/transfer.ts`](src/core/transfer.ts) |
| Which resources a request uses up | [`core/pieces.ts`](src/core/pieces.ts) |
| The fee, asked with a made-up key, and the one signature after your yes. `sign` in `wallet.ts` is the only place where the authority key signs | [`core/request.ts`](src/core/request.ts), [`miniapp/src/wallet.ts`](miniapp/src/wallet.ts) |
| Reading an account: AnomaPay's indexer finds its resources with the discovery key. The phone and the bot open them with the encryption key, leave out what only looks like money, work out the nullifiers and ask which of them are spent. The commitments of the rest are looked for in the transactions that brought them | [`core/balance.ts`](src/core/balance.ts), [`core/outside.ts`](src/core/outside.ts) |
| Trades, payments, cost and profit, from those resources alone | [`core/history.ts`](src/core/history.ts), [`core/ledger.ts`](src/core/ledger.ts) |
| AnomaPay's servers: quotes, the fee, and each stage of a request until it is on the chain | [`core/anomapay.ts`](src/core/anomapay.ts) |
| How much of each coin lies in AnomaPay, now and at fixed moments of the weeks before, closer together where something has happened, and who put cash in, asked in a way that tells nobody whom it is about | [`core/crowd.ts`](src/core/crowd.ts) |
| How many others have put in as much | [`core/company.ts`](src/core/company.ts) |
| How well a step is hidden, and what would hide it better | [`core/hiding.ts`](src/core/hiding.ts), [`core/trail.ts`](src/core/trail.ts) |
| Whoever robs the server cannot pay | [`scripts/prove-server.ts`](scripts/prove-server.ts), [`scripts/walk/judge.ts`](scripts/walk/judge.ts) |
| The contracts, Permit2 and the list of coins, against the real chain | [`scripts/check-chain.ts`](scripts/check-chain.ts) |

On top of that come the view from outside, the count of how well you are hidden, alerts on a hidden balance and on
prices, scheduled buys, spending limits, orders as sentences, and practice.

## What it cannot hide

- **The trade itself.** What was swapped, how much and when is in the public record. Only your address is
  missing.
- **Money going in and out.** Your deposit address and an ordinary address you send to are public, and so are
  the amounts. Whoever does not want one deposit linked to the next makes another address for it, on the deposit screen.
- **A small crowd.** AnomaPay on BNB Chain is young. In the four weeks before December 28, 2026, 28 people put in 1
  dollar or more, 9 of them 5 or more, and 4 of them 10 or more. The fewer they are, the easier a guess. That is why the
  bot counts them for you. And everyone who puts money in hides all the others, too.
- **A large sum.** Everyone can see how much AnomaPay holds in total. Whoever trades a large part of it is easy to
  find, however long they wait.
- **A coin that hardly anybody else has there.** Whoever sells it is the one who bought it, and nearly all of it in
  AnomaPay is that person's, so everyone can see how much they have of it. Not who they are, but if the purchase can
  be linked to you, so can the sale. For now this is the rule: on December 25, 2026 AnomaPay held less than 10 dollars
  in total of each of 27 of the 31 things to trade.
- **A habit.** The same coin for the same amount, again and again, is one person's. A scheduled buy is therefore
  asked for at another minute each time, and from the fourth trade of a kind on the app says so before you approve. The
  amount is yours to change.
- **How many pieces you pay with.** Each deposit stays a piece of its own, and the record shows how many pieces a trade
  uses up. Three or more at once are rare, so the app tells you when a trade would take that many. Put money in at once
  rather than in small parts.

And these see more than a stranger does:

- **AnomaPay's servers** see each deposit address that you move money in from, and each trade and payment with its
  amounts, also those you only looked at, because they do the work that hides you. Together that is all the account
  holds. They also see your IP address, and which accounts the bot's server asks about. As with AnomaPay's own app,
  they are handed two of the three view-only keys: the one that finds your records and the one that tells which of
  them are used up. That cannot be taken back. (Of the second one, the nullifier key, Anoma's docs say that it proves the right to spend. Alone it
  cannot: every request also needs the signature of the key on your phone, and that is what `prove:server` tries.) The
  work is done on rented computers, so, as [Anoma writes](https://docs.anoma.net/anoma-pay-trust-model), a data center
  sees each request for a moment, too. None of them is told a name, or can move money on its own.
- **The bot's server**, and the company it is hosted with, see everything that happens in your account, before and after
  you let it watch: balance, trades, payments. Also your orders, every message you write to the bot, and what Telegram
  and your phone send along: your Telegram ID, your name and user name, your language and time zone, your deposit
  addresses and your IP address. The names and messages are not written down. The rest is, encrypted, but the password is
  on the same server. It cannot pay with anything it has. If somebody took it over, two things would follow:
  - View-only keys cannot be changed. Whoever copied them keeps seeing until you open a new account.
  - The app that opens from the chat comes from this server. They could write to you as the bot and show you a changed
    app, and that app could take your key and your money. The accounts of people who open nothing stay out of reach.
- **Telegram** keeps what you and the bot write to each other on its servers. It cannot pay from there. But the Telegram
  app on your phone opens the screens in its own browser and stores your key there, unless you have set it to use
  another one. So you trust it the way you trust the phone.
- **Public servers**, that is nodes of BNB Chain, and DexScreener for the prices, see the IP address of whoever asks:
  your phone or the bot's server. Some of the nodes are asked about deposit addresses, so they know yours, and if you
  have made several, that they belong together. Those are never asked about trades. None of them can pay, and none
  learns of a trade of yours unless you look it up.

Use the app without the bot, and neither Telegram nor the bot's server sees anything. It still warns you before you
approve, because your phone works that out by itself. What is gone is the bot that speaks first. The other two still
see what is listed above.

What the project itself takes care not to give away:

- The bot gets an account's view-only keys only after you were told or asked, and after you have typed the four
  digits that it has just written into your chat. So a link that carries somebody else's Telegram sign-in shows
  your account to nobody.
- Or it gets nothing: if you say no, it knows only that you have an account. An order in the chat then opens the app
  at that trade, and the app carries it out alone. What the bot cannot do then is tell you that money has arrived or
  that a coin you hold falls.
- The phone asks for all prices at once, never only for the coins you hold, and also when you hold none.
- What the phone writes down about its own work, for the day something goes wrong, leaves out keys, whole addresses
  and the numbers of transactions. It stays on the phone until you copy it.
- The bot asks a public node about the deposit addresses of everybody it looks after in one question, every 15
  seconds, whoever is here. So the node learns the list of them, but not who comes to trade, or when. Your own
  phone asks about your address only while the account is empty or you are adding money, and then the bot first, if it
  watches your account. A node hears of the address from your phone once something has come there, once in ten minutes in
  case the bot is wrong, when the bot gives no answer for 12 seconds or has not looked at a new address within 45, and after you
  have restored the account from its 24 words.
- The bot tells a phone which deposit addresses belong to an account only if that phone proves that it holds the
  account. Your sign-in at Telegram is not enough.
- It asks how much lies in AnomaPay at moments that are the same for everybody, never at the time of your own
  deposit or trade.
- It looks your own trade up in the public record only when you press a button for that. Without the bot the
  node that answers then sees your IP address; with it, the bot's server asks. It is never a
  node that is asked about your deposit address.
- The web page asks about an address only when you press the button. A public server run by Alchemy, or another one
  if that does not answer, then learns the address and your IP address, as on any other site. What looks like secret
  words or a key is not sent, and is taken out of the field.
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

- **A trade takes about a minute**, most of it for the calculation that hides who did it. So long our own deposit and
  trade took until they were on the chain, AnomaPay's own app counts on that, too, and Anoma's documentation says
  [around 60 seconds](https://docs.anoma.net/transfers) for a simple transfer. (Its announcement of the second version
  names 13 seconds for a typical transaction.) This is not for racing others to a coin.
- **Nobody has audited this project.** Start with very little money. An audit of AnomaPay's first phase is public
  (link above). It is older than V2, which runs since November 2026. If you find a hole here,
  [tell us in private](SECURITY.md).
- **The key is on one phone, and only a page at the bot's own address can reach it.** Without the 24 words nobody
  can bring it back when the phone or the bot is gone. So the app shows no address to send money to before they
  are written down.
- **The key lies in the storage of a browser**, and unencrypted unless you lock it. [Anoma advises against
  that](https://docs.anoma.net/best-practices), so the app offers the lock as soon as you have proved your 24 words, and
  later in the settings. From then on your phone asks for your fingerprint, your face or its own code each time the app
  is opened, and what the browser keeps opens nothing by itself (a passkey with WebAuthn's "prf" part, see
  `miniapp/src/lock.ts`). That has been tried with the passkeys that Chromium plays, not yet with those of real phones,
  so nobody is made to use it. Telegram lends secure storage only
  to Mini Apps, the screens that open inside Telegram, and [its
  rules](https://core.telegram.org/bots/blockchain-guidelines) allow crypto there only on the TON blockchain. "Regular
  Telegram bots that do not have a Mini App component are exempt." So this is a regular bot, and its buttons open the
  phone's browser. Whoever runs a bot of their own can choose otherwise, see
  [HOSTING.md](HOSTING.md#in-the-phones-browser-or-inside-telegram).
- **Safari deletes what a page has stored** [once nobody has tapped anything in it for seven
  days](https://webkit.org/tracking-prevention/), and so does nearly every other browser on an iPhone. To open the
  page or to scroll in it does not count. The key would be gone with it, and only the 24 words bring it back. So in
  such a browser the app says this before the first deposit, and tells the bot when somebody last tapped something in
  it. When it has heard of no tap for five days, the bot writes. Of an app that was opened from a bookmark it hears
  nothing, and says so.
- **A bot that only looks like this one** can show you a copy of these screens and take what you type there.
  Look at the name above the chat, `@AnomaEASYbot`, before you open an account or
  type your 24 words. The real screens lock themselves when another bot opens them.
- **Without the lock, whoever holds your unlocked phone sees everything and can pay.** With it that is so only while
  the app is open: five minutes out of sight, and it is locked again.
- **The app without the bot** keeps its key in the same way, at `mycyi1994-hash.github.io`. Any page published at that
  address could read it, so nothing else may be published there.
- **It depends on AnomaPay.** While its servers are down, this app cannot trade, pay or add money. Anoma
  [says](https://docs.anoma.net/anoma-pay-protocol-adapter) that anyone could run them on their own; we have not tried
  that. The app then says first what has become of your money, and it still shows your balance as
  long as AnomaPay's reading server answers, which is another one. In November 2026 AnomaPay
  [froze accounts for a time](https://anoma.net/blog/introducing-anomapay-v2), to protect the money in them while a
  fault was being repaired.
- **Anoma can change the contracts.** The addresses stay, but it can put another program behind them, and stop them
  ([they write so](https://anoma.net/blog/anoma-v2-is-here-faster-transactions-cheaper-gas-primed-for-expansion)). On
  December 26, 2026 three of five keys were enough for that. The bot looks once an hour and tells whoever runs it.
- **A trade brings what was promised, not more.** You get the lowest amount that the price guarantees, as in AnomaPay's
  own app with its usual setting. Where a coin is traded through an exchange on the chain and it turns out better than
  that, the difference stays in AnomaPay's exchange contract. The log on your phone names both numbers of every price.
- **Telegram draws the covers.** They hide coins and amounts from somebody who glances at your phone, not from
  somebody who holds it unlocked. Answers to what you have just typed or pressed are open.
- **An alert is only as good as the prices.** They come from one source, DexScreener. When a coin has had no price
  for half an hour, the bot tells everybody who relies on one for it.
- **AnomaPay is closed in some countries**, among them the United States. Practice works everywhere.
- AnomaPay's terms allow personal use by adults. This project charges nothing.

## What has been run, and against what

| Part | How it was tried |
|---|---|
| Deposit and a private swap | **With real money on BNB Chain**, once each, with an earlier version of the app and without the bot, from a country AnomaPay serves. We name neither the transactions nor the day, the coin or the amounts: that would link them to us |
| Selling, sending out, an order started in the Telegram chat, every other coin and stock, and all that has changed in the app since then | Against stand-ins for AnomaPay's servers, where a test buys and sells all 31. They check signatures and sums strictly, and can be slow, late, dear or silent. But they only know the troubles that somebody has thought of, and what is in a block has never failed there. **Not yet with real money** |
| Every request to AnomaPay | Compared with the official app's code and with the Anoma team's own [example](https://github.com/anoma/anoma-app-sdk/pull/90) |
| The deposit signature, AnomaPay's contracts, the list of coins | Against the real contracts on BNB Chain, in calls that move nothing: `npm run check:chain`, 20 checks, and on GitHub once a day by itself. The right signature passes; another key, caller, amount or deposit is refused |
| Reading an account with view-only keys | Against AnomaPay's real reading server |
| Live prices, how many others put in as much, a public record read the way a stranger would | Against the real price source and real BNB Chain nodes |
| The server cannot pay | `npm run prove:server`: 14 checks, offline |
| The bot, left alone for a month | `npm run months`, 17 checks: the real program lives through thirty days in some minutes, because its clock skips the hours in which nobody does anything. Twenty people trade, sleep by their own clock, block it and come back, all of them made up. It is stopped and killed in between, and Telegram, the price list, the nodes and AnomaPay's two servers each fail in a way of their own. Every question is answered, every trade is told once, every scheduled buy is asked about once, and each time that others put money in, the bot knows who it was, although every third answer to that is a refusal |
| The code | More than 1800 tests, no network needed, on Node 22.9, 22, 24 and 26. On top of them come 20 in which somebody types, presses, waits and loses the line at random: `npm test` plays 1570 rounds of these, and `SEEDS=300 npm test -- test/any- test/storm` many more |
| The phone app | Pressed through in a real browser: `npm run walk:money`, 701 checks |
| The web page | The same: `npm run walk:page`, 208 checks |
| Other browsers | Both once more, on every push: in WebKit, which shows the pages of Safari and of every app on an iPhone, and in Firefox. |
| Read out loud | Listened to from the first screen to the receipt with a screen reader, Orca in Firefox. A practice trade, sending money and the 24 words can be done by ear. Not yet tried with the ones of iPhones and Android |
| The server | Its image is built and started on every push. The bot was connected to the real Telegram and set up there. **It has not yet run on a host with real people** |
| The gas helper, the sentence helper, AnomaPay's own time estimate | Written and tested with stand-ins, never seen working for real |
| How Telegram draws covered amounts, coloured buttons and silent messages | By its documentation. Not yet looked at on a real phone |
| The fee for a request signed with a made-up key | Written and tested with stand-ins, never seen working for real. If AnomaPay turns out to want your account's signature for that, as it gets from the official app, the app asks you first |

## Run it

Needs [Node](https://nodejs.org) 22.9 or newer.

```bash
git clone https://github.com/mycyi1994-hash/BinanceHACK && cd BinanceHACK
npm install
npm test               # the tests, one to two minutes
npm run prove:server   # an intruder takes the bot's server and tries to pay
npm run check:chain    # asks the real contracts on BNB Chain, moves nothing
npm run months         # a month in the life of the bot, offline, in ten to twenty minutes
npm run preview:chat   # a conversation, in the terminal
npm run site:dev       # the web page, until you press Ctrl+C
npm run miniapp:dev    # the phone app, in a browser, until you press Ctrl+C
```

The published page is built from this code and from nothing else: run `npm run site:build`, and `git status` finds no
difference.

These press through the screens in a real browser and need [Playwright](https://playwright.dev), which is not among
the packages of this project:

```bash
npm install --no-save playwright && npx playwright install chromium
npm run walk:money     # the phone app. It takes some minutes, and what it prints of the screens is mostly Korean
npm run walk:page      # the web page, after npm run site:build
npm run pictures       # draws the pictures on this page, and the small ones in the app and the web page, over the old ones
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
[Railway](https://railway.com) it takes no command line. **[HOSTING.md](HOSTING.md)** goes through it step by step, and
through what comes after the first day: backups, a lost password, a new version, another host, and stopping without
anybody losing their money.

## Where things are

```
src/core/     the parts that need no Telegram and no server: used by the phone, the bot, the page and the tests
  account     keys from one seed, and what the server may be given
  deposit, swap, transfer     build, on the phone only
  request     what AnomaPay is shown before your yes, and the one signature after it
  anomapay    AnomaPay's servers, the same that anomapay.app uses
  outside     what the public record says: of a trade, of AnomaPay's programs, of what lies behind its contracts
  balance, history            read an account with the view-only keys
  sentence, said, wishes, intent      take a typed sentence apart, and turn it into an order or a question back
  questions, pasted, screen-names     what else people type: questions, a coin's address, the name of a screen
  hiding, trail, company, crowd       how well a trade is hidden, and among how many others
  onlooker, past              look an address up the way a stranger would: "Now look yourself up"
  links, stages               what the chat and the phone tell each other: the links, and how far an order has come
  rules, schedule, ledger     limits, alerts, scheduled buys, profit
  config, coins, market       AnomaPay's settings, the names of the coins, their prices
  nodes, chain                public nodes of BNB Chain, and the few plain transactions of a deposit
src/bot/      the server
  main, assemble, settings    start it, put its parts together, and all that can be set
  engine      the conversation; its parts: menus, choosing, ordering, done, alerts, wanted, plans, rounds, eye, pretend
  presses     every button under a message: what it sends back, and what that means
  telegram, listen            what comes in from Telegram
  post, outbox, profile       what goes out to it
  watcher, chain-news         look at the hidden accounts, and tell what has happened there
  renew       AnomaPay's settings and the programs behind its contracts, looked at again and again
  under-way, phone-news       orders between the chat and the phone
  server, phone-api           what the phone may ask
  records, store, claim       what is remembered, the encrypted file, and that only one copy works with it
  beside      small files next to that one: what was counted on the chain, and why the bot could not start
  gas         the gas helper
miniapp/src/  the phone app: opened from the chat, or alone
  keys        where the seed is kept on the phone
  session, state, link        whose phone it is, what is known, and what the bot may know of it
  wallet, practice            real money and pretend money, behind one interface (purse)
  fit, in-flight              how much there is for a step, and what is on its way already
  live, job, closing          a step before it is signed, on its way, and once it has ended
  nav, ui, marks              from one screen to the next, and what they are built of
  screens/    one file for each screen
site/         the web page, with the bot's own code in it
test/         one file for each part, and `any-*`, where chance plays along
scripts/      prove-server, check-chain, months, the walks through the screens, the pictures, the film
docs/         what GitHub Pages serves: the page, the app in docs/app, the pictures, the film
```

There is one branch, and this is it. Its odd name comes from Claude, the AI coding assistant that the project was written with.
It keeps it, because the web page is served from it.

## Licence

[MIT](LICENSE). The fonts are [Nata Sans](https://github.com/dnlzqn/nata-sans),
[Wanted Sans](https://github.com/wanteddev/wanted-sans) for Korean, and the coin faces from
[Noto Emoji](https://github.com/googlefonts/noto-emoji), all under the
[SIL Open Font License](miniapp/src/fonts/OFL.txt) and cut down to the signs used here. Whose code the built page
and the built app carry besides is listed in `licences.txt` next to each of them. The voice in the film is
made by the open model [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0).
