import { SITE } from '../site';
import { AUTHOR_NAME, AUTHOR_SAME_AS, AUTHOR_PHOTO } from '../i18n/eeat';

export const absoluteUrl = (path: string) => (path === '/' ? `${SITE.url}/` : `${SITE.url}${path}`);

/** schema.org BreadcrumbList from [name, path] pairs. */
export function breadcrumbLd(items: [string, string][]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absoluteUrl(path) }))
    };
}

export function faqLd(faqs: { q: string; a: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
    };
}

/** schema.org Person for the editor who writes and reviews the guides (src/i18n/eeat.ts). */
export function personLd(authorPath: string, jobTitle: string) {
    return {
        '@type': 'Person',
        '@id': `${SITE.url}/authors/hugo-goncalves#person`,
        name: AUTHOR_NAME,
        url: absoluteUrl(authorPath),
        image: absoluteUrl(AUTHOR_PHOTO),
        jobTitle,
        knowsAbout: ['Travel insurance', 'Tourism and hospitality', 'Insurance distribution'],
        hasCredential: {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'Professional qualifications',
            recognizedBy: { '@type': 'Organization', name: 'Chartered Insurance Institute', url: 'https://www.cii.co.uk/' }
        },
        worksFor: { '@type': 'Organization', name: SITE.name, url: SITE.url },
        ...(AUTHOR_SAME_AS.length ? { sameAs: AUTHOR_SAME_AS } : {})
    };
}
