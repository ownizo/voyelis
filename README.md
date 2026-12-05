# Voyelis

[![mcptry](https://mcptry.com/badge/io.github.ownizo/voyelis)](https://mcptry.com/servers/io.github.ownizo/voyelis)

**Go further. Fully covered.** — voyelis.com

Digital marketing and comparison platform for travel insurance, in **English, German, French and Spanish**. Voyelis does not sell insurance: offers come in real time from the embedded HelloSafe comparison widget, where the purchase also happens (HELLO SAFE SAS, ORIAS 21008038). Run by Ownizo, Unipessoal Lda.

Languages are limited to those supported by the HelloSafe subscription funnel (26 languages, no Chinese or Hebrew).

## Stack

Astro 6 (static pages + Netlify Functions for the MCP server, sales webhook and report), Tailwind CSS 4, Netlify Blobs.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build
```

## Structure

| Path | Content |
| --- | --- |
| `src/pages/[...path].astro` | Single router for every page in every language |
| `src/i18n/routes.ts` | Languages and localised URLs (`/`, `/de`, `/fr`, `/es`) |
| `src/i18n/ui.ts` | All interface text, per language (slogan, home page, form, footer, cookie banner) |
| `src/views/` | Page templates (home, compare, guides, guide, about, legal) |
| `src/content/guides/<lang>/` | Guides (Markdown). `translationKey` links translations for hreflang |
| `src/content/legal/<lang>/` | Privacy policy, terms, cookie policy, legal notice |
| `src/components/QuoteForm.astro` | HelloSafe comparison widget (ref, language, residence, trip type, events) |
| `src/lib/insurance/` | HelloSafe sales webhook (signature, storage, email) |
| `src/site.ts` | Brand, operator (Ownizo) and partner (HelloSafe) details |

## MCP server for AI assistants

`https://voyelis.com/mcp` is a [Model Context Protocol](https://modelcontextprotocol.io) server (Streamable HTTP, stateless, no authentication) that lets AI assistants (Claude, ChatGPT, Copilot, custom agents) compare live offers and hand the traveller a HelloSafe purchase link. Code: `src/pages/mcp.ts`, `src/lib/mcp/`.

| Tool | What it does |
| --- | --- |
| `search_travel_insurance` | Real-time quotes (HelloSafe Atlas `/api/v1/travel/quotes`) |
| `get_offer_details` | Full cover of one offer from the cached quote session (Netlify Blobs, trip data only) |
| `get_purchase_link` | Tracked HelloSafe link (`/api/v1/travel/links`, `clickRef` = `mcp-…`) |
| `search_travel_insurance_guides` / `get_travel_insurance_guide` | Voyelis guides and insurance pages |

Payment, personal data and the policy stay on HelloSafe. Needs `ATLAS_KEY_ID` and `ATLAS_SIGNING_SECRET`. Quote sessions older than 6 h are deleted hourly by `netlify/functions/prune-mcp-quotes.mts`. Public docs and setup guide for Claude, ChatGPT, Grok, Cursor and other clients, in EN/DE/FR/ES: `/ai-assistants`, `/de/ki-assistenten`, `/fr/assistants-ia`, `/es/asistentes-ia` (`src/views/Assistants.astro`, copy in `src/i18n/assistants.ts`). Health check: `/api/mcp-selftest?token=<MCP_SELFTEST_TOKEN>`. Discovery: `/.well-known/mcp.json`, `/llms.txt` and the official MCP Registry as `io.github.ownizo/voyelis` (`server.json`, published by `.github/workflows/mcp-registry.yml` via GitHub OIDC when `server.json` changes on `main`; bump `version` for each update).

## Adding a guide

Create `src/content/guides/<lang>/<slug>.md` with the frontmatter used by the existing guides. Use the same `translationKey` for the versions of one guide in different languages.

## Deploy

Netlify detects Astro automatically (build `npm run build`, publish `dist`). Set the environment variables listed in `.env.example` (only the sales webhook, notifications and report need them).
