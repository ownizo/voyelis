// Pure aggregation of MCP usage events (no imports, tested with `npm test`).

/** One tool call. No IP, no user agent, no conversation, no names: only these fields are ever stored. */
export interface UsageEvent {
    /** UTC day, YYYY-MM-DD */
    d: string;
    /** MCP tool name, "initialize" when an assistant connects, or "buy_click" when a traveller opens a tracked buy link (/go/…) */
    t: string;
    /** assistant, see clients.ts */
    c: string;
    /** residence country (ISO alpha-2), when the call has one */
    r?: string;
    /** destination countries (ISO alpha-2) */
    to?: string[];
    /** language of the request (quotes/guides) */
    l?: string;
    /** false when the tool returned an error */
    ok: boolean;
    /** clickRef of the purchase link created by get_purchase_link (random id, links the click to a HelloSafe sale) */
    ref?: string;
    /**
     * Short reason on failed events only. Fixed set (see sanitizeReason):
     * input_invalid, input_invalid:<field>, quote_timeout, quote_http_<status or code>,
     * quote_not_configured, not_found, internal.
     * Absent on successful calls and on events recorded before this field existed.
     * Never free text, never personal data, never raw error details.
     */
    e?: string;
}

/** Used in the report when a failed event has no `e` (recorded before reason codes existed). */
export const LEGACY_ERROR_REASON = 'unknown_legacy';

const FIELD_TOKEN = '[a-z][a-z0-9_]{0,40}';
const HTTP_TOKEN = '[A-Za-z0-9_]{1,40}';
const REASON_RE = new RegExp(`^(input_invalid(?::${FIELD_TOKEN})?|quote_timeout|quote_http_${HTTP_TOKEN}|quote_not_configured|not_found|internal|${LEGACY_ERROR_REASON})$`);

/** Accepts only the fixed reason codes (and input_invalid:<our field name> / quote_http_<token>). Drops anything else. */
export function sanitizeReason(raw: unknown): string | undefined {
    if (typeof raw !== 'string') return undefined;
    return REASON_RE.test(raw) ? raw : undefined;
}

/** Map an Atlas HTTP status / API code to a safe reason. Named codes that are not short tokens are dropped; status is used instead. */
export function quoteHttpReason(status: number, code?: string): string {
    // Only a short identifier already in the code (RATE_LIMITED, NON_JSON_RESPONSE). Never a smashed sentence or message.
    const raw = typeof code === 'string' ? code.trim() : '';
    const token = /^[A-Za-z][A-Za-z0-9_]{0,39}$/.test(raw) ? raw : '';
    if (token && !/^HTTP_\d{3}$/i.test(token)) return `quote_http_${token}`;
    if (Number.isInteger(status) && status >= 100 && status <= 599) return `quote_http_${status}`;
    return 'internal';
}

/** Reason shown in the aggregate for a failed event. Old events without `e` become unknown_legacy. */
export function eventErrorReason(e: Pick<UsageEvent, 'ok' | 'e'>): string | undefined {
    if (e.ok) return undefined;
    return sanitizeReason(e.e) ?? LEGACY_ERROR_REASON;
}

const inc = (m: Record<string, number>, k: string | undefined, by = 1) => {
    if (k) m[k] = (m[k] ?? 0) + by;
};
const sorted = (m: Record<string, number>, top = 50): Record<string, number> => {
    const e = Object.entries(m).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    const out = Object.fromEntries(e.slice(0, top));
    const rest = e.slice(top).reduce((n, [, v]) => n + v, 0);
    if (rest) out['(other)'] = rest;
    return out;
};

export interface UsageSummary {
    total_events: number;
    tool_calls: number;
    /** travellers who clicked a tracked buy link (https://voyelis.com/go/…) from an assistant answer */
    buy_clicks: number;
    initializations: number;
    errors: number;
    by_tool: Record<string, number>;
    by_client: Record<string, number>;
    by_day: Record<string, number>;
    by_language: Record<string, number>;
    by_residence: Record<string, number>;
    by_destination: Record<string, number>;
    /** per assistant: searches → details → purchase links, plus connections */
    funnel_by_client: Record<string, { initialize: number; searches: number; comparisons: number; offer_details: number; purchase_links: number; buy_clicks: number; errors: number }>;
    /** failed events only; old events with no reason are counted as unknown_legacy */
    errors_by_reason: Record<string, number>;
    errors_by_tool: Record<string, number>;
    errors_by_client: Record<string, number>;
}

