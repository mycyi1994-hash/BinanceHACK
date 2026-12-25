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
   bot with it, unless you choose a plan. The bot takes about 140 MB of memory with nobody in it.
3. Under **Settings**, choose a region outside the United States: AnomaPay does not answer a server there. The bot
   would run all the same, but it could not learn of new coins (see [below](#good-to-know)).
4. Under **Variables**, add `BOT_TOKEN` (from [@BotFather](https://t.me/BotFather); guard it like money, see
   [below](#the-address-and-the-token-are-part-of-everybodys-key)), `MODE` = `live`, `PORT` = `8787` and `DATA_KEY`:
   let a password manager make one of 20 characters or more, and keep it there. Add
   `RAILWAY_DEPLOYMENT_DRAINING_SECONDS` = `15` as well. With it an old version may finish its last messages when a
   new one goes up; by itself Railway gives it no time at all.
5. Add a **Volume** with the mount path `/data`. What the bot knows about people lies there in one file,
   encrypted with `DATA_KEY`. Without the volume it is gone with every new version, and without the key nobody
   can read it, you neither.
6. Under **Settings → Networking → Public Networking**, press **Generate Domain** (port `8787`). That will do to try
   things out. Before you let anybody in, read [the next part](#the-address-and-the-token-are-part-of-everybodys-key).
7. Under **Settings**, add a healthcheck with the path `/health`. It fails only when the bot stands still and a new
   start would help, not when Telegram is away.
8. Deploy again. The log should end with `Telegram answers. The bot is here: https://t.me/…`. If something is not set
   rightly, the log says what, in one line.
9. Send the bot `/id`, and put the number it answers into the variable `OPERATOR_CHAT_ID`. It greets you there
   at every start, and tells you when something breaks. From then on `/stats` tells you, and nobody else, how many
   people are there and how much they have traded: numbers only.
10. For a web page of your own, switch on **Settings → Pages** in your fork (your branch, folder `/docs`). Put its
    address and your repository into `src/core/places.ts`. In `site/index.html`, change `<meta name="bot" content="no"`
    to `yes`, and the address behind `data-link` to that of your bot. Run `npm run site:build` and push `docs/`.

The bot sets its own name, picture, texts and commands in Telegram. [`.env.example`](.env.example) explains every
setting.

## The address and the token are part of everybody's key

People's keys lie on their phones, in storage that Telegram keeps for your bot alone. As Telegram describes it, any
page that your bot's buttons open may ask for them. And every button the bot has ever sent leads to the one address
it had that day. So whoever answers at that address can reach those keys, and so can whoever has the bot's token.

- **Guard `BOT_TOKEN` like the money itself.** Whoever has it can write to everybody as your bot, and a page that they
  open from there can reach the keys that Telegram keeps for it. If it ever gets out, revoke it at @BotFather at once,
  before anything else.
- **Use a domain of your own**, from before the first real person opens an account. On Railway: **Settings →
  Networking → Custom Domain**. Enter the two records it shows you, a CNAME and a TXT, where you bought the domain,
  and set `MINIAPP_URL` = `https://` and the name. From then on you can change the host and keep the address.
- **Never give an address up that the bot has used**, neither your domain nor the one that your host made for you.
- Older versions of Telegram, before 9.0, keep nothing of that kind. There the key lies in the browser storage of the
  address itself, and is out of reach under any other.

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
  download /store.json ./store.json` brings one home. (The `store.json.bak` beside it is no backup: it lies on the same
  disk.) An old copy still holds people who have said `/forget` since, so do not collect them.
- **`DATA_KEY` is lost.** Nobody's money is touched: the keys to it are on the phones. Move `store.json` and
  `store.json.bak` away, set a new key and start. The next time somebody opens the app, it offers to let the bot watch
  their account again. Balance, cost and past trades come back. Alerts, scheduled buys and practice money do not, and
  **everybody's limits are back at 100 USDT a trade and 300 a day**: tell people.
- **A new version.** Press **Sync fork** on GitHub. Your host builds it, and the new copy waits until the old one has
  written everything down.
- **A new token.** If the old one may have got out, send @BotFather `/revoke` at once and put the new one into
  `BOT_TOKEN`. Nothing else changes. A new *bot* is something else: Telegram keeps each bot's storage apart, so nobody's account is there,
  and people get theirs back only with their 24 words.
- **Another host.** Stop the old copy first, take `store.json` and `DATA_KEY` along, and keep the address. If it has to
  change, set `MINIAPP_URL`: the bot renews the button beside the message box in every chat by itself. Buttons in old
  messages still lead to the old address.
- **Stopping for good.** Whoever has not written down their 24 words reaches their key only through this bot. So tell
  people first, and give them time. Then leave the phone screens where they are: `npm run miniapp:build` makes plain
  files in `miniapp/dist`, and any host for web pages will do. Without a server the app still opens the account, shows
  the words, trades and pays. Do not delete the bot at @BotFather, and do not give up the address.

## Good to know

**Where.** The phone has to be in a country AnomaPay serves, because it is the phone that talks to AnomaPay. The
server asks it for one thing only: the list of coins, every six hours. From a country that AnomaPay does not serve it
gets no answer, tells you so, and goes on with the list it was built with. Orders do not depend on it.

**When something is down.** The bot sits out an outage of Telegram, of AnomaPay or of the price list, and goes on by
itself. What happened to somebody's money in the meantime is kept until it stands in their chat, and says when it was.
The phones go by the server's clock when their own is wrong, so you also hear of it when the server's clock does not
agree with the chain's.

**One copy.** Only one may run with one token and one data file. A second one waits until the first has stopped, so a
new version takes over with everything the old one knew. If the file is ever damaged, the bot goes on with the copy
from its last start, keeps the damaged one, and tells you.

**How many people.** That one file is good for a few thousand. It is written anew as a whole after changes, and nobody
gets an answer meanwhile: with made-up accounts that took less than a tenth of a second for 1,000 people and half a
second for 5,000. More would need a database. The records of an account are decrypted once and then kept in memory:
1,000 people with 40 records each cost about 11 seconds of work after a start, in small pieces between the answers,
and 100 MB.

**What has been tried.** The image is built and started on every push. The lost key, the new version, the other
address, the damaged file and the app without a server were tried with stand-ins. **Not yet tried: Railway itself, a
real `/revoke`, and real people.**
