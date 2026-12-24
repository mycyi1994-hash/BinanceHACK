// What the chat and the app say in the same words: how well somebody is hidden, and when a
// scheduled buy is due. The other texts of the chat stand in src/bot/texts.ts, which the phone never
// loads, and those of the app in miniapp/src/texts.ts. `ko` must have every text `en` has.
import { type Level, stepsIn } from './hiding.js';
import type { Lang } from './lang.js';
import type { PlanTime } from './schedule.js';
import { type Found, type Link, type Verdict, sideOf } from './trail.js';

/** Hidden records of others, said in what people do. */
export const countOf = (records: number) => Math.max(1, stepsIn(records)).toLocaleString('en-US');
export const stepsEn = (records: number) => `about ${countOf(records) === '1' ? 'one deposit, payment or trade' : `${countOf(records)} deposits, payments and trades`}`;
/** The time between two steps, in words. */
const gapEn = (minutes: number) => {
  const [n, unit] = minutes < 90 ? [Math.max(1, minutes), 'minute'] : minutes < 2880 ? [Math.round(minutes / 60), 'hour'] : [Math.round(minutes / 1440), 'day'];
  return `${n} ${unit}${n > 1 ? 's' : ''}`;
};
const gapKo = (minutes: number) => (minutes < 90 ? `${Math.max(1, minutes)}분` : minutes < 2880 ? `${Math.round(minutes / 60)}시간` : `${Math.round(minutes / 1440)}일`);
/** Where an answer rests on money of which nobody knows what was at its other end: which way it went. */
const unsureWay = ({ unsure, level }: Found) => (level === 'hard' || !unsure.length ? undefined : unsure.length > 1 ? 'both' : unsure[0]);
/** Makes a sentence of what may begin with a small letter. */
export const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
export const pad = (n: number) => String(n).padStart(2, '0');
export const DAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const DAYS_KO = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
export const ordinal = (n: number) => `${n}${n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th'}`;

