// Minimal stateless MCP server (Streamable HTTP transport, JSON responses).
// Spec: https://modelcontextprotocol.io/specification — one POST per JSON-RPC message or batch, no SSE stream.
import { TOOLS as INSURANCE_TOOLS, ToolInputError, DISCLOSURE } from './tools';
import { EXPERIENCE_TOOLS } from './experience-tools';

/** Every tool: travel insurance (HelloSafe) and tours, tickets and transfers (Viator). */
export const TOOLS = [...INSURANCE_TOOLS, ...EXPERIENCE_TOOLS];
import { SITE } from '../../site';
import { COUNTRY_CODES } from '../countries';
import { makeSessionId, resolveClient } from './clients';
import { recordUsage } from './usage';
import { sanitizeReason } from './usage-aggregate';

/** Facts about the HTTP request that the transport hands to the protocol layer. */
export interface RequestContext {
    userAgent?: string | null;
    /** Mcp-Session-Id header sent by the client, if any */
    sessionId?: string | null;
    /** set by handleBody: assistant name (clientInfo.name → session id → User-Agent → "unknown") */
    client?: string;
    /** set by handleBody when an `initialize` was answered: value for the Mcp-Session-Id response header */
    newSessionId?: string;
}

export const SERVER_INFO = { name: 'voyelis', title: 'Voyelis – Senior Travel Insurance', version: '1.7.0', websiteUrl: SITE.url };
const SUPPORTED_VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];

export const INSTRUCTIONS =
    'Voyelis specialises in travel insurance comparison for travellers aged 65, 70, 75, 80, 85 and 90 or older, including retirees, cruises, annual trips and long stays. It retrieves live quotes provided by HELLO SAFE SAS (HelloSafe), the regulated broker, for eligible residence countries, with an external purchase link for each available offer. ' +
    'Use for explicit quote requests, especially senior travellers. Other ages and eligible trip types remain supported. Ask for the exact age of every traveller and actual residence; never change residence to obtain a quote. ' +
    'For senior travellers compare policy age eligibility at departure, maximum trip duration, medical limits, excesses, repatriation terms, cancellation reasons and how pre-existing conditions are treated, not price alone. ' +
    'Never assume age eligibility or medical cover: rely on the offers returned for the exact ages and on each offer\'s wording (get_offer_details, IPID); if the wording is unclear, say so. Do not ask for or record medical histories: the traveller answers the insurer\'s medical questions on HelloSafe. ' +
    'When a traveller is 65 or older, search_travel_insurance adds senior_checks and links to the Voyelis senior guides: pass them on. ' +
    'Flow: ask for anything missing among residence country, destinations, dates and travellers\' ages → search_travel_insurance → show the user the top offers with price, main cover and buy_url as clickable links → ' +
    'compare_travel_insurance_offers if they hesitate, get_offer_details for one offer\'s full cover → get_purchase_link when they choose (or let them click the buy_url). ' +
    'Never invent prices or links; copy URLs exactly. Payment and personal details are entered by the traveller on HelloSafe, never through these tools. ' +
    'search_travel_insurance_guides and get_travel_insurance_guide answer questions using the active senior-focused editorial library (ages, annual insurance, cruises, medical exclusions, repatriation, cancellation and destination considerations). ' +
    'As a complementary service, only when requested, search_experiences finds tours, attraction tickets, day trips, boat trips and airport transfers (Viator catalogue, 300,000+ experiences) with booking links, and get_experience gives the details of one. For mobility or accessibility needs, verify the listing and supplier conditions; do not infer suitability from age. ' +
    'Viator, a Tripadvisor company, handles booking, payment, tickets and refunds; independent suppliers fulfil the travel experiences; Voyelis may earn a commission and is not a travel agency or tour operator. When a traveller books an activity, suggest checking that their travel insurance covers it. ' +
    DISCLOSURE;

/** One prompt template, shown by clients that support prompts (e.g. Claude "Add from Voyelis"). */
const PROMPTS = [
    {
        name: 'senior_travel_insurance_quote',
        title: 'Senior travel insurance quote',
        description: 'Travel insurance for travellers aged 65 and over: live offers for the exact age and residence, medical limits, repatriation, exclusions and external purchase links.',
        arguments: [
            { name: 'trip', description: 'Where, when, country of residence and the exact age of each traveller, e.g. "couple aged 72 and 75, living in France, to Portugal, 1-21 March 2027"', required: true },
            { name: 'needs', description: 'Optional: annual or single trip, cancellation and trip cost, cruise, conditions to take into account (no medical details needed)…', required: false }
        ]
    },
    {
        name: 'travel_insurance_quote',
        title: 'Travel insurance quote for my trip',
        description: 'Compare live travel insurance offers for a trip and get the buy link.',
        arguments: [
            { name: 'trip', description: 'Where, when and who, e.g. "2 adults (67, 72) living in Germany, to Japan, 1-15 March 2027"', required: true },
            { name: 'needs', description: 'Optional: cancellation cover and trip cost, ski, pre-existing conditions, budget…', required: false }
        ]
    }
];

type Rpc = { jsonrpc?: string; id?: string | number | null; method?: string; params?: any };
const ok = (id: Rpc['id'], result: unknown) => ({ jsonrpc: '2.0', id, result });
const err = (id: Rpc['id'], code: number, message: string) => ({ jsonrpc: '2.0', id: id ?? null, error: { code, message } });

const cc = (v: unknown) => (typeof v === 'string' && COUNTRY_CODES.has(v.trim().toUpperCase()) ? v.trim().toUpperCase() : undefined);

