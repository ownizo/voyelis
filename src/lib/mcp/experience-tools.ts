// MCP tools for tours, tickets, day trips and airport transfers (Viator affiliate catalogue).
// Viator sells and fulfils the experiences; Voyelis may earn a commission. No personal data is used or stored.
import { SITE } from '../../site';
import { LOCALES, pagePath, type Locale } from '../../i18n/routes';
import { VIATOR_LANG, ViatorError, destinations, freeText, matchDestinations, productDetail, safeCurrency, searchProducts, viatorConfigured, type ExperienceCard, type SortKey } from '../viator';
import { ToolInputError, type Tool, type ToolResult } from './tools';

const NOTE =
    'Show each experience with its title, rating, duration and from-price exactly as returned, and give booking_url as a clickable link. ' +
    'Booking, payment, tickets, changes and refunds happen on Viator (a Tripadvisor company), not on Voyelis; prices are "from" prices and can change with the date. ' +
    'If the traveller books an activity (boat trips, hiking, diving, skiing, adventure sports), suggest checking that their travel insurance covers it, and offer search_travel_insurance.';

const SORT_KEYS = ['recommended', 'rating', 'price-asc', 'price-desc', 'duration-asc', 'newest'] as const;

function locale(v: unknown): Locale {
    const l = typeof v === 'string' ? v.trim().toLowerCase().slice(0, 2) : 'en';
    return (LOCALES as readonly string[]).includes(l) ? (l as Locale) : 'en';
}
const duration = (c: ExperienceCard) => (c.minutes ? (c.minutes[0] === c.minutes[1] ? `${c.minutes[0]} min` : `${c.minutes[0]}-${c.minutes[1]} min`) : c.durationText);
const shape = (c: ExperienceCard) => ({
    product_code: c.code,
    title: c.title,
    rating: c.rating,
    reviews: c.reviews,
    duration: duration(c),
    from_price: c.price,
    currency: c.currency,
    free_cancellation: c.flags.includes('FREE_CANCELLATION'),
    booking_url: c.url
});
const line = (e: ReturnType<typeof shape>) =>
    `- ${e.title}${e.rating ? ` (${e.rating}★, ${e.reviews} reviews)` : ''}${e.duration ? `, ${e.duration}` : ''}${e.from_price != null ? `, from ${e.from_price} ${e.currency}` : ''}${e.free_cancellation ? ', free cancellation' : ''}. Book: ${e.booking_url} [code ${e.product_code}]`;

function unavailable(e?: unknown): ToolResult {
    if (e) console.error('[mcp] viator failure', e);
    return {
        text: `The experiences catalogue is not available right now. The traveller can browse it at ${SITE.url}${pagePath('experiences', 'en')}.`,
        isError: true,
        errorReason: 'upstream'
    };
}

