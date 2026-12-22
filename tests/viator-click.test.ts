import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { viatorClickData } from '../src/lib/viator-click.ts';

const here = 'https://voyelis.com/fr/activites?p=5383GOURMET';
test('a click through to Viator reports city, origin and product', () => {
    assert.deepEqual(viatorClickData('https://www.viator.com/tours/Lisbon/Food-Tour/d538-5383GOURMET?pid=P1&mcid=1', 'https://voyelis.com/fr/guides/x/', here), { destination: 'Lisbon', origin: '/fr/guides/x', product: '5383GOURMET' });
    assert.deepEqual(viatorClickData('https://www.viator.com/fr-FR/tours/Nusa-Penida/Day/d1-182013P1', '', here), { destination: 'Nusa Penida', origin: 'catalogue', product: '182013P1' });
});
test('other sites and the activities page itself count as the catalogue; odd links never fail', () => {
    assert.equal(viatorClickData('x', 'https://www.google.com/', here).origin, 'catalogue');
    assert.equal(viatorClickData('x', 'https://voyelis.com/fr/activites/', here).origin, 'catalogue');
    assert.deepEqual(viatorClickData('https://www.viator.com/', '', here), { destination: 'Not stated', origin: 'catalogue', product: '' });
});
test('the visit counter listens to the booking button', () => {
    assert.ok(readFileSync('src/components/VisitTracker.astro', 'utf8').includes(`a[data-experience-cta="viator-booking"]`));
    assert.ok(readFileSync('src/views/Experiences.astro', 'utf8').includes('data-experience-cta="viator-booking"'));
});
