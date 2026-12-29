// AnomaPay's public settings (GET /configuration/all) and the token list on BNB Chain.
import snapshot from './anomapay-config.snapshot.json' with { type: 'json' };

type TokenKind = 'token' | 'vault' | 'bstock' | 'stock';

export interface TokenInfo {
  symbol: string;
  name: string;
  decimals: number;
  address: string;
  /** Not used here, but the toolkit wants to be given it. */
  feeEnabled: boolean;
  /** Empty means the token can be held and sent but not traded inside AnomaPay. */
  swapProviders: readonly string[];
  kind: TokenKind;
}

/**
 * One network of the settings answer, exactly as the server sends it. On a phone this is never changed: newer settings are
 * another object, and prices, coins and counts are kept by the one that they belong to. In the bot it is the other way
 * round, see `LiveChain`.
 */
export interface ChainSettings {
  chain: string;
  chainId: number;
  enabled: boolean;
  testnet: boolean;
  protocolAdapterAddress: string;
  transferLogicVerifyingKey: string;
  forwarderAddress: string;
  percentageFee: number;
  feeDiscoveryPk: string;
  feeEncryptionPk: string;
  feeAuthorityPk: string;
  feeNullifierKeyCommitment: string;
  genericCallForwarderAddress: string;
  genericCallLogicVerifyingKey: string;
  tokens: TokenInfo[];
  settings?: { maxResources?: number };
  /** AnomaPay does not send this: `checkedSettings` names here the contracts that this version of the app does not know. */
  strange?: string;
  /**
   * Nor this: the programs, and the contracts that hold the money, which it has named to this device before those of now.
   * What was made with them is still somebody's money, see `genuine` in balance.ts.
   */
  earlier?: string[];
}

/** The one that all parts of the bot look at. It is brought up to date in place (renew.ts), so nothing may be remembered by this object there. */
export type LiveChain = ChainSettings;

export interface Settings {
  configurations: ChainSettings[];
}

/** AnomaPay's settings the way they are written down, and when it named them. */
export interface Heard {
  at: number;
  chain: ChainSettings;
}

/** The network this bot trades on. */
export const NETWORK = 'bsc';
/** The token every order is priced and paid in. */
export const CASH_SYMBOL = 'USDT';

/** The settings that this version came with: for tests, for practice, and as long as AnomaPay does not hand out newer ones. A phone moves no money on them. */
export const SNAPSHOT = snapshot as unknown as Settings;
/** When AnomaPay has named them. */
export const SNAPSHOT_AT = Date.parse(snapshot.at);

export function chainOf(settings: Settings, network: string = NETWORK): ChainSettings {
  const chain = settings.configurations.find((c) => c.chain === network && c.enabled);
  if (!chain) throw new Error(`AnomaPay does not list network "${network}" as enabled`);
  return chain;
}

/** What came as AnomaPay's settings makes no sense, so nothing of it is used. */
export class OddSettings extends Error {
  constructor(what: string) {
    super(`AnomaPay's settings make no sense: ${what}`);
    this.name = 'OddSettings';
  }
}

/** Where money goes that somebody signs for: the contracts, and the programs a hidden record belongs to. */
const CONTRACTS = ['protocolAdapterAddress', 'forwarderAddress', 'genericCallForwarderAddress', 'transferLogicVerifyingKey', 'genericCallLogicVerifyingKey'] as const;
const FEE_KEYS = ['feeDiscoveryPk', 'feeEncryptionPk', 'feeAuthorityPk', 'feeNullifierKeyCommitment'] as const;
const ADDRESS = /^0x[0-9a-f]{40}$/i;
const HEX = /^(0x)?([0-9a-f]{2})+$/i;
/** More coins than this are not taken from a list: one that never ends must not fill up a phone. */
const MOST_COINS = 500;
/** Nor are more programs and contracts kept from before. */
const MOST_EARLIER = 20;

