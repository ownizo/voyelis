import type { APIRoute } from 'astro';
import card from '../../../public/.well-known/mcp/server-card.json';

export const prerender = false;

/** MCP Server Card (SEP-2127) at the recommended location <streamable-http-url>/server-card. Same file as /.well-known/mcp/server-card.json. */
export const GET: APIRoute = () =>
    new Response(JSON.stringify(card, null, 2), {
        headers: { 'Content-Type': 'application/mcp-server-card+json', 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'public, max-age=3600', 'X-Robots-Tag': 'noindex' }
    });
