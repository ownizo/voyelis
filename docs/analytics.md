# Voyelis — measurement and monthly report

## Browser events (Google Tag Manager)

`src/components/Analytics.astro` pushes events to `dataLayer` **only after the visitor accepts "Statistics"** in the cookie banner (events raised before consent are queued and discarded if consent is refused). GTM container `GTM-PFMNNKHM` loads on every page (override with `PUBLIC_GTM_ID` in Netlify), always under Google Consent Mode v2 (denied by default).

| Event | Where | Parameters |
| --- | --- | --- |
| `article_view` | Guide or commercial page view | `language`, `page_type`, `slug` (translationKey), `category` |
| `article_to_comparator_click` | Click from a guide/commercial page to the comparator | + `cta_position` (intro, mid, end, hero, link), `destinations`, `purpose` |
| `hellosafe_quote_viewed` | HelloSafe widget shows prices | data sent by HelloSafe (number of offers, trip type, currency) + `purpose` |
| `hellosafe_offer_clicked` | Click on an offer in the widget | data sent by HelloSafe (insurer, price, position) + `purpose` |
| `hellosafe_sale_confirmed` | Sale confirmed in the widget | data sent by HelloSafe (value, currency, order number) + `purpose` |
| `purchase` | Same sale, as GA4's standard purchase event (key event, revenue) | `transaction_id`, `value`, `currency`, `items` |

All events go to the GTM `dataLayer` and straight to GA4 (`gtag('event', …)`), so they appear in GA4 without extra GTM tags. In GA4, mark `hellosafe_sale_confirmed` (or rely on `purchase`) as a key event.

The three widget events come from `postMessage` (`hellosafe:embed:event`, origin `https://hellosafe.com`) and are forwarded in `src/components/QuoteForm.astro`. HelloSafe sends no personal data in them.

## Confirmed purchases and commission

The reference figures for sales and commission are the HelloSafe sale webhooks (`/api/webhooks/hellosafe`, signed with `ATLAS_WEBHOOK_SECRET`), in live mode. Each one is stored in Netlify Blobs and emailed to `NOTIFY_TO`.

## Monthly report

`GET /api/report?month=YYYY-MM` with header `Authorization: Bearer <REPORT_TOKEN>` returns confirmed and cancelled sales and commission by currency for the month.

## Pending configuration

- **Netlify env:** set `REPORT_TOKEN` to enable the report; set `PUBLIC_GTM_ID` if GTM is wanted.
- **GTM container:** create GA4 event tags for the events above (triggers on the custom event names).
- **Google Search Console:** verify the `voyelis.com` property and submit `https://voyelis.com/sitemap-index.xml`.
- **HelloSafe:** confirm the sale webhook is configured to `https://voyelis.com/api/webhooks/hellosafe` with the shared secret.
