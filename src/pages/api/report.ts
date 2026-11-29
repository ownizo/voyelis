import type { APIRoute } from 'astro';
import { env } from '../../lib/insurance/env';
import { listRecords, type StoredQuote } from '../../lib/insurance/store';

export const prerender = false;

/**
 * Monthly conversion report by page where the comparison started (guide, commercial page, compare page…).
 *   GET /api/report?month=2026-11   with header  Authorization: Bearer <REPORT_TOKEN>
 * Sources: quotes stored in Netlify Blobs (comparisons, results, clicks to HelloSafe) and HelloSafe sale webhooks
 * (confirmed / cancelled purchases and commission). A click to HelloSafe is NOT counted as a sale.
 * Organic clicks and impressions come from Google Search Console and are not part of this endpoint (see docs/analytics.md).
 */
type Row = { page: string; comparisons: number; withOffers: number; outboundClicks: number; salesConfirmed: number; salesCancelled: number; commission: Record<string, number> };

export const GET: APIRoute = async ({ request, url }) => {
    const token = env('REPORT_TOKEN');
    if (!token) return new Response('Report not configured (REPORT_TOKEN)', { status: 503 });
    if (request.headers.get('authorization') !== `Bearer ${token}`) return new Response('Unauthorized', { status: 401 });

    const month = url.searchParams.get('month') ?? new Date().toISOString().slice(0, 7);
    if (!/^\d{4}-\d{2}$/.test(month)) return new Response('month must be YYYY-MM', { status: 400 });
    const prefix = `VY-${month.slice(2, 4)}${month.slice(5, 7)}`; // references are VY-yymmdd-XXXX

    const rows = new Map<string, Row>();
    const row = (page: string) => {
        if (!rows.has(page)) rows.set(page, { page, comparisons: 0, withOffers: 0, outboundClicks: 0, salesConfirmed: 0, salesCancelled: 0, commission: {} });
        return rows.get(page)!;
    };

    try {
        for (const { value: q } of await listRecords<StoredQuote>('quotes', prefix)) {
            const r = row(q.request.source?.referrer ?? q.request.source?.page ?? '(unknown)');
            r.comparisons++;
            if (q.result.status === 'offers') r.withOffers++;
            r.outboundClicks += q.checkouts?.length ?? 0;
        }
        for (const { value: e } of await listRecords<any>('sales')) {
            const when = String(e?.data?.occurredAt ?? e?.createdAt ?? e?.receivedAt ?? '');
            if (!when.startsWith(month) || e?.liveMode === false) continue;
            const r = row(e?.attribution?.page ?? '(unattributed)');
            if (e.type === 'sale.confirmed') {
                r.salesConfirmed++;
                const c = e.data?.commission;
                if (c?.amount != null) r.commission[c.currency ?? '?'] = (r.commission[c.currency ?? '?'] ?? 0) + Number(c.amount);
            } else if (e.type === 'sale.cancelled') r.salesCancelled++;
        }
    } catch (err) {
        return new Response(`Storage unavailable: ${(err as Error).message}`, { status: 503 });
    }

    const list = [...rows.values()].sort((a, b) => b.comparisons - a.comparisons);
    const totals = list.reduce(
        (t, r) => ({ comparisons: t.comparisons + r.comparisons, withOffers: t.withOffers + r.withOffers, outboundClicks: t.outboundClicks + r.outboundClicks, salesConfirmed: t.salesConfirmed + r.salesConfirmed, salesCancelled: t.salesCancelled + r.salesCancelled }),
        { comparisons: 0, withOffers: 0, outboundClicks: 0, salesConfirmed: 0, salesCancelled: 0 }
    );
    return new Response(JSON.stringify({ month, totals, pages: list, notes: ['Sales and commission only from confirmed HelloSafe webhooks (live mode).', 'Search Console metrics are not included.'] }, null, 2), {
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
    });
};
