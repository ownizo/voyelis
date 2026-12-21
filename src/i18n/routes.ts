// Languages and localised URLs.
// English lives at the root (/), the other languages under their prefix (/fr, /es).
// German, Dutch, Polish, Swedish and Danish were removed in December 2026 (410: netlify/edge-functions/10-gone.js).

export const LOCALES = ['en', 'fr', 'es'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_META: Record<Locale, { label: string; short: string; htmlLang: string; ogLocale: string; intl: string }> = {
    en: { label: 'English', short: 'EN', htmlLang: 'en', ogLocale: 'en_GB', intl: 'en-GB' },
    fr: { label: 'Français', short: 'FR', htmlLang: 'fr', ogLocale: 'fr_FR', intl: 'fr-FR' },
    es: { label: 'Español', short: 'ES', htmlLang: 'es', ogLocale: 'es_ES', intl: 'es-ES' },
};

export type PageKey = 'home' | 'compare' | 'experiences' | 'guides' | 'insurance' | 'simulator' | 'tools' | 'assistants' | 'about' | 'author' | 'methodology' | 'privacy' | 'terms' | 'cookies' | 'notice';

/** Path (without leading slash) of each page in each language. */
export const PAGE_PATHS: Record<PageKey, Record<Locale, string>> = {
    home: { en: '', fr: 'fr', es: 'es', },
    compare: { en: 'compare', fr: 'fr/comparer', es: 'es/comparar', },
    /** Tours, tickets, day trips and airport transfers (Viator catalogue). */
    experiences: { en: 'things-to-do', fr: 'fr/activites', es: 'es/actividades', },
    guides: { en: 'guides', fr: 'fr/guides', es: 'es/guias', },
    /** Hub of the commercial pages (travel insurance by traveller profile). */
    insurance: { en: 'travel-insurance', fr: 'fr/assurance-voyage', es: 'es/seguro-de-viaje', },
    /** Informative medical cover simulator. */
    simulator: { en: 'medical-cover-calculator', fr: 'fr/simulateur-frais-medicaux', es: 'es/simulador-cobertura-medica', },
    /** Calculators and checklists (src/i18n/tools.ts). */
    tools: { en: 'travel-tools', fr: 'fr/outils-voyage', es: 'es/herramientas-viaje' },
    /** How to connect the Voyelis MCP server to Claude, ChatGPT, Grok, Cursor and other AI assistants. */
    assistants: { en: 'ai-assistants', fr: 'fr/assistants-ia', es: 'es/asistentes-ia', },
    about: { en: 'about', fr: 'fr/a-propos', es: 'es/quienes-somos', },
    /** Page of the editor responsible for the guides (E-E-A-T). */
    author: { en: 'authors/hugo-goncalves', fr: 'fr/auteurs/hugo-goncalves', es: 'es/autores/hugo-goncalves', },
    /** Where offers come from, how they are sorted, how guides are written and reviewed, how Voyelis is paid. */
    methodology: { en: 'methodology', fr: 'fr/methodologie', es: 'es/metodologia', },
    privacy: { en: 'privacy', fr: 'fr/confidentialite', es: 'es/privacidad', },
    terms: { en: 'terms', fr: 'fr/conditions-generales', es: 'es/condiciones', },
    cookies: { en: 'cookies', fr: 'fr/cookies', es: 'es/cookies', },
    notice: { en: 'legal-notice', fr: 'fr/mentions-legales', es: 'es/aviso-legal', }
};

/** Absolute path (leading slash, no trailing slash) of a page. */
export function pagePath(key: PageKey, locale: Locale): string {
    return '/' + PAGE_PATHS[key][locale];
}

export function guidePath(locale: Locale, slug: string): string {
    return `${pagePath('guides', locale)}/${slug}`;
}

/** Commercial page (src/content/products/<lang>/<slug>.md) → /<insurance-path>/<slug>. */
export function productPath(locale: Locale, slug: string): string {
    return `${pagePath('insurance', locale)}/${slug}`;
}
