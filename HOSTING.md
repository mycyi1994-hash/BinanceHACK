# Your own AnomaEASY

How to put the bot on a server, step by step, and what comes after the first day: backups, a lost key, a new
version, another host, and stopping without anybody losing their money.

To try it on your own computer first, with pretend money and without any of this, see
[Run it](README.md#run-it).

## Put it on a server

Any host works that runs a Docker image all the time, gives it an https address and keeps one folder. On
[Railway](https://railway.com) it takes no command line:

1. **Fork this repository.** Your host builds your copy, and you decide when it takes a new version.
2. Sign in to Railway with GitHub: a trial account that Railway has not verified gets limited outgoing connections,
   and the bot has to reach Telegram. Then **New Project → GitHub repo**, and pick your fork. Railway builds the
   `Dockerfile`. The first start ends with `BOT_TOKEN is missing`; that comes next. The
   [trial](https://docs.railway.com/pricing/free-plan) stops after 30 days or when its 5 dollars are spent, and the
   bot with it. Before that, move to the **Hobby** plan (5 dollars a month). The free plan will not do: it gives a
   program like this one no domain of its own and no choice of region, and starts it again ten times at most. 30 days
   after the trial has ended Railway deletes its volume. The bot takes about 150 MB of memory with nobody in it.
3. Under **Settings**, choose a region outside the United States: AnomaPay does not answer a server there. The bot
   would run all the same, but it could not learn of new coins (see [below](#good-to-know)).
4. Under **Variables**, add `BOT_TOKEN` (from [@BotFather](https://t.me/BotFather); guard it like money, see
   [below](#the-address-is-part-of-everybodys-key)), `MODE` = `live`, `PORT` = `8787` and `DATA_KEY`:
   let a password manager make one of 20 characters or more, and keep it there. Add
   `RAILWAY_DEPLOYMENT_DRAINING_SECONDS` = `15` as well. With it an old version may finish its last messages when a
   new one goes up; by itself Railway gives it no time at all.
5. Add a **Volume** with the mount path `/data`. What the bot knows about people is kept there in one file,
   encrypted with `DATA_KEY`. Without the volume it is gone with every new version, and without the key nobody
   can read it, you neither.
6. Under **Settings → Networking → Public Networking**, press **Generate Domain** (port `8787`). That will do to try
   things out. Before you let anybody in, read [below](#the-address-is-part-of-everybodys-key).
7. Tell Telegram that this address is your bot's: send [@BotFather](https://t.me/BotFather) `/setdomain`, choose the
   bot, and send it the address. The buttons of the bot open your phone's browser there, and Telegram then tells the
   page who has pressed them. Without it the bot answers, but no page knows whose it is.
8. Under **Settings**, add a healthcheck with the path `/health`. It fails only when the bot is stuck and a new
   start would help, not when Telegram is away. And set the **restart policy** to *Always*, which every paid plan has:
   by itself Railway starts a bot that has ended [ten times at most](https://docs.railway.com/deployments/restart-policy),
   and then leaves it off.
9. Deploy again. The log should say `Telegram answers. The bot is here: https://t.me/…`, and then that the bot knows
   nobody: on its very first start that is right. If something is not set rightly, the log says what, in one line.
10. Send the bot `/id`, and put the number it answers into the variable `OPERATOR_CHAT_ID`. It greets you there at
    every start and says how many people it knows, tells you when something breaks and when that is over, and why it
    stops if it has to. From then on `/stats` tells you, and nobody else, how many people are there and how much they
    have traded: numbers only.
11. What it cannot tell you is that it is gone. [`awake.yml`](.github/workflows/awake.yml) looks after that twice an hour, once it
    knows the address: in your fork, under **Settings → Secrets and variables → Actions → Variables**, add `BOT_URL`. GitHub writes a
    mail when nobody answers, to [whoever switched the workflow on last](https://docs.github.com/en/actions/concepts/workflows-and-actions/notifications-for-workflow-runs).
    So that this is you: **Actions → awake → ⋯ → Disable workflow**, then **Enable workflow**. In a fork it is
    [off at first](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/disable-and-enable-workflows), so there the second is enough.
    GitHub switches it off again when nothing was pushed to the fork for 60 days: press **Enable workflow** then, or
    take a new version now and then.
12. For a web page of your own, switch on **Settings → Pages** in your fork (your branch, folder `/docs`). Put its
    address and your repository into `src/core/places.ts`. In `site/index.html`, change `<meta name="bot" content="no"`
    to `yes`, and the address behind `data-link` to that of your bot. Run `npm run site:build` and push `docs/`.

The bot sets its own picture, texts and commands in Telegram, and switches off what it has no answers for: groups,
topics, and being asked from other chats. What only you can set stands at @BotFather, under `/mybots`, your bot, **Edit
Bot**:

- **Name**: what stands above the chat.
- **Privacy Policy**: an address where it says who sees what, such as the part [*Who sees what*](https://mycyi1994-hash.github.io/BinanceHACK/#keeps)
  of the web page. Otherwise Telegram shows a text of its own, and that one speaks of statistics that this bot does not keep.
- **Description Picture**: what people see before they press Start. `miniapp/public/hello-en.jpg` fits.

[`.env.example`](.env.example) explains every setting.

### On a server of your own

With Docker, and something in front that speaks https, such as [Caddy](https://caddyserver.com). `bot.env` holds
`BOT_TOKEN`, `MODE=live`, `PUBLIC_URL` and `DATA_KEY`, one on a line and without quotes:

```bash
docker build -t anomaeasy .
docker run -d --name anomaeasy --restart always --env-file bot.env -v anomaeasy:/data -p 127.0.0.1:8787:8787 anomaeasy
```

For a new version: `git pull`, the first line again, `docker stop anomaeasy && docker rm anomaeasy`, and the second one
again. What the bot knows is in the volume and stays there. Steps 1, 7 and 10 to 12 above are the same.

## In the phone's browser, or inside Telegram

The phone screens can open in two ways, and one setting chooses.

**In the phone's browser** (`MINI_APP=off`, or nothing at all). The bot is an ordinary bot. Its buttons open the
browser, by default the one that Telegram has built in, and Telegram asks once whether the page may know who has
pressed them. Before a page gets to show an account to the bot, the bot writes four digits into the chat, and they have
to be typed on the page: anybody could send your people a link that carries their own sign-in.

**Inside Telegram** (`MINI_APP=on`). The screens open as a Mini App. That is nicer: no sign-in, no digits, a button beside
the message box, a camera that reads addresses. And the key lies in the phone's secure storage, which Telegram lends to
Mini Apps only.

Then why is it off? [Telegram's terms](https://telegram.org/tos/bot-developers) (part 7) want every Mini App that has to do with
crypto to be based on the TON blockchain, and AnomaPay runs on BNB Chain. The
[guidelines](https://core.telegram.org/bots/blockchain-guidelines) add: "Regular Telegram bots that do not have a Mini App component
are exempt." Whoever does not comply may lose the bot, and the terms (part 10) say that the Telegram account behind it
may be banned, too. We have not seen how strictly Telegram looks after small bots, and do not guess. It is your bot and your
account, so you decide. Whoever wants to be certain asks [@BotSupport](https://t.me/BotSupport).

Choose once, before the first real person comes. The two keep their keys in different places on the phone. After a
change nobody finds their account by itself: they get it back with their 24 words.

## The address is part of everybody's key

People's keys are on their phones, in what a browser keeps for the address of your bot alone. Any page at that address
can read them. And every button the bot has ever sent leads to the one address it had that day. So whoever answers at
that address can reach those keys.

- **Guard `BOT_TOKEN` like the money itself.** Whoever has it can write to everybody as your bot, and lead them to a page
  of their own. Inside Telegram (`MINI_APP=on`) such a page can even reach the keys, because Telegram keeps them for the
  bot and not for the address. If the token ever gets out, revoke it at @BotFather at once, before anything else.
- **Use a domain of your own**, from before the first real person opens an account. On Railway: **Settings →
  Networking → Custom Domain**. Enter the two records it shows you, a CNAME and a TXT, where you bought the domain,
  set `PUBLIC_URL` = `https://` and the name, and send `/setdomain` with it. From then on you can change the host and
  keep the address.
- **Never give an address up that the bot has used**, neither your domain nor the one that your host made for you.

The app makes everybody write down their 24 words before it shows where to send money. With them an account opens
anywhere, whatever becomes of this address.

## Two optional settings

**`GAS_FUNDER_KEY`** is the key of an ordinary address with a few dollars of BNB. With it the bot offers to pay the
one network fee of a new deposit address, so nobody needs BNB to begin. All these payments come from one address in
the open, so anyone can list the deposit addresses it has helped. That is why it pays only for whoever has read this
on the phone and pressed the button. It pays only an address that holds a deposit and has never sent anything, at
most 0.0003 BNB for one, about three a day for one person and 0.002 BNB a day in all, and tells you when it runs dry.

**`AI_ORDERS=on`**, together with an `ANTHROPIC_API_KEY`, lets the bot ask Claude about sentences it does not
understand. Each person is asked first, once, and can change their mind under Help. Only that sentence, as it was
typed, and the public list of coins are sent; anything long or copied, and anything that looks like the words of an
account, never is. Every answer Claude had a part in says so. An order it has read comes back as a question first;
the same limits and the same approval on the phone apply after that.

## Keep it running

- **Backups.** Everything is in one file, `/data/store.json`, and it opens only with `DATA_KEY`. Keep both, in two
  different places. On Railway the **Backups** tab of the service makes a copy a day, and `railway volume files
  download /store.json ./store.json` brings one home. With Docker that is `docker cp anomaeasy:/data/store.json .` (The
  `store.json.bak` beside it is no backup: it is on the same disk. `store.json.counts` is no loss: the bot counts anew.)
  An old copy still holds people who have said `/forget` since, so do not collect them.
- **A backup has to go back.** With Docker: `docker stop anomaeasy`, `docker cp store.json anomaeasy:/data/store.json`,
  `docker start anomaeasy`. On Railway the **Backups** tab puts its own copies back.
- **`DATA_KEY` is lost.** Nobody's money is touched: the keys to it are on the phones. Set a new key, and `DATA_FILE` =
  `/data/second.json`, and start. The old file stays beside it, in case the key turns up. The next time somebody opens the app, it offers to let the bot watch
  their account again. Balance, cost and past trades come back. Alerts, scheduled buys and practice money do not, and
  **everybody's limits are back at 100 USDT a trade and 300 a day**: tell people.
- **A new version.** Press **Sync fork** on GitHub. Your host builds it, and the new copy waits until the old one has
  written everything down. Going back to an older one works the same way. Only after a crash, start the newer one once
  more first: a version from before December 27, 2026 does not see the last changes in the file. If you have made the web page your own (step 12), GitHub cannot do it by itself, because
  `docs/` is built anew on both sides. Do not press *Discard commits*: that takes your own page away. On your computer:

  ```bash
  git pull --no-rebase https://github.com/mycyi1994-hash/BinanceHACK HEAD   # stops: only docs/ is in conflict
  npm install && npm run site:build && git add -A && git commit --no-edit && git push
  ```
- **A new token.** If the old one may have got out, send @BotFather `/revoke` at once and put the new one into
  `BOT_TOKEN`. Nothing else changes. With `MINI_APP=on`, a new *bot* is something else: Telegram keeps each bot's storage
  apart, so nobody's account is there, and people get theirs back only with their 24 words.
- **Another host.** Stop the old copy first, take `store.json` and `DATA_KEY` along, and keep the address. If it has to
  change, set `PUBLIC_URL` and send `/setdomain` anew. Buttons in old messages still lead to the old address, and the
  keys stay behind there: a browser keeps them for one address only. People get their accounts back with their 24 words.
- **Stopping for good.** Whoever has not written down their 24 words reaches their key only at this address. So tell
  people first, and give them time. Then leave the phone screens where they are: `npm run miniapp:build` makes plain
  files in `miniapp/dist`, and any host for web pages will do. Without a server the app still opens the account, shows
  the words, trades and pays. Do not delete the bot at @BotFather, and do not give up the address.

## Good to know

**Who can use it.** Anybody who finds your bot in Telegram: there is no list of guests. And you can open what is kept
there, because you have the file and its key. So tell your friends that you could see their trades.

**Where.** The phone has to be in a country AnomaPay serves, because it is the phone that talks to AnomaPay. The
server asks it for little: the list of coins, every six hours, and every ten minutes while somebody waits for a coin that
is not on it, while the list could not be read, or while AnomaPay has BNB Chain switched off. And for each transaction
that has brought somebody money, whether it was a real one. From a country that AnomaPay does not serve it gets no
answer, tells you so, goes on with the list it was built with, and offers nobody to wait for a coin. Orders do not depend
on it.

**When something is down.** The bot sits out an outage of Telegram, of AnomaPay or of the price list, and goes on by
itself. What happened to somebody's money in the meantime is kept until it has reached their chat, and says when it was.
The phones go by the server's clock when their own is wrong, so you also hear of it when the server's clock does not
agree with the chain's.

**One copy.** Only one may run with one token and one data file. A second one waits until the first has stopped, so a
new version takes over with everything the old one knew. If the file is ever damaged, the bot goes on with a copy
that is at most a day old, or with all but the last changes if only its end is damaged. It keeps the damaged one, and
tells you.

**How many people.** That one file is good for a few thousand. A change is written behind what stands in it, which takes
about a millisecond, however many people there are. All of it is written anew at each start, once a day, and when it has
doubled, and nobody gets an answer meanwhile: with made-up accounts that took a seventh of a second for 1,000 people and
a second for 5,000. Many more would need a database. The records of an account are decrypted once and then kept in memory:
1,000 people with 40 records each cost about 11 seconds of work after a start, in small pieces between the answers,
and 100 MB.

**What has been tried.** The image is built and started on every push. The lost key, the new version, the other
address, the damaged file and the app without a server were tried with stand-ins. **Not yet tried: Railway itself, a
real `/revoke`, and real people.**