const searchExperiences: Tool = {
    name: 'search_experiences',
    title: 'Search tours, tickets and things to do',
    description:
        'Find tours, attraction tickets, day trips, food and wine tours, boat trips, walking tours and airport transfers in a destination, from the Viator catalogue (300,000+ experiences, 2,500+ destinations). ' +
        'Complementary service: use when a traveller explicitly asks for a tour, ticket or transfer. Check accessibility and mobility requirements in each listing; do not infer suitability from age. Give a destination (city, region or country) and optionally a keyword. ' +
        'Returns titles, ratings, durations, from-prices and Viator booking links. Read-only; booking and payment happen on Viator.',
    inputSchema: {
        type: 'object',
        properties: {
            destination: { type: 'string', description: 'City, region or country, e.g. "Lisbon", "Madeira", "Iceland".' },
            query: { type: 'string', description: 'Optional keyword, e.g. "airport transfer", "boat trip", "skip the line", "food tour".' },
            sort: { type: 'string', enum: [...SORT_KEYS], default: 'recommended' },
            max_price: { type: 'number', description: 'Maximum from-price in the chosen currency.' },
            free_cancellation_only: { type: 'boolean', default: false },
            currency: { type: 'string', description: 'ISO 4217 code, default EUR (e.g. GBP, USD, CHF, SEK).' },
            language: { type: 'string', enum: [...LOCALES], default: 'en', description: 'Language of the descriptions (Polish falls back to English).' },
            limit: { type: 'integer', minimum: 1, maximum: 20, default: 8 }
        },
        additionalProperties: false
    },
    annotations: { title: 'Search tours, tickets and things to do', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    async run(a) {
        if (!viatorConfigured()) return unavailable();
        const dest = typeof a.destination === 'string' ? a.destination.trim().slice(0, 80) : '';
        const query = typeof a.query === 'string' ? a.query.trim().slice(0, 80) : '';
        if (!dest && !query) throw new ToolInputError('Give a destination, a query, or both.', 'input_invalid:destination');
        const loc = locale(a.language);
        const lang = VIATOR_LANG[loc];
        const currency = safeCurrency(a.currency);
        const limit = Number.isInteger(a.limit) ? Math.min(Math.max(a.limit, 1), 20) : 8;
        const browse = `${SITE.url}${pagePath('experiences', loc)}`;
        try {
            // Destination names are matched in English (ids are the same in every language).
            const match = dest ? matchDestinations(await destinations('en-GB'), dest, 1)[0] : undefined;
            if (match && !query) {
                const sort = (SORT_KEYS as readonly string[]).includes(a.sort) ? (a.sort as SortKey) : 'recommended';
                const res = await searchProducts({
                    destination: match.id,
                    sort,
                    flags: a.free_cancellation_only === true ? ['FREE_CANCELLATION'] : [],
                    maxPrice: Number(a.max_price) > 0 ? Number(a.max_price) : undefined,
                    page: 1,
                    perPage: Math.max(limit, 10),
                    currency,
                    lang
                });
                const items = res.items.slice(0, limit).map(shape);
                const url = `${browse}?d=${match.id}&dn=${encodeURIComponent(match.path)}`;
                return {
                    text: [`${res.total} experiences in ${match.path}. Top ${items.length}:`, ...items.map(line), '', `More: ${url}`, '', NOTE].join('\n'),
                    structured: { destination: match.path, total_available: res.total, experiences: items, browse_url: url, assistant_instructions: NOTE }
                };
            }
            const term = [query, match?.name ?? dest].filter(Boolean).join(' ');
            const res = await freeText(term, currency, 1, Math.max(limit, 10), lang);
            let items = res.items;
            if (a.free_cancellation_only === true) items = items.filter((i) => i.flags.includes('FREE_CANCELLATION'));
            if (Number(a.max_price) > 0) items = items.filter((i) => i.price == null || i.price <= Number(a.max_price));
            const out = items.slice(0, limit).map(shape);
            const url = `${browse}?q=${encodeURIComponent(term)}`;
            return {
                text: out.length ? [`Experiences for "${term}":`, ...out.map(line), '', `More: ${url}`, '', NOTE].join('\n') : `No experiences found for "${term}". Try another destination or keyword, or browse ${browse}.`,
                structured: { search: term, total_available: res.total, experiences: out, browse_url: url, assistant_instructions: NOTE }
            };
        } catch (e) {
            if (e instanceof ToolInputError) throw e;
            return unavailable(e);
        }
    }
};

const getExperience: Tool = {
    name: 'get_experience',
    title: 'Experience details',
    description: 'Details of one tour or activity from search_experiences: description, what is included, meeting point, cancellation policy, from-price and the Viator booking link. Read-only.',
    inputSchema: {
        type: 'object',
        properties: {
            product_code: { type: 'string', description: 'product_code from search_experiences.' },
            currency: { type: 'string', description: 'ISO 4217 code, default EUR.' },
            language: { type: 'string', enum: [...LOCALES], default: 'en' }
        },
        required: ['product_code'],
        additionalProperties: false
    },
    annotations: { title: 'Experience details', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    async run(a) {
        if (!viatorConfigured()) return unavailable();
        const code = typeof a.product_code === 'string' ? a.product_code.trim() : '';
        if (!/^[A-Za-z0-9_-]{2,40}$/.test(code)) throw new ToolInputError('product_code from search_experiences is required.', 'input_invalid:product_code');
        const loc = locale(a.language);
        try {
            const p = await productDetail(code, safeCurrency(a.currency), VIATOR_LANG[loc]);
            const page = `${SITE.url}${pagePath('experiences', loc)}?p=${encodeURIComponent(p.code)}`;
            const data = {
                ...shape(p),
                per_person: p.perPerson,
                description: p.description.slice(0, 1500),
                included: p.inclusions,
                not_included: p.exclusions,
                meeting_point: p.meetingPoint,
                cancellation: p.cancellation,
                guide_languages: p.languages,
                page_url: page,
                assistant_instructions: NOTE
            };
            const text = [
                `# ${p.title}`,
                [p.rating ? `${p.rating}★ (${p.reviews} reviews)` : '', data.duration ?? '', p.price != null ? `from ${p.price} ${p.currency} ${p.perPerson ? 'per person' : 'per group'}` : ''].filter(Boolean).join(' · '),
                '',
                data.description,
                ...(p.inclusions.length ? ['', 'Included: ' + p.inclusions.join('; ')] : []),
                ...(p.exclusions.length ? ['Not included: ' + p.exclusions.join('; ')] : []),
                ...(p.meetingPoint ? ['Meeting point: ' + p.meetingPoint] : []),
                ...(p.cancellation ? ['Cancellation: ' + p.cancellation] : []),
                '',
                `Book on Viator: ${p.url}`,
                '',
                NOTE
            ].join('\n');
            return { text, structured: data };
        } catch (e) {
            if (e instanceof ViatorError && e.status === 404) throw new ToolInputError(`No experience with code "${code}". Use search_experiences to find codes.`, 'not_found');
            return unavailable(e);
        }
    }
};

export const EXPERIENCE_TOOLS: Tool[] = [searchExperiences, getExperience];