const same = (a: string, b: string) => a.toLowerCase().replace(/^0x/, '') === b.toLowerCase().replace(/^0x/, '');
/** What a coin may be called. The name ends up on buttons and in messages, so it is one short word. Telegram counts in bytes what a button sends back. */
export const isCoinName = (symbol: unknown): symbol is string => typeof symbol === 'string' && /^[^\s\p{C}:<>&]{1,16}$/u.test(symbol) && new TextEncoder().encode(symbol).length <= 24;
export const isContract = (word: string): boolean => ADDRESS.test(word);
/** Two coins with names like "PEPE" and "$pepe" are one name to a person. */
const nameOf = (symbol: string) => symbol.toLowerCase().replace(/^\$/, '');

/** One entry of AnomaPay's list of coins, or nothing if a part of it is not what it has to be. */
function coinFrom(t: Partial<TokenInfo> | null): TokenInfo | undefined {
  if (!t || !isCoinName(t.symbol) || !ADDRESS.test(String(t.address))) return undefined;
  if (!Number.isInteger(t.decimals) || t.decimals! < 0 || t.decimals! > 36) return undefined;
  const swapProviders = Array.isArray(t.swapProviders) ? t.swapProviders.filter((p) => typeof p === 'string') : [];
  return { symbol: t.symbol, name: String(t.name ?? t.symbol).slice(0, 60), decimals: t.decimals!, address: t.address!, feeEnabled: t.feeEnabled === true, swapProviders, kind: t.kind ?? 'token' };
}

const coinsOf = (list: unknown): TokenInfo[] => (Array.isArray(list) ? list : []).map(coinFrom).filter((t) => t !== undefined);
const coinAt = (list: TokenInfo[], address: string) => list.find((t) => same(t.address, address));
/**
 * The coins of `known`, brought up to date by the entries of a newer list, and the new ones of that
 * list. A coin keeps its name, and its decimals too if this version came with it (`bundled`): what
 * it has only heard may have been put right since. Two coins with one name do not both get in.
 */
function merged(known: TokenInfo[], newer: TokenInfo[], bundled: TokenInfo[]): TokenInfo[] {
  const all = known.map((t): TokenInfo => {
    const entry = coinAt(newer, t.address);
    if (!entry) return t;
    const { decimals } = coinAt(bundled, t.address) ? t : entry;
    return { ...t, decimals, swapProviders: entry.decimals === decimals ? entry.swapProviders : [] };
  });
  for (const t of newer) if (all.length < MOST_COINS && !coinAt(all, t.address) && !all.some((k) => nameOf(k.symbol) === nameOf(t.symbol))) all.push(t);
  return all;
}

/** A coin that is on no list goes by its contract: nobody here knows its name, or how much there is of it. */
export const isNameless = (symbol: string): boolean => ADDRESS.test(symbol);
const nameless = (address: string): TokenInfo => ({ symbol: address.toLowerCase(), name: address.toLowerCase(), decimals: 18, address, feeEnabled: false, swapProviders: [], kind: 'token' });
/** The coin behind a contract. An account can hold one that is not on the list, or not yet: it is there all the same. */
export const tokenAt = (chain: ChainSettings, address: string): TokenInfo => coinAt(chain.tokens, address) ?? nameless(address);
/** The coin of this name, also of one that goes by its contract. */
export const tokenCalled = (chain: ChainSettings, symbol: string): TokenInfo | undefined => (isNameless(symbol) ? tokenAt(chain, symbol) : chain.tokens.find((t) => t.symbol === symbol));

/**
 * AnomaPay's settings the way they may be used. Its server names the contracts that the phone signs
 * for and the coin behind every name, so what it says is held against what is `known` here:
 * - A coin keeps its name and its contract, and its decimals too if this version came with it. Otherwise "PEPE" could suddenly mean another coin.
 * - One that is no longer on the list stays known, so that nobody's money vanishes from sight. It just cannot be traded.
 * - Contracts that this version does not know are named in `strange`: nobody signs for them unasked.
 * - Those that hold the money, and the programs it is made with, are kept in `earlier` once there are others. This version knows the ones it came with. What came after them and is gone again only this device has heard of.
 * - When BNB Chain is switched off there, everything stays as it was, but for `enabled`.
 * Throws `OddSettings` when the answer cannot be right, or is written in a way that this version cannot read.
 */
