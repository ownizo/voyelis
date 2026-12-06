import type { APIRoute } from 'astro';
import { env } from '../../lib/insurance/env';
import { listSales } from '../../lib/insurance/store';
import { parseClickRef } from '../../lib/mcp/clients';
import { salesBySource } from '../../lib/mcp/usage-aggregate';

export const prerender = false;

/**
 * Monthly sales report from HelloSafe sale webhooks (confirmed / cancelled purchases and commission).
 *   GET /api/report?month=2026-11   with header  Authorization: Bearer <REPORT_TOKEN>
 * Comparisons and clicks inside the embedded widget are browser events (see docs/analytics.md), not part of this endpoint.
 */
export const GET: APIRoute = async ({ request, url }) => {
    const token = env('REPORT_TOKEN');
    if (!token) return new Response('Report not configured (REPORT_TOKEN)', { status: 503 });
    if (request.headers.get('authorization') !== `Bearer ${token}`) return new Response('Unauthorized', { status: 401 });

    const month = url.searchParams.get('month') ?? new Date().toISOString().slice(0, 7);
    if (!/^\d{4}-\d{2}$/.test(month)) return new Response('month must be YYYY-MM', { status: 400 });

    const totals = { salesConfirmed: 0, salesCancelled: 0, commission: {} as Record<string, number> };
    const bySource: Record<string, { confirmed: number; cancelled: number; commission: Record<string, number> }> = {};
    try {
        const allSales = await listSales<any>();
        // Same sales split by origin: clickRef "mcp:<assistant>:…" = AI assistant via the MCP server, everything else = widget and other channels.
        Object.assign(bySource, salesBySource(allSales, parseClickRef, (e) => String(e?.data?.occurredAt ?? e?.createdAt ?? e?.receivedAt ?? '').startsWith(month)));
        for (const e of allSales) {
            const when = String(e?.data?.occurredAt ?? e?.createdAt ?? e?.receivedAt ?? '');
            if (!when.startsWith(month) || e?.liveMode === false) continue;
            if (e.type === 'sale.confirmed') {
                totals.salesConfirmed++;
                const c = e.data?.commission;
                if (c?.amount != null) totals.commission[c.currency ?? '?'] = (totals.commission[c.currency ?? '?'] ?? 0) + Number(c.amount);
            } else if (e.type === 'sale.cancelled') totals.salesCancelled++;
        }
    } catch (err) {
        return new Response(`Storage unavailable: ${(err as Error).message}`, { status: 503 });
    }

    return new Response(JSON.stringify({ month, totals, by_source: bySource, notes: ['Sales and commission only from confirmed HelloSafe webhooks (live mode).'] }, null, 2), {
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
    });
};
