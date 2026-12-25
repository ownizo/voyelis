// The same editorial decision applies to every locale. Legacy pages remain reachable,
// but are noindexed, removed from sitemaps and omitted from promoted guide catalogues.
// They can be restored by changing this list after a URL-level conversion review.
export const ARCHIVED_GUIDES = new Set([
    'pregnancy', 'backpackers', 'ski', 'schengen-refused', 'esta', 'ees-etias',
    'eu-flight-rules-2027', 'rental-car', 'worth-it', 'unrest-war'
]);
export const ARCHIVED_PRODUCTS = new Set(['student', 'family', 'digital-nomad', 'adventure']);
export const SENIOR_GUIDES = ['over-80', 'annual-over-65', 'pre-existing', 'evacuation-repatriation', 'medical-cover', 'cruise', 'cancellation', 'credit-card', 'cruise-over-65', 'usa-over-65', 'heart-conditions', 'long-stay-over-65', 'parents', 'diabetes', 'cancer', 'joint-replacement', 'partner-condition', 'medication-abroad', 'claims-process'] as const;
export const isArchived = (kind: 'guides' | 'products', key: string) =>
    (kind === 'guides' ? ARCHIVED_GUIDES : ARCHIVED_PRODUCTS).has(key);