const en = {
  /** On buttons. */
  b: { waitCrowd: 'Tell me when I am better hidden', keepSome: 'Sell nearly all instead' },
  when: (p: PlanTime) => {
    const at = `${pad(p.hour)}:${pad(p.minute)}`;
    return p.every === 'day' ? `every day around ${at}` : p.every === 'week' ? `every ${DAYS_EN[p.weekday ?? 1]} around ${at}` : `every month on the ${ordinal(p.monthday ?? 1)} around ${at}`;
  },
  eye: {
    /** The answer in one sentence. */
    verdict: {
      trade: { easy: 'A stranger could easily link your last trade to you.', possible: 'With a lucky guess, a stranger could link your last trade to you.', hard: 'Going by time and amount, your last trade is hard to link to you.' },
      payment: { easy: 'A stranger could easily link your last payment to your deposit.', possible: 'With a lucky guess, a stranger could link your last payment to your deposit.', hard: 'Going by time and amount, your last payment is hard to link to your deposit.' },
      now: { easy: 'If you trade now, a stranger could easily link it to you.', possible: 'If you trade now, a stranger could link it to you with a lucky guess.', hard: 'If you trade now, time and amount alone hardly tell that it was you.' },
    } as Record<Verdict['about'], Record<Level, string>>,
    /** The same as a question and its answer, where there is room for both. */
    ask: {
      trade: 'Could a stranger link your last trade to you?',
      payment: 'Could a stranger link your last payment to your deposit?',
      now: 'If you traded right now, could a stranger link it to you?',
    } as Record<Verdict['about'], string>,
    level: { easy: 'Yes, easily.', possible: 'With a lucky guess.', hard: 'Hardly, going by time and amount.' } as Record<Level, string>,
    /** What ties a step to an earlier one, short enough to stand in brackets behind it. */
    clue: ({ earlier, tie }: Link): string => {
      const what = earlier.kind === 'in' ? 'came in' : sideOf(earlier) === 'buy' ? 'was bought' : 'the sale brought';
      switch (tie.clue) {
        case 'number': return tie.part === 'rest' ? `all that was left ${earlier.kind === 'in' ? 'of what came in' : 'after an earlier trade'}` : `${{ 1: 'exactly as much as', 0.75: 'three quarters of what', 0.5: 'half of what', 0.25: 'a quarter of what' }[tie.part!]} ${what}`;
        case 'size': return `about as much as ${what}`;
        case 'coin': return 'the same coin as in an earlier trade';
        default: return `${gapEn(tie.minutes)} after ${{ in: 'the deposit', trade: 'another trade', out: 'a payment' }[earlier.kind]}${tie.clue === 'alone' ? ', almost no other users in between' : ''}`;
      }
    },
    why: (v: Verdict): string => {
      const way = unsureWay(v);
      return en.eye.reason(v) + (way ? ` ${en.eye.inside[way]}` : '');
    },
    inside: {
      in: 'If your money came from another AnomaPay account, a stranger cannot see that it came in.',
      out: 'If the money went to another AnomaPay account, a stranger cannot see that it left.',
      both: 'If the money only went between AnomaPay accounts, a stranger cannot see that.',
    },
    reason: ({ about, unsure, within, way: [first, ...rest] }: Verdict): string => {
      if (!first) return within ? 'Your money came from another AnomaPay account. When it was put into that one cannot be seen from here.' : 'I have not seen money come in, so I cannot compare.';
      const { earlier, later, tie } = first;
      const then = about !== 'now';
      const gap = gapEn(tie.minutes);
      const others = then ? 'In between, other users made' : 'Since the money went in, other users have made';
      if (tie.clue === 'crowd') return `${others} ${stepsEn(tie.others!)}. Only those that could be mistaken for yours hide you.`;
      // Money that was paid out names an address, and leads back from there.
      if (earlier.kind === 'trade' && later.kind === 'out' && about === 'trade') return tie.clue === 'number' || tie.clue === 'size' ? `What it brought was paid out${unsure.includes('out') ? '' : ' to an address'} afterwards.` : `${gap} later money was paid out${unsure.includes('out') ? '' : ' to an address'}.`;
      if (rest.length || earlier.kind !== 'in') return `It ${then ? 'was' : 'would be'} ${en.eye.clue(first)}, and that ${earlier.kind === 'in' ? 'deposit' : earlier.kind === 'out' ? 'payment' : sideOf(earlier) === 'buy' ? 'purchase' : 'sale'} ${rest.every((l) => l.tie.level === 'easy') ? 'is easy to link to you' : 'could be linked to you with a lucky guess'}.`;
      switch (tie.clue) {
        case 'number': return `It ${then ? 'took' : 'would take'} ${en.eye.clue(first)}. A number like that can be found again, however long you wait.`;
        case 'soon': return then ? `It came only ${gap} after the money went in.` : `The money went in only ${gap} ago.`;
        case 'alone': return then ? `It came ${gap} after the money went in, and as far as I can count, almost nobody else used AnomaPay in between.` : `The money went in ${gap} ago, and as far as I can count, almost nobody else has used AnomaPay since.`;
        case 'few': return tie.others === undefined ? `How many other users ${then ? 'were active in between' : 'have been active since the money went in'} is not known right now.` : `${others} only ${stepsEn(tie.others)}. That is not many.`;
        default: return `It ${then ? 'was' : 'would be'} ${en.eye.clue(first)}, and that is a hint.`;
      }
    },
    more: (n: number): string => (n === 1 ? 'One other trade is easy to link to you.' : `${n} other trades are easy to link to you.`),
    /** Nothing leads to the person, but the same number stands in two records. */
    twin: (l: Link): string => `This is ${en.eye.clue(l)}, so a stranger can match the two records.`,
    /** A step before it is made, where there is room for two short lines: how well it would be hidden, and what speaks against that the most. */
    short: (v: Verdict): [head: string, why: string] => {
      const { level, way, twin } = v;
      const twins = twin && level !== 'easy' ? en.eye.twin(twin) : '';
      if (!way.length) return [twins, ''];
      const head = { easy: 'Easy to link to you.', possible: 'A lucky guess could link it to you.', hard: 'Hard to link to you.' }[level];
      return [head, [en.eye.provided(v), twins || (level === 'hard' ? '' : en.eye.brief(way[0]))].filter(Boolean).join(' ')];
    },
    /** Behind an answer that only holds if there was an ordinary address at the other end of the money. */
    provided: (f: Found): string => {
      const way = unsureWay(f);
      return way ? { in: 'That is if your money came from an ordinary address.', out: 'That is if the money went to an ordinary address.', both: 'That is if ordinary addresses were at the other end.' }[way] : '';
    },
    /** What ties a step to an earlier one, in a sentence of its own. */
    brief: (l: Link): string => {
      const { earlier, tie } = l;
      if (earlier.kind !== 'in' || tie.clue === 'number' || tie.clue === 'size') return `${cap(en.eye.clue(l))}.`;
      if (tie.clue === 'soon') return `The money went in only ${gapEn(tie.minutes)} ago.`;
      if (tie.clue === 'alone') return 'Almost nobody else has used AnomaPay since the money went in.';
      return tie.others === undefined ? 'How many other users were active since is not known right now.' : `Only about ${countOf(tie.others)} deposits, payments and trades by others since the money went in.`;
    },
    unreal: 'If this were real money:',
  },
};

