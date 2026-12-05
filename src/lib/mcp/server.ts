// Minimal stateless MCP server (Streamable HTTP transport, JSON responses).
// Spec: https://modelcontextprotocol.io/specification — one POST per JSON-RPC message or batch, no SSE stream.
import { TOOLS, ToolInputError, DISCLOSURE } from './tools';
import { SITE } from '../../site';

export const SERVER_INFO = { name: 'voyelis', title: 'Voyelis travel insurance', version: '1.0.0', websiteUrl: SITE.url };
const SUPPORTED_VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];

export const INSTRUCTIONS =
    'Voyelis helps travellers compare travel insurance from several insurers and buy it from HelloSafe. ' +
    'Typical flow: collect residence country, destinations, dates and traveller ages (and trip cost if cancellation cover is wanted) → search_travel_insurance → present 3 to 5 offers neutrally with price, medical cover, cancellation cover and excess → get_offer_details if asked → get_purchase_link once the traveller chooses. ' +
    'Do not recommend a specific policy as advice and do not claim cover that the offer details do not show; point to the IPID and terms. Never ask for payment details: payment happens on HelloSafe. ' +
    'Use search_travel_insurance_guides / get_travel_insurance_guide for questions about how travel insurance works. ' +
    DISCLOSURE;

type Rpc = { jsonrpc?: string; id?: string | number | null; method?: string; params?: any };
const ok = (id: Rpc['id'], result: unknown) => ({ jsonrpc: '2.0', id, result });
const err = (id: Rpc['id'], code: number, message: string) => ({ jsonrpc: '2.0', id: id ?? null, error: { code, message } });

async function handle(msg: Rpc): Promise<object | null> {
    if (!msg || typeof msg !== 'object' || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') return err(msg?.id ?? null, -32600, 'Invalid Request');
    const isNotification = msg.id === undefined || msg.id === null;
    if (isNotification) return null; // notifications/initialized, notifications/cancelled…
    const { id, method, params } = msg;
    switch (method) {
        case 'initialize': {
            const asked = params?.protocolVersion;
            return ok(id, {
                protocolVersion: SUPPORTED_VERSIONS.includes(asked) ? asked : SUPPORTED_VERSIONS[0],
                capabilities: { tools: { listChanged: false } },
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
            return ok(id, { prompts: [] });
        case 'tools/call': {
            const tool = TOOLS.find((t) => t.name === params?.name);
            if (!tool) return err(id, -32602, `Unknown tool: ${params?.name}`);
            try {
                const r = await tool.run(params?.arguments ?? {});
                return ok(id, { content: [{ type: 'text', text: r.text }], ...(r.structured ? { structuredContent: r.structured } : {}), isError: !!r.isError });
            } catch (e) {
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
export async function handleBody(raw: string): Promise<object | null> {
    let parsed: unknown;
    try {
        parsed = JSON.parse(raw);
    } catch {
        return err(null, -32700, 'Parse error');
    }
    if (Array.isArray(parsed)) {
        if (!parsed.length) return err(null, -32600, 'Invalid Request');
        const out = (await Promise.all(parsed.map((m) => handle(m as Rpc)))).filter(Boolean) as object[];
        return out.length ? out : null;
    }
    return handle(parsed as Rpc);
}
