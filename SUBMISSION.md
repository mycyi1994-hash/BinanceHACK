# Submission kit (drafts)

For the BNB Chain Privacy Hackathon, AnomaPay track. The submission form asks for four links.

State on 2026-12-22: a real deposit and a real private swap went through from the stand-alone
page. **Post nothing below until selling, sending out and one order started from the Telegram
chat have also gone through with real money**: the drafts describe the whole bot as working.

| Link the form asks for | What to give | State |
|---|---|---|
| Codebase | This repository | Ready |
| App website | The bot's Telegram link: `https://t.me/AnomaEASYbot` (second choice: the stand-alone wallet page built into `docs/`) | The bot exists; its server still has to be hosted (README, "Hosting it") |
| X post | Draft below | Draft |
| Video pitch | Script below | Draft |

Before posting, check the hackathon page for tags or accounts the post must mention.

## X post

Korean:

> 텔레그램 트레이딩 봇은 편하지만 두 가지가 걸립니다. 내 지갑을 아는 사람은 내가 뭘 샀는지 다 보고, 봇 서버가 내 열쇠를 들고 있습니다.
>
> 그래서 만들었습니다. AnomaPay 안에서 사고파는 텔레그램 봇.
> · 누가 샀는지 체인에 남지 않습니다
> · 서명 열쇠는 폰에만 있습니다. 봇은 잔고를 볼 수만 있습니다
> · 손절선에 닿으면 봇이 먼저 묻습니다. 혼자 팔지 않습니다
>
> BNB Chain 토큰 35종 (밈코인 11종, 주식 토큰 12종 포함).
> [영상] [깃허브]

English:

> Telegram trading bots are convenient, with two catches: anyone who knows your wallet sees every trade, and the bot's server holds your key.
>
> So I built one that trades inside AnomaPay.
> · The chain does not show who traded
> · The signing key stays on your phone; the bot can only see your balance
> · At your stop line the bot asks first. It never sells on its own
>
> 35 tokens on BNB Chain, including 11 memecoins and 12 stock tokens.
> [video] [GitHub]

## Video script (about 90 seconds)

Record on a phone, in Telegram, with real money and small amounts. One take per scene is enough.

| # | On screen | Said |
|---|---|---|
| 1 | A block explorer page of an ordinary wallet: a list of token buys | "This is what a normal trading-bot wallet looks like to everyone else. What I bought, how much, when. Trackers and copy traders live on this." |
| 2 | Telegram: press Start, then 계좌 만들기; the account appears | "This bot trades inside AnomaPay instead. Making an account takes one tap. No sign-up, no email. The key that moves money is made on my phone and stays there." |
| 3 | The bot shows the deposit address; then its message that money arrived; tap "move" | "I send USDT from an exchange. The bot tells me when it lands, and one tap moves it into the hidden account." |
| 4 | Type `페페 30달러어치 사`; the order card; tap 승인; the phone screen with exact amounts; "샀습니다" | "I type what I want. The bot shows the order and my own limits apply. I approve on my phone, which signs it. Making the trade private takes AnomaPay about a minute, so I do not wait: I close the screen and the bot tells me when it is done." (Cut the wait in the edit; show the two chat messages.) |
| 5 | The transaction on a block explorer | "Here is that trade on the chain. It shows a swap happened. It does not show who made it. My wallet is not there." |
| 6 | `잔고` with profit and loss; then the stop alert arriving with its two buttons | "The server holds see-only keys, so it can watch my hidden balance and speak first: the price reached my stop line, sell or keep? It cannot sell by itself. It cannot move money at all." |
| 7 | 출금 screen, then the repository | "Withdraw whenever, to a wallet or to another AnomaPay address. Private trading, in the app people already trade in. The code is open." |

Points the judges score, and where the video shows each:

- **AnomaPay integration**: scenes 3 to 5 are real AnomaPay deposits and swaps, made with the official toolkit.
- **Real user value**: scene 1 (the problem) and scene 6 (alerts on a hidden balance, which AnomaPay's own app does not have).
- **Ease of use**: scene 2 (one tap, no sign-up) and scene 4 (an order is one sentence).
- **Quality**: scene 6 (the server cannot move money) and the open repository with its tests.
