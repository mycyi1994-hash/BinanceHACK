// What the chat and the app say in the same words: how well somebody is hidden, and when a
// scheduled buy is due. The other texts of the chat stand in src/bot/texts.ts, which the phone never
// loads, and those of the app in miniapp/src/texts.ts. `ko` must have every text `en` has.
import { FORESEEN } from './company.js';
import { CASH_SYMBOL } from './config.js';
import { cash, pad } from './format.js';
import type { Level } from './hiding.js';
import type { Lang } from './lang.js';
import type { Later, PlanTime } from './schedule.js';
import { type Found, type Link, type Step, type Verdict, sideOf } from './trail.js';

/** How often others have put in or spent as much. */
export const timesEn = (n: number) => (n === 1 ? 'once' : n === 2 ? 'twice' : `${n} times`);
/** What a trade right now is taken to give: every answer about it says so. */
const givenNow = ({ asked }: Pick<Verdict, 'asked'>) => `${cash(asked.paid!.amount)} ${CASH_SYMBOL}`;
/** The time between two steps, in words. */
const gapEn = (minutes: number) => {
  const [n, unit] = minutes < 90 ? [Math.max(1, minutes), 'minute'] : minutes < 2880 ? [Math.round(minutes / 60), 'hour'] : [Math.round(minutes / 1440), 'day'];
  return `${n} ${unit}${n > 1 ? 's' : ''}`;
};
const gapKo = (minutes: number) => (minutes < 90 ? `${Math.max(1, minutes)}분` : minutes < 2880 ? `${Math.round(minutes / 60)}시간` : `${Math.round(minutes / 1440)}일`);
/** Both ends of a step that hangs together with an earlier one: money that was sent on, coins that were bought and sold, or just two trades. */
const pairOf = ({ earlier, later }: Link) => (later.kind === 'out' ? 'sent' : sideOf(earlier) === 'buy' && sideOf(later) === 'sell' ? 'sold' : 'traded');
/** Where an answer rests on money of which nobody knows what was at its other end: which way it went. */
const unsureWay = ({ unsure, level }: Found) => (level === 'hard' || !unsure.length ? undefined : unsure.length > 1 ? 'both' : unsure[0]);
/** Makes a sentence of what may begin with a small letter. */
export const cap = (s: string) => s.slice(0, 1).toUpperCase() + s.slice(1);
/** And the other way round, where a sentence goes on. */
export const uncap = (s: string) => s.slice(0, 1).toLowerCase() + s.slice(1);
export const DAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const DAYS_KO = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
export const ordinal = (n: number) => `${n}${n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th'}`;

