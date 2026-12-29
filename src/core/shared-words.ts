// What the chat and the app say in the same words: how well somebody is hidden, and when a
// scheduled buy is due. The other texts of the chat stand in src/bot/texts.ts, which the phone never
// loads, and those of the app in miniapp/src/texts.ts. `ko` must have every text `en` has.
import { FORESEEN } from './company.js';
import { CASH_SYMBOL } from './config.js';
import { cash, pad } from './format.js';
import { type Level, FEW } from './hiding.js';
import type { Lang } from './lang.js';
import type { Later, PlanTime } from './schedule.js';
import { type Found, type Link, type Reach, type Step, type Verdict, isOpen, sideOf } from './trail.js';

const timesEn = (n: number) => (n === 1 ? 'once' : n === 2 ? 'twice' : `${n} times`);
const inCash = (n: number) => `${cash(n)} ${CASH_SYMBOL}`;
/** The time between two steps, in words. */
const gapEn = (minutes: number) => {
  const [n, unit] = minutes < 90 ? [Math.max(1, minutes), 'minute'] : minutes < 2880 ? [Math.round(minutes / 60), 'hour'] : [Math.round(minutes / 1440), 'day'];
  return `${n} ${unit}${n > 1 ? 's' : ''}`;
};
const gapKo = (minutes: number) => (minutes < 90 ? `${Math.max(1, minutes)}분` : minutes < 2880 ? `${Math.round(minutes / 60)}시간` : `${Math.round(minutes / 1440)}일`);
/** Both ends of a step that hangs together with an earlier one: money that was sent on, coins that were bought and sold, or just two trades. */
const pairOf = ({ earlier, later }: Link) => (later.kind === 'out' ? 'sent' : sideOf(earlier) === 'buy' && sideOf(later) === 'sell' ? 'sold' : 'traded');
/** Where an answer rests on money of which nobody knows what was at its other end: which way it went. */
const unsureWay = ({ unsure, level }: Pick<Found, 'unsure' | 'level'>) => (level === 'hard' || !unsure.length ? undefined : unsure.length > 1 ? 'both' : unsure[0]);
/** Where it is their number that does not hide a step well enough, and not all of the time could be counted. */
const mayBeMore = ({ partly, way: [first] }: Verdict) => partly && first?.tie.others !== undefined && (first.tie.clue === 'alone' || first.tie.clue === 'few');
/** Where it hangs on how many others there were, and nobody can say it: between which steps that is, unless the reason in front has said so already. */
const alsoOpen = ({ uncounted, way: [first, ...rest] }: Verdict): Link | undefined => (!rest.length && first && isOpen(first) && first.earlier.kind === 'in' ? undefined : uncounted);
/** Whether two steps are both others than the one in question: it only hangs together with one of them. */
const isElsewhere = ({ asked }: Verdict, { earlier, later }: Link): boolean => asked !== earlier && asked !== later;
/** Where the step in question itself has too few others around it, or nobody knows how many: the two steps between which they were counted. */
const tooFew = (v: Verdict): Link | undefined => [v.way[0], v.uncounted].find((l) => l?.tie.clue === 'few' && !isElsewhere(v, l));
/** The time between two steps goes on until now, or is over. */
const isOver = (v: Verdict, l: Link): boolean => v.about !== 'now' || isElsewhere(v, l);
/** Of two such steps, the one that is a trade. The other one names an address. */
const tradeIn = ({ earlier, later }: Link): Step => (later.kind === 'out' ? earlier : later);
/** What is said of a step: as much as its level, unless nobody could count the others who decide about that. */
type Said = Level | 'maybe';
export const saidOf = ({ level, uncounted }: { level: Level; uncounted?: unknown }): Said => (uncounted ? 'maybe' : level);
/** Makes a sentence of what may begin with a small letter. */
export const cap = (s: string) => s.slice(0, 1).toUpperCase() + s.slice(1);
/** And the other way round, where a sentence goes on. */
export const uncap = (s: string) => s.slice(0, 1).toLowerCase() + s.slice(1);
export const DAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const DAYS_KO = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
export const ordinal = (n: number) => `${n}${n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th'}`;

/** What others must have done to hide this step. A payment to an ordinary address is also one of all those that others make. */
const did = (s: Step) => (s.kind === 'out' ? 'put in or paid out' : 'put in');
const didKo = (s: Step) => (s.kind === 'out' ? '넣거나 보낸' : '넣은');
/**
 * How many others have put in as much between these two steps, or that nobody can say it. For a payment it is how often that
 * much was put in or paid out, and that may be counted from a trade on.
 */
