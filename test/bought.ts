// What a person has spent on buys lately, as the bot has noted it.
import type { Money } from '../src/bot/records.js';

export const bought = (m: Money): number => m.spent.reduce((sum, s) => sum + s.amount, 0);
