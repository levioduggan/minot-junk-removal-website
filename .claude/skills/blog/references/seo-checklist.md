# On-page SEO checklist — what's automatic vs. what needs judgment

The template handles most of the technical checklist automatically. This is the short list of what still needs a real decision on every post.

## Handled by the template — verify, don't reinvent
Canonical URL, OG tags, Twitter Card, favicon, all 4 JSON-LD blocks (BlogPosting, BreadcrumbList, FAQPage, LocalBusiness), skip-link, `<main>` landmark, breadcrumb, byline, published/updated dates, back-to-top button, heading hierarchy (H1 → H2 → H3, no skips), semantic HTML. If you find yourself re-typing any of this from scratch instead of filling in the template's placeholders, stop — something's gone wrong.

## Needs a real decision every time

- **Title tag**: 50-60 characters, primary keyword near the start. Check the length before committing.
- **Meta description**: 150-160 characters, keyword + concrete benefit/number + soft CTA. Check the length — this is the single most commonly-missed constraint (the first pass on the basement post ran 184 characters and had to be trimmed).
- **URL slug**: `primary-keyword-location.html`, lowercase, hyphens, no stop words, under 60 characters.
- **Featured-snippet answer**: the opening paragraph must directly answer the primary query — see `references/article-body-structure.md`.
- **Word count**: within 20% of the top-3 competitor average — this comes out of the SERP research step, not a fixed number.
- **FAQ questions**: must come from real "People Also Ask" patterns / the actual competing pages, not invented from nothing.
- **Internal links**: 3-5, descriptive anchor text, contextually placed (not a bare list at the bottom).
- **External links**: 2-3 to verified real .gov/.edu/authority sources — verify every URL with WebSearch before inserting it.
- **Read time**: word count ÷ 200, rounded.

## Out of scope for a blog post (don't add these here)
LocalBusiness address/hours beyond what's in the template's schema, a physical map embed, conversion-heavy elements like an embedded quote form — those belong on service/landing pages, not blog posts. The on-page checklist itself scopes "conversion elements" to service pages only; respect that scope.
