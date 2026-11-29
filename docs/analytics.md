# Voyelis — measurement and monthly report

## Browser events (Google Tag Manager)

`src/components/Analytics.astro` pushes events to `dataLayer` **only after the visitor accepts "Statistics"** in the cookie banner (events raised before consent are queued and discarded if consent is refused). GTM loads only if `PUBLIC_GTM_ID` is set in Netlify.

| Event | Where | Parameters |
| --- | --- | --- |
| `article_view` | Guide or commercial page view | `language`, `page_type`, `slug` (translationKey), `category` |
| `article_to_comparator_click` | Click from a guide/commercial page to the comparator | + `cta_position` (intro, mid, end, hero, link), `destinations`, `purpose` |
| `comparator_start` | Comparison form submitted | `purpose`, `destinations` (ISO codes), `travellers` (count), `cancellation` |
| `quote_results` | Comparison answered | `status`, `offers` (count), `purpose` |
| `outbound_purchase_click` | Click to the HelloSafe checkout | `insurer`, `value`, `currency` (price shown) |

No personal, medical or contact data is sent in any event. An outbound click is **not** a sale.

## Confirmed purchases and commission

Purchases and commissions are recorded **only** from HelloSafe sale webhooks (`/api/webhooks/hellosafe`, signed), in live mode. The webhook links the sale to the Voyelis quote reference (`clickRef`) and stores the page where the comparison started — the referring article when the visitor came from a guide (`source.referrer`), otherwise the comparator page.

## Monthly report

`GET /api/report?month=YYYY-MM` with header `Authorization: Bearer <REPORT_TOKEN>` returns, per starting page: comparisons, comparisons with offers, outbound clicks, confirmed and cancelled sales, and commission by currency.

## Pending configuration (not done in this release — no access)

- **Netlify env:** set `REPORT_TOKEN` to enable the report; set `PUBLIC_GTM_ID` if GTM is wanted.
- **GTM container:** create GA4 event tags for the five events above (triggers on the custom event names).
- **Google Search Console:** verify the `voyelis.com` property and submit `https://voyelis.com/sitemap-index.xml`. Organic clicks, impressions, non-branded traffic and CTR come from Search Console and are not part of `/api/report`; combine both monthly (export Search Console performance by page and join on the URL).
- **HelloSafe:** confirm the sale webhook is configured to `https://voyelis.com/api/webhooks/hellosafe` with the shared secret.
