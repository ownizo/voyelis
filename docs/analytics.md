# Voyelis — measurement and monthly report

## Browser events (Google Tag Manager)

`src/components/Analytics.astro` pushes events to `dataLayer` **only after the visitor accepts "Statistics"** in the cookie banner (events raised before consent are queued and discarded if consent is refused). GTM container `GTM-PFMNNKHM` loads on every page (override with `PUBLIC_GTM_ID` in Netlify), always under Google Consent Mode v2 (denied by default).

| Event | Where | Parameters |
| --- | --- | --- |
| `article_view` | Guide or commercial page view | `language`, `page_type`, `slug` (translationKey), `category` |
| `article_to_comparator_click` | Click from a guide/commercial page to the comparator | + `cta_position` (intro, mid, end, hero, link), `destinations`, `purpose` |
| `hellosafe_quote_viewed` | The comparison form shows prices | `purpose`, `offers` (number), `residence`, `destinations` |
| `hellosafe_offer_clicked` | Click on an offer in the list | `purpose`, `insurer`, `value`, `currency` |
| `hellosafe_sale_confirmed` | Sale confirmed in the HelloSafe checkout window | data sent by HelloSafe (value, currency, order number) + `purpose` |
| `sale_confirmed` | Same sale, under the name used for the GA4 key event | `transaction_id`, `value`, `currency`, `source_of_sale=api` |
| `purchase` | Same sale, as GA4's standard purchase event (key event, revenue) | `transaction_id`, `value`, `currency`, `items` |

All events go to the GTM `dataLayer` and straight to GA4 (`gtag('event', …)`), so they appear in GA4 without extra GTM tags. In GA4 the key events are `purchase`, `hellosafe_offer_clicked` and `sale_confirmed` (plus the default `qualify_lead` / `close_convert_lead`).

`src/components/QuoteForm.astro` sends the quote and offer events itself. The sale events come from the checkout window by `postMessage` (`hellosafe:embed:event`, origin `https://hellosafe.com`). Before 20 December 2026 all of them came from the HelloSafe widget, with `source_of_sale=widget`. HelloSafe sends no personal data in them.

## Confirmed purchases and commission

The reference figures for sales and commission are the HelloSafe sale webhooks (`/api/webhooks/hellosafe`, signed with `ATLAS_WEBHOOK_SECRET`), in live mode. Each one is stored in Netlify Blobs (re-deliveries are ignored) and emailed to `NOTIFY_TO`. With `GA4_API_SECRET` set in Netlify (GA4 Measurement Protocol API secret; `GA4_MEASUREMENT_ID` optional, default `G-VV35723ZSG`), every live confirmed sale is also sent to GA4 as `sale_confirmed` (value = commission, `source_of_sale=hellosafe_webhook`) with no browser identifier. Test-mode events (`liveMode`/`livemode` = false) are never sent. If the secret is set, the browser `sale_confirmed` (`source_of_sale=api`) can double count the same sale: filter on `source_of_sale` or drop the browser one.

## Monthly report

`GET /api/report?month=YYYY-MM` with header `Authorization: Bearer <REPORT_TOKEN>` returns confirmed and cancelled sales and commission by currency for the month. Test-mode events stay stored but are excluded from the totals and listed under `excluded_test_events`.

## Pending configuration

- **Netlify env:** set `REPORT_TOKEN` to enable the report; set `PUBLIC_GTM_ID` if GTM is wanted.
- **GTM container:** create GA4 event tags for the events above (triggers on the custom event names).
- **Google Search Console:** verify the `voyelis.com` property and submit `https://voyelis.com/sitemap-index.xml`.
- **HelloSafe:** confirm the sale webhook is configured to `https://voyelis.com/api/webhooks/hellosafe` with the shared secret.

## Tráfego de bots e sondas (10 dez 2026)

Nos logs do Netlify (7 dias, 3–10 dez 2026) havia ~30 pedidos por caminho a `/wp-login.php`, `//xmlrpc.php` e `/*/wp-includes/wlwmanifest.xml` — scanners, não pessoas. Desde este PR:

- `public/_redirects` responde a esses caminhos com a página 404 estática (sem correr a função SSR);
- `src/middleware.ts` devolve 404 imediato para qualquer caminho de sonda que ainda chegue à função.

Ao ler o tráfego no Netlify Observability, filtrar `UserAgentCategory = browser` e `ContentType = text/html`, e ignorar as categorias `crawler`, `ai-agent`, `tooling` e os caminhos de sonda. O GA4 já exclui bots conhecidos; o contador do MCP (`/api/mcp-usage`) já exclui os nossos testes (`selftest`).