const en = {
  /** On buttons. */
  b: { waitCrowd: 'Tell me when I am better hidden', keepSome: 'Sell nearly all instead', pass: (weeks: number) => (weeks === 1 ? 'Let a week pass' : `Let ${weeks} weeks pass`) },
  /** One's own limit that a buy would go over. */
  over: {
    trade: (limit: string, want: string) => `Your limit is ${limit} per buy, and this one is ${want}.`,
    day: (limit: string, spent: string, total: string) => `Your limit is ${limit} per day. You have spent ${spent} today, and this buy would make it ${total}.`,
  },
  /** What somebody wants to do later, in few words. */
  later: ({ side, amount, share }: Later) =>
    side === 'buy' ? `buy${amount === undefined ? '' : ` for ${cash(amount)} ${CASH_SYMBOL}`}` : `sell${share === undefined ? '' : ` ${share >= 100 ? 'all' : share === 50 ? 'half' : `${Number(share.toFixed(2))}%`} of it`}`,
  /** How long something takes that can only be guessed: `days` from now. */
  span: (days: number): string => (days < 0.25 ? 'a few hours' : days < 0.75 ? 'about half a day' : days < 1.5 ? 'about a day' : days < 13.5 ? `about ${Math.round(days)} days` : `about ${Math.round(days / 7)} weeks`),
  /** `days`: until enough others have shown that they have as much. */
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
      wait: 'Wait after each deposit. Once is enough, not before every trade.', round: 'Trade round amounts such as 5, 10, 25 or 50.', small: 'Keep amounts small. The smaller they are, the more others have as much, and the sooner you are hidden.',
      other: 'Do not sell or send exactly what you bought, or exactly half of it.', once: 'Put money in at once, not in many small parts. Each deposit stays a piece of its own, and everyone can see how many pieces a trade uses.',
      common: 'Choose coins that other users have in AnomaPay, too.', back: 'Never send money back to the wallet it came from.',
    },
    /** The answer in one sentence. */
    verdict: (v: Verdict): string =>
      v.about === 'now'
        ? `If you trade ${givenNow(v)} now, ${{ easy: 'a stranger could easily link it to you', possible: 'a stranger could narrow it down to a few people', hard: 'time and amount alone would hardly give you away' }[v.level]}.`
        : en.eye.done[v.about][v.level],
    /** The same of what is done already. */
    done: {
      trade: { easy: 'A stranger could easily link your last trade to you.', possible: 'A stranger could narrow your last trade down to a few people.', hard: 'Going by time and amount, your last trade is hard to link to you.' },
      payment: { easy: 'A stranger could easily link your last payment to your deposit.', possible: 'A stranger could narrow your last payment down to a few deposits.', hard: 'Going by time and amount, your last payment is hard to link to your deposit.' },
    } as Record<'trade' | 'payment', Record<Level, string>>,
    /** The same as a question and its answer, where there is room for both. */
    ask: (v: Verdict): string =>
      v.about === 'now' ? `If you traded ${givenNow(v)} now, could a stranger link it to you?` : v.about === 'trade' ? 'Could a stranger link your last trade to you?' : 'Could a stranger link your last payment to your deposit?',
    level: { easy: 'Yes, easily.', possible: 'They could narrow it down to a few people.', hard: 'Hardly, going by time and amount.' } as Record<Level, string>,
    /** The answer where nothing asks: with a step that stands right there. */
    head: { easy: 'Easy to link to you.', possible: 'It can be narrowed down to a few people.', hard: 'Hard to link to you.' } as Record<Level, string>,
    /** The same right below the covered name of the trader. */
    still: { easy: 'Still easy to link to you.', possible: 'Still, it can be narrowed down to a few people.', hard: 'Hard to link to you.' } as Record<Level, string>,
    /** What ties a step to an earlier one, short enough to stand in brackets behind it. */
    clue: ({ earlier, tie }: Link): string => {
      const what = earlier.kind === 'in' ? 'came in' : sideOf(earlier) === 'buy' ? 'you bought' : 'the sale brought';
      switch (tie.clue) {
        case 'most': return tie.able ? `at most ${tie.able} other${tie.able === 1 ? '' : 's'} there could have had this much` : 'nobody else there had this much';
        case 'number': return tie.part === 'rest' ? `all that was left ${earlier.kind === 'in' ? 'of what came in' : 'after an earlier trade'}` : `${{ 1: 'exactly as much as', 0.75: 'three quarters of what', 0.5: 'half of what', 0.25: 'a quarter of what' }[tie.part!]} ${what}`;
        case 'size': return `about as much as ${what}`;
        case 'pieces': return `paid with ${tie.pieces} pieces of money at once`;
        case 'coin': return 'the same coin as in an earlier trade';
        default: return `${gapEn(tie.minutes)} after ${{ in: 'the deposit', trade: 'another trade', out: 'a payment' }[earlier.kind]}${tie.clue === 'alone' ? ', and nobody else moved this much in between' : ''}`;
      }
    },
    /** `counted`: how many others there were stands right above it already. */
    why: (v: Verdict, counted = false): string => {
      const way = unsureWay(v);
      return (counted ? en.eye.since(v) : en.eye.reason(v)) + (way ? ` ${en.eye.inside[way]}` : '');
    },
    /** How long after the money went in it was, and what it means where enough others were there. */
    since: ({ about, way: [first] }: Verdict): string => {
      const [then, gap] = [about !== 'now', gapEn(first!.tie.minutes)];
      const only = first!.tie.clue === 'soon' ? 'only ' : '';
      return `${then ? `It came ${only}${gap} after the money went in.` : `The money went in ${only}${gap} ago.`}${first!.tie.clue === 'crowd' ? ` It could ${then ? 'have been' : 'be'} any of them.` : ''}`;
    },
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
      const others = then ? 'In between, other users put in or spent this much' : 'Since the money went in, other users have put in or spent this much';
      if (tie.clue === 'crowd') return `${others} ${timesEn(tie.others!)}. It could ${then ? 'have been' : 'be'} any of them.`;
      // Money that was paid out names an address, and leads back from there.
      if (earlier.kind === 'trade' && later.kind === 'out' && about === 'trade') return tie.clue === 'number' || tie.clue === 'size' || tie.clue === 'most' ? `What it brought was paid out${unsure.includes('out') ? '' : ' to an address'} afterwards.` : `${gap} later money was paid out${unsure.includes('out') ? '' : ' to an address'}.`;
      if (rest.length || earlier.kind !== 'in') {
        const before = `that ${earlier.kind === 'in' ? 'deposit' : earlier.kind === 'out' ? 'payment' : sideOf(earlier) === 'buy' ? 'purchase' : 'sale'} ${rest.every((l) => l.tie.level === 'easy') ? 'is easy to link to you' : 'can be narrowed down to a few people'}`;
        return tie.clue === 'most' ? `${en.eye.able(later, tie.able!, then)} ${tie.able ? cap(before) : `So everyone can tell that ${en.eye.same(first)}, and ${before}`}.` : `It ${then ? 'was' : 'would be'} ${en.eye.clue(first)}, and ${before}.`;
      }
      switch (tie.clue) {
        case 'most': return `${en.eye.able(later, tie.able!, then)} Waiting does not help against that${later.paid?.symbol === CASH_SYMBOL ? ', a smaller amount does' : ''}.`;
        case 'number': return `It ${then ? 'took' : 'would take'} ${en.eye.clue(first)}. A number like that can be found again, however long you wait.`;
        case 'soon': return then ? `It came only ${gap} after the money went in.` : `The money went in only ${gap} ago.`;
        case 'alone': return then ? `It came ${gap} after the money went in, and as far as I can count, no other user put in or spent this much in between.` : `The money went in ${gap} ago, and as far as I can count, no other user has put in or spent this much since.`;
        case 'pieces': return `It ${then ? 'was' : 'would be'} ${en.eye.clue(first)}. Everyone can see how many, and three or more are rare.`;
        case 'few': return tie.others === undefined ? `How many other users ${then ? 'had this much in between' : 'have shown since then that they have this much'} is not known right now.` : `${others} only ${timesEn(tie.others)}.`;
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
      const twins = twin && level !== 'easy' ? en.eye.twin(twin) : '';
      const [first] = way;
      if (!first) return [twins, ''];
      const head = en.eye.head[level];
      if (level === 'hard') return [head, twins ? `But ${uncap(twins)}` : ''];
      return [head, [en.eye.provided(v), twins || en.eye.brief(first)].filter(Boolean).join(' ')];
    },
    /** Behind an answer that only holds if there was an ordinary address at the other end of the money. */
    provided: (f: Found): string => {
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
      if (tie.clue === 'alone') return 'No other user has put in or spent this much since the money went in.';
      return tie.others === undefined ? 'Other users since then cannot be counted right now.' : `Since the money went in, other users have put in or spent this much only ${timesEn(tie.others)}.`;
    },
    /** In front of an answer about pretend money, which counts as put in so many minutes ago. */
    unreal: (minutes?: number): string => `If this were real money${minutes === undefined ? '' : `, put in ${gapEn(minutes)} ago`}:`,
    /** The same with a sentence that goes on behind it. */
    supposed: (says: string, minutes?: number): string => `${en.eye.unreal(minutes)} ${uncap(says)}`,
  },
};

