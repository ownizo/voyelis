# Voyelis — Senior Travel Insurance

[![mcptry](https://mcptry.com/badge/io.github.ownizo/voyelis)](https://mcptry.com/servers/io.github.ownizo/voyelis)

**Travel well at every age.** — voyelis.com

Digital marketing and comparison platform specialising in senior travel insurance (65, 70, 80 and 90+), with complementary travel experiences, in **English, French and Spanish**. German, Dutch, Polish, Swedish and Danish were removed in December 2026 and answer 410. Voyelis does not sell insurance: offers come in real time from the HelloSafe Atlas API and are shown in Voyelis' own comparison form. The purchase happens on HelloSafe, in a checkout window on the same page (HELLO SAFE SAS, ORIAS 21008038). Run by Ownizo, Unipessoal Lda.

## Stack

Astro 6 (static pages + Netlify Functions for quotes, checkout, experiences, the MCP server, sales webhook and report), Tailwind CSS 4, Netlify Blobs.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build
```

## Structure

| Path | Content |
| --- | --- |
| `src/pages/[...path].astro` | Single router for every page in every language |
| `src/i18n/routes.ts` | Languages and localised URLs (`/`, `/fr`, `/es`) |
| `src/i18n/ui.ts` | All interface text, per language (slogan, home page, form, footer, cookie banner) |
| `src/views/` | Page templates (home, compare, experiences, guides, guide, about, legal) |
| `src/views/Experiences.astro`, `src/lib/viator.ts`, `src/pages/api/experiences/` | Tours, tickets, day trips and transfers from the Viator Partner API (affiliate). Env: `VIATOR_API_KEY`; strings in `src/i18n/experiences.ts` |
| `src/data/clusters.ts`, `src/i18n/clusters.ts` | Topic clusters: the only list of guides the site may have, with the main guide and tools of each topic |
| `src/i18n/tools.ts`, `src/lib/tool-logic.ts`, `src/views/Tool.astro` | Calculators and checklists: texts, arithmetic and page |
| `netlify/edge-functions/10-gone.js`, `netlify/lib/gone-paths.js` | 410 for removed languages and guides; merged guides are 301s in `public/_redirects` |
| `src/content/guides/<lang>/` | Guides (Markdown). `translationKey` links translations for hreflang |
| `src/content/legal/<lang>/` | Privacy policy, terms, cookie policy, legal notice |
| `src/components/QuoteForm.astro` | Comparison form, offer list, HelloSafe checkout window and email follow-up |
| `src/lib/insurance/web-quotes.ts`, `src/pages/api/quote.ts`, `src/pages/api/checkout.ts` | Quotes and checkout links for the form (Atlas API). Trip details are kept for 6 hours in Netlify Blobs |
| `src/lib/insurance/` | Atlas API client, web quotes, and the HelloSafe sales webhook (signature, storage, email) |
| `src/site.ts` | Brand, operator (Ownizo) and partner (HelloSafe) details |

## Editorial rules

- A new guide needs a place in a cluster, a version in all three languages and at least one primary source (`npm test` checks this). Improve an existing guide before adding one.
- No bulk generation. AI may help draft and translate; the methodology page says so. A person reads the text before it is published.
- One page per search intent. The home page presents the service, the senior page owns 65 to 79 with prices, the over-80 guide owns 80 and over, and `annual-over-65` owns annual cover from 65. Do not repeat their prices elsewhere.
- Prices come from dated records in `docs/price-reference-*.json`. The age-limit chart reads `src/data/age-limits.ts`.
- Never claim experience, reviews or credentials that cannot be shown.

## MCP server for AI assistants

`https://voyelis.com/mcp` is a [Model Context Protocol](https://modelcontextprotocol.io) server (Streamable HTTP, stateless, **no authentication, no API key**) that lets AI assistants (Claude, ChatGPT, Grok, Copilot, Cursor, custom agents) get live travel insurance quotes, compare offers and give the traveller a buy link. Code: `src/pages/mcp.ts`, `src/lib/mcp/`.

### Insurance provider, licence and territory

HELLO SAFE SAS (HelloSafe; RCS Rennes 883 069 593) is the regulated insurance broker providing the quotes, insurance distribution and external checkout. Regulator: Autorité de contrôle prudentiel et de résolution (ACPR), France; insurance broker registration: ORIAS 21008038 (COA). Licensed territory: France and the following EEA countries under freedom to provide services: Austria, Belgium, Bulgaria, Croatia, Cyprus, Czechia, Denmark, Estonia, Finland, Germany, Greece, Hungary, Iceland, Ireland, Italy, Latvia, Liechtenstein, Lithuania, Luxembourg, Malta, Netherlands, Norway, Poland, Portugal, Romania, Slovakia, Slovenia, Spain and Sweden. For residents outside the EEA (including the UK, USA and Canada), availability depends on the applicable law and eligible products; HelloSafe does not claim a local licence there. Where local rules require it, a locally authorised partner provides the policy. See https://hellosafe.com/terms and https://www.orias.fr/home/showIntermediaire/883069593. Voyelis (Ownizo, Unipessoal Lda.) is a marketing and comparison platform, not the insurance intermediary or insurer. This tool cannot bind, issue or purchase a policy, collect a premium or provide personalised regulated advice. The traveller reviews, applies and pays on the external HelloSafe or authorised partner checkout; the insurer is responsible for issuing the policy.

The insurance operations (`search_travel_insurance`, `compare_travel_insurance_offers`, `get_offer_details` and `get_purchase_link`) expose this regulatory information in their MCP definitions and insurance responses. The travel-experience tools search and retrieve Viator listings and link to Viator for bookings fulfilled by independent suppliers.

### Install

| Client | How |
| --- | --- |
| Claude (claude.ai / apps) | Settings → Connectors → Add custom connector → `https://voyelis.com/mcp` (no sign-in) |
| Claude Code | `claude mcp add --transport http voyelis https://voyelis.com/mcp` |
| ChatGPT | Settings → Apps/Connectors → Add custom MCP server → `https://voyelis.com/mcp`, no authentication |
| Cursor | [Add to Cursor](https://cursor.com/install-mcp?name=voyelis&config=eyJ1cmwiOiJodHRwczovL3ZveWVsaXMuY29tL21jcCJ9) or `{"mcpServers":{"voyelis":{"url":"https://voyelis.com/mcp"}}}` in `mcp.json` |
| VS Code (Copilot) | [Install in VS Code](https://vscode.dev/redirect/mcp/install?name=voyelis&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fvoyelis.com%2Fmcp%22%7D) or `{"servers":{"voyelis":{"type":"http","url":"https://voyelis.com/mcp"}}}` in `.vscode/mcp.json` |
| stdio-only clients | `npx -y mcp-remote https://voyelis.com/mcp` |

Step-by-step guide in EN/FR/ES: [voyelis.com/ai-assistants](https://voyelis.com/ai-assistants). Try: *"Compare travel insurance for two adults (35, 33) living in Germany going to Japan from 1 to 15 March."*

### Tools

| Tool | What it does |
| --- | --- |
| `search_travel_insurance` | Real-time quotes (HelloSafe Atlas `/api/v1/travel/quotes`); every offer has `key_cover` (readable main cover) and a tracked `buy_url` (`https://voyelis.com/go/<key>/<offer_id>`) |
| `compare_travel_insurance_offers` | 2-5 offers side by side (price, medical, repatriation, cancellation, baggage, liability, excesses) with buy links |
| `get_offer_details` | Full cover of one offer from the cached quote session (Netlify Blobs, trip data only) |
| `search_experiences` | Tours, attraction tickets, day trips, boat trips and airport transfers in a destination (Viator Partner API, affiliate), with ratings, from-prices in the chosen currency and Viator booking links |
| `get_experience` | Details of one experience (description, inclusions, meeting point, cancellation, price, booking link) |
| `get_purchase_link` | Tracked purchase link (`/api/v1/travel/links`, `clickRef` = `mcp:<assistant>:<random>`) behind a short `voyelis.com/go/…` URL |
| `search_travel_insurance_guides` / `get_travel_insurance_guide` | Voyelis guides and insurance pages (English, French, Spanish) |

Prompts: `senior_travel_insurance_quote` and `travel_insurance_quote`. When a traveller is 65 or older, `search_travel_insurance` adds `senior_checks` (age limits, pre-existing conditions, repatriation, cancellation) and links to the senior guides of the language. Every quote answer tells the assistant to show the price and the buy link (`assistant_instructions`). Tool descriptions list the trigger phrases in 10 languages so assistants pick the tool.

Payment, personal data and the policy stay on HelloSafe. Needs `ATLAS_KEY_ID` and `ATLAS_SIGNING_SECRET`. Quote sessions and buy-link aliases older than 6 h, and created purchase links once expired (≤ 30 days), are deleted hourly by `netlify/functions/prune-mcp-quotes.mts`. Health check: `/api/mcp-selftest?token=<MCP_SELFTEST_TOKEN>`.

Discovery: MCP Registry `io.github.ownizo/voyelis` (`server.json`, published by `.github/workflows/mcp-registry.yml` via GitHub OIDC when `server.json` changes on `main`; bump `version` for each update), Server Card at `/mcp/server-card` and `/.well-known/mcp/server-card.json`, AI Catalog at `/.well-known/ai-catalog.json` and `/.well-known/ard.json`, `/.well-known/mcp.json`, `/llms.txt`, `/llms-full.txt`, `glama.json` (Glama ownership). A browser opening `/mcp` is redirected to the setup guide.

### Measuring the MCP server

- **Clicks (no token).** `GET https://voyelis.com/api/mcp-stats?days=30` (public, counts only): assistants connected → quote searches → comparisons → purchase links → **buy clicks** (travellers opening a `voyelis.com/go/…` link; link previews and bots excluded), per assistant and per day. Each click is also sent to GA4 as the event `mcp_buy_click` (parameter `assistant`) when `GA4_API_SECRET` is set.

- **Attribution.** HelloSafe keeps the attribution on the subscription, not in the URL, and returns the `clickRef` we send in `POST /api/v1/travel/links` unchanged in the sale webhook (`data.clickRef`) and in `GET /sales`. `get_purchase_link` sends `mcp:<assistant>:<random>` (e.g. `mcp:claude:3fa9…`); sales with that prefix came through an AI assistant. The purchase URL also carries `utm_source=mcp&utm_medium=ai_assistant&utm_campaign=<assistant>` (HelloSafe's redirect ignores them). Optional env `ATLAS_MCP_LINK_CODE`: a HelloSafe tracked-link code to also split reporting on their side (ignored if HelloSafe rejects it).
- **Assistant name.** `initialize` → `params.clientInfo.name` (normalised: `claude`, `chatgpt`, `grok`, `cursor`, `gemini`…, otherwise a slug). The server is stateless, so `initialize` answers with an `Mcp-Session-Id` that carries the name (`vy1~<assistant>~<random>`, nothing stored); later calls use it, then the User-Agent, then `unknown`. The quote session also remembers who searched, for the purchase link.
- **Usage counters.** One small blob per tool call in Netlify Blobs store `voyelis-mcp-usage` (`events/<UTC day>/…`): tool, assistant, day, residence/destination country codes, language, error flag, purchase `clickRef`. No IP, no conversation, no personal data. Deleted after 400 days by `netlify/functions/prune-mcp-usage.mts`. Read: `GET /api/mcp-usage?days=7` (or `from`/`to`) with `Authorization: Bearer <REPORT_TOKEN>`; also returns sales by assistant. `/api/report` adds `by_source`.
- `npm test` runs the unit tests of the pure helpers (`tests/`).

## Adding a guide

Create `src/content/guides/<lang>/<slug>.md` with the frontmatter used by the existing guides. Use the same `translationKey` for the versions of one guide in different languages.

## Deploy

Netlify detects Astro automatically (build `npm run build`, publish `dist`). Set the environment variables listed in `.env.example` (the comparison form and the MCP server need the `ATLAS_*` keys, the experiences pages need `VIATOR_API_KEY`).
