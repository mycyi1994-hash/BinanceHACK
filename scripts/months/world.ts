// Everything outside of the bot, as plain data: it is written down when a life of the bot ends, and the next
// one finds it as it was. Only what is in here outlives a bot that is killed.
import { appendFileSync, existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { deserialize, serialize } from 'node:v8';
import { now } from './clock.js';

/** A message of the bot. */
export interface Sent {
  id: number;
  at: number;
  text: string;
  /** What its buttons send or open. */
  buttons: string[];
  edited?: number;
}
export interface Chat {
  started: boolean;
  /** The person has blocked the bot. */
  blocked: boolean;
  /** The next number for a message, whoever writes it. */
  next: number;
  /** The newest messages of the bot that stand there. */
  has: Sent[];
}
/** A record in a hidden account, encrypted for its owner. `at`: in seconds. */
interface Rec {
  blob: string;
  hash: string;
  at: number;
  /** The marks it leaves on the chain: when it is made, and once it is used up. */
  mark: string;
  tag: string;
}
/** A hidden account as the chain knows it. Amounts as numbers: nothing here is about the last digit. */
export interface Hidden {
  seed: string;
  payAddress: string;
  depositAddress: string;
  finder: string;
  records: Rec[];
  /** What is not spent yet. */
  has: Array<{ symbol: string; amount: number; tag: string }>;
  /** USDT that lies at the deposit address. */
  waiting: number;
}
export interface Person {
  id: number;
  lang: 'en' | 'ko';
  zone: string;
  /** Presses Start and never comes back, practises, or trades. */
  kind: 'once' | 'practice' | 'trader';
  /** When they do something next. */
  next: number;
  state: 'stranger' | 'here' | 'away' | 'gone';
  account?: Hidden;
  old: Hidden[];
  practising?: boolean;
}
export type Who = 'telegram' | 'prices' | 'accounts' | 'settings' | 'nodes';
/**
 * `down`: the line breaks. `gone`: 502 with a page. `slow`: it is done at once, and the answer takes `n` seconds.
 * `flood`: 429, wait `n` seconds. `unknown`: 401. `times`: every price is `n` times what it should be. `empty`: no
 * account has any record. `behind`: the newest block is `n` seconds old.
 */
export interface Trouble {
  who: Who[];
  how: 'down' | 'gone' | 'slow' | 'flood' | 'unknown' | 'times' | 'empty' | 'behind';
  n?: number;
  told: [begins: number, ends: number];
  from: number;
  to: number;
}
/** A step that was handed over, and when it will stand on the chain. */
export interface Coming {
  at: number;
  user: number;
  finder: string;
  gives?: [string, number];
  gets?: [string, number];
  /** The money comes from the deposit address. */
  moves?: true;
  /** What the phone calls it, for the reckoning afterwards. */
  id: string;
}
export interface World {
  seed: number;
  started: number;
  now: number;
  life: number;
  coming: Coming[];
  chats: Map<number, Chat>;
  updates: Array<{ id: number; at: number; body: Record<string, unknown> }>;
  nextUpdate: number;
  people: Person[];
  /** The keys that AnomaPay's reading server was handed, and which records are used up. */
  handed: Set<string>;
  marks: Map<string, { hash: string; at: number }>;
  prices: { at: number; of: Record<string, number> };
  trouble: Trouble[];
}

export const DIR = process.env.MONTHS_DIR!;
const FILE = `${DIR}/world.bin`;
export const fresh = (seed: number): World => ({ seed, started: now(), now: now(), life: 0, coming: [], chats: new Map(), updates: [], nextUpdate: 1000, people: [], handed: new Set(), marks: new Map(), prices: { at: now(), of: {} }, trouble: [] });
export const load = (): World | undefined => (existsSync(FILE) ? (deserialize(readFileSync(FILE)) as World) : undefined);
export function keep(w: World): void {
  mkdirSync(DIR, { recursive: true });
  w.now = now();
  writeFileSync(`${FILE}.new`, serialize(w));
  renameSync(`${FILE}.new`, FILE);
}

/** The trouble that this one is in right now. */
export const troubled = (w: World, who: Who): Trouble | undefined => w.trouble.find((t) => t.who.includes(who) && now() >= t.from && now() < t.to);

let lines: string[] = [];
/** One line for each thing that happened, for the reckoning afterwards. */
export function note(what: string, more: object = {}): void {
  lines.push(JSON.stringify({ t: now(), what, ...more }));
  if (lines.length > 500) flushNotes();
}
export function flushNotes(): void {
  if (lines.length) appendFileSync(`${DIR}/notes.jsonl`, `${lines.join('\n')}\n`);
  lines = [];
}

/** Numbers that look like chance and come again with the same seed (mulberry32). */
export function dice(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
