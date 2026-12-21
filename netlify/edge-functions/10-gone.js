// 410 Gone for pages and languages removed for good in December 2026 (German, Dutch, Polish, Swedish and Danish, and
// guides without an equivalent page). Search engines drop a 410 faster than a 404. Merged pages are 301s in public/_redirects.
import { GONE } from "../lib/gone-paths.js";

const LANGUAGES = /^\/(?:de|nl|pl|sv|da)(?:\/|$)/;
const COPY = {
  en: ["This page has been removed", "Voyelis now covers fewer topics, in more depth.", "/guides", "See the guides"],
  fr: ["Cette page a été supprimée", "Voyelis traite désormais moins de sujets, plus en profondeur.", "/fr/guides", "Voir les guides"],
  es: ["Esta página se ha eliminado", "Voyelis trata ahora menos temas, con más profundidad.", "/es/guias", "Ver las guías"],
};

export default function gone(request) {
  const path = new URL(request.url).pathname.replace(/(?:\.html)?\/?$/, "") || "/";
  if (!LANGUAGES.test(path) && !GONE.has(path)) return;
  const lang = path.startsWith("/fr/") ? "fr" : path.startsWith("/es/") ? "es" : "en";
  const [title, text, href, label] = COPY[lang];
  const html = `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title} | Voyelis</title><style>body{font:18px/1.6 system-ui,sans-serif;color:#05335b;max-width:34rem;margin:20vh auto;padding:0 1.25rem}a{color:inherit;font-weight:700}</style></head><body><h1>${title}</h1><p>${text}</p><p><a href="${href}">${label}</a></p></body></html>`;
  return new Response(request.method === "HEAD" ? null : html, {
    status: 410,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=86400", "X-Robots-Tag": "noindex" },
  });
}

export const config = {
  path: ["/de", "/de/*", "/nl", "/nl/*", "/pl", "/pl/*", "/sv", "/sv/*", "/da", "/da/*", "/guides/*", "/fr/*", "/es/*"],
  onError: "bypass",
};
