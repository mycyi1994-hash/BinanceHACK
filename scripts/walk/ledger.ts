// One made-up address on BNB Chain and everything it ever did, told by block, the way a node tells it
// that keeps the old ones. As strict as the chain: nobody can give what they do not have, and every
// transaction costs its sender a fee, also one that failed.
import { type Hex, encodeAbiParameters, keccak256, stringToHex } from 'viem';

export interface Move {
  coin: string;
  from: string;
  to: string;
  units: bigint;
  /** Only written down: anybody can make a coin that names whomever it likes. */
  lie?: true;
  /** A picture, an NFT. `units` is its number and no amount. */
  picture?: true;
}
export interface Entry {
  block: number;
  /** Who sent it, to which address or contract, and with how much BNB. */
  from: string;
  to: string;
  bnb?: bigint;
  /** What the coins write down about it. */
  moves?: Move[];
  /** BNB that a contract pays out to the address in it. That is written down nowhere. */
  back?: bigint;
  failed?: true;
}
/** What a coin calls itself. `old`: it says so in 32 bytes, like the first ones did. */
export interface Named {
  symbol: string;
  decimals?: number;
  old?: true;
}

const TRANSFER = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef';
const [GAS, PRICE] = [100_000n, 100_000_000n];
export const FEE = GAS * PRICE;
const hex = (n: number | bigint): Hex => `0x${n.toString(16)}`;
const word = (n: number | bigint | string): Hex => `0x${(typeof n === 'string' ? n.slice(2).toLowerCase() : n.toString(16)).padStart(64, '0')}`;
const small = (s: string) => s.toLowerCase();

export class Ledger {
  private entries: Array<Entry & { hash: Hex }>;
  /** After each entry, in their order: how many it had sent, how much BNB lay there, and how much of each coin. */
  private after: Array<{ block: number; sent: number; bnb: bigint; coins: Map<string, bigint> }> = [];

  constructor(me: string, entries: Entry[], private names: Record<string, Named> = {}) {
    this.entries = [...entries].sort((a, b) => a.block - b.block).map((e, i) => ({ ...e, hash: keccak256(stringToHex(`${me} ${i}`)) }));
    let [sent, bnb, coins] = [0, 0n, new Map<string, bigint>()];
    for (const e of this.entries) {
      coins = new Map(coins);
      if (e.from === me) [sent, bnb] = [sent + 1, bnb - FEE];
      if (!e.failed) {
        bnb += (e.back ?? 0n) + (e.to === me ? (e.bnb ?? 0n) : 0n) - (e.from === me ? (e.bnb ?? 0n) : 0n);
        for (const m of e.moves ?? []) if (!m.lie && !m.picture) coins.set(small(m.coin), (coins.get(small(m.coin)) ?? 0n) + (m.to === me ? m.units : 0n) - (m.from === me ? m.units : 0n));
      }
      if (bnb < 0n || [...coins.values()].some((n) => n < 0n)) throw new Error(`${me} gives what it does not have, in block ${e.block}`);
      this.after.push({ block: e.block, sent, bnb, coins });
    }
  }

  private at(block: number) {
    return this.after.findLast((s) => s.block <= block);
  }
  count(block: number): number {
    return this.at(block)?.sent ?? 0;
  }
  bnb(block: number): bigint {
    return this.at(block)?.bnb ?? 0n;
  }
  coin(contract: string, block: number): bigint {
    return this.at(block)?.coins.get(small(contract)) ?? 0n;
  }
  /** Its transactions in a block, and before them somebody else's, who makes a contract and so sends it to nobody. */
  sentIn(block: number) {
    const own = this.entries.filter((e) => e.block === block).map((e) => ({ hash: e.hash, from: e.from, to: e.to, value: hex(e.bnb ?? 0n), input: '0x' }));
    return [{ hash: word(block), from: `0x${'6'.repeat(40)}`, to: null, value: '0x0', input: '0x' }, ...own];
  }
  /** The receipt of one of them. */
  slip(hash: string) {
    const e = this.entries.find((x) => x.hash === hash);
    if (!e) return undefined;
    const approval = { address: e.to, topics: [word(7), word(e.from), word(e.to)], data: word(1) };
    const logs = (e.moves ?? []).map((m) => ({ address: m.coin, topics: [TRANSFER, word(m.from), word(m.to), ...(m.picture ? [word(m.units)] : [])], data: m.picture ? '0x' : word(m.units) }));
    return { transactionHash: hash, status: e.failed ? '0x0' : '0x1', blockNumber: hex(e.block), gasUsed: hex(GAS), effectiveGasPrice: hex(PRICE), logs: e.failed ? [] : [approval, ...logs] };
  }
  /** What a contract says when it is asked for its name or its decimals. */
  named(contract: string, question: string): Hex | undefined {
    const its = this.names[small(contract)];
    if (!its) return undefined;
    if (question.startsWith('0x313ce567')) return word(its.decimals ?? 18);
    if (!question.startsWith('0x95d89b41')) return undefined;
    return its.old ? stringToHex(its.symbol, { size: 32 }) : encodeAbiParameters([{ type: 'string' }], [its.symbol]);
  }
}
