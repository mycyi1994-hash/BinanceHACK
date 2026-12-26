// The last word on an order from the chat that nothing can be done with any more, and why that is so.
import { isOnItsWay } from '../../../src/core/stages';
import { triedHere } from '../closing';
import type { OrderView } from '../live';
import type { Screen } from '../nav';
import { state, t } from '../state';
import { Trouble, explain, isTrouble } from '../trouble';
import type { Icon } from '../ui';
import { message, toChat } from './message';

/** None when trying again can help. */
export function over(e: unknown): Screen | undefined {
  const w = t().order;
  const say = (mark: Icon, head: string, sub = explain(e, state.lang)) => message({ head, sub, mark: [mark, 'calm'], ways: [toChat()] });
  if (isTrouble(e, 'orderGone')) return say('x', w.none, w.noneSub);
  if (isTrouble(e, 'orderClosed')) return say('x', w.none);
  if (isTrouble(e, 'orderTaken')) return say('check', w.taken);
  if (isTrouble(e, 'orderOld')) return say('wait', w.old, w.oldSub);
  if (isTrouble(e, 'refused')) return say('x', w.refused);
  if (isTrouble(e, 'signedOut')) return say('alert', t().crash);
  return undefined;
}

/** Why an order cannot be approved any more. Nothing if it still can: also by a page that has taken it and not handed it over. */
export function closedBy({ id, status }: OrderView): Trouble | undefined {
  if (status === 'pending' || (status === 'handed' && triedHere(id))) return undefined;
  return new Trouble({ code: isOnItsWay(status) ? 'orderTaken' : status === 'expired' ? 'orderOld' : 'orderClosed' });
}

/** A link that names no order that could be made out. */
export const gone: Screen = () => over(new Trouble({ code: 'orderGone' }))!();
