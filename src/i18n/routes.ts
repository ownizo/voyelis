// Languages and localised URLs.
// English lives at the root (/), the other languages under their prefix (/de, /fr, /es, /nl, /pl, /sv, /da).
// Only languages supported by the HelloSafe Atlas subscription funnel are offered.

export const LOCALES = ['en', 'de', 'fr', 'es', 'nl', 'pl', 'sv', 'da'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_META: Record<Locale, { label: string; short: string; htmlLang: string; ogLocale: string; intl: string }> = {
    en: { label: 'English', short: 'EN', htmlLang: 'en', ogLocale: 'en_GB', intl: 'en-GB' },
    de: { label: 'Deutsch', short: 'DE', htmlLang: 'de', ogLocale: 'de_DE', intl: 'de-DE' },
    fr: { label: 'Français', short: 'FR', htmlLang: 'fr', ogLocale: 'fr_FR', intl: 'fr-FR' },
    es: { label: 'Español', short: 'ES', htmlLang: 'es', ogLocale: 'es_ES', intl: 'es-ES' },
    nl: { label: 'Nederlands', short: 'NL', htmlLang: 'nl', ogLocale: 'nl_NL', intl: 'nl-NL' },
    pl: { label: 'Polski', short: 'PL', htmlLang: 'pl', ogLocale: 'pl_PL', intl: 'pl-PL' },
    sv: { label: 'Svenska', short: 'SV', htmlLang: 'sv', ogLocale: 'sv_SE', intl: 'sv-SE' },
    da: { label: 'Dansk', short: 'DA', htmlLang: 'da', ogLocale: 'da_DK', intl: 'da-DK' }
};

/** Languages whose legal pages and AI-assistants page are not translated yet: they link to the English pages. */
export const ENGLISH_FALLBACK: readonly Locale[] = ['nl', 'pl', 'sv', 'da'];

export type PageKey = 'home' | 'compare' | 'experiences' | 'guides' | 'insurance' | 'simulator' | 'assistants' | 'about' | 'author' | 'methodology' | 'privacy' | 'terms' | 'cookies' | 'notice';

/** Path (without leading slash) of each page in each language. */
export const PAGE_PATHS: Record<PageKey, Record<Locale, string>> = {
    home: { en: '', de: 'de', fr: 'fr', es: 'es', nl: 'nl', pl: 'pl', sv: 'sv', da: 'da' },
    compare: { en: 'compare', de: 'de/vergleich', fr: 'fr/comparer', es: 'es/comparar', nl: 'nl/vergelijken', pl: 'pl/porownaj', sv: 'sv/jamfor', da: 'da/sammenlign' },
    /** Tours, tickets, day trips and airport transfers (Viator catalogue). */
    experiences: { en: 'things-to-do', de: 'de/aktivitaeten', fr: 'fr/activites', es: 'es/actividades', nl: 'nl/activiteiten', pl: 'pl/atrakcje', sv: 'sv/aktiviteter', da: 'da/oplevelser' },
    guides: { en: 'guides', de: 'de/ratgeber', fr: 'fr/guides', es: 'es/guias', nl: 'nl/gidsen', pl: 'pl/poradniki', sv: 'sv/guider', da: 'da/guides' },
    /** Hub of the commercial pages (travel insurance by traveller profile). */
    insurance: { en: 'travel-insurance', de: 'de/reiseversicherung', fr: 'fr/assurance-voyage', es: 'es/seguro-de-viaje', nl: 'nl/reisverzekering', pl: 'pl/ubezpieczenie-turystyczne', sv: 'sv/reseforsakring', da: 'da/rejseforsikring' },
    /** Informative medical cover simulator. */
    simulator: { en: 'medical-cover-calculator', de: 'de/krankenschutz-rechner', fr: 'fr/simulateur-frais-medicaux', es: 'es/simulador-cobertura-medica', nl: 'nl/medische-dekking-calculator', pl: 'pl/kalkulator-kosztow-leczenia', sv: 'sv/kalkylator-sjukvardsskydd', da: 'da/beregner-sygedaekning' },
    /** How to connect the Voyelis MCP server to Claude, ChatGPT, Grok, Cursor and other AI assistants. */
    assistants: { en: 'ai-assistants', de: 'de/ki-assistenten', fr: 'fr/assistants-ia', es: 'es/asistentes-ia', nl: 'ai-assistants', pl: 'ai-assistants', sv: 'ai-assistants', da: 'ai-assistants' },
    about: { en: 'about', de: 'de/ueber-uns', fr: 'fr/a-propos', es: 'es/quienes-somos', nl: 'nl/over-ons', pl: 'pl/o-nas', sv: 'sv/om-oss', da: 'da/om-os' },
    /** Page of the editor who writes and reviews the guides (E-E-A-T). */
    author: { en: 'authors/hugo-goncalves', de: 'de/autoren/hugo-goncalves', fr: 'fr/auteurs/hugo-goncalves', es: 'es/autores/hugo-goncalves', nl: 'nl/auteurs/hugo-goncalves', pl: 'pl/autorzy/hugo-goncalves', sv: 'sv/forfattare/hugo-goncalves', da: 'da/forfattere/hugo-goncalves' },
    /** Where offers come from, how they are sorted, how guides are written and reviewed, how Voyelis is paid. */
    methodology: { en: 'methodology', de: 'de/methodik', fr: 'fr/methodologie', es: 'es/metodologia', nl: 'nl/methodologie', pl: 'pl/metodologia', sv: 'sv/metod', da: 'da/metode' },
    privacy: { en: 'privacy', de: 'de/datenschutz', fr: 'fr/confidentialite', es: 'es/privacidad', nl: 'privacy', pl: 'privacy', sv: 'privacy', da: 'privacy' },
    terms: { en: 'terms', de: 'de/agb', fr: 'fr/conditions-generales', es: 'es/condiciones', nl: 'terms', pl: 'terms', sv: 'terms', da: 'terms' },
    cookies: { en: 'cookies', de: 'de/cookies', fr: 'fr/cookies', es: 'es/cookies', nl: 'cookies', pl: 'cookies', sv: 'cookies', da: 'cookies' },
    notice: { en: 'legal-notice', de: 'de/impressum', fr: 'fr/mentions-legales', es: 'es/aviso-legal', nl: 'legal-notice', pl: 'legal-notice', sv: 'legal-notice', da: 'legal-notice' }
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
