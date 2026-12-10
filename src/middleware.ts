import { defineMiddleware } from 'astro:middleware';

// Mesma regra do `security.checkOrigin` do Astro (bloquear envios de formulário de outros sites),
// exceto no servidor MCP (/mcp), que é chamado por assistentes de IA de outras origens e não usa cookies.
const FORM_TYPES = ['application/x-www-form-urlencoded', 'multipart/form-data', 'text/plain'];
const SAFE = ['GET', 'HEAD', 'OPTIONS'];
// Scanner probes (WordPress/PHP paths, dotfiles): this site has none of them. Answer 404 at once, before any page logic.
// The same paths are also caught earlier, without running the function, by public/_redirects.
const PROBE = /^\/+(?:[^/]+\/)?(?:wp-(?:login|admin|includes|content)|xmlrpc\.php|wordpress\/|\.env|\.git\/)|\.php$/i;

export const onRequest = defineMiddleware((context, next) => {
    const { request, url, isPrerendered } = context;
    if (PROBE.test(url.pathname)) return new Response('Not found', { status: 404, headers: { 'Cache-Control': 'public, max-age=86400', 'X-Robots-Tag': 'noindex' } });
    if (isPrerendered || SAFE.includes(request.method) || url.pathname === '/mcp' || url.pathname === '/mcp/') return next();
    const sameOrigin = request.headers.get('origin') === url.origin;
    const type = request.headers.get('content-type');
    const formLike = type === null || FORM_TYPES.some((t) => type.toLowerCase().includes(t));
    if (formLike && !sameOrigin) return new Response(`Cross-site ${request.method} form submissions are forbidden`, { status: 403 });
    return next();
});