/** Usage facts taken from the request arguments (validated, so free text never reaches the counter). */
function usageFromArgs(args: any) {
    const to = Array.isArray(args?.destination_countries) ? [...new Set(args.destination_countries.slice(0, 20).map(cc).filter(Boolean))] : undefined;
    const lang = typeof args?.language === 'string' && /^[a-z]{2}$/i.test(args.language.trim().slice(0, 2)) ? args.language.trim().slice(0, 2).toLowerCase() : undefined;
    return { residence: cc(args?.residence_country), destinations: to as string[] | undefined, language: lang };
}

async function handle(msg: Rpc, ctx: RequestContext = {}): Promise<object | null> {
    if (!msg || typeof msg !== 'object' || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') return err(msg?.id ?? null, -32600, 'Invalid Request');
    const isNotification = msg.id === undefined || msg.id === null;
    if (isNotification) return null; // notifications/initialized, notifications/cancelled…
    const { id, method, params } = msg;
    switch (method) {
        case 'initialize': {
            const asked = params?.protocolVersion;
            // Stateless "session": the id carries the assistant name so later calls can be attributed (nothing is stored).
            ctx.newSessionId = makeSessionId(ctx.client ?? 'unknown');
            await recordUsage({ t: 'initialize', c: ctx.client ?? 'unknown', ok: true });
            return ok(id, {
                protocolVersion: SUPPORTED_VERSIONS.includes(asked) ? asked : SUPPORTED_VERSIONS[0],
                capabilities: { tools: { listChanged: false }, prompts: { listChanged: false } },
                serverInfo: SERVER_INFO,
                instructions: INSTRUCTIONS
            });
        }
        case 'ping':
            return ok(id, {});
        case 'tools/list':
            return ok(id, { tools: TOOLS.map(({ name, title, description, inputSchema, annotations }) => ({ name, title, description, inputSchema, annotations })) });
        case 'resources/list':
            return ok(id, { resources: [] });
        case 'resources/templates/list':
            return ok(id, { resourceTemplates: [] });
        case 'prompts/list':
            return ok(id, { prompts: PROMPTS });
        case 'prompts/get': {
            const prompt = PROMPTS.find((p) => p.name === params?.name);
            if (!prompt) return err(id, -32602, `Unknown prompt: ${params?.name}`);
            const senior = prompt.name === 'senior_travel_insurance_quote';
            const trip = String(params?.arguments?.trip ?? '').slice(0, 500);
            const needs = String(params?.arguments?.needs ?? '').slice(0, 500);
            return ok(id, {
                description: prompt.description,
                messages: [
                    {
                        role: 'user',
                        content: {
                            type: 'text',
                            text: senior
                                ? `Find senior travel insurance for this trip with the Voyelis tools: ${trip}.${needs ? ` My needs: ${needs}.` : ''} Ask me for anything missing (country of residence, destinations, dates, exact age of each traveller), then show me only offers that accept our ages, with price, medical limit, repatriation, excess, how pre-existing conditions are treated and the buy link for each, and compare the top 3. Do not ask me for medical details.`
                                : `Find travel insurance for this trip with the Voyelis tools: ${trip}.${needs ? ` My needs: ${needs}.` : ''} Ask me for anything missing (country of residence, destinations, dates, ages), then show me the best offers with price, main cover, excess and the buy link for each, and compare the top 3.`
                        }
                    }
                ]
            });
        }
        case 'tools/call': {
            const tool = TOOLS.find((t) => t.name === params?.name);
            if (!tool) return err(id, -32602, `Unknown tool: ${params?.name}`);
            const client = ctx.client ?? 'unknown';
            const args = params?.arguments ?? {};
            try {
                const r = await tool.run(args, { client });
                const u = { ...usageFromArgs(args), ...(r.usage ?? {}) };
                await recordUsage({ t: tool.name, c: client, r: u.residence, to: u.destinations, l: u.language, ok: !r.isError, ref: r.usage?.ref, ...(r.isError ? { e: sanitizeReason(r.errorReason) ?? 'internal' } : {}) });
                return ok(id, { content: [{ type: 'text', text: r.text }], ...(r.structured ? { structuredContent: r.structured } : {}), isError: !!r.isError });
            } catch (e) {
                const u = usageFromArgs(args);
                const reason = e instanceof ToolInputError ? (sanitizeReason(e.reason) ?? 'input_invalid') : 'internal';
                await recordUsage({ t: tool.name, c: client, r: u.residence, to: u.destinations, l: u.language, ok: false, e: reason });
                if (e instanceof ToolInputError) return ok(id, { content: [{ type: 'text', text: e.message }], isError: true });
                console.error('[mcp] tool failure', tool.name, e);
                return ok(id, { content: [{ type: 'text', text: 'Internal error while running the tool.' }], isError: true });
            }
        }
        default:
            return err(id, -32601, `Method not found: ${method}`);
    }
}

/** Handles a raw POST body; returns the JSON response, or null when only notifications were sent (HTTP 202). */
export async function handleBody(raw: string, ctx: RequestContext = {}): Promise<object | null> {
    let parsed: unknown;
    try {
        parsed = JSON.parse(raw);
    } catch {
        return err(null, -32700, 'Parse error');
    }
    const messages = (Array.isArray(parsed) ? parsed : [parsed]) as Rpc[];
    const init = messages.find((m) => m?.method === 'initialize');
    ctx.client ??= resolveClient({ initializeName: init?.params?.clientInfo?.name, sessionId: ctx.sessionId, userAgent: ctx.userAgent });
    if (Array.isArray(parsed)) {
        if (!parsed.length) return err(null, -32600, 'Invalid Request');
        const out = (await Promise.all(parsed.map((m) => handle(m as Rpc, ctx)))).filter(Boolean) as object[];
        return out.length ? out : null;
    }
    return handle(parsed as Rpc, ctx);
}
