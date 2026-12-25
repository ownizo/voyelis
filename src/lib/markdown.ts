// Markdown pipeline for guides and commercial pages (registered in astro.config.ts).
//  - remarkKeyLinks: [text](key:…|product:…|page:…) → localised URL (src/lib/links.ts)
//  - rehypeContextualCta: three contextual CTAs to the comparator in each guide
//    (after the introduction, before the middle section — usually the cover explanation — and at the end).
// The CTA link only uses parameters that the compare form really reads (QuoteForm.astro).
import { langFromPath, resolveHref } from './links';
import { pagePath, type Locale } from '../i18n/routes';

type Node = { type: string; tagName?: string; url?: string; properties?: Record<string, unknown>; children?: Node[]; value?: string };
type VFile = { path?: string; history?: string[]; data: { astro?: { frontmatter?: Record<string, any> } } };

const filePath = (file: VFile) => file.path ?? file.history?.[0];

function walk(node: Node, fn: (n: Node) => void) {
    fn(node);
    node.children?.forEach((c) => walk(c, fn));
}

export function remarkKeyLinks() {
    return (tree: Node, file: VFile) => {
        const lang = langFromPath(filePath(file));
        if (!lang) return;
        walk(tree, (n) => {
            if ((n.type === 'link' || n.type === 'definition') && n.url && /^(key|product|page):/.test(n.url)) n.url = resolveHref(n.url, lang);
        });
    };
}

export const CTA_TEXT: Record<Locale, { eyebrow: string; label: string; note: string; mid: string; midNote: string; end: string; endNote: string; start: string }> = {
    en: {
        eyebrow: 'Compare before you go',
        label: 'Compare travel insurance for your trip',
        note: 'Free. Compare medical cover, not just price, with the IPID and conditions of each policy.',
        mid: 'See which policies include this cover',
        midNote: 'Check the limits, excesses and exclusions side by side before you choose.',
        end: 'Compare policies for your dates',
        endNote: 'Enter your destination, dates and ages to see the offers available.',
        start: 'Start the comparison'
    },
    fr: {
        eyebrow: 'Comparer avant de partir',
        label: 'Comparer les assurances voyage pour votre séjour',
        note: 'Gratuit. Comparez la couverture médicale, pas seulement le prix, avec l’IPID et les conditions de chaque contrat.',
        mid: 'Voir les contrats qui incluent cette garantie',
        midNote: 'Comparez plafonds, franchises et exclusions côte à côte avant de choisir.',
        end: 'Comparer les contrats pour vos dates',
        endNote: 'Indiquez destination, dates et âges pour voir les offres disponibles.',
        start: 'Lancer la comparaison'
    },
    es: {
        eyebrow: 'Compara antes de viajar',
        label: 'Comparar seguros de viaje para tu viaje',
        note: 'Gratis. Compara la cobertura médica, no solo el precio, con el IPID y las condiciones de cada póliza.',
        mid: 'Ver qué pólizas incluyen esta cobertura',
        midNote: 'Compara límites, franquicias y exclusiones lado a lado antes de elegir.',
        end: 'Comparar pólizas para tus fechas',
        endNote: 'Indica destino, fechas y edades para ver las ofertas disponibles.',
        start: 'Empezar la comparación'
    },
};

/** Comparator URL with the prefill of a guide's frontmatter. */
export type ComparePrefill = { destinations?: string[]; purpose?: string; cancellation?: boolean; extreme?: boolean; ages?: number[] };

/** Ages the comparator should open with when the page is about a specific age. Destination guides leave age blank. */
const PREFILL_AGES: Record<string, number[]> = { senior: [65], 'over-80': [80], 'annual-over-65': [70], 'cruise-over-65': [70], 'usa-over-65': [70], 'long-stay-over-65': [70], parents: [80], 'medication-abroad': [70], 'claims-process': [70] };

export function enrichCompare(compare?: ComparePrefill, translationKey?: string): ComparePrefill {
    const ages = compare?.ages?.length ? compare.ages : translationKey ? PREFILL_AGES[translationKey] : undefined;
    return { ...compare, ...(ages ? { ages } : {}) };
}

export function compareHref(lang: Locale, compare?: ComparePrefill): string {
    const q = new URLSearchParams();
    if (compare?.destinations?.length) q.set('destinations', compare.destinations.join(','));
    if (compare?.ages?.length) q.set('ages', compare.ages.join(','));
    if (compare?.purpose) q.set('purpose', compare.purpose);
    if (compare?.cancellation) q.set('cancellation', '1');
    if (compare?.extreme) q.set('extreme', '1');
    const s = q.toString();
    return pagePath('compare', lang) + (s ? `?${s.replace(/%2C/g, ',')}` : '');
}

const h = (tagName: string, properties: Record<string, unknown>, children: Node[]): Node => ({ type: 'element', tagName, properties, children });
const text = (value: string): Node => ({ type: 'text', value });

function ctaBox(position: 'intro' | 'mid' | 'end', title: string, note: string, button: string, href: string): Node {
    return h('aside', { className: ['cta-inline'], dataCta: position, ariaLabel: title }, [
        h('p', {}, [h('strong', {}, [text(title)]), text(note)]),
        h('a', { href, className: ['btn-cta'], dataCta: position }, [text(button)])
    ]);
}

export function rehypeContextualCta() {
    return (tree: Node, file: VFile) => {
        const path = filePath(file) ?? '';
        const isGuide = /content[\\/]guides[\\/]/.test(path);
        const isProduct = /content[\\/]products[\\/]/.test(path);
        if (!isGuide && !isProduct) return;
        const lang = langFromPath(path);
        if (!lang) return;
        const fm = file.data.astro?.frontmatter ?? {};
        const T = CTA_TEXT[lang];
        // On commercial pages, and on guides that embed it (`quoteWidget`), the comparator is on the page itself.
        const embedded = isProduct || fm.quoteWidget === true;
        const href = embedded ? '#compare-form' : compareHref(lang, enrichCompare(fm.compare, typeof fm.translationKey === 'string' ? fm.translationKey : undefined));
        const label = fm.ctaLabel ?? T.label;
        const kids = tree.children ?? [];

        const firstP = kids.findIndex((n) => n.type === 'element' && n.tagName === 'p');
        const h2s = kids.map((n, i) => (n.type === 'element' && n.tagName === 'h2' ? i : -1)).filter((i) => i >= 0);
        const inserts: [number, Node][] = [];
        // With the comparator right above the article (`quoteWidget`), the intro box would only repeat it.
        // The "At a glance" box (a blockquote right after the introduction) stays above the call to action.
        let afterIntro = firstP + 1;
        for (let i = afterIntro; i < kids.length && (kids[i].type === 'text' || kids[i].tagName === 'blockquote'); i++) if (kids[i].tagName === 'blockquote') afterIntro = i + 1;
        if (firstP >= 0 && fm.quoteWidget !== true) inserts.push([afterIntro, ctaBox('intro', T.eyebrow, T.note, label, href)]);
        if (h2s.length >= 3) inserts.push([h2s[Math.floor(h2s.length / 2)], ctaBox('mid', label, T.midNote, T.mid, href)]);
        if (isGuide) inserts.push([kids.length, ctaBox('end', T.end, T.endNote, T.start, href)]);
        for (const [i, node] of inserts.sort((a, b) => b[0] - a[0])) kids.splice(i, 0, node);
        tree.children = kids;
    };
}
