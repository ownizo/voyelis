import type { APIRoute } from 'astro';
import { sendEmail, sendInternalEmail } from '../../lib/insurance/notify';
import { SITE } from '../../site';
import { firstEmail, leadLocale, unsubscribeUrl } from '../../lib/lead-emails';
import { leadStore, newToken, type Lead } from '../../lib/lead-store';

export const prerender = false;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });

/**
 * Email left after a quote, by someone who has not paid.
 * POST /api/lead  { email, locale, path, residence, purpose, destinations, ages }
 *   → stores the lead and sends email 1 (comparison link + promo code). Email 2, a single reminder 24 hours later,
 *     is sent by netlify/functions/lead-reminders.mts. Nothing else is ever sent.
 * POST /api/lead  { email, bought: true }
 *   → a purchase was seen in the same browser: the reminder is skipped.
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
    const store = leadStore();
    const previous = (await store.get(email, { type: 'json' })) as Lead | null;
    const now = new Date().toISOString();

    if (body?.bought === true) {
        if (previous) await store.setJSON(email, { ...previous, boughtAt: now, updatedAt: now });
        return json({ ok: true });
    }

    const clip = (v: unknown, n: number) => String(v ?? '').slice(0, n);
    const isIsoDate = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));
    const locale = leadLocale(body?.locale);
    const rawPath = clip(body?.path, 200).split(/[?#]/)[0] ?? '/';
    const path = /^\/[A-Za-z0-9/_-]*$/.test(rawPath) && !rawPath.startsWith('//') ? rawPath : '/';
    const residence = clip(body?.residence, 2).toUpperCase().replace(/[^A-Z]/g, '');
    const purpose = clip(body?.purpose, 40).replace(/[^a-z-]/gi, '');
    const destinations = clip(body?.destinations, 40).toUpperCase().replace(/[^A-Z,]/g, '');
    const ages = clip(body?.ages, 40).replace(/[^0-9,]/g, '');
    const start = clip(body?.start, 10);
    const end = clip(body?.end, 10);
    const query = new URLSearchParams({
        ...(destinations ? { destinations } : {}),
        ...(ages ? { ages } : {}),
        ...(residence.length === 2 ? { residence } : {}),
        ...(purpose && purpose !== 'leisure' ? { purpose } : {}),
        ...(isIsoDate(start) ? { start } : {}),
        ...(isIsoDate(end) ? { end } : {})
    }).toString();
    const back = `${SITE.url}${path}${query ? `?${query}` : ''}`;

    // The same address left again: keep its history, so no second reminder is ever sent to it.
    const lead: Lead = {
        email,
        locale,
        path,
        residence,
        purpose,
        destinations,
        ages,
        back,
        token: previous?.token ?? newToken(),
        createdAt: previous?.createdAt ?? now,
        updatedAt: now,
        ...(previous?.reminderSentAt ? { reminderSentAt: previous.reminderSentAt } : {}),
        ...(previous?.boughtAt ? { boughtAt: previous.boughtAt } : {})
    };
    await store.setJSON(email, lead);

    if (!previous) {
        const { subject, html } = firstEmail(locale, back, unsubscribeUrl(email, lead.token));
        await sendEmail(email, subject, html, SITE.email);
    }
    await sendInternalEmail('Voyelis · quote not finished', [
        ['Email', email],
        ['Language', locale],
        ['Page', path || '—'],
        ['Residence', residence || '—'],
        ['Purpose', purpose || '—'],
        ['Destinations', destinations || '—'],
        ['Ages', ages || '—'],
        ['Email 1 sent', previous ? 'no (address already on file)' : 'yes'],
        ['Link', back]
    ], email);

    return json({ ok: true });
};
