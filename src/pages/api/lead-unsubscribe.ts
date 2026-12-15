import type { APIRoute } from 'astro';
import { leadStore, type Lead } from '../../lib/lead-store';
import { SITE } from '../../site';

export const prerender = false;

/** GET /api/lead-unsubscribe?e=<email>&t=<token>: deletes the quote-reminder record, so no further email is sent. */
export const GET: APIRoute = async ({ url }) => {
    const email = (url.searchParams.get('e') ?? '').trim().toLowerCase();
    const token = url.searchParams.get('t') ?? '';
    const store = leadStore();
    const lead = email ? ((await store.get(email, { type: 'json' })) as Lead | null) : null;
    if (lead && token && lead.token === token) await store.delete(email);
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Voyelis</title></head><body style="font-family:Arial,Helvetica,sans-serif;max-width:520px;margin:60px auto;padding:0 20px;color:#1b2a3a;line-height:1.6"><h1 style="font-size:22px">Voyelis</h1><p>Your address has been removed. You will not receive any more emails from us.</p><p><a href="${SITE.url}">voyelis.com</a></p></body></html>`;
    return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
};
