// AnomaPay's public settings (GET /configuration/all) and the token list on BNB Chain.
import snapshot from './anomapay-config.snapshot.json' with { type: 'json' };

export type TokenKind = 'token' | 'vault' | 'bstock' | 'stock';

export interface TokenInfo {
  symbol: string;
  name: string;
  decimals: number;
  address: string;
  /** Not used here, but the toolkit wants to be given it. */
  feeEnabled: boolean;
  /** Empty means the token can be held and sent but not traded inside AnomaPay. */
  swapProviders: string[];
  kind: TokenKind;
}

/** One network of the settings answer, exactly as the server sends it. */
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
}

export interface Settings {
  configurations: ChainSettings[];
}

/** The network this bot trades on. */
export const NETWORK = 'bsc';
/** The token every order is priced and paid in. */
export const CASH_SYMBOL = 'USDT';

/** Settings saved on 2026-12-22: for tests, for practice, and for the bot while AnomaPay does not hand out newer ones. A phone never trades real money on them. */
export const SNAPSHOT = snapshot as unknown as Settings;

export function chainOf(settings: Settings, network: string = NETWORK): ChainSettings {
  const chain = settings.configurations.find((c) => c.chain === network && c.enabled);
  if (!chain) throw new Error(`AnomaPay does not list network "${network}" as enabled`);
  return chain;
}

export function tradableTokens(chain: ChainSettings): TokenInfo[] {
  return chain.tokens.filter((t) => t.swapProviders.length > 0);
}

export function cashToken(chain: ChainSettings): TokenInfo {
  const t = chain.tokens.find((x) => x.symbol === CASH_SYMBOL);
  if (!t) throw new Error(`${CASH_SYMBOL} is not listed on ${chain.chain}`);
  return t;
}

/** Other names people type for a listed token. Keys are lower case, values are listed symbols. */
const ALIASES: Record<string, string> = {
  bnb: 'WBNB', 비앤비: 'WBNB', 비엔비: 'WBNB', 바이낸스코인: 'WBNB', binancecoin: 'WBNB',
  이더: 'ETH', 이더리움: 'ETH', ether: 'ETH', ethereum: 'ETH',
  테더: 'USDT', 달러: 'USDT',
  페페: 'PEPE', 플로키: 'FLOKI', 베이비도지: 'BABYDOGE', 침스: 'CHEEMS', 바나나: '$BANANA', banana: '$BANANA',
  무바라크: 'MUBARAK', 브로콜리: 'BROCCOLI', 튜토리얼: 'TUT',
  하키미: '哈基米', hajimi: '哈基米', 랍스터: '龙虾', lobster: '龙虾', 바이낸스라이프: '币安人生', binancelife: '币安人生',
  금: 'XAUM', 골드: 'XAUM', gold: 'XAUM', 아노마: 'XAN', anoma: 'XAN', 월드리버티: 'WLFI', worldliberty: 'WLFI', 체인링크: 'LINK', 링크: 'LINK', 유니스왑: 'UNI', 유니: 'UNI', 에이브: 'AAVE',
  테슬라: 'TSLAB', tesla: 'TSLAB', 엔비디아: 'NVDAB', 엔비: 'NVDAB', nvidia: 'NVDAB', 애플: 'AAPLB', apple: 'AAPLB',
  스페이스x: 'SPCXB', 스페이스엑스: 'SPCXB', spacex: 'SPCXB', 서클: 'CRCLB', 써클: 'CRCLB', circle: 'CRCLB', 마이크론: 'MUB', micron: 'MUB', 게임스탑: 'GMEB', gamestop: 'GMEB',
  샌디스크: 'SNDKB', sandisk: 'SNDKB', 나스닥: 'QQQB', nasdaq: 'QQQB', 에스앤피: 'SPYB', sp500: 'SPYB', 's&p': 'SPYB', 's&p500': 'SPYB', 스트래티지: 'MSTRB', 마이크로스트래티지: 'MSTRB', strategy: 'MSTRB', microstrategy: 'MSTRB',
  // The same stocks by their ordinary ticker, without the B that marks a Binance stock token.
  tsla: 'TSLAB', nvda: 'NVDAB', aapl: 'AAPLB', spcx: 'SPCXB', crcl: 'CRCLB', mu: 'MUB', gme: 'GMEB', sndk: 'SNDKB', qqq: 'QQQB', spy: 'SPYB', mstr: 'MSTRB', bnc: 'BNCB', cea: 'BNCB', cea인더스트리: 'BNCB',
};

/** Finds a listed token by symbol, name, common nickname or contract address. Never guesses. */
export function findToken(chain: ChainSettings, query: string): TokenInfo | undefined {
  const q = query.trim().toLowerCase();
  if (!q) return undefined;
  const bySymbol = (s: string) => chain.tokens.find((t) => t.symbol.toLowerCase() === s.toLowerCase());
  return (
    bySymbol(q) ??
    bySymbol(`$${q}`) ??
    (Object.hasOwn(ALIASES, q) ? bySymbol(ALIASES[q]) : undefined) ??
    chain.tokens.find((t) => t.address.toLowerCase() === q) ??
    chain.tokens.find((t) => t.name.toLowerCase() === q)
  );
}

/** Turns "12.5" into the token's smallest unit without floating point. */
export function toUnits(amount: string, decimals: number): bigint {
  const m = /^(\d+)(?:\.(\d+))?$/.exec(amount.trim());
  if (!m) throw new Error(`Not a plain number: "${amount}"`);
  const frac = (m[2] ?? '').slice(0, decimals).padEnd(decimals, '0');
  return BigInt(m[1]) * 10n ** BigInt(decimals) + BigInt(frac || '0');
}

/**
 * Reads an amount a person typed. "1,000" is one thousand; a dot is the decimal point.
 * Anything else (for example "2,5") is refused rather than guessed.
 */
export function parseAmount(text: string, decimals: number): bigint {
  const t = text.trim();
  return toUnits(/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(t) ? t.replace(/,/g, '') : t, decimals);
}

/** Turns the smallest unit back into a short decimal string for people to read. */
export function fromUnits(units: bigint, decimals: number, maxFraction = 4): string {
  const neg = units < 0n;
  const abs = neg ? -units : units;
  const base = 10n ** BigInt(decimals);
  const whole = abs / base;
  const frac = (abs % base).toString().padStart(decimals, '0').slice(0, maxFraction).replace(/0+$/, '');
  return `${neg ? '-' : ''}${whole.toLocaleString('en-US')}${frac ? `.${frac}` : ''}`;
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

/** An amount as an ordinary number, for showing and comparing. Money is moved with the exact units only. */
export const numberOf = (units: bigint, token: Pick<TokenInfo, 'decimals'>): number => Number(exactUnits(units, token.decimals));
