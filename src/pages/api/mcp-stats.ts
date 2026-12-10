import type { APIRoute } from 'astro';
import { readUsage } from '../../lib/mcp/usage';
import { summarize } from '../../lib/mcp/usage-aggregate';

export const prerender = false;

/**
 * Public, counts-only view of the MCP server funnel (no token needed): GET /api/mcp-stats?days=30 (1-90, UTC days).
 * assistants connecting → quote searches → comparisons/details → purchase links → buy clicks (travellers opening https://voyelis.com/go/… links).
 * No countries, no sales, no commissions, no references: those stay in /api/mcp-usage (REPORT_TOKEN) and the HelloSafe dashboard.
 * Our own health checks (assistant "selftest") are left out.
 */
export const GET: APIRoute = async ({ url }) => {
    const n = Math.min(Math.max(parseInt(url.searchParams.get('days') ?? '30', 10) || 30, 1), 90);
    const day = (t: number) => new Date(t).toISOString().slice(0, 10);
    const to = day(Date.now());
    const from = day(Date.now() - (n - 1) * 864e5);
    try {
        const { events, truncated } = await readUsage(from, to);
        const kept = events.filter((e) => e.c !== 'selftest');
        const s = summarize(kept);
        const daily: Record<string, { searches: number; purchase_links: number; buy_clicks: number }> = {};
        for (const e of kept) {
            const d = (daily[e.d] ??= { searches: 0, purchase_links: 0, buy_clicks: 0 });
            if (e.t === 'search_travel_insurance' && e.ok) d.searches++;
            else if (e.t === 'get_purchase_link' && e.ok) d.purchase_links++;
            else if (e.t === 'buy_click' && e.ok) d.buy_clicks++;
        }
        const total = (k: 'initialize' | 'searches' | 'comparisons' | 'offer_details' | 'purchase_links' | 'buy_clicks') => Object.values(s.funnel_by_client).reduce((a, f) => a + f[k], 0);
        const body = {
            period: { from, to, days: n, timezone: 'UTC' },
            funnel: {
                assistants_connected: total('initialize'),
                quote_searches: total('searches'),
                comparisons: total('comparisons'),
                offer_details: total('offer_details'),
                purchase_links: total('purchase_links'),
                buy_clicks: total('buy_clicks')
            },
            errors: s.errors,
            by_assistant: s.funnel_by_client,
            by_day: Object.fromEntries(Object.entries(daily).sort()),
            notes: ['buy_clicks = travellers who opened a buy link from an assistant answer (link previews and bots excluded).', 'Sales are attributed by HelloSafe through the clickRef mcp:<assistant>:<id>; see the HelloSafe dashboard or /api/mcp-usage.', ...(truncated ? ['Truncated at 50,000 events.'] : [])]
        };
        return new Response(JSON.stringify(body, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=600', 'X-Robots-Tag': 'noindex', 'Access-Control-Allow-Origin': '*' } });
    } catch (err) {
        return new Response(JSON.stringify({ error: 'Storage unavailable' }), { status: 503, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
    }
};