const crowdEn = (v: Verdict, l: Link): string => {
  const [{ earlier, later, tie: { others: n, clue } }, often, over] = [l, l.later.kind === 'out', isOver(v, l)];
  const [when, much, had] = isElsewhere(v, l)
    ? [`${often ? 'after' : 'before'} you ${sideOf(tradeIn(l)) === 'buy' ? 'bought' : 'sold'}`, 'as much', often ? '' : 'had ']
    : [over ? 'in between' : earlier.kind === 'trade' ? 'since your last trade' : 'since the money went in', 'this much', over ? '' : n === 1 && !often ? 'has ' : 'have '];
  const done = `${had}${did(later)} ${much}`;
  if (n === undefined) return `How ${often ? 'often' : 'many'} others ${done} ${when} is not known right now.`;
  const only = clue === 'few' ? 'only ' : '';
  return often ? `${cap(when)}, other users ${done} ${only}${timesEn(n)}.` : `${cap(when)}, ${only}${n} other user${n === 1 ? '' : 's'} ${done}.`;
};
const crowdKo = (v: Verdict, l: Link): string => {
  const { earlier, later, tie: { others: n, clue } } = l;
  const [often, few] = [later.kind === 'out', clue === 'few'];
  const [when, much] = isElsewhere(v, l)
    ? [`앞서 ${sideOf(tradeIn(l)) === 'buy' ? '구매' : '판매'}${often ? '한 뒤로' : '하기 전에'}`, '그만큼']
    : [isOver(v, l) ? '그사이' : earlier.kind === 'trade' ? '마지막 거래 뒤로' : '돈이 들어간 뒤로', '이만큼'];
  if (often) return `${when} 다른 이용자가 ${much} ${didKo(later)} ${n === undefined ? '일이 몇 번인지 지금은 알 수 없습니다.' : few ? `일은 ${n}번뿐입니다.` : `일이 ${n}번 있었습니다.`}`;
  if (n === undefined) return `${when} ${much} ${didKo(later)} 다른 이용자가 몇 명인지 지금은 알 수 없습니다.`;
  return few ? `${when} ${much} ${didKo(later)} 다른 이용자는 ${n}명뿐입니다.` : `${when} 다른 이용자 ${n}명이 ${much} 넣었습니다.`;
};

