import type { APIRoute } from 'astro';
import { handleBody, SERVER_INFO, INSTRUCTIONS, type RequestContext } from '../lib/mcp/server';
import { TOOLS } from '../lib/mcp/server';

export const prerender = false;

/**
 * MCP server for AI assistants (Claude, ChatGPT, Copilot, custom agents): https://voyelis.com/mcp
 * Streamable HTTP, stateless, no authentication. Quotes and purchase links come from the HelloSafe Atlas API
 * (ATLAS_KEY_ID / ATLAS_SIGNING_SECRET); payment and personal data stay on HelloSafe.
 */
const CORS = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version, Last-Event-ID, Authorization',
    'Access-Control-Expose-Headers': 'Mcp-Session-Id',
    'X-Robots-Tag': 'noindex'
};

export const OPTIONS: APIRoute = () => new Response(null, { status: 204, headers: CORS });

/** Servidor stateless: não há sessão para terminar. Resposta prevista na especificação MCP (Streamable HTTP) para o DELETE de fim de sessão. */
export const DELETE: APIRoute = () => new Response(null, { status: 405, headers: { ...CORS, Allow: 'GET, POST, OPTIONS' } });

export const POST: APIRoute = async ({ request }) => {
    const raw = await request.text();
    if (raw.length > 100_000) return new Response('Payload too large', { status: 413, headers: CORS });
    const ctx: RequestContext = { userAgent: request.headers.get('user-agent'), sessionId: request.headers.get('mcp-session-id') };
    const res = await handleBody(raw, ctx);
    if (res === null) return new Response(null, { status: 202, headers: CORS });
    // After `initialize` the client gets an Mcp-Session-Id that carries its name (stateless, see lib/mcp/clients.ts).
    return new Response(JSON.stringify(res), {
        headers: { ...CORS, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...(ctx.newSessionId ? { 'Mcp-Session-Id': ctx.newSessionId } : {}) }
    });
};

/** No server-initiated SSE stream; a plain GET returns a short description for humans and crawlers. */
export const GET: APIRoute = ({ request }) => {
    if ((request.headers.get('accept') ?? '').includes('text/event-stream')) return new Response('SSE stream not supported; use POST.', { status: 405, headers: { ...CORS, Allow: 'POST, OPTIONS' } });
    // People opening https://voyelis.com/mcp in a browser get the setup guide (Claude, ChatGPT, Cursor, VS Code…).
    if ((request.headers.get('accept') ?? '').includes('text/html')) return new Response(null, { status: 302, headers: { ...CORS, Location: '/ai-assistants', 'Cache-Control': 'public, max-age=300', Vary: 'Accept', 'Netlify-Vary': 'header=Accept' } });
    return new Response(
        JSON.stringify(
            {
                ...SERVER_INFO,
                description: 'Model Context Protocol server: live travel insurance quotes from several insurers, side-by-side comparison and a buy link for every offer.',
                documentation: 'https://voyelis.com/ai-assistants',
                serverCard: 'https://voyelis.com/mcp/server-card',
                transport: 'streamable-http',
                endpoint: 'https://voyelis.com/mcp',
                authentication: 'none',
                instructions: INSTRUCTIONS,
                tools: TOOLS.map((t) => ({ name: t.name, title: t.title, description: t.description }))
            },
            null,
            2
        ),
        { headers: { ...CORS, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=300', Vary: 'Accept', 'Netlify-Vary': 'header=Accept' } }
    );
};
