# Found a hole?

Please do not open a public issue. This program looks after the keys to people's money.

If the **Security** tab of this repository has a button **Report a vulnerability**, press that. Only the maintainer reads
what you write there. Say what you did and what came of it, so that it can be done again.

If there is no such button, use [this form](https://github.com/mycyi1994-hash/BinanceHACK/issues/new?template=hole.yml).
Everybody can read it, so it asks only whether money is in danger, and not what you have found. You will be told where to
write.

Never send a real key, the 24 words of an account, a bot's token, or anybody else's data. Nothing of that is needed to
try something out: `npm run walk:money` runs the whole phone app against stand-ins for AnomaPay, with accounts made up
on the spot, and `npm run prove:server` plays an intruder who has taken the bot's server.

What matters most:

- anything that gets at the key that moves money, or makes the phone approve something other than what it has shown;
- any way for the bot's server, or for somebody who has robbed it, to pay;
- anything that tells a stranger who made a trade;
- any way for one person to read or change what belongs to another.

What is known already, and why it cannot be helped, is in the README under
[What it cannot hide](README.md#what-it-cannot-hide).

Holes in AnomaPay itself, in its servers, its contracts or its toolkit, belong to the
[Anoma team](https://github.com/anoma), not here.