const en = {
  /** Goes to somebody else, under the person's own name. So it says nothing of them, and not even that they have traded. */
  tellOthers: 'With AnomaEASY you trade on BNB Chain, and your wallet address is not in the public record of the trade. You can try it with pretend money first.',
  /** On buttons. */
  b: {
    waitCrowd: 'Alert me when better hidden', keepSome: 'Sell nearly all instead',
    /** That much would be hidden right now. */
    smaller: (sum: number) => `Buy for ${inCash(sum)} instead`,
    /** Others come at a press, which only practice can do. `sum`: how much each of them puts in, where no order says it. */
    joins: (sum?: number) => `Let ${FEW} others put in ${sum === undefined ? 'as much' : `${inCash(sum)} each`}`,
  },
  /** What that has done. */
  joined: `${FEW} others have put in as much`,
  /** One's own limit that a buy would go over. */
  over: {
    trade: (limit: string, want: string) => `Your limit is ${limit} per buy, and this one is ${want}.`,
    day: (limit: string, spent: string, total: string) => `Your limit is ${limit} per day. You have spent ${spent} today, and this buy would make it ${total}.`,
  },
  /** What somebody wants to do later, in few words. */
  later: ({ side, amount, share }: Later) =>
    side === 'buy' ? `buy${amount === undefined ? '' : ` for ${cash(amount)} ${CASH_SYMBOL}`}` : `sell${share === undefined ? '' : ` ${share >= 100 ? 'all' : share === 50 ? 'half' : `${Number(share.toFixed(2))}%`} of it`}`,
  /** An order that was put off, by the name of its coin. */
  order: (coin: string, { side, amount, share }: Later) =>
    side === 'buy' ? `buy ${coin}${amount === undefined ? '' : ` for ${cash(amount)} ${CASH_SYMBOL}`}` : `sell ${share === undefined ? '' : `${share >= 100 ? 'all' : share === 50 ? 'half' : `${Number(share.toFixed(2))}%`} of your `}${coin}`,
  /** How long something takes that can only be guessed: `days` from now. */
  span: (days: number): string => (days < 0.25 ? 'a few hours' : days < 0.75 ? 'about half a day' : days < 1.5 ? 'about a day' : days < 20.5 ? `about ${Math.round(days)} days` : `about ${Math.round(days / 7)} weeks`),
  /** `days`: until enough others have put in as much. */
  takes: (days: number): string => (days > FORESEEN ? 'At this pace, that takes more than a month. A smaller amount is hidden sooner.' : `At a guess, that takes ${en.span(days)}.`),
  hardIn: (days: number): string => (days > FORESEEN ? 'At this pace, it takes more than a month until it is hard to tell. A smaller amount is hidden sooner.' : `It should be hard to tell in ${en.span(days)}.`),
  /** Below a trade with pretend money: nobody should think that a real one is as quick. */
  shortened: 'Practice is shortened. A real trade takes about a minute.',
  /** What a stock token is. `shares`: so many one of them stands for. */
  stock: (shares: number): string =>
    `A token, not the share itself. Anoma says that ${shares === 1 ? 'each is backed by one real share, kept by a custodian' : 'real shares, kept by a custodian, stand behind it'}.${shares === 1 ? '' : ` Going by its contract, one of these stands for ${shares} shares.`}`,
  when: (p: PlanTime) => {
    const at = `${pad(p.hour)}:${pad(p.minute)}`;
    return p.every === 'day' ? `every day around ${at}` : p.every === 'week' ? `every ${DAYS_EN[p.weekday ?? 1]} around ${at}` : `every month on the ${ordinal(p.monthday ?? 1)} around ${at}`;
  },
  eye: {
    /** How many others can have given what a step gave, at most, going by how much lies in AnomaPay. `then`: the step is made already. */
    able: ({ paid }: Step, n: number, then: boolean): string => {
      const cash = paid?.symbol === CASH_SYMBOL;
      if (n) return `At most ${n} other ${n === 1 ? 'person' : 'people'} can have ${then ? 'had ' : ''}${cash ? `that much ${CASH_SYMBOL}` : 'this much of the coin'} in AnomaPay.`;
      return cash ? `All other users together ${then ? 'had' : 'have'} less ${CASH_SYMBOL} than this in AnomaPay.` : `Nobody else ${then ? 'had' : 'has'} this much of the coin in AnomaPay.`;
    },
    /** What hides a step better, the most important first. Which of them speaks to what gives a step away: see `RULE` in miniapp/src/screens/eye.ts. */
    tips: {
      from: 'Put money in straight from an exchange. Then even a trade that is easy to link leads only to a deposit, and only the exchange knows whose that is.',
      wait: 'Wait after each deposit until others have put money in, too. Once is enough, not before every trade.', round: 'Trade round amounts such as 5, 10, 25 or 50.', small: 'Keep amounts small. The smaller they are, the more others put in as much, and the sooner you are hidden.',
      other: 'Do not sell or send exactly what you bought, or exactly half of it.', once: 'Put money in at once, not in many small parts. Each deposit stays a piece of its own, and everyone can see how many pieces a trade uses.',
      vary: 'Change the amount now and then. The same coin for the same amount, again and again, shows that it is one person.',
      common: 'Choose coins that other users have in AnomaPay, too.', back: 'Never send money back to the wallet it came from.',
    },
    when: { in: 'When you put money in', trade: 'When you trade', out: 'When you send money out' },
    /** How well a trade would be hidden right now, by how much it is for: first what matters the most, then the rest. */
    upTo: ({ hard, possible, all, uncounted }: Reach): [head: string, rest: string] => {
      const larger = uncounted ? 'Anything larger might be easy to link to you.' : all ? '' : 'Anything larger is easy to link to you.';
      if (hard) return [`Up to ${inCash(hard)}, a trade now would be hard to link to you.`, [possible > hard ? `Up to ${inCash(possible)}, it could be narrowed down to a few people.` : '', larger].filter(Boolean).join(' ')];
      if (possible) return [`Up to ${inCash(possible)}, a trade now could be narrowed down to a few people.`, larger];
      return [uncounted ? 'A trade now might be linked to you.' : 'A trade now would be easy to link to you.', ''];
    },
    /** Of a sum that is hidden less well than its number of others says. */
    asPut: (sum: number): string => `${inCash(sum)} is about as much as you put in, and that is a hint of its own.`,
    /** Where the money of somebody who is easy to find came straight from an exchange, that is as far as anybody gets. */
    from: 'If the money came straight from an exchange, only the exchange knows whose deposit it was.',
    /** The answer in one sentence, about what is done already. */
    done: {
      trade: { easy: 'A stranger could easily link your last trade to you.', possible: 'A stranger could narrow your last trade down to a few people.', hard: 'Going by time and amount, your last trade is hard to link to you.', maybe: 'A stranger might be able to link your last trade to you.' },
      payment: { easy: 'A stranger could easily link your last payment to your deposit.', possible: 'A stranger could narrow your last payment down to a few deposits.', hard: 'Going by time and amount, your last payment is hard to link to your deposit.', maybe: 'A stranger might be able to link your last payment to your deposit.' },
    } as Record<'trade' | 'payment', Record<Said, string>>,
    /** The same as a question and its answer, where there is room for both. */
    ask: { trade: 'Could a stranger link your last trade to you?', payment: 'Could a stranger link your last payment to your deposit?' } as Record<'trade' | 'payment', string>,
    level: { easy: 'Yes, easily.', possible: 'They could narrow it down to a few people.', hard: 'Hardly, going by time and amount.', maybe: 'Possibly.' } as Record<Said, string>,
    /** The answer where nothing asks: with a step that stands right there. */
    head: { easy: 'Easy to link to you.', possible: 'It can be narrowed down to a few people.', hard: 'Hard to link to you.', maybe: 'It might be linked to you.' } as Record<Said, string>,
    /** The same right below the covered name of the trader. */
    still: { easy: 'Still easy to link to you.', possible: 'Still, it can be narrowed down to a few people.', hard: 'Hard to link to you.', maybe: 'Still, it might be linked to you.' } as Record<Said, string>,
    /** What ties a step to an earlier one, short enough to stand in brackets behind it. */
    clue: ({ earlier, later, tie }: Link): string => {
      const what = earlier.kind === 'in' ? 'came in' : sideOf(earlier) === 'buy' ? 'you bought' : 'the sale brought';
      switch (tie.clue) {
        case 'most': return tie.able ? `at most ${tie.able} other${tie.able === 1 ? '' : 's'} there could have had this much` : 'nobody else there had this much';
        case 'number': return tie.part === 'rest' ? `all that was left ${earlier.kind === 'in' ? 'of what came in' : 'after an earlier trade'}` : `${{ 1: 'exactly as much as', 0.75: 'three quarters of what', 0.5: 'half of what', 0.25: 'a quarter of what' }[tie.part!]} ${what}`;
        case 'size': return `about as much as ${what}`;
        case 'pieces': return `paid with ${tie.pieces} pieces of money at once`;
        case 'habit': return `the same coin for the same amount as in ${tie.times} earlier trades`;
        case 'coin': return 'the same coin as in an earlier trade';
        default: return `${gapEn(tie.minutes)} after ${{ in: 'the deposit', trade: 'another trade', out: 'a payment' }[earlier.kind]}${tie.clue === 'alone' ? `, and nobody else ${did(later)} this much in between` : ''}`;
      }
    },
    /** `counted`: how many others there were stands right above it already. */
    why: (v: Verdict, counted = false): string => en.eye.whys(v, counted).filter(Boolean).join(' '),
    /** The same in two: the reason, and on what that depends. */
    whys: (v: Verdict, counted = false): [because: string, depends: string] => {
      const way = unsureWay(v);
      const open = alsoOpen(v);
      const because = [counted ? en.eye.since(v) : en.eye.reason(v), open ? crowdEn(v, open) : '', mayBeMore(v) ? en.eye.partly : '', v.level === 'hard' && v.habit ? `But ${uncap(en.eye.habit(v.habit.tie.times!))}` : ''];
      return [because.filter(Boolean).join(' '), way ? en.eye.inside[way] : ''];
    },
    /** Hidden well, and yet one person's: so many earlier trades were the same. */
    habit: (times: number): string => `This is the ${ordinal(times + 1)} time for the same coin and the same amount, so everyone can tell that it is one person.`,
    /** The count of the others begins after the money came in. */
    partly: 'Not all of that time could be counted, so some may be missing.',
    /** Where their number stands right above it already: how much time there was for them, and what it means where they were enough. */
    since: (v: Verdict): string => {
      const { asked, about, unsure, way: [first] } = v;
      const { earlier, tie } = first!;
      const [gap, only, traded] = [gapEn(tie.minutes), tie.clue === 'soon' ? 'only ' : '', earlier.kind === 'trade'];
      const you = `you ${sideOf(tradeIn(first!)) === 'buy' ? 'bought' : 'sold'}`;
      const time = isElsewhere(v, first!) ? (traded ? `Money was paid out ${gap} after ${you}.` : `${cap(you)} ${gap} after the money went in.`)
        : earlier === asked ? en.eye.paidOut(gap, unsure)
        : about !== 'now' ? `It came ${only}${gap} after ${traded ? 'your last trade' : 'the money went in'}.`
        : `${traded ? 'Your last trade was' : 'The money went in'} ${only}${gap} ago.`;
      return `${time}${tie.clue === 'crowd' ? ` ${en.eye.anyOf(v)}` : ''}`;
    },
    /** What enough others are worth. */
    anyOf: (v: Verdict): string => `It could ${isOver(v, v.way[0]!) ? 'have been' : 'be'} any of them.`,
    /** Money left so much later. */
    paidOut: (gap: string, unsure: Verdict['unsure']): string => `${gap} later money was paid out${unsure.includes('out') ? '' : ' to an address'}.`,
    inside: {
      in: 'If your money came from another AnomaPay account, a stranger cannot see that it came in.',
      out: 'If the money went to another AnomaPay account, a stranger cannot see that it left.',
      both: 'If the money only went between AnomaPay accounts, a stranger cannot see that.',
    },
    reason: (v: Verdict): string => {
      const { about, unsure, within, way: [first, ...rest] } = v;
      if (!first) return within ? 'Your money came from another AnomaPay account. When it was put into that one cannot be seen from here.' : 'I have not seen money come in, so I cannot compare.';
      const { earlier, later, tie } = first;
      const then = about !== 'now';
      const gap = gapEn(tie.minutes);
      if (tie.clue === 'crowd') return `${crowdEn(v, first)} ${en.eye.anyOf(v)}`;
      // Money that was paid out names an address, and leads back from there.
      if (earlier.kind === 'trade' && later.kind === 'out' && about === 'trade') return tie.clue === 'number' || tie.clue === 'size' || tie.clue === 'most' ? `What it brought was paid out${unsure.includes('out') ? '' : ' to an address'} afterwards.` : en.eye.paidOut(gap, unsure);
      if (rest.length || earlier.kind !== 'in') {
        const before = `${tie.clue === 'habit' ? 'one of those' : `that ${earlier.kind === 'in' ? 'deposit' : earlier.kind === 'out' ? 'payment' : sideOf(earlier) === 'buy' ? 'purchase' : 'sale'}`} ${rest.every((l) => l.tie.level === 'easy') ? 'is easy to link to you' : v.uncounted && isElsewhere(v, v.uncounted) ? 'might be linked to you' : 'can be narrowed down to a few people'}`;
        return tie.clue === 'most' ? `${en.eye.able(later, tie.able!, then)} ${tie.able ? cap(before) : `So everyone can tell that ${en.eye.same(first)}, and ${before}`}.` : `It ${then ? 'was' : 'would be'} ${en.eye.clue(first)}, and ${before}.`;
      }
      switch (tie.clue) {
        case 'most': return `${en.eye.able(later, tie.able!, then)} ${later.paid?.symbol === CASH_SYMBOL ? 'A smaller amount hides better.' : 'Waiting does not help against that.'}`;
        case 'number': return `It ${then ? 'took' : 'would take'} ${en.eye.clue(first)}. A number like that can be found again, however long you wait.`;
        case 'soon': return then ? `It came only ${gap} after the money went in.` : `The money went in only ${gap} ago.`;
        case 'alone': return then ? `It came ${gap} after the money went in, and as far as I can count, no other user ${did(later)} this much in between.` : `The money went in ${gap} ago, and as far as I can count, no other user has ${did(later)} this much since.`;
        case 'pieces': return `It ${then ? 'was' : 'would be'} ${en.eye.clue(first)}. Everyone can see how many, and three or more are rare.`;
        case 'few': return crowdEn(v, first);
        default: return `It ${then ? 'was' : 'would be'} ${en.eye.clue(first)}, and that is a hint.`;
      }
    },
    more: (n: number): string => (n === 1 ? 'One other trade is easy to link to you.' : `${n} other trades are easy to link to you.`),
    /** What hangs together is told by the public record, whoever it was. */
    same: (l: Link): string => ({ sold: 'buyer and seller are the same person', traded: 'both trades are by the same person', sent: 'the payment and that trade are by the same person' })[pairOf(l)],
    /** Nothing leads to the person, but the same person made two of the steps, and that shows. */
    twin: (l: Link): string => `${l.tie.clue === 'most' ? en.eye.able(l.later, 0, false).slice(0, -1) : `This is ${en.eye.clue(l)}`}, so everyone can tell that ${en.eye.same(l)}.`,
    /** A step before it is made, where there is room for two short lines: how well it would be hidden, and what speaks against that the most. */
    short: (v: Verdict): [head: string, why: string] => {
      const { level, way, twin } = v;
      const twins = twin && level !== 'easy' ? en.eye.twin(twin) : level === 'hard' && v.habit ? en.eye.habit(v.habit.tie.times!) : '';
      const [first] = way;
      if (!first) return [twins, ''];
      const head = en.eye.head[saidOf(v)];
      if (level === 'hard') return [head, twins ? `But ${uncap(twins)}` : v.joined ? '' : crowdEn(v, first)];
      const few = tooFew(v);
      return [head, [en.eye.provided(v), twins || (few ? crowdEn(v, few) : en.eye.brief(first))].filter(Boolean).join(' ')];
    },
    /** Behind an answer that only holds if there was an ordinary address at the other end of the money. */
    provided: (f: Pick<Found, 'unsure' | 'level'>): string => {
      const way = unsureWay(f);
      return way ? { in: 'Only if your money came from an ordinary address.', out: 'Only if the money went to an ordinary address.', both: 'Only if ordinary addresses were at the other end.' }[way] : '';
    },
    /** What ties a step to an earlier one, in a sentence of its own. */
    brief: (l: Link): string => {
      const { earlier, later, tie } = l;
      if (tie.clue === 'most') return en.eye.able(later, tie.able!, false);
      if (earlier.kind !== 'in' || tie.clue === 'number' || tie.clue === 'size') return `${cap(en.eye.clue(l))}.`;
      if (tie.clue === 'pieces') return `It is ${en.eye.clue(l)}, and few do that.`;
      if (tie.clue === 'soon') return `The money went in only ${gapEn(tie.minutes)} ago.`;
      return `No other user has ${did(later)} this much since the money went in.`;
    },
    /** In front of an answer about pretend money, which counts as put in so many minutes ago, or before others that practice let come. */
    unreal: ({ since, joined }: Pick<Found, 'since' | 'joined'> = {}): string => `If this were real money${joined ? `, and ${FEW} others had put in as much since` : since === undefined ? '' : `, put in ${gapEn(since)} ago`}:`,
    /** The same with a sentence that goes on behind it. */
    supposed: (says: string, found?: Pick<Found, 'since' | 'joined'>): string => `${en.eye.unreal(found)} ${uncap(says)}`,
  },
};

