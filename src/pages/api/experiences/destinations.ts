import type { APIRoute } from 'astro';
import { destinations, matchDestinations } from '../../../lib/viator';
import { failure, json, langOf } from './_shared';

export const prerender = false;

/** Destination autocomplete: GET /api/experiences/destinations?q=lisb&lang=en → up to 10 matches. */
export const GET: APIRoute = async ({ url }) => {
    const q = (url.searchParams.get('q') ?? '').slice(0, 60);
    if (q.trim().length < 2) return json({ results: [] });
    try {
        const list = await destinations(langOf(url.searchParams));
        const results = matchDestinations(list, q).map((d) => ({ id: d.id, name: d.name, path: d.path, type: d.type }));
        return json({ results }, 200, 'public, max-age=600, s-maxage=86400');
    } catch (e) {
        return failure(e, 'destinations_unavailable');
    }
};
