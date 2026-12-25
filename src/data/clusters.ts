// Topic clusters: the single source of truth for how guides are organised. A guide that is not listed here does not
// belong on the site (tests/clusters.test.ts). Each cluster has one main guide (pillar), its supporting guides and its tools.
export const CLUSTER_KEYS = ['choosing', 'cancellation', 'health', 'problems', 'entry', 'destinations', 'trips'] as const;
export type ClusterKey = (typeof CLUSTER_KEYS)[number];
export type ClusterTool = 'policy' | 'cards' | 'cancellation' | 'age' | 'claims' | 'flight' | 'entry' | 'annual' | 'checklist' | 'medical';

export const CLUSTERS: Record<ClusterKey, { pillar: string; guides: string[]; tools: ClusterTool[] }> = {
    choosing: { pillar: 'what-it-covers', guides: ['how-to-compare', 'cost', 'worth-it', 'credit-card', 'when-to-buy', 'buy-abroad'], tools: ['policy', 'cards'] },
    cancellation: { pillar: 'cancellation', guides: ['cancellation-reasons', 'cfar', 'cancellation-only-vs-full'], tools: ['cancellation'] },
    health: { pillar: 'pre-existing', guides: ['ehic', 'evacuation-repatriation', 'pregnancy', 'heart-conditions', 'diabetes', 'cancer', 'joint-replacement', 'partner-condition', 'medication-abroad', 'annual-over-65', 'over-80', 'parents'], tools: ['age', 'medical'] },
    problems: { pillar: 'accident-hospital', guides: ['claims-process', 'flight-delay-cancellation', 'eu-flight-rules-2027', 'missed-flight', 'luggage', 'rental-car', 'unrest-war'], tools: ['claims', 'flight'] },
    entry: { pillar: 'mandatory', guides: ['schengen', 'schengen-refused', 'esta', 'ees-etias'], tools: ['entry'] },
    destinations: { pillar: 'medical-cover', guides: ['usa', 'usa-over-65', 'canada', 'japan', 'thailand', 'southeast-asia', 'australia', 'uae', 'turkey'], tools: ['medical', 'entry'] },
    trips: { pillar: 'annual', guides: ['cruise-over-65', 'long-stay-over-65', 'cruise', 'ski', 'backpackers'], tools: ['annual', 'checklist'] }
};

export const clusterGuides = (key: ClusterKey) => [CLUSTERS[key].pillar, ...CLUSTERS[key].guides];
export const clusterOf = (guide: string) => CLUSTER_KEYS.find((k) => clusterGuides(k).includes(guide));
