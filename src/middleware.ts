import { defineMiddleware } from 'astro:middleware';

// Mesma regra do `security.checkOrigin` do Astro (bloquear envios de formulário de outros sites),
// estendida aos endpoints JSON internos (/api/lead, /api/quote, /api/checkout),
// exceto no servidor MCP (/mcp) e no webhook assinado (/api/webhooks/hellosafe).
const FORM_TYPES = ['application/x-www-form-urlencoded', 'multipart/form-data', 'text/plain'];
const SAFE = ['GET', 'HEAD', 'OPTIONS'];
const SAME_ORIGIN_API = new Set(['/api/lead', '/api/quote', '/api/checkout']);
// Scanner probes (WordPress/PHP paths, dotfiles): this site has none of them. Answer 404 at once, before any page logic.
// The same paths are also caught earlier, without running the function, by public/_redirects.
const PROBE = /^\/+(?:[^/]+\/)?(?:wp-(?:login|admin|includes|content)|xmlrpc\.php|wordpress\/|\.env|\.git\/)|\.php$/i;

export const onRequest = defineMiddleware((context, next) => {
    const { request, url, isPrerendered } = context;
    if (PROBE.test(url.pathname)) return new Response('Not found', { status: 404, headers: { 'Cache-Control': 'public, max-age=86400', 'X-Robots-Tag': 'noindex' } });
    const cleanPath = url.pathname.replace(/\/$/, '') || '/';
    if (isPrerendered || SAFE.includes(request.method) || cleanPath === '/mcp' || cleanPath === '/api/webhooks/hellosafe') return next();
    const sameOrigin = request.headers.get('origin') === url.origin;
    if (SAME_ORIGIN_API.has(cleanPath) && !sameOrigin) return new Response('Cross-site API requests are forbidden', { status: 403 });
    const type = request.headers.get('content-type');
    const formLike = type === null || FORM_TYPES.some((t) => type.toLowerCase().includes(t));
    if (formLike && !sameOrigin) return new Response(`Cross-site ${request.method} form submissions are forbidden`, { status: 403 });
    return next();
});