export function checkedSettings(answer: unknown, known: ChainSettings = chainOf(SNAPSHOT)): ChainSettings {
  const networks = (answer as Partial<Settings> | null)?.configurations;
  if (!Array.isArray(networks) || !networks.length) throw new OddSettings('no networks');
  const now = networks.find((c) => c?.chain === known.chain);
  // Without the word that says whether it is on, or while a network without a name or one under another name may be this one: that is another way of writing, and no pause.
  if (now ? typeof now.enabled !== 'boolean' : networks.some((c) => typeof c?.chain !== 'string' || c.chainId === known.chainId)) throw new OddSettings('the network');
  if (!now?.enabled) return { ...known, enabled: false };
  if (now.chainId !== known.chainId) throw new OddSettings('another chain');
  for (const k of CONTRACTS) if (!(k.endsWith('Address') ? ADDRESS : HEX).test(String(now[k]))) throw new OddSettings(k);
  for (const k of FEE_KEYS) if (!HEX.test(String(now[k]))) throw new OddSettings(k);

  const bundled = chainOf(SNAPSHOT, known.chain);
  const listed = coinsOf(now.tokens);
  const fits = (t: TokenInfo) => coinAt(listed, t.address)?.decimals === t.decimals;
  // A list that has lost half of its coins, or the dollars that everything is paid in, is not a list.
  if (!fits(cashToken(bundled)) || bundled.tokens.filter(fits).length * 2 < bundled.tokens.length) throw new OddSettings('the list of coins');
  // One coin may come without those who trade it. When not one names them in a way that can be read, that is not "nobody trades anything".
  const trading = now.tokens.map((t) => t?.swapProviders as unknown).filter(Array.isArray);
  const names: unknown[] = trading.flat();
  if (!trading.length || (names.length && !names.some((x) => typeof x === 'string'))) throw new OddSettings('who trades the coins');

  const most = now.settings?.maxResources;
  const holding = (c: ChainSettings) => [c.transferLogicVerifyingKey, c.forwarderAddress];
  const still = [now, bundled].flatMap(holding);
  const earlier = [...new Set([...(known.earlier ?? []), ...holding(known)].map((x) => x.toLowerCase()))].filter((x) => !still.some((y) => same(x, y))).slice(-MOST_EARLIER);
  return {
    ...known,
    earlier: earlier.length ? earlier : undefined,
    ...(Object.fromEntries([...CONTRACTS, ...FEE_KEYS].map((k) => [k, now[k]])) as Pick<ChainSettings, (typeof CONTRACTS | typeof FEE_KEYS)[number]>),
    enabled: true,
    settings: Number.isInteger(most) && most! >= 10 ? { maxResources: most } : known.settings,
    tokens: merged(known.tokens.map((t) => ({ ...t, swapProviders: [] })), listed, bundled.tokens),
    strange: CONTRACTS.filter((k) => !same(now[k], bundled[k])).map((k) => `${k} ${now[k]}`).join(', ') || undefined,
  };
}

/**
 * What the bot or a phone wrote down (`Heard`) when AnomaPay named its settings last: for the coins
 * that have come since this version was made, and for a time in which AnomaPay's server does not
 * answer. By now anything may stand where it was kept, and this version may have come with newer
 * settings. Then only the coins count that it does not have.
 */
export function keptSettings(kept: unknown): ChainSettings | undefined {
  try {
    const { at, chain } = kept as Heard;
    const earlier = Array.isArray(chain.earlier) ? chain.earlier.filter((x) => HEX.test(String(x))) : [];
    const heard = checkedSettings({ configurations: [chain] }, { ...chainOf(SNAPSHOT), earlier });
    if (!heard.enabled) return undefined;
    return at > SNAPSHOT_AT ? heard : checkedSettings(SNAPSHOT, heard);
  } catch {
    return undefined;
  }
}
/** Of which day the list of coins is that comes from there: of nothing, or of nothing that can be used, it is this version's own. */
export const listedAt = (kept: unknown): number => Math.max(SNAPSHOT_AT, keptSettings(kept) ? Number((kept as Heard).at) || 0 : 0);

