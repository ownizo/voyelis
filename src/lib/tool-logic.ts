// Pure calculations behind the travel tools (src/views/Tool.astro). No premiums, no advice: only the visitor's own
// figures and public rules. Tested in tests/tool-logic.test.ts.
export type Block = { kind: 'h' | 'p' | 'ok' | 'warn'; msg: string; vars?: Record<string, number> };
export type Values = Record<string, string>;
const n = (v: Values, k: string) => Math.max(0, Number(v[k]) || 0);

/** Annual or single-trip cover: break-even in number of trips. */
export function annual(v: Values): Block[] {
    const single = n(v, 'single'), year = n(v, 'yearly'), trips = Math.floor(n(v, 'trips'));
    const out: Block[] = [];
    const total = single * trips;
    if (total > year) out.push({ kind: 'h', msg: 'annualWins', vars: { diff: total - year } });
    else if (total < year) out.push({ kind: 'h', msg: 'singleWins', vars: { diff: year - total } });
    else out.push({ kind: 'h', msg: 'equal' });
    out.push({ kind: 'p', msg: 'totals', vars: { total, year } });
    if (single > 0) out.push({ kind: 'p', msg: 'breakEven', vars: { count: Math.floor(year / single) + 1 } });
    if (n(v, 'longest') > n(v, 'limit')) out.push({ kind: 'warn', msg: 'tooLong', vars: { longest: n(v, 'longest'), limit: n(v, 'limit') } });
    out.push({ kind: 'p', msg: 'same' });
    return out;
}

/** Amount to insure for cancellation and shortfall against a policy limit per person. */
export function cancellation(v: Values): Block[] {
    const gross = n(v, 'transport') + n(v, 'hotel') + n(v, 'other');
    const people = Math.max(1, Math.floor(n(v, 'people')));
    const net = Math.max(0, gross - n(v, 'refund'));
    const out: Block[] = [{ kind: 'h', msg: 'insure', vars: { net } }, { kind: 'p', msg: 'perPerson', vars: { each: net / people } }];
    if (n(v, 'refund') > gross) out.push({ kind: 'warn', msg: 'refundHigh' });
    const cap = n(v, 'cap');
    if (cap > 0) {
        const gap = Math.max(0, net - cap * people);
        out.push(gap > 0 ? { kind: 'warn', msg: 'gap', vars: { gap } } : { kind: 'ok', msg: 'enough' });
    }
    out.push({ kind: 'p', msg: 'note' });
    return out;
}

/** Points where a bank card's insurance does not reach the trip described. */
export function cards(v: Values): Block[] {
    const warn: Block[] = [];
    if (v.paid !== 'yes') warn.push({ kind: 'warn', msg: v.paid === 'no' ? 'notPaid' : 'paidUnknown' });
    if (n(v, 'tripDays') > n(v, 'cardDays')) warn.push({ kind: 'warn', msg: 'days', vars: { trip: n(v, 'tripDays'), card: n(v, 'cardDays') } });
    const medical = n(v, 'medical');
    if (v.zone === 'us' && medical < 1_000_000) warn.push({ kind: 'warn', msg: 'medicalUs', vars: { medical } });
    else if (medical < 300_000) warn.push({ kind: 'warn', msg: 'medicalLow', vars: { medical } });
    const short = n(v, 'cost') - n(v, 'cancel');
    if (short > 0) warn.push({ kind: 'warn', msg: 'cancel', vars: { short } });
    if (v.history === 'yes') warn.push({ kind: 'warn', msg: 'history' });
    if (v.sport === 'yes') warn.push({ kind: 'warn', msg: 'sport' });
    return [warn.length ? { kind: 'h', msg: 'gaps', vars: { count: warn.length } } : { kind: 'h', msg: 'noGaps' }, ...warn, { kind: 'p', msg: 'note' }];
}

/**
 * Fixed compensation under Regulation (EC) No 261/2004 as it applies until 22 October 2027 (Articles 4, 5, 6, 7, 9).
 * band: short (≤1,500 km), mid (intra-EU >1,500 km, or other flights of 1,500–3,500 km), long (everything else).
 */
export function flight(v: Values): Block[] {
    const amount = { short: 250, mid: 400, long: 600 }[v.band] ?? 250;
    const care: Block = { kind: 'p', msg: 'care' };
    if (v.scope !== 'yes') return [{ kind: 'h', msg: 'outOfScope' }, { kind: 'p', msg: 'outOfScopeNote' }];
    if (v.problem === 'denied') return [{ kind: 'h', msg: 'amount', vars: { amount } }, { kind: 'p', msg: 'deniedNote' }, care, { kind: 'p', msg: 'claim' }];
    const hours = n(v, 'hours');
    if (v.problem === 'delay') {
        const refund: Block[] = hours >= 5 ? [{ kind: 'p', msg: 'refund5' }] : [];
        if (hours < 3) return [{ kind: 'h', msg: 'under3' }, care];
        if (v.cause === 'extraordinary') return [{ kind: 'h', msg: 'extraordinary' }, care, ...refund, { kind: 'p', msg: 'insurance' }];
        const half = v.band === 'long' && hours < 4;
        return [{ kind: 'h', msg: 'amount', vars: { amount: half ? 300 : amount } }, ...(half ? [{ kind: 'p', msg: 'half' } as Block] : []), care, ...refund, { kind: 'p', msg: 'claim' }];
    }
    const choice: Block = { kind: 'p', msg: 'choice' };
    if (v.notice === '14') return [{ kind: 'h', msg: 'notice14' }, choice];
    if (v.reroute === 'yes') return [{ kind: 'h', msg: v.notice === '7' ? 'reroute7' : 'reroute0' }, choice, care];
    if (v.cause === 'extraordinary') return [{ kind: 'h', msg: 'extraordinary' }, choice, care, { kind: 'p', msg: 'insurance' }];
    return [{ kind: 'h', msg: 'amount', vars: { amount } }, choice, { kind: 'p', msg: 'reduced' }, care, { kind: 'p', msg: 'claim' }];
}

export const RUN: Record<string, (v: Values) => Block[]> = { annual, cancellation, cards, flight };
