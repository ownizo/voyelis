/**
 * Indicative travel insurance prices, read from live HelloSafe quotes (Voyelis MCP server, search_travel_insurance,
 * mode "live") on 10 December 2026. Never edit by hand: re-collect the quotes and replace the numbers and the date.
 *
 * Scenario for every row: 1 traveller aged 35, 14 days (1–14 March 2027), single trip, holiday, no cancellation cover,
 * resident in the market's country; prices in the residence currency as returned by HelloSafe.
 * - from300k: cheapest offer with at least EUR 300,000 of medical expenses abroad (hospital-only Schengen plans with
 *   EUR 30,000–80,000 are left out on purpose, they are not comparable for a holiday).
 * - median: median price of all offers returned for that trip.
 * - offers: number of offers returned.
 */
export const PRICE_REF_COLLECTED = '2026-12-10';
export const PRICE_REF_SCENARIO = { travellers: 1, age: 35, days: 14, start: '2027-03-01', end: '2027-03-14' } as const;

export type PriceRow = { destination: string; from300k: number; median: number; offers: number };
export type PriceMarket = { currency: string; rows: PriceRow[] };

export const PRICE_REF: Record<'GB' | 'FR' | 'ES', PriceMarket> = {
    GB: {
        currency: 'GBP',
        rows: [
            { destination: 'ES', from300k: 28.92, median: 48.1, offers: 6 },
            { destination: 'TH', from300k: 28.92, median: 50.55, offers: 6 },
            { destination: 'US', from300k: 41.17, median: 82.34, offers: 6 }
        ]
    },
    FR: {
        currency: 'EUR',
        rows: [
            { destination: 'ES', from300k: 33.34, median: 56.16, offers: 15 },
            { destination: 'TH', from300k: 33.34, median: 70.06, offers: 15 },
            { destination: 'US', from300k: 44.3, median: 96.05, offers: 15 }
        ]
    },
    ES: {
        currency: 'EUR',
        rows: [
            { destination: 'IT', from300k: 33.34, median: 55.37, offers: 13 },
            { destination: 'TH', from300k: 33.34, median: 61.02, offers: 13 },
            { destination: 'US', from300k: 44.3, median: 94.92, offers: 13 }
        ]
    }
};
