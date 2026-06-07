# SEO Improvement Plan — biospin.hu

Findings from a code-level audit (2026-06-07), ranked roughly by expected impact.

## 1. Richest content is invisible to crawlers (highest leverage) — ✅ DONE
The "Referencia Munkáink" carousel has 9 items with unique, keyword-rich
descriptions (e.g. "Injekció töltő üzemi eszközök – Ampullák kezeléséhez,
töltéséhez...") defined in `texts.js`, but they were being injected via JS
into an empty `<div id="carousel-track">`.

**Fixed**: static markup for all 9 items (incl. visually-hidden `.sr-only`
descriptions, matching content shown in the lightbox) now ships in the raw
HTML; the JS render path was changed from `appendChild` (which would have
duplicated the static items) to an `innerHTML` replace, matching the existing
services-grid pattern. Verified with Playwright: 9 items in the rendered DOM
(no duplication), all 9 product names + descriptions present in the raw HTML
response for non-JS crawlers.

Compare to About/Services/Hero, which already have static fallback text baked
into the HTML (good progressive enhancement) — the carousel doesn't.

Why it matters:
- Google renders JS in a slower, budget-limited second pass; content that only
  appears post-render is indexed later and less reliably than static HTML
- Bing, social-link previews, and AI crawlers generally don't execute JS at
  all and would see nothing here
- This is exactly the kind of specific, long-tail terminology people search
  for ("injekció töltő berendezés", "présszerszám felújítás") — and it's
  currently not indexable

**Fix direction**: pre-render this section into static HTML the same way
About/Services already are; let JS enhance (carousel behavior) rather than
originate the content.

## 2. One page = one ranking opportunity
`sitemap.xml` lists exactly one URL, and the whole site is a single page with
anchor sections (#about, #services, #products, #why, #contact). That caps how
many distinct queries the site can compete for — one page can't carry deep
topical authority for "nyomástartó edény gyártás", "biotechnológiai eszköz
fejlesztés", and "présszerszám gyártás" simultaneously without diluting itself.

**Fix direction**: split flagship services/products into their own indexable
pages (even thin ones linking back to the main site) — gives Google more entry
points and each page room to rank for its own keyword cluster. Likely the
single biggest architectural lever available.

## 3. Page weight / Core Web Vitals — ✅ DONE
- `assets/gallery/` was **41MB** of JPEGs (up to 1.5MB each, ~1500px on the
  long edge — already resized, just heavily/inefficiently compressed),
  served via the lightbox (`localImages` in `texts.js`)
- Hero image was a 716KB PNG, displayed via CSS `background:` — almost
  certainly the page's LCP (Largest Contentful Paint) element
- Only **one** `loading="lazy"` existed across the whole page

**Fixed (non-destructively — originals untouched)**: generated `.webp`
siblings for all 51 gallery photos + the hero image with `sharp`
(quality 78) — **41.7MB → 4.7MB, an 89% reduction**. The hero CSS background
now points directly at `biospin-hero.webp` (64K vs 716K). The lightbox loader
(`showLbImage`) now tries the `.webp` sibling first and falls back to the
original JPEG/PNG on load failure — verified both the happy path (loads
`DSC05588.webp`) and the fallback path (loads `DSC05588.JPG` when the `.webp`
is artificially removed) with Playwright. Added `loading="lazy"` to the
below-the-fold footer logo and footer Facebook icon (both static fallback and
JS-rendered versions); nav-bar instances stay eager since they're above the
fold.

No code changes were needed in `texts.js` — the WebP path is derived at
runtime from the existing `localImages` paths via extension-swap, so the
data file keeps pointing at the originals as the source of truth.

## 4. Structured data: one dead schema, one missed opportunity
- `BreadcrumbList` JSON-LD has a single item ("Kezdőlap") — Google needs ≥2
  levels to render an actual breadcrumb rich result, so it's currently a
  no-op. Either drop it or build it out once real sub-pages exist.
- The existing `OfferCatalog` / `Service` entries could be extended with
  `image` properties (or `Product` schema) using the rich descriptions already
  in the data files — raises odds of rich results and Google Images
  visibility for specific product searches.

## 5. Off-page signals (often bigger than on-page for local B2B)
- `sameAs` in the JSON-LD currently lists only Facebook. Adding a LinkedIn
  company page, Google Business Profile, and relevant Hungarian industrial
  directories strengthens Google's confidence in the business entity and
  supports Knowledge Panel eligibility.
- For a `ManufacturingBusiness` with a defined service radius, an actively
  maintained **Google Business Profile** (photos, posts, reviews) is often the
  dominant driver of local search visibility — verify one exists and matches
  the site's name/address/phone (NAP consistency).

## 6. Minor housekeeping
- `text-library.json` looks orphaned — not referenced anywhere in the code,
  and even carries a stale email (`info@biospin.hu` vs. the live
  `biospinkft@biospin.hu`). No SEO impact since it isn't served, but worth
  cleaning up to avoid confusion later.
- Several carousel items link to `https://ww.biospin.hu/cloud/...` — looks
  like a typo for `www.` — so those external gallery links are currently dead.

---

## Suggested order of attack
1. ~~Pre-render the product carousel content into static HTML (#1)~~ ✅ done
2. ~~Optimize/compress gallery + hero images, add broad lazy-loading (#3)~~
   ✅ done — 41.7MB → 4.7MB via WebP derivatives (89% smaller), originals
   kept as fallback
3. Plan out dedicated service/product landing pages (#2)
4. ~~Clean up structured data — drop `BreadcrumbList`, add `image` to the
   business entity~~ ✅ done (skipped per-service `OfferCatalog` images — no
   clean 1:1 mapping exists between the 5 services and existing photos;
   would create misleading structured data. Better fit for `Product` schema
   on the carousel items, which do have natural image associations.)
5. Audit and strengthen off-page profiles: Google Business Profile, LinkedIn,
   directories, `sameAs` (#5)
6. ~~Housekeeping: remove orphaned `text-library.json`, fix the `ww.biospin.hu`
   typo in gallery links~~ ✅ done — but note the underlying link is still
   dead either way (`/cloud/` path 404s on both `ww.` and `www.` hosts); the
   "Bútorok" carousel item has no `localImages` fallback and its lightbox
   gallery is currently broken. Needs either real photos added as
   `localImages`, a working share link, or removing that item's gallery
   feature — none of which I can supply myself.

### New finds during implementation
- `og:image` / `twitter:image` point to `assets/biospin-og-image.jpg`, which
  **doesn't exist** (404, not present locally either) — link previews on
  Facebook/LinkedIn/WhatsApp/X currently show no image. Needs a purpose-made
  1200×630 JPEG (or a generated derivative of an existing asset).

---

## Related: stale Google sitelinks cleanup (in progress, separate from above)
Old DokuWiki-era URLs (`doku.php?id=allas`, `?id=management`, etc.) are still
showing as sitelinks in search results despite returning real 404s.
- [x] Submitted removal requests via Search Console (Indexing → Removals)
- [ ] Request re-indexing of `https://biospin.hu/` via URL Inspection tool
- [x] Added `.htaccess` to force a single canonical host
      (`https://biospin.hu/`, no `www`, HTTPS-only) — needs to be uploaded to
      the live web root and verified with `curl -sI http://www.biospin.hu/`
      (expect `301` → `Location: https://biospin.hu/`)
- [ ] Monitor `site:biospin.hu` over the following weeks for old URLs to drop
      out and new sitelinks to regenerate
