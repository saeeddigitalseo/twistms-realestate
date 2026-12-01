# TWISTMS Real Estate — Clean Production Website

## Quick Start
1. Extract this ZIP folder (`twistms-realestate`).
2. Copy your `assets/logo/` and `assets/images/` folders into `twistms-realestate/assets/`.
3. Double-click `index.html` to open directly in any browser, or drag the `twistms-realestate` folder onto https://app.netlify.com/drop to publish live.

## Summary of Audit & Fixes Applied
- Removed all out-of-scope "Later" pages (`login.html`, `register.html`, `saved.html`, `agents.html`, `agent.html`, `testimonials.html`, `guides.html`, `guide.html`).
- Removed all references to houses, flats, rentals, and replaced "lot" with "plot" / "land".
- Removed all fabricated claims, fake statistics ("4,200+ properties", "4.9/5 rating"), fake street addresses, and fake email addresses.
- Unprovided details (addresses, email, opening hours) are set to `"To be confirmed"`.
- Sample plot photos carry the `"Sample photo"` watermark badge.
- Configured free CartoDB street tiles + Esri satellite tiles in `js/data.js` (no API keys required, works locally and online).

## v2 Professional Refinement
- New homepage: SEO hero (H1 targets "plots for sale across Pakistan"), docked search bar, facts strip, how-it-works, FAQ (with FAQPage schema), refined CTA.
- Motion (js/ui.js + CSS): hero slow zoom, line-by-line headline reveal, self-drawing survey-plot outline, count-up facts, scroll reveals, boundary-line draw on the process steps, calculator number tick. All disabled for prefers-reduced-motion.
- SEO: unique titles/descriptions, canonical + Open Graph + Twitter tags on every page, RealEstateAgent + WebSite + FAQPage JSON-LD, dynamic meta and Product schema on listing.html, sitemap with lastmod, robots.txt, noscript nav fallback.
- Netlify `_headers` added for security headers and asset caching.
- When the custom domain is ready: replace https://twistms-realestate.netlify.app/ everywhere (find and replace) and in sitemap.xml and robots.txt.

## v3 Full Redesign (Buy / Sell / Rent)
- New tagline: "Solid ground. Smart moves." New hero H1 targets "Plots & commercial land for sale and rent across Pakistan".
- Buy/Rent search tabs, For Sale / For Rent badges, `purpose` field in js/data.js (sample rental listings TW-2001 to TW-2003), purpose filter on listings.html.
- Bolder brand layout: dark green hero with live contour lines and floating listing cards, city ticker, bento categories, dark "Why TWISTMS" band, owner CTAs (sell / rent out), FAQ.
- Motion: hero line reveal, shimmer headline, scroll progress bar, 3D card tilt, marquee, count-up, process line draw, calculator tick (all respect reduced-motion).
- Replace sample rental listings and photos with real ones before launch.

## v4
- Brand colours taken from the real logo (dark green #435231, olive #667142, sage #989969, gold #bfa567). Logo files in assets/logo/.
- Both offices with addresses, hours and WhatsApp links (footer, contact, about, listing pages, schema). No "to be confirmed" text left.
- 16 sample listings (sale and rent) with brand-style illustrated images. Replace with real data and photos.
- Extra motion: logo watermark, button shine, header logo hover, skeleton loading, inner-page heading line. Mobile layouts tested at 360, 390, 768 and 1366 px on every page with no errors or horizontal scroll.
