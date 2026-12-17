# IndexNow (Voyelis)

The public domain-ownership key is in `public/`; a DNS TXT record is not needed. Keep the existing sitemap index and sitemap files in place. The Netlify local build plugin has no extra dependencies and runs only on hosted production builds.

- Before deployment, it reads the previous live snapshot (or the sitemap on first installation) and compares the new generated HTML and canonical sitemap URLs. Added, changed and removed URLs are queued. For the first deployment, existing URLs without a changed sitemap lastmod are baselined, not bulk-resubmitted.
- After a successful deployment it checks that the snapshot belongs to that deployment and the key is accessible on `https://voyelis.com/`; only then does it POST changes to IndexNow. No submissions from local builds or deploy previews. The snapshot contains only public URLs, sitemap dates and SHA-256 fingerprints, and is marked noindex.
- Netlify build logs contain `[IndexNow]` messages. HTTP 200 or 202 is accepted by the API, not a guarantee of indexing. Temporary failures are retried during the deployment; persistent failures are logged without breaking the website. If the previous production state is unavailable, the plugin establishes a baseline rather than reporting false removals. Check Bing Webmaster Tools → IndexNow after a production deploy containing page changes.
- An underlying HTML change (including template/asset reference changes) counts as a change. The plugin does not submit URLs outside the canonical domain's sitemap or attempt to infer private/API routes.

Run `npm test` (or `node --test tests/indexnow.test.ts` for just these tests). The full Netlify build and live API check require a production deployment.
