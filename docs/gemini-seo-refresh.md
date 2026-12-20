# Gemini editorial refresh (EN and FR)

The workflow prepares reviewable changes to English and French Markdown guides and product pages. Legal texts, navigation, transactional forms, other locales and site-level route paths are not rewritten by the automated job. Site-wide shared copy and hubs need a separate editorial review.

## Credentials and running

1. Create a Google AI Studio API key in an eligible **unbilled** project (free usage is limited). Do not enable payments if the budget is zero.
2. Store the key as repository Actions secret `GEMINI_API_KEY`: https://github.com/ownizo/voyelis/settings/secrets/actions. Never put it in a repo file or chat.
3. In Actions > Gemini editorial and SEO drafts, run from main; select language and batch size. Default 12. Runs can be repeated after quota resets. The review branch is `automation/gemini-en-fr-content`. A 429 stops the batch instead of switching to a paid service.
4. Review the generated draft (all insurance and regulatory claims, current sources, titles, headings, URLs, and user value). Numeric and link checks are safeguards, not factual verification. A failure is skipped and reported in `docs/seo/latest-gemini-batch.json`. The branch is never automatically merged. GitHub Actions minutes may be subject to account usage limits.

Approved drafts are checkpointed in the migration manifest and excluded from subsequent batches. Rejected pages remain pending; their latest structured draft and validation error are retained in `docs/seo/rejected-gemini-drafts.json` on the review branch for repair (never rendered or published). Previously discarded drafts must be regenerated from their original pages. Existing links and numeric values are preserved. New links may point to existing source metadata, valid internal routes or approved official HTTPS sources whose availability is checked; editorial review must still confirm that these references support the associated claims.

## Migration mechanics

The filename is the localized path slug. Moving it updates the dynamic route, canonical tag, hreflang, translated key links, metadata and the existing sitemap generator. Translation keys, sources, FAQ, quote prefill and product information in frontmatter stay intact. The original publish date stays intact and the modification date is updated. The script updates explicitly written old URLs and appends permanent 301 redirects to `public/_redirects`. The data in `src/data/seo-migrations.json` records old-to-new paths and used model. Existing old slugs are reserved to prevent redirect chains. Build verification checks the final static pages and sitemap.

## Publication

Open/review the PR from the automation branch, merge only after editorial review and the verified build, then verify the Netlify production deployment. Spot-check a 301 redirect, HTTP 200 on the new URL, canonical, hreflang and `https://voyelis.com/sitemap-index.xml`. Keep redirects live. Submit the canonical sitemap in Google Search Console (property `sc-domain:voyelis.com` or the verified URL-prefix property). Do not submit a draft sitemap or use the deprecated sitemap ping endpoint. IndexNow's existing deployment hook is independent of Google. Submitting a sitemap does not guarantee ranking recovery.

## Spanish phase
Published EN/FR remains immutable except necessary localized internal link targets. Use `--locale es` (the `both` option remains EN/FR only). The ES branch is `automation/gemini-es-content`; the homepage/editorial staging branch is `automation/voyelis-homepage-es`. Spanish rejected and batch checkpoints use `docs/seo/rejected-gemini-drafts-es.json` and `docs/seo/latest-gemini-batch-es.json`; editorial patches, when available, use `docs/seo/editorial-review-es.json`. All 127 guides and 6 products must receive a reviewed draft; homepage remains `/es`. Generation uses the existing unbilled Gemini project only. Never publish before editorial review and the built URL, canonical, reciprocal language, sitemap and internal-link checks pass. No regenerating EN/FR.