/** The coins that are new since this version was made, or that can be traded now and could not then, or the other way round. */
export function changedCoins(chain: ChainSettings): TokenInfo[] {
  const bundled = chainOf(SNAPSHOT, chain.chain).tokens;
  return chain.tokens.filter((t) => {
    const before = coinAt(bundled, t.address);
    return !before || Boolean(before.swapProviders.length) !== Boolean(t.swapProviders.length);
  });
}
/** The other end of `changedCoins`: this version's own settings with these coins in them. */
export function withCoins(changed: unknown): ChainSettings {
  const bundled = chainOf(SNAPSHOT);
  const coins = coinsOf(changed);
  return coins.length ? { ...bundled, tokens: merged(bundled.tokens, coins, bundled.tokens) } : bundled;
}

export function tradableTokens(chain: ChainSettings): TokenInfo[] {
  return chain.tokens.filter((t) => t.swapProviders.length > 0);
}

/** Less cash than this at a deposit address is not worth a word: moving it would cost more. */
export const DUST = 0.01;
export function cashToken(chain: Pick<ChainSettings, 'chain' | 'tokens'>): TokenInfo {
  const t = chain.tokens.find((x) => x.symbol === CASH_SYMBOL);
  if (!t) throw new Error(`${CASH_SYMBOL} is not listed on ${chain.chain}`);
  return t;
}

/** Other names people type for a listed token. Keys are lower case, values are listed symbols. */
const ALIASES: Record<string, string> = {
  bnb: 'WBNB', 비앤비: 'WBNB', 비엔비: 'WBNB', 바이낸스코인: 'WBNB', binancecoin: 'WBNB',
  이더: 'ETH', 이더리움: 'ETH', ether: 'ETH', ethereum: 'ETH',
  테더: 'USDT', 달러: 'USDT',
  페페: 'PEPE', 플로키: 'FLOKI', 베이비도지: 'BABYDOGE', 침스: 'CHEEMS', 바나나: '$BANANA', 바나나포스케일: '$BANANA', banana: '$BANANA',
  무바라크: 'MUBARAK', 브로콜리: 'BROCCOLI', 튜토리얼: 'TUT',
  하지미: '哈基米', 하키미: '哈基米', hajimi: '哈基米', 랍스터: '龙虾', lobster: '龙虾', 바이낸스라이프: '币安人生', binancelife: '币安人生',
  금: 'XAUM', 골드: 'XAUM', gold: 'XAUM', 아노마: 'XAN', anoma: 'XAN', 월드리버티: 'WLFI', worldliberty: 'WLFI', 체인링크: 'LINK', 링크: 'LINK', 유니스왑: 'UNI', 유니: 'UNI', 에이브: 'AAVE',
  테슬라: 'TSLAB', tesla: 'TSLAB', 엔비디아: 'NVDAB', 엔비: 'NVDAB', nvidia: 'NVDAB', 애플: 'AAPLB', apple: 'AAPLB',
  스페이스x: 'SPCXB', 스페이스엑스: 'SPCXB', spacex: 'SPCXB', 서클: 'CRCLB', 써클: 'CRCLB', circle: 'CRCLB', 마이크론: 'MUB', micron: 'MUB', 게임스탑: 'GMEB', gamestop: 'GMEB',
  샌디스크: 'SNDKB', sandisk: 'SNDKB', 나스닥: 'QQQB', nasdaq: 'QQQB', 에스앤피: 'SPYB', sp500: 'SPYB', 's&p': 'SPYB', 's&p500': 'SPYB', 스트래티지: 'MSTRB', 마이크로스트래티지: 'MSTRB', strategy: 'MSTRB', microstrategy: 'MSTRB',
  // The same stocks by their ordinary ticker, without the B at the end.
  tsla: 'TSLAB', nvda: 'NVDAB', aapl: 'AAPLB', spcx: 'SPCXB', crcl: 'CRCLB', mu: 'MUB', gme: 'GMEB', sndk: 'SNDKB', qqq: 'QQQB', spy: 'SPYB', mstr: 'MSTRB', bnc: 'BNCB', cea: 'BNCB', cea인더스트리: 'BNCB',
};

