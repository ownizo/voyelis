import type { APIRoute } from 'astro';
import { getStore } from '@netlify/blobs';
import { sendEmail, sendInternalEmail } from '../../lib/insurance/notify';
import { SITE } from '../../site';

export const prerender = false;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Email left after a quote, by someone who has not paid. Stored so it can be followed up.
 * No phone number. Voyelis does not handle the policy or the claim.
 * POST /api/lead  { email, path, residence, purpose, destinations, ages }
 */
export const POST: APIRoute = async ({ request }) => {
    let body: any;
    try {
        body = await request.json();
    } catch {
        return new Response('Invalid JSON', { status: 400 });
    }
    const email = String(body?.email ?? '').trim().toLowerCase();
    if (!EMAIL.test(email) || email.length > 120) return new Response('Invalid email', { status: 400 });

    const clip = (v: unknown, n: number) => String(v ?? '').slice(0, n);
    const path = clip(body?.path, 200);
    const residence = clip(body?.residence, 2).toUpperCase();
    const purpose = clip(body?.purpose, 40);
    const destinations = clip(body?.destinations, 40);
    const ages = clip(body?.ages, 40);
    const now = new Date().toISOString();
    const back = `${SITE.url}${path.startsWith('/') ? path : '/'}${destinations || ages ? `?${new URLSearchParams({ ...(destinations ? { destinations } : {}), ...(ages ? { ages } : {}), ...(residence ? { residence } : {}) }).toString()}` : ''}`;

    const store = getStore({ name: 'voyelis-leads', consistency: 'strong' });
    const previous = (await store.get(email, { type: 'json' })) as { createdAt?: string } | null;
    await store.setJSON(email, { email, path, residence, purpose, destinations, ages, updatedAt: now, createdAt: previous?.createdAt ?? now });

    const subject = 'Your Voyelis price';
    const html = `<p>You compared travel insurance on Voyelis and asked us to keep this page.</p><p><a href="${back}">Back to your comparison</a></p><p>The price on the page is the price you pay. Voyelis does not handle the policy or any claim. If you buy, payment and assistance are with the insurer, through HelloSafe.</p>`;
    await sendEmail(email, subject, html, SITE.email);
    await sendInternalEmail('Voyelis · quote not finished', [
        ['Email', email],
        ['Page', path || '—'],
        ['Residence', residence || '—'],
        ['Purpose', purpose || '—'],
        ['Destinations', destinations || '—'],
        ['Ages', ages || '—'],
        ['Link', back]
    ], email);

    return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
};
