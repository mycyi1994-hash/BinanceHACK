// A request to AnomaPay before it is signed, and the fee for it.
//
// AnomaPay names its fee only for a whole request, so it has to be shown one before the person has
// said yes. Signed by the account, that request would be all it takes to carry it out. So a question
// goes out signed with a key made up on the spot: the same parts, the same size, but the money in it
// does not belong to that key, and AnomaPay's proof would turn it down. The account's own key signs
// once, after the yes, and exactly what is handed over (see miniapp/src/wallet.ts).
import { type Parameters, InsufficientResourcesError } from '@anomaorg/anoma-app-sdk';
import { TooManyPieces } from './pieces.js';

type Key = Uint8Array<ArrayBuffer>;

/** Everything a request needs but the signature. The toolkit's PayloadBuilder is one, and every signature on it gives a request of its own. */
export interface Draft {
  withAuthorization(key: Key): { build(): Parameters };
}

export const signedBy = (key: Key, draft: Draft): Parameters => draft.withAuthorization(key).build();

/** The request as AnomaPay is shown it when it is only asked something. */
export const asQuestion = (draft: Draft): Parameters => signedBy(crypto.getRandomValues(new Uint8Array(32)), draft);

/** AnomaPay now asks for clearly more than the person was shown. Nothing was signed. */
export class FeeRose extends Error {
  constructor(readonly shown: bigint, readonly asked: bigint) {
    super(`The fee rose from ${shown} to ${asked}`);
    this.name = 'FeeRose';
  }
}

/** The fee kept moving for as long as was tried. Nothing was signed. */
export class FeeUnsettled extends Error {
  constructor() {
    super('Fee did not settle');
    this.name = 'FeeUnsettled';
  }
}

/** The fee that was shown is a ceiling, but for a tenth of it: it moves a little from minute to minute. */
export const mayRiseTo = (shown: bigint): bigint => shown + shown / 10n;
/** AnomaPay takes a fee that is up to a twentieth below what it asks for, as with the official app. */
export const isEnough = (fee: bigint, asked: bigint): boolean => fee * 100n >= asked * 95n;
/** One that is more than a twentieth above it is not paid: then the request is built again with what is asked. */
export const isTooMuch = (fee: bigint, asked: bigint): boolean => fee * 100n > asked * 105n;

/**
 * The fee depends on the request and the request on the fee, so both are worked out in turns, like
 * in the official app: stop once the fee used is within 5% of what AnomaPay asks.
 * `shown`: the fee the person saw and said yes to. Starting from it usually saves one round trip,
 * and a request that would cost more than a tenth above it is not made: that is asked again.
 */
export async function settleFee(
  build: (fee: bigint) => Draft,
  ask: (draft: Draft) => Promise<bigint>,
  { shown, rounds = 6 }: { shown?: bigint; rounds?: number } = {},
): Promise<{ draft: Draft; fee: bigint }> {
  let fee = shown ?? 0n;
  let draft = build(fee);
  for (let i = 0; i < rounds; i++) {
    const asked = await ask(draft);
    const startedTooHigh = i === 0 && fee > 0n && isTooMuch(fee, asked);
    if (isEnough(fee, asked) && !startedTooHigh) return { draft, fee };
    if (shown !== undefined && asked > mayRiseTo(shown)) throw new FeeRose(shown, asked);
    fee = asked;
    try {
      draft = build(fee);
    } catch (e) {
      // "All" was worked out with the fee that was shown, to the last unit. With even a slightly higher one it no longer fits.
      if (shown !== undefined && (e instanceof InsufficientResourcesError || e instanceof TooManyPieces)) throw new FeeRose(shown, asked);
      throw e;
    }
  }
  throw new FeeUnsettled();
}