export function summarize(events: UsageEvent[]): UsageSummary {
    const s: UsageSummary = { total_events: events.length, tool_calls: 0, buy_clicks: 0, initializations: 0, errors: 0, by_tool: {}, by_client: {}, by_day: {}, by_language: {}, by_residence: {}, by_destination: {}, funnel_by_client: {}, errors_by_reason: {}, errors_by_tool: {}, errors_by_client: {} };
    const by: Record<string, Record<string, number>> = { by_tool: s.by_tool, by_client: s.by_client, by_day: s.by_day, by_language: s.by_language, by_residence: s.by_residence, by_destination: s.by_destination };
    for (const e of events) {
        const f = (s.funnel_by_client[e.c] ??= { initialize: 0, searches: 0, comparisons: 0, offer_details: 0, purchase_links: 0, buy_clicks: 0, errors: 0 });
        if (e.t === 'initialize') {
            s.initializations++;
            f.initialize++;
        } else if (e.t === 'buy_click') {
            if (e.ok) {
                s.buy_clicks++;
                f.buy_clicks++;
            }
        } else {
            s.tool_calls++;
            if (e.t === 'search_travel_insurance') f.searches++;
            else if (e.t === 'get_offer_details') f.offer_details++;
            else if (e.t === 'compare_travel_insurance_offers') f.comparisons++;
            else if (e.t === 'get_purchase_link') f.purchase_links++;
        }
        if (!e.ok) {
            s.errors++;
            f.errors++;
            inc(s.errors_by_reason, eventErrorReason(e));
            inc(s.errors_by_tool, e.t);
            inc(s.errors_by_client, e.c);
        }
        inc(by.by_tool, e.t);
        inc(by.by_client, e.c);
        inc(by.by_day, e.d);
        inc(by.by_language, e.l);
        inc(by.by_residence, e.r);
        for (const d of e.to ?? []) inc(by.by_destination, d);
    }
    s.by_tool = sorted(s.by_tool);
    s.by_client = sorted(s.by_client);
    s.by_day = Object.fromEntries(Object.entries(s.by_day).sort());
    s.by_language = sorted(s.by_language);
    s.by_residence = sorted(s.by_residence, 30);
    s.by_destination = sorted(s.by_destination, 30);
    s.errors_by_reason = sorted(s.errors_by_reason);
    s.errors_by_tool = sorted(s.errors_by_tool);
    s.errors_by_client = sorted(s.errors_by_client);
    return s;
}

/** Sales webhook events (stored by /api/webhooks/hellosafe) → confirmed sales and commission per source/assistant, from data.clickRef. */
export function salesBySource(
    sales: any[],
    parse: (ref: unknown) => { source: string; client: string } | undefined,
    inRange: (e: any) => boolean
): Record<string, { confirmed: number; cancelled: number; commission: Record<string, number> }> {
    const out: Record<string, { confirmed: number; cancelled: number; commission: Record<string, number> }> = {};
    for (const e of sales) {
        if (e?.liveMode === false || e?.livemode === false || !inRange(e)) continue;
        const p = parse(e?.data?.clickRef);
        const key = p ? `${p.source}:${p.client}` : 'other (widget and other channels)';
        const o = (out[key] ??= { confirmed: 0, cancelled: 0, commission: {} });
        if (e.type === 'sale.confirmed') {
            o.confirmed++;
            const c = e.data?.commission;
            if (c?.amount != null) o.commission[c.currency ?? '?'] = Math.round(((o.commission[c.currency ?? '?'] ?? 0) + Number(c.amount)) * 100) / 100;
        } else if (e.type === 'sale.cancelled') o.cancelled++;
    }
    return out;
}
