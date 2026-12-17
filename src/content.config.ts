import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TRIP_PURPOSES } from './lib/insurance/types';

const lang = z.enum(['en', 'de', 'fr', 'es', 'nl', 'pl', 'sv', 'da']);

/**
 * Comparator prefill used by the contextual CTAs. Only parameters the compare form really reads
 * (src/components/QuoteForm.astro): destinations (ISO codes), ages, purpose, cancellation, extreme.
 */
const compare = z
    .object({
        destinations: z.array(z.string().regex(/^[A-Z]{2}$/)).max(5).optional(),
        ages: z.array(z.number().int().min(0).max(120)).max(8).optional(),
        purpose: z.enum(TRIP_PURPOSES).optional(),
        cancellation: z.boolean().optional(),
        extreme: z.boolean().optional()
    })
    .optional();

/** Primary sources (official sites, regulations, contractual documentation) shown under the article. */
const sources = z.array(z.object({ title: z.string(), url: z.url() })).default([]);

/**
 * Policies highlighted above the comparator on a commercial page. Each group is shown to visitors
 * whose country of residence is in that market ('eea' = EU/EEA + Switzerland, 'intl' = everywhere else),
 * because the HelloSafe widget does not offer the same policies in every country (src/components/ProductPicks.astro).
 */
const picks = z
    .object({
        title: z.string(),
        intro: z.string().optional(),
        button: z.string(),
        disclaimer: z.string(),
        groups: z.array(
            z.object({
                market: z.enum(['eea', 'intl', 'all']),
                items: z.array(z.object({ name: z.string(), insurer: z.string(), badge: z.string().optional(), points: z.array(z.string()).max(5) })).max(3),
                note: z.string().optional()
            })
        )
    })
    .optional();

const faqs = z.array(z.object({ q: z.string(), a: z.string() })).default([]);

// Guides: src/content/guides/<lang>/<slug>.md → /<guides-path>/<slug>
// `translationKey` links the versions of the same guide in different languages (hreflang).
// Internal links can be written as [text](key:<translationKey>), [text](product:<key>) or [text](page:<PageKey>):
// they are resolved to the localised URL at build time (src/lib/links.ts).
const guides = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
    schema: z.object({
        lang,
        translationKey: z.string(),
        title: z.string(),
        /** Short title for Google (max. 60 characters); the H1 keeps `title`. */
        seoTitle: z.string().max(60).optional(),
        description: z.string().max(200),
        category: z.enum(['essentials', 'cancellation', 'destinations', 'medical', 'trip-types', 'claims', 'buying', 'visas', 'markets']),
        pubDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        readingTime: z.number().int(),
        featured: z.boolean().default(false),
        /** Editorial trip-planning guide, shown in the French/Spanish travel hub. */
        planning: z.boolean().default(false),
        order: z.number().int().default(100),
        /** Label of the contextual CTA, e.g. "Compare travel insurance for Japan". */
        ctaLabel: z.string().optional(),
        compare,
        picks,
        /** Short direct answer shown in a box at the top of the page (playbook for pages near page 1). **bold** allowed. */
        answer: z.string().max(600).optional(),
        /** Embed the HelloSafe comparator right below the direct answer (guides) or move it there (commercial pages). */
        quoteWidget: z.boolean().default(false),
        /** Show the dated table of indicative prices from real quotes (src/data/price-reference.ts). */
        priceTable: z.boolean().default(false),
        /** translationKeys of guides to suggest first under "Keep reading". */
        related: z.array(z.string()).default([]),
        sources,
        faqs
    })
});

// Commercial pages: src/content/products/<lang>/<slug>.md → /<insurance-path>/<slug>
// One page per traveller profile, with the comparator embedded and prefilled.
const products = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
    schema: z.object({
        lang,
        translationKey: z.string(),
        title: z.string(),
        seoTitle: z.string().max(60).optional(),
        description: z.string().max(200),
        /** Short name used in cards and navigation ("Family", "Seniors"…). */
        label: z.string(),
        pubDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        order: z.number().int().default(100),
        ctaLabel: z.string().optional(),
        compare,
        picks,
        /** Short direct answer shown in a box at the top of the page (playbook for pages near page 1). **bold** allowed. */
        answer: z.string().max(600).optional(),
        /** Embed the HelloSafe comparator right below the direct answer (guides) or move it there (commercial pages). */
        quoteWidget: z.boolean().default(false),
        /** Show the dated table of indicative prices from real quotes (src/data/price-reference.ts). */
        priceTable: z.boolean().default(false),
        related: z.array(z.string()).default([]),
        sources,
        faqs
    })
});

// Legal pages: src/content/legal/<lang>/<key>.md
const legal = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
    schema: z.object({
        lang,
        key: z.enum(['privacy', 'terms', 'cookies', 'notice']),
        title: z.string(),
        description: z.string().max(200)
    })
});

export const collections = { guides, products, legal };
