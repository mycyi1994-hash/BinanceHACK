// Where this project stands on the web, for the links to it.
export const SOURCE = 'https://github.com/mycyi1994-hash/BinanceHACK';
/** Where it says how to tell of a hole without telling everybody. The file itself, and not GitHub's page for it: a button
 *  for private reports is there only while the owner has that switched on, and the file names a way for both cases. */
export const REPORT = `${SOURCE}/blob/HEAD/SECURITY.md`;
/** One entry of the public record, and an address in it, where anybody can read them. */
export const recordOf = (hash: string) => `https://bscscan.com/tx/${hash}`;
export const addressPage = (address: string) => `https://bscscan.com/address/${address}`;
/** What whoever uses AnomaPay agrees to. */
export const TERMS = 'https://anomapay.app/terms-and-conditions';
/** The web page. The phone app lies next to it, in app/. */
export const HOME_PAGE = 'https://mycyi1994-hash.github.io/BinanceHACK/';
/** Telegram's own window for telling others of the web page. To whom is chosen there. */
export const passOn = (text: string): string => `https://t.me/share/url?url=${encodeURIComponent(HOME_PAGE)}&text=${encodeURIComponent(text)}`;
