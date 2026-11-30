/** Trip purposes accepted in content front matter (`compare.purpose`); mapped to HelloSafe widget intents in QuoteForm.astro. */
export const TRIP_PURPOSES = [
    'leisure',
    'business',
    'annual',
    'schengen',
    'cancellation',
    'study',
    'working-holiday',
    'cruise',
    'nomad',
    'expat',
    'au-pair',
    'humanitarian'
] as const;
export type TripPurpose = (typeof TRIP_PURPOSES)[number];
