# HelloSafe widget: residence and currency defaults (checked 15 Dec 2026)

- **Residence** is ours to set. `QuoteForm.astro` passes `data-residence` to the loader, which adds `countryResidence=XX` to the iframe URL. Order: `?residence=` → visitor country from `/api/geo` (cached in sessionStorage `vy-geo`) → page language default (en GB, de DE, fr FR, es ES, nl NL, pl PL, sv SE, da DK).
- **Currency** is not configurable. The loader (`atlas.hellosafe.com/widget.js`) has no currency option and the app ignores `currency=` in the URL. HelloSafe picks it from the visitor's IP country, or from `tripInfo.currency` in its own localStorage once the visitor has changed it. A visitor whose IP geolocates to the US sees USD whatever the page language is.
- **Observed race**: in headless tests the app sometimes shows the IP country (US) instead of the `countryResidence` we pass (intermittent, same URL, same page). It is inside HelloSafe's app; the fix has to come from HelloSafe.
- Nothing to change on our side. If HelloSafe adds a `data-currency` option or makes `countryResidence` authoritative, wire it in `QuoteForm.astro` where the loader script is created.