/** Nobody else has that much there. */
const nobodyKo = ({ paid }: Step, end: 'now' | 'then' | 'so') =>
  paid?.symbol === CASH_SYMBOL
    ? `다른 이용자들이 AnomaPay에 넣어 둔 ${CASH_SYMBOL}를 다 합쳐도 이보다 ${{ now: '적습니다.', then: '적었습니다.', so: '적어서' }[end]}`
    : `이 코인을 이만큼 가진 다른 이용자가 AnomaPay에 ${{ now: '없습니다.', then: '없었습니다.', so: '없어서' }[end]}`;

const ko: typeof en = {
  b: { waitCrowd: '더 잘 숨을 때 알림 받기', keepSome: '거의 전부 팔기', pass: (weeks) => (weeks === 1 ? '일주일 뒤로 건너뛰기' : `${weeks}주 뒤로 건너뛰기`) },
  over: {
    trade: (limit, want) => `지금 한도는 한 번에 ${limit}인데, 이번 주문은 ${want}입니다.`,
    day: (limit, spent, total) => `지금 한도는 하루에 ${limit}입니다. 오늘 이미 ${spent}를 썼고, 이번 것까지 하면 ${total}가 됩니다.`,
  },
  later: ({ side, amount, share }) =>
    side === 'buy' ? `${amount === undefined ? '' : `${cash(amount)} ${CASH_SYMBOL}로 `}구매` : `${share === undefined ? '' : `${share >= 100 ? '전부' : share === 50 ? '절반' : `${Number(share.toFixed(2))}%`} `}판매`,
  span: (days) => (days < 0.25 ? '몇 시간' : days < 0.75 ? '12시간쯤' : days < 1.5 ? '하루쯤' : days < 13.5 ? `${Math.round(days)}일쯤` : `${Math.round(days / 7)}주쯤`),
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
      wait: '입금하면 좀 두었다가 거래하세요. 거래할 때마다가 아니라 입금할 때마다 한 번입니다.', round: '5, 10, 25, 50처럼 딱 떨어지는 수로 거래하세요.', small: '금액을 작게 하세요. 작을수록 그만큼 가진 사람이 많아서 빨리 숨습니다.',
      other: '팔거나 보낼 때, 산 수량 그대로나 딱 절반은 피하세요.', once: '여러 번 나누지 말고 한 번에 입금하세요. 입금할 때마다 돈 조각이 하나씩 생기고, 거래 하나에 몇 조각을 썼는지는 남에게 보입니다.',
      common: '다른 이용자들도 AnomaPay에 가지고 있는 코인을 고르세요.', back: '돈이 온 지갑으로는 되돌려 보내지 마세요.',
    },
    verdict: (v) =>
      v.about === 'now'
        ? `지금 ${givenNow(v)}를 ${{ easy: '거래하면 누가 했는지 남이 쉽게 알 수 있습니다', possible: '거래하면 누가 했는지 남이 몇 사람으로 좁힐 수 있습니다', hard: '거래해도 시각과 금액만으로는 누가 했는지 알기 어렵습니다' }[v.level]}.`
        : ko.eye.done[v.about][v.level],
    done: {
      trade: { easy: '마지막 거래는 누가 했는지 남이 쉽게 알 수 있습니다.', possible: '마지막 거래는 누가 했는지 남이 몇 사람으로 좁힐 수 있습니다.', hard: '마지막 거래는 시각과 금액만으로는 누가 했는지 알기 어렵습니다.' },
      payment: { easy: '마지막 송금은 누가 했는지 남이 쉽게 알 수 있습니다.', possible: '마지막 송금은 누가 했는지 남이 몇 사람으로 좁힐 수 있습니다.', hard: '마지막 송금은 시각과 금액만으로는 누가 했는지 알기 어렵습니다.' },
    },
    ask: (v) =>
      v.about === 'now' ? `지금 ${givenNow(v)}를 거래하면 누가 했는지 남이 알 수 있을까요?` : `마지막 ${v.about === 'trade' ? '거래를' : '송금을'} 누가 했는지 남이 알 수 있을까요?`,
    level: { easy: '네, 쉽게 알 수 있습니다.', possible: '몇 사람으로 좁힐 수 있습니다.', hard: '시각과 금액만으로는 알기 어렵습니다.' },
    head: { easy: '누군지 남이 쉽게 알 수 있습니다.', possible: '누군지 남이 몇 사람으로 좁힐 수 있습니다.', hard: '누군지 남이 알기 어렵습니다.' },
    still: { easy: '그래도 누군지 남이 쉽게 알 수 있습니다.', possible: '그래도 누군지 남이 몇 사람으로 좁힐 수 있습니다.', hard: '누군지 남이 알기 어렵습니다.' },
    clue: ({ earlier, tie }) => {
      const what = earlier.kind === 'in' ? '들어온 금액' : sideOf(earlier) === 'buy' ? '산 수량' : '판매 금액';
      const unit = what === '산 수량' ? '수량' : '금액';
      switch (tie.clue) {
        case 'most': return tie.able ? `이만큼 가진 다른 이용자는 많아야 ${tie.able}명` : '이만큼 가진 다른 이용자가 없음';
        case 'number': return tie.part === 'rest' ? `${earlier.kind === 'in' ? '들어온 금액에서' : '앞선 거래 뒤'} 남은 것 전부` : `${what}${{ 1: ' 그대로', 0.75: '의 4분의 3', 0.5: '의 딱 절반', 0.25: '의 4분의 1' }[tie.part!]}`;
        case 'size': return `${what}과 비슷한 ${unit}`;
        case 'pieces': return `돈 조각 ${tie.pieces}개를 한 번에 씀`;
        case 'coin': return '전에 거래한 것과 같은 코인';
        default: return `${{ in: '입금', trade: '다른 거래', out: '송금' }[earlier.kind]} ${gapKo(tie.minutes)} 뒤${tie.clue === 'alone' ? ', 그사이 이만큼 쓴 다른 사람 없음' : ''}`;
      }
    },
    why: (v, counted = false) => {
      const way = unsureWay(v);
      return (counted ? ko.eye.since(v) : ko.eye.reason(v)) + (way ? ` ${ko.eye.inside[way]}` : '');
    },
    since: ({ about, way: [first] }) => {
      const [then, gap] = [about !== 'now', gapKo(first!.tie.minutes)];
      const only = first!.tie.clue === 'soon' ? '겨우 ' : '';
      return `${then ? `돈이 들어가고 ${only}${gap} 뒤였습니다.` : `돈이 들어간 지 ${only}${gap} 됐습니다.`}${first!.tie.clue === 'crowd' ? ' 그중 누구일 수도 있습니다.' : ''}`;
    },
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
      const since = then ? '그사이' : '돈이 들어간 뒤로';
      if (tie.clue === 'crowd') return `${since} 다른 이용자가 이만큼 넣거나 쓴 일이 ${tie.others}번 있었습니다. 그중 누구일 수도 있습니다.`;
      if (earlier.kind === 'trade' && later.kind === 'out' && about === 'trade') return tie.clue === 'number' || tie.clue === 'size' || tie.clue === 'most' ? `그 거래로 받은 돈이 그 뒤${unsure.includes('out') ? '에' : ' 어떤 주소로'} 나갔습니다.` : `${gap} 뒤에${unsure.includes('out') ? '' : ' 어떤 주소로'} 돈이 나갔습니다.`;
      if (rest.length || earlier.kind !== 'in') {
        const before = `그 ${earlier.kind === 'in' ? '입금은' : earlier.kind === 'out' ? '송금은' : sideOf(earlier) === 'buy' ? '구매는' : '판매는'} 누가 했는지 남이 ${rest.every((l) => l.tie.level === 'easy') ? '쉽게 알 수 있습니다' : '몇 사람으로 좁힐 수 있습니다'}.`;
        return tie.clue === 'most' ? `${ko.eye.able(later, tie.able!, then)} ${tie.able ? '' : `그래서 ${ko.eye.same(first)}은 누구나 알 수 있고, `}${before}` : `${ko.eye.clue(first)}입니다. ${before}`;
      }
      switch (tie.clue) {
        case 'most': return `${ko.eye.able(later, tie.able!, then)} 기다려도 달라지지 않습니다.${later.paid?.symbol === CASH_SYMBOL ? ' 금액을 줄여야 합니다.' : ''}`;
        case 'number': return `${ko.eye.clue(first)}입니다. 그런 숫자는 아무리 오래 기다려도 다시 찾아낼 수 있습니다.`;
        case 'soon': return then ? `돈이 들어가고 겨우 ${gap} 뒤였습니다.` : `돈이 들어간 지 겨우 ${gap} 됐습니다.`;
        case 'alone': return then ? `돈이 들어가고 ${gap} 뒤였는데, 세어 보니 그사이 이만큼 넣거나 쓴 다른 이용자가 없습니다.` : `돈이 들어간 지 ${gap} 됐고, 세어 보니 그 뒤로 이만큼 넣거나 쓴 다른 이용자가 없습니다.`;
        case 'pieces': return `돈 조각 ${tie.pieces}개를 한 번에 ${then ? '썼습니다' : '씁니다'}. 몇 개인지는 남에게 보이고, 세 개부터는 드뭅니다.`;
        case 'few': return tie.others === undefined ? `${since} 이만큼 가진 다른 이용자가 얼마나 있었는지 지금은 알 수 없습니다.` : `${since} 다른 이용자가 이만큼 넣거나 쓴 일은 ${tie.others}번뿐입니다.`;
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
      const twins = twin && level !== 'easy' ? ko.eye.twin(twin) : '';
      const [first] = way;
      if (!first) return [twins, ''];
      const head = ko.eye.head[level];
      if (level === 'hard') return [head, twins ? `다만 ${twins}` : ''];
      return [head, [ko.eye.provided(v), twins || ko.eye.brief(first)].filter(Boolean).join(' ')];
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
      if (tie.clue === 'alone') return '돈이 들어간 뒤로 이만큼 넣거나 쓴 다른 이용자가 없습니다.';
      return tie.others === undefined ? '그 뒤로 다른 이용자가 얼마나 있었는지 지금은 알 수 없습니다.' : `돈이 들어간 뒤로 다른 이용자가 이만큼 넣거나 쓴 일은 ${tie.others}번뿐입니다.`;
    },
    unreal: (minutes) => `${minutes === undefined ? '' : `${gapKo(minutes)} 전에 넣은 `}진짜 돈이라면:`,
    supposed: (says, minutes) => `${ko.eye.unreal(minutes)} ${says}`,
  },
};

export const SHARED: Record<Lang, typeof en> = { en, ko };
