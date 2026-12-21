import test from 'node:test';
import assert from 'node:assert/strict';
import { RUN, annual, cancellation, cards, flight } from '../src/lib/tool-logic.ts';
import { TOOLS } from '../src/i18n/tools.ts';

const F = { scope: 'yes', problem: 'delay', band: 'short', hours: '4', notice: '0', reroute: 'no', cause: 'airline' };
const head = (o: object) => flight({ ...F, ...o })[0];
const amount = (o: object) => head(o).vars?.amount;

test('flight compensation follows Regulation 261/2004', () => {
    assert.equal(amount({}), 250);
    assert.equal(amount({ band: 'mid' }), 400);
    assert.equal(amount({ band: 'long' }), 600);
    assert.equal(amount({ band: 'long', hours: '3.5' }), 300);
    assert.equal(amount({ hours: '3' }), 250);
    assert.equal(head({ hours: '2.9' }).msg, 'under3');
    assert.equal(head({ cause: 'extraordinary' }).msg, 'extraordinary');
    assert.equal(head({ scope: 'no' }).msg, 'outOfScope');
    assert.equal(head({ problem: 'cancel', notice: '14' }).msg, 'notice14');
    assert.equal(head({ problem: 'cancel', notice: '7', reroute: 'yes' }).msg, 'reroute7');
    assert.equal(amount({ problem: 'cancel', notice: '7' }), 250);
    assert.equal(head({ problem: 'cancel', cause: 'extraordinary' }).msg, 'extraordinary');
    assert.equal(amount({ problem: 'denied', cause: 'extraordinary', band: 'mid' }), 400);
});
test('annual break-even', () => {
    const r = annual({ trips: '3', single: '45', yearly: '120', longest: '21', limit: '31' });
    assert.deepEqual([r[0].msg, r[0].vars!.diff, r[2].vars!.count], ['annualWins', 15, 3]);
    assert.equal(annual({ trips: '2', single: '45', yearly: '120', longest: '40', limit: '31' })[0].msg, 'singleWins');
    assert.ok(annual({ trips: '2', single: '45', yearly: '120', longest: '40', limit: '31' }).some((b) => b.msg === 'tooLong'));
});
test('cancellation amount and shortfall', () => {
    const v = { people: '2', transport: '800', hotel: '700', other: '200', refund: '400', cap: '500' };
    const r = cancellation(v);
    assert.equal(r[0].vars!.net, 1300);
    assert.equal(r[1].vars!.each, 650);
    assert.equal(r.find((b) => b.msg === 'gap')!.vars!.gap, 300);
    assert.ok(cancellation({ ...v, cap: '700' }).some((b) => b.msg === 'enough'));
});
test('card check lists every gap', () => {
    const ok = { paid: 'yes', zone: 'eu', cardDays: '90', tripDays: '14', medical: '500000', cancel: '2000', cost: '1500', history: 'no', sport: 'no' };
    assert.equal(cards(ok)[0].msg, 'noGaps');
    const r = cards({ ...ok, paid: 'no', zone: 'us', tripDays: '100', cost: '2500', history: 'yes', sport: 'yes' });
    assert.equal(r[0].vars!.count, 6);
});
test('every message returned by the calculations has a text', () => {
    const src = Object.fromEntries(Object.entries(RUN).map(([k, f]) => [k, [...f.toString().matchAll(/msg: ['"](\w+)['"]/g)].map((m) => m[1])]));
    for (const [k, msgs] of Object.entries(src)) for (const m of msgs) assert.ok(TOOLS[k as 'flight'].messages![m], `${k}.${m}`);
    for (const m of ['notPaid', 'paidUnknown']) assert.ok(TOOLS.cards.messages![m]);
    for (const m of ['reroute7', 'reroute0']) assert.ok(TOOLS.flight.messages![m]);
});