const ko: typeof en = {
  b: { waitCrowd: '숨기 좋을 때 알려 주기', keepSome: '거의 전부만 팔기' },
  when: (p) => {
    const at = `${pad(p.hour)}:${pad(p.minute)}`;
    return p.every === 'day' ? `매일 ${at}쯤` : p.every === 'week' ? `매주 ${DAYS_KO[p.weekday ?? 1]} ${at}쯤` : `매달 ${p.monthday ?? 1}일 ${at}쯤`;
  },
  eye: {
    verdict: {
      trade: { easy: '마지막 거래는 누가 했는지 남이 쉽게 알 수 있습니다.', possible: '마지막 거래는 누가 했는지 남이 짐작으로 맞힐 수도 있습니다.', hard: '마지막 거래는 시각과 금액만으로는 누가 했는지 알기 어렵습니다.' },
      payment: { easy: '마지막 송금은 누가 했는지 남이 쉽게 알 수 있습니다.', possible: '마지막 송금은 누가 했는지 남이 짐작으로 맞힐 수도 있습니다.', hard: '마지막 송금은 시각과 금액만으로는 누가 했는지 알기 어렵습니다.' },
      now: { easy: '지금 거래하면 누가 했는지 남이 쉽게 알 수 있습니다.', possible: '지금 거래하면 누가 했는지 남이 짐작으로 맞힐 수도 있습니다.', hard: '지금 거래해도 시각과 금액만으로는 누가 했는지 알기 어렵습니다.' },
    },
    ask: {
      trade: '마지막 거래를 누가 했는지 남이 알 수 있을까요?',
      payment: '마지막 송금을 누가 했는지 남이 알 수 있을까요?',
      now: '지금 거래하면 누가 했는지 남이 알 수 있을까요?',
    },
    level: { easy: '네, 쉽게 알 수 있습니다.', possible: '짐작으로 맞힐 수도 있습니다.', hard: '시각과 금액만으로는 알기 어렵습니다.' },
    clue: ({ earlier, tie }) => {
      const what = earlier.kind === 'in' ? '들어온 금액' : sideOf(earlier) === 'buy' ? '산 수량' : '판 돈';
      const unit = what === '산 수량' ? '수량' : '금액';
      switch (tie.clue) {
        case 'number': return tie.part === 'rest' ? `${earlier.kind === 'in' ? '들어온 금액에서' : '앞선 거래 뒤'} 남은 것 전부` : `${what}${{ 1: `과 똑같은 ${unit}`, 0.75: '의 4분의 3', 0.5: '의 딱 절반', 0.25: '의 4분의 1' }[tie.part!]}`;
        case 'size': return `${what}과 비슷한 ${unit}`;
        case 'coin': return '전에 거래한 것과 같은 코인';
        default: return `${{ in: '입금', trade: '다른 거래', out: '송금' }[earlier.kind]} ${gapKo(tie.minutes)} 뒤${tie.clue === 'alone' ? ', 다른 이용자가 거의 없던 때' : ''}`;
      }
    },
    why: (v) => {
      const way = unsureWay(v);
      return ko.eye.reason(v) + (way ? ` ${ko.eye.inside[way]}` : '');
    },
    inside: {
      in: '다른 AnomaPay 계좌에서 온 돈이라면, 들어온 것이 남에게 보이지 않습니다.',
      out: '다른 AnomaPay 계좌로 보낸 돈이라면, 나간 것이 남에게 보이지 않습니다.',
      both: 'AnomaPay 계좌끼리 주고받은 돈이라면 남에게 보이지 않습니다.',
    },
    reason: ({ about, unsure, within, way: [first, ...rest] }) => {
      if (!first) return within ? '다른 AnomaPay 계좌에서 온 돈입니다. 그 계좌에 언제 들어갔는지는 여기서 알 수 없습니다.' : '들어온 돈을 본 적이 없어서 비교할 수 없습니다.';
      const { earlier, later, tie } = first;
      const then = about !== 'now';
      const gap = gapKo(tie.minutes);
      const since = then ? '그사이' : '돈이 들어간 뒤로';
      if (tie.clue === 'crowd') return `${since} 다른 이용자들의 입금, 송금, 거래가 ${countOf(tie.others!)}건쯤 있었습니다. 그중 비슷해 보이는 것만 숨는 데 도움이 됩니다.`;
      if (earlier.kind === 'trade' && later.kind === 'out' && about === 'trade') return tie.clue === 'number' || tie.clue === 'size' ? `그 거래로 받은 돈이 그 뒤${unsure.includes('out') ? '에' : ' 어떤 주소로'} 나갔습니다.` : `${gap} 뒤에${unsure.includes('out') ? '' : ' 어떤 주소로'} 돈이 나갔습니다.`;
      if (rest.length || earlier.kind !== 'in') return `${ko.eye.clue(first)}입니다. 그 ${earlier.kind === 'in' ? '입금은' : earlier.kind === 'out' ? '송금은' : sideOf(earlier) === 'buy' ? '구매는' : '판매는'} 누가 했는지 ${rest.every((l) => l.tie.level === 'easy') ? '쉽게 알 수 있습니다' : '짐작으로 맞힐 수도 있습니다'}.`;
      switch (tie.clue) {
        case 'number': return `${ko.eye.clue(first)}입니다. 그런 숫자는 아무리 오래 기다려도 다시 찾아낼 수 있습니다.`;
        case 'soon': return then ? `돈이 들어가고 겨우 ${gap} 뒤였습니다.` : `돈이 들어간 지 겨우 ${gap} 됐습니다.`;
        case 'alone': return then ? `돈이 들어가고 ${gap} 뒤였는데, 세어 보니 그사이 AnomaPay를 쓴 다른 이용자가 거의 없습니다.` : `돈이 들어간 지 ${gap} 됐고, 세어 보니 그 뒤로 AnomaPay를 쓴 다른 이용자가 거의 없습니다.`;
        case 'few': return tie.others === undefined ? `${since} 다른 이용자들이 얼마나 썼는지 지금은 알 수 없습니다.` : `${since} 다른 이용자들의 입금, 송금, 거래가 ${countOf(tie.others)}건쯤뿐이라 많지 않습니다.`;
        default: return `${ko.eye.clue(first)}이라서 단서가 됩니다.`;
      }
    },
    more: (n) => `다른 거래 ${n}건은 누가 했는지 쉽게 알 수 있습니다.`,
    twin: (l) => `${ko.eye.clue(l)}입니다. 그래서 남이 두 기록을 맞춰 볼 수 있습니다.`,
    short: (v) => {
      const { level, way, twin } = v;
      const twins = twin && level !== 'easy' ? ko.eye.twin(twin) : '';
      if (!way.length) return [twins, ''];
      const head = { easy: '누가 했는지 쉽게 알 수 있습니다.', possible: '누가 했는지 짐작으로 맞힐 수도 있습니다.', hard: '누가 했는지 알기 어렵습니다.' }[level];
      return [head, [ko.eye.provided(v), twins || (level === 'hard' ? '' : ko.eye.brief(way[0]))].filter(Boolean).join(' ')];
    },
    provided: (f) => {
      const way = unsureWay(f);
      return way ? { in: '보통 주소에서 온 돈이라면 그렇습니다.', out: '보통 주소로 보낸 돈이라면 그렇습니다.', both: '보통 주소와 주고받은 돈이라면 그렇습니다.' }[way] : '';
    },
    brief: (l) => {
      const { earlier, tie } = l;
      if (earlier.kind !== 'in' || tie.clue === 'number' || tie.clue === 'size') return `${ko.eye.clue(l)}입니다.`;
      if (tie.clue === 'soon') return `돈이 들어간 지 ${gapKo(tie.minutes)}밖에 안 됐습니다.`;
      if (tie.clue === 'alone') return '돈이 들어간 뒤로 다른 이용자가 거의 없습니다.';
      return tie.others === undefined ? '그 뒤로 다른 이용자들이 얼마나 썼는지 지금은 알 수 없습니다.' : `돈이 들어간 뒤로 다른 이용자들의 입금, 송금, 거래가 ${countOf(tie.others)}건쯤뿐입니다.`;
    },
    unreal: '진짜 돈이라면:',
  },
};

export const SHARED: Record<Lang, typeof en> = { en, ko };