/** Nobody else has that much there. */
const nobodyKo = ({ paid }: Step, end: 'now' | 'then' | 'so') =>
  paid?.symbol === CASH_SYMBOL
    ? `다른 이용자들이 AnomaPay에 넣어 둔 ${CASH_SYMBOL}를 다 합쳐도 이보다 ${{ now: '적습니다.', then: '적었습니다.', so: '적어서' }[end]}`
    : `이 코인을 이만큼 가진 다른 이용자가 AnomaPay에 ${{ now: '없습니다.', then: '없었습니다.', so: '없어서' }[end]}`;

const ko: typeof en = {
  tellOthers: 'AnomaEASY로 BNB Chain 코인을 거래하면 지갑 주소가 공개 기록에 남지 않습니다. 가짜 돈으로 먼저 해 볼 수 있습니다.',
  b: {
    waitCrowd: '더 잘 숨을 때 알림 받기', keepSome: '대신 거의 전부 판매',
    smaller: (sum) => `대신 ${inCash(sum)}로 구매`,
    joins: (sum) => (sum === undefined ? `다른 ${FEW}명도 이만큼 넣게 하기` : `다른 ${FEW}명이 ${inCash(sum)}씩 넣게 하기`),
  },
  joined: `그사이 다른 ${FEW}명이 이만큼 넣었습니다`,
  over: {
    trade: (limit, want) => `지금 한도는 한 번에 ${limit}인데, 이번 주문은 ${want}입니다.`,
    day: (limit, spent, total) => `지금 한도는 하루에 ${limit}입니다. 오늘 이미 ${spent}를 썼고, 이번 것까지 하면 ${total}가 됩니다.`,
  },
  later: ({ side, amount, share }) =>
    side === 'buy' ? `${amount === undefined ? '' : `${cash(amount)} ${CASH_SYMBOL}로 `}구매` : `${share === undefined ? '' : `${share >= 100 ? '전부' : share === 50 ? '절반' : `${Number(share.toFixed(2))}%`} `}판매`,
  order: (coin, { side, amount, share }) =>
    side === 'buy' ? `${coin}${amount === undefined ? '' : ` ${cash(amount)} ${CASH_SYMBOL}어치`} 구매` : `${coin}${share === undefined ? '' : ` ${share >= 100 ? '전부' : share === 50 ? '절반' : `${Number(share.toFixed(2))}%`}`} 판매`,
  span: (days) => (days < 0.25 ? '몇 시간' : days < 0.75 ? '12시간쯤' : days < 1.5 ? '하루쯤' : days < 20.5 ? `${Math.round(days)}일쯤` : `${Math.round(days / 7)}주쯤`),
  takes: (days) => (days > FORESEEN ? '지금 같아서는 한 달 넘게 걸립니다. 금액이 작으면 더 빨리 숨습니다.' : `어림잡아 ${ko.span(days)} 걸립니다.`),
  hardIn: (days) => (days > FORESEEN ? '지금 같아서는 남이 알기 어려워지기까지 한 달 넘게 걸립니다. 금액이 작으면 더 빨리 숨습니다.' : `${ko.span(days)} 뒤면 남이 알기 어려워질 것입니다.`),
  shortened: '연습이라 짧게 줄였습니다. 진짜 거래는 1분쯤 걸립니다.',
  stock: (shares) => `주식 그 자체가 아니라 토큰입니다. Anoma의 설명으로는 ${shares === 1 ? '토큰마다 진짜 주식 한 주를' : '진짜 주식을'} 수탁 기관이 보관합니다.${shares === 1 ? '' : ` 컨트랙트에 따르면 이 토큰 하나가 ${shares}주입니다.`}`,
  when: (p) => {
    const at = `${pad(p.hour)}:${pad(p.minute)}`;
    return p.every === 'day' ? `매일 ${at}쯤` : p.every === 'week' ? `매주 ${DAYS_KO[p.weekday ?? 1]} ${at}쯤` : `매달 ${p.monthday ?? 1}일 ${at}쯤`;
  },
  eye: {
    able: (s, n, then) =>
      `${then ? '그때 ' : ''}${n ? `AnomaPay에 ${s.paid?.symbol === CASH_SYMBOL ? `${CASH_SYMBOL}를` : '이 코인을'} 이만큼 ${then ? '가지고 있던' : '가진'} 다른 이용자는 많아야 ${n}명입니다.` : nobodyKo(s, then ? 'then' : 'now')}`,
    tips: {
      from: '거래소에서 바로 입금하세요. 그러면 거래가 입금과 이어지더라도, 그 입금이 누구 것인지는 거래소만 압니다.',
      wait: '입금하면 다른 사람들도 돈을 넣을 때까지 두었다가 거래하세요. 거래할 때마다가 아니라 입금할 때마다 한 번입니다.', round: '5, 10, 25, 50처럼 딱 떨어지는 수로 거래하세요.', small: '금액을 작게 하세요. 작을수록 그만큼 넣는 사람이 많아서 빨리 숨습니다.',
      other: '팔거나 보낼 때, 산 수량 그대로나 딱 절반은 피하세요.', once: '여러 번 나누지 말고 한 번에 입금하세요. 입금할 때마다 돈 조각이 하나씩 생기고, 거래 하나에 몇 조각을 썼는지는 남에게 보입니다.',
      vary: '금액을 가끔 바꾸세요. 같은 코인을 같은 금액으로 되풀이하면 같은 사람이라는 것이 드러납니다.',
      common: '다른 이용자들도 AnomaPay에 가지고 있는 코인을 고르세요.', back: '돈이 온 지갑으로는 되돌려 보내지 마세요.',
    },
    when: { in: '돈을 넣을 때', trade: '거래할 때', out: '돈을 보낼 때' },
    upTo: ({ hard, possible, all, uncounted }) => {
      const larger = uncounted ? '그보다 크면 누가 했는지 쉽게 알 수도 있습니다.' : all ? '' : '그보다 크면 누가 했는지 쉽게 알 수 있습니다.';
      if (hard) return [`지금 ${inCash(hard)}까지는 거래해도 누가 했는지 남이 알기 어렵습니다.`, [possible > hard ? `${inCash(possible)}까지는 몇 사람으로 좁힐 수 있습니다.` : '', larger].filter(Boolean).join(' ')];
      if (possible) return [`지금 ${inCash(possible)}까지는 거래해도 남이 몇 사람으로밖에 좁히지 못합니다.`, larger];
      return [uncounted ? '지금 거래하면 누가 했는지 남이 알아낼 수도 있습니다.' : '지금 거래하면 누가 했는지 남이 쉽게 알 수 있습니다.', ''];
    },
    asPut: (sum) => `${inCash(sum)}는 넣은 금액과 비슷해서, 그것만으로도 단서가 됩니다.`,
    from: '거래소에서 바로 온 돈이라면, 그 입금이 누구 것인지는 거래소만 압니다.',
    done: {
      trade: { easy: '마지막 거래는 누가 했는지 남이 쉽게 알 수 있습니다.', possible: '마지막 거래는 누가 했는지 남이 몇 사람으로 좁힐 수 있습니다.', hard: '마지막 거래는 시각과 금액만으로는 누가 했는지 알기 어렵습니다.', maybe: '마지막 거래는 누가 했는지 남이 알아낼 수도 있습니다.' },
      payment: { easy: '마지막 송금은 누가 했는지 남이 쉽게 알 수 있습니다.', possible: '마지막 송금은 누가 했는지 남이 몇 사람으로 좁힐 수 있습니다.', hard: '마지막 송금은 시각과 금액만으로는 누가 했는지 알기 어렵습니다.', maybe: '마지막 송금은 누가 했는지 남이 알아낼 수도 있습니다.' },
    },
    ask: { trade: '마지막 거래를 누가 했는지 남이 알 수 있을까요?', payment: '마지막 송금을 누가 했는지 남이 알 수 있을까요?' },
    level: { easy: '네, 쉽게 알 수 있습니다.', possible: '몇 사람으로 좁힐 수 있습니다.', hard: '시각과 금액만으로는 알기 어렵습니다.', maybe: '알아낼 수도 있습니다.' },
    head: { easy: '누군지 남이 쉽게 알 수 있습니다.', possible: '누군지 남이 몇 사람으로 좁힐 수 있습니다.', hard: '누군지 남이 알기 어렵습니다.', maybe: '누군지 남이 알아낼 수도 있습니다.' },
    still: { easy: '그래도 누군지 남이 쉽게 알 수 있습니다.', possible: '그래도 누군지 남이 몇 사람으로 좁힐 수 있습니다.', hard: '누군지 남이 알기 어렵습니다.', maybe: '그래도 누군지 남이 알아낼 수도 있습니다.' },
    clue: ({ earlier, later, tie }) => {
      const what = earlier.kind === 'in' ? '들어온 금액' : sideOf(earlier) === 'buy' ? '산 수량' : '판매 금액';
      const unit = what === '산 수량' ? '수량' : '금액';
      switch (tie.clue) {
        case 'most': return tie.able ? `이만큼 가진 다른 이용자는 많아야 ${tie.able}명` : '이만큼 가진 다른 이용자가 없음';
        case 'number': return tie.part === 'rest' ? `${earlier.kind === 'in' ? '들어온 금액에서' : '앞선 거래 뒤'} 남은 것 전부` : `${what}${{ 1: ' 그대로', 0.75: '의 4분의 3', 0.5: '의 딱 절반', 0.25: '의 4분의 1' }[tie.part!]}`;
        case 'size': return `${what}과 비슷한 ${unit}`;
        case 'pieces': return `돈 조각 ${tie.pieces}개를 한 번에 씀`;
        case 'habit': return `앞서 ${tie.times}번 거래한 것과 같은 코인, 같은 금액`;
        case 'coin': return '전에 거래한 것과 같은 코인';
        default: return `${{ in: '입금', trade: '다른 거래', out: '송금' }[earlier.kind]} ${gapKo(tie.minutes)} 뒤${tie.clue === 'alone' ? `, 그사이 이만큼 ${didKo(later)} 다른 사람 없음` : ''}`;
      }
    },
    why: (v, counted = false) => ko.eye.whys(v, counted).filter(Boolean).join(' '),
    whys: (v, counted = false) => {
      const way = unsureWay(v);
      const open = alsoOpen(v);
      const because = [counted ? ko.eye.since(v) : ko.eye.reason(v), open ? crowdKo(v, open) : '', mayBeMore(v) ? ko.eye.partly : '', v.level === 'hard' && v.habit ? `다만 ${ko.eye.habit(v.habit.tie.times!)}` : ''];
      return [because.filter(Boolean).join(' '), way ? ko.eye.inside[way] : ''];
    },
    habit: (times) => `같은 코인을 같은 금액으로 거래하는 것이 ${times + 1}번째라서, 같은 사람이라는 것은 누구나 알 수 있습니다.`,
    partly: '그 기간을 전부 셀 수는 없어서, 빠진 것이 있을 수 있습니다.',
    since: (v) => {
      const { asked, about, unsure, way: [first] } = v;
      const { earlier, tie } = first!;
      const [gap, only, traded] = [gapKo(tie.minutes), tie.clue === 'soon' ? '겨우 ' : '', earlier.kind === 'trade'];
      const side = sideOf(tradeIn(first!)) === 'buy' ? '구매' : '판매';
      const time = isElsewhere(v, first!) ? (traded ? `앞서 ${side}하고 ${gap} 뒤에 돈이 나갔습니다.` : `앞서 ${side}한 것은 돈이 들어가고 ${gap} 뒤였습니다.`)
        : earlier === asked ? ko.eye.paidOut(gap, unsure)
        : about !== 'now' ? `${traded ? '마지막 거래를 하고' : '돈이 들어가고'} ${only}${gap} 뒤였습니다.`
        : `${traded ? '마지막 거래를 한 지' : '돈이 들어간 지'} ${only}${gap} 됐습니다.`;
      return `${time}${tie.clue === 'crowd' ? ` ${ko.eye.anyOf(v)}` : ''}`;
    },
    anyOf: () => '그중 누구일 수도 있습니다.',
    paidOut: (gap, unsure) => `${gap} 뒤에${unsure.includes('out') ? '' : ' 어떤 주소로'} 돈이 나갔습니다.`,
    inside: {
      in: '다른 AnomaPay 계좌에서 온 돈이라면, 들어온 것이 남에게 보이지 않습니다.',
      out: '다른 AnomaPay 계좌로 보낸 돈이라면, 나간 것이 남에게 보이지 않습니다.',
      both: 'AnomaPay 계좌끼리 주고받은 돈이라면 남에게 보이지 않습니다.',
    },
    reason: (v) => {
      const { about, unsure, within, way: [first, ...rest] } = v;
      if (!first) return within ? '다른 AnomaPay 계좌에서 온 돈입니다. 그 계좌에 언제 들어갔는지는 여기서 알 수 없습니다.' : '들어온 돈을 본 적이 없어서 비교할 수 없습니다.';
      const { earlier, later, tie } = first;
      const then = about !== 'now';
      const gap = gapKo(tie.minutes);
      if (tie.clue === 'crowd') return `${crowdKo(v, first)} ${ko.eye.anyOf(v)}`;
      if (earlier.kind === 'trade' && later.kind === 'out' && about === 'trade') return tie.clue === 'number' || tie.clue === 'size' || tie.clue === 'most' ? `그 거래로 받은 돈이 그 뒤${unsure.includes('out') ? '에' : ' 어떤 주소로'} 나갔습니다.` : ko.eye.paidOut(gap, unsure);
      if (rest.length || earlier.kind !== 'in') {
        const before = `${tie.clue === 'habit' ? '그중 한 번은' : `그 ${earlier.kind === 'in' ? '입금은' : earlier.kind === 'out' ? '송금은' : sideOf(earlier) === 'buy' ? '구매는' : '판매는'}`} 누가 했는지 남이 ${rest.every((l) => l.tie.level === 'easy') ? '쉽게 알 수 있습니다' : v.uncounted && isElsewhere(v, v.uncounted) ? '알아낼 수도 있습니다' : '몇 사람으로 좁힐 수 있습니다'}.`;
        return tie.clue === 'most' ? `${ko.eye.able(later, tie.able!, then)} ${tie.able ? '' : `그래서 ${ko.eye.same(first)}은 누구나 알 수 있고, `}${before}` : `${ko.eye.clue(first)}입니다. ${before}`;
      }
      switch (tie.clue) {
        case 'most': return `${ko.eye.able(later, tie.able!, then)} ${later.paid?.symbol === CASH_SYMBOL ? '금액을 줄이면 더 잘 숨습니다.' : '기다려도 달라지지 않습니다.'}`;
        case 'number': return `${ko.eye.clue(first)}입니다. 그런 숫자는 아무리 오래 기다려도 다시 찾아낼 수 있습니다.`;
        case 'soon': return then ? `돈이 들어가고 겨우 ${gap} 뒤였습니다.` : `돈이 들어간 지 겨우 ${gap} 됐습니다.`;
        case 'alone': return then ? `돈이 들어가고 ${gap} 뒤였는데, 세어 보니 그사이 이만큼 ${didKo(later)} 다른 이용자가 없습니다.` : `돈이 들어간 지 ${gap} 됐고, 세어 보니 그 뒤로 이만큼 ${didKo(later)} 다른 이용자가 없습니다.`;
        case 'pieces': return `돈 조각 ${tie.pieces}개를 한 번에 ${then ? '썼습니다' : '씁니다'}. 몇 개인지는 남에게 보이고, 세 개부터는 드뭅니다.`;
        case 'few': return crowdKo(v, first);
        default: return `${ko.eye.clue(first)}이라서 단서가 됩니다.`;
      }
    },
    more: (n) => `다른 거래 ${n}건은 누가 했는지 남이 쉽게 알 수 있습니다.`,
    same: (l) => ({ sold: '산 사람과 판 사람이 같다는 것', traded: '두 거래를 같은 사람이 했다는 것', sent: '그 거래를 한 사람이 보냈다는 것' })[pairOf(l)],
    twin: (l) => {
      const clue = ko.eye.clue(l);
      return `${l.tie.clue === 'most' ? nobodyKo(l.later, 'so') : `${clue}${/전부$|그대로$/.test(clue) ? '라서' : '이라서'}`}, ${ko.eye.same(l)}은 누구나 알 수 있습니다.`;
    },
    short: (v) => {
      const { level, way, twin } = v;
      const twins = twin && level !== 'easy' ? ko.eye.twin(twin) : level === 'hard' && v.habit ? ko.eye.habit(v.habit.tie.times!) : '';
      const [first] = way;
      if (!first) return [twins, ''];
      const head = ko.eye.head[saidOf(v)];
      if (level === 'hard') return [head, twins ? `다만 ${twins}` : v.joined ? '' : crowdKo(v, first)];
      const few = tooFew(v);
      return [head, [ko.eye.provided(v), twins || (few ? crowdKo(v, few) : ko.eye.brief(first))].filter(Boolean).join(' ')];
    },
    provided: (f) => {
      const way = unsureWay(f);
      return way ? { in: '보통 주소에서 온 돈일 때만 그렇습니다.', out: '보통 주소로 보낸 돈일 때만 그렇습니다.', both: '보통 주소와 주고받은 돈일 때만 그렇습니다.' }[way] : '';
    },
    brief: (l) => {
      const { earlier, later, tie } = l;
      if (tie.clue === 'most') return ko.eye.able(later, tie.able!, false);
      if (earlier.kind !== 'in' || tie.clue === 'number' || tie.clue === 'size') return `${ko.eye.clue(l)}입니다.`;
      if (tie.clue === 'pieces') return `돈 조각 ${tie.pieces}개를 한 번에 씁니다. 그러는 사람은 드뭅니다.`;
      if (tie.clue === 'soon') return `돈이 들어간 지 ${gapKo(tie.minutes)}밖에 안 됐습니다.`;
      return `돈이 들어간 뒤로 이만큼 ${didKo(later)} 다른 이용자가 없습니다.`;
    },
    unreal: ({ since, joined } = {}) => (joined ? `진짜 돈이고, 그 뒤로 다른 ${FEW}명이 이만큼 넣었다면:` : `${since === undefined ? '' : `${gapKo(since)} 전에 넣은 `}진짜 돈이라면:`),
    supposed: (says, found) => `${ko.eye.unreal(found)} ${says}`,
  },
};

export const SHARED: Record<Lang, typeof en> = { en, ko };