/**
 * What people call coins and stocks that AnomaPay does not have yet, behind the tickers under which they would stand on its list. Once one
 * is there, all of these mean it. Until then the first ticker is what it is called here.
 */
const NOT_YET = new Map(
  (
    [
      ['BTC BTCB', 'bitcoin 비트코인 비트'], ['DOGE', 'dogecoin 도지코인 도지'], ['SHIB', 'shiba shibainu 시바이누 시바'], ['SOL', 'solana 솔라나'], ['XRP', 'ripple 리플'], ['ADA', 'cardano 에이다'], ['TRX', 'tron 트론'], ['TON', 'toncoin 톤코인'],
      ['SUI', '수이'], ['AVAX', 'avalanche 아발란체'], ['DOT', 'polkadot 폴카닷'], ['LTC', 'litecoin 라이트코인'], ['BCH', 'bitcoincash 비트코인캐시'], ['XLM', 'stellar 스텔라루멘 스텔라'], ['ETC', 'ethereumclassic 이더리움클래식'], ['APT', 'aptos 앱토스'],
      ['ARB', 'arbitrum 아비트럼'], ['ATOM', 'cosmos 코스모스'], ['HYPE', 'hyperliquid 하이퍼리퀴드'], ['WLD', 'worldcoin 월드코인'], ['CAKE', 'pancakeswap 팬케이크스왑'], ['WIF $WIF', 'dogwifhat 위프 도그위프햇'], ['BONK', '봉크'], ['PENGU', '펭구'],
      ['TRUMP', '트럼프코인 트럼프'], ['POPCAT', '팝캣'], ['ASTER', '아스터'], ['AMZNB AMZN', 'amazon 아마존'], ['GOOGLB GOOGL', 'google goog alphabet 구글 알파벳'], ['MSFTB MSFT', 'microsoft 마이크로소프트'], ['METAB META', 'facebook 메타 페이스북'],
      ['NFLXB NFLX', 'netflix 넷플릭스'], ['COINB', 'coinbase 코인베이스'], ['PLTRB PLTR', 'palantir 팔란티어'], ['AMDB AMD', '에이엠디'], ['HOODB HOOD', 'robinhood 로빈후드'], ['INTCB INTC', 'intel 인텔'],
    ] as Array<[string, string]>
  ).flatMap(([tickers, names]) => [...tickers.replaceAll('$', '').toLowerCase().split(' '), ...names.split(' ')].map((name): [string, string[]] => [name, tickers.split(' ')])),
);

/** Whether this is a coin that people know, although AnomaPay does not have it. */
export const isKnownElsewhere = (name: string): boolean => NOT_YET.has(name.toLowerCase());
/**
 * By what a coin that somebody names could be recognised once AnomaPay has it: its contract, its ticker or its name. Nothing for a name in Korean
 * letters that is not written down above: on AnomaPay's list there is none.
 */
export function comingAs(typed: string): string | undefined {
  const word = typed.trim().replace(/^\$/, '');
  if (ADDRESS.test(word)) return word.toLowerCase();
  const known = NOT_YET.get(word.toLowerCase())?.[0];
  if (known) return known;
  if (!isCoinName(word) || !/\p{L}/u.test(word) || /[\p{Script=Hangul}…]/u.test(word)) return undefined;
  return /^[a-z\d]{1,6}$/i.test(word) ? word.toUpperCase() : word;
}

/** "Bitcoin cash", "이더리움 클래식이": a name of two words becomes the one that stands in the list above, or its first word alone would be another coin. */
export function namesInOneWord(chain: ChainSettings, text: string): string {
  const words = text.split(' ');
  // "Baby Doge Coin" is on the list, and no Dogecoin.
  const listed = chain.tokens.map((t) => t.name.toLowerCase()).filter((name) => name.includes(' ') && text.toLowerCase().includes(name));
  for (let i = 0; i + 1 < words.length; i++) {
    const [first, second] = [words[i]!.toLowerCase().replace(/^[$]/, ''), words[i + 1]!.toLowerCase()];
    const isOne = [...NOT_YET.keys()].some((name) => {
      const rest = first && name.startsWith(first) ? name.slice(first.length) : '';
      return rest.length > 1 && second.startsWith(rest) && !listed.some((x) => x.includes(`${first} ${rest}`)) && /^(?:이|가|은|는|도|을|를)?[^a-z\d가-힣]*$/.test(second.slice(rest.length));
    });
    if (isOne) words.splice(i, 2, words[i]! + words[i + 1]!);
  }
  return words.join(' ');
}

const bySymbol = (chain: ChainSettings, symbol: string): TokenInfo | undefined => chain.tokens.find((t) => t.symbol.toLowerCase() === symbol.toLowerCase());
/** Finds a listed token by symbol, name, common nickname or contract address. Never guesses. */
export function findToken(chain: ChainSettings, query: string): TokenInfo | undefined {
  const q = query.trim().toLowerCase();
  if (!q) return undefined;
  return (
    bySymbol(chain, q) ??
    bySymbol(chain, `$${q}`) ??
    bySymbol(chain, (Object.hasOwn(ALIASES, q) && ALIASES[q]) || '') ??
    chain.tokens.find((t) => t.address.toLowerCase() === q) ??
    chain.tokens.find((t) => t.name.toLowerCase() === q)
  );
}
/**
 * The same for one that has come to the list since this version was made: by the names above, or a stock by its ordinary ticker, behind which a B
 * stands there. "Now", "all" and "cost" could be such tickers, so in a sentence the other meanings of a word go first.
 */
export function findNewToken(chain: ChainSettings, query: string): TokenInfo | undefined {
  const q = query.trim().toLowerCase();
  return chain.tokens.find((t) => t.kind === 'bstock' && t.symbol.toLowerCase() === `${q}b`) ?? (NOT_YET.get(q) ?? []).map((symbol) => bySymbol(chain, symbol)).find(Boolean);
}
/** Where a name stands alone, and can be nothing else. */
export const tokenNamed = (chain: ChainSettings, name: string): TokenInfo | undefined => findToken(chain, name) ?? findNewToken(chain, name);

/** Turns "12.5" into the token's smallest unit without floating point. */
export function toUnits(amount: string, decimals: number): bigint {
  const [, whole, fraction = ''] = /^(\d+)(?:\.(\d+))?$/.exec(amount) ?? [];
  if (!whole) throw new Error(`Not a plain number: "${amount}"`);
  return BigInt(whole + fraction.slice(0, decimals).padEnd(decimals, '0'));
}

/**
 * Reads an amount a person typed. "1,000" is one thousand; a dot is the decimal point.
 * Anything else (for example "2,5" or "0,123") is refused rather than guessed.
 */
export function parseAmount(text: string, decimals: number): bigint {
  const t = text.trim();
  return toUnits(/^[1-9]\d{0,2}(,\d{3})+(\.\d+)?$/.test(t) ? t.replace(/,/g, '') : t, decimals);
}

/** Turns the smallest unit back into a short decimal string for people to read. */
export function fromUnits(units: bigint, decimals: number, maxFraction = 4): string {
  const base = 10n ** BigInt(decimals);
  const frac = (units % base).toString().padStart(decimals, '0').slice(0, maxFraction).replace(/0+$/, '');
  return `${(units / base).toLocaleString('en-US')}${frac ? `.${frac}` : ''}`;
}

/** The same rounded up, for "send at least this much". */
export function atLeast(units: bigint, decimals: number, maxFraction: number): string {
  const step = 10n ** BigInt(Math.max(0, decimals - maxFraction));
  return fromUnits(((units + step - 1n) / step) * step, decimals, maxFraction);
}

/** The exact decimal string of an amount, with no rounding and no thousands separators. */
export function exactUnits(units: bigint, decimals: number): string {
  const base = 10n ** BigInt(decimals);
  const frac = (units % base).toString().padStart(decimals, '0').replace(/0+$/, '');
  return `${units / base}${frac ? `.${frac}` : ''}`;
}

/** So much of one token, as an ordinary number. */
export interface Leg {
  symbol: string;
  amount: number;
}

/** An amount as an ordinary number, for showing and comparing. Money is moved with the exact units only. */
export const numberOf = (units: bigint, token: Pick<TokenInfo, 'decimals'>): number => Number(exactUnits(units, token.decimals));
