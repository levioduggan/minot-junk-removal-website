---
name: blog
description: Generate and publish a complete, on-brand, SEO-optimized blog post for the Dumpster Dudes website — picks the next keyword from the SEO keyword CSVs, builds a keyword cluster, researches the competing top-3 Google results, writes in the established Dumpster Dudes voice (humor/opinions/stories/stats from refrences/*.md), sources real or Pexels images, and publishes it using the exact same locked technical-SEO template as every other post. Use this whenever the user says "/blog", asks to write or publish a new blog post, wants another SEO blog post generated, asks to "add a blog post about X," or wants to keep growing the blog — this is the standard, repeatable pipeline for every future post on this site, not a one-off process to re-derive.
---

# /blog — Dumpster Dudes blog post generator

This skill exists so every future blog post gets the exact same rigor as the first one (`basement-cleanout-cohasset-ma.html`) without re-deriving the whole process from scratch each time. The technical structure is **locked** in `templates/blog-post-template.html` — every post uses it byte-for-byte in the head/header/footer, so "same page structure every time" is enforced by copying a file, not by remembering to.

Work through these steps in order. Don't skip the research or voice steps to save time — a post that's technically correct but generic (wrong voice, no real SERP research, stock-feeling images) defeats the point of this being *the* Dumpster Dudes blog process rather than generic AI SEO output.

## 0. Check what's already available

Before doing anything, read:
- `refrences/used-keywords.md` — what's already published, so you don't repeat a keyword
- `refrences/voice.md`, `refrences/humour.md`, `refrences/opinions.md`, `refrences/stories.md`, `refrences/stats.md` — the brand material every post draws from
- `dumpster_dudes_seo_keywords.csv` and `service_keywords.csv` — the keyword universe

If the user named a specific keyword or topic in their request, use that (skip step 1's selection logic, but still log it in `used-keywords.md` the same way). Otherwise proceed to step 1.

## 1. Pick the keyword

Read both keyword CSVs. Cross-reference against `refrences/used-keywords.md` to exclude anything already published. From what's left, prefer:
- Lower "Expected Difficulty" / "Estimated Competition" (easier to actually rank)
- Higher "Priority" (lower row number = higher priority in both CSVs)
- Topics that suit **informational/guide content** (cleanouts, item-specific removal, "how much does X cost" style queries) over pure transactional/location keywords that are better served by a dedicated landing page (e.g., "dumpster rental South Shore MA" — that's a landing-page keyword, not a blog topic; use judgment, don't force it into an unnatural guide format)

If a cluster CSV from a previous post (`*-keyword-cluster.csv`) has a "Next Post Idea" row, that's a pre-vetted candidate — check those first.

State which keyword you picked and why, briefly, before moving on.

## 2. Build the keyword cluster

Same pattern as `basement-cleanout-cohasset-ma-keyword-cluster.csv`: a CSV with columns `Role, Keyword, Source, Intent, Used In Post`. Pull real supporting keywords from the two CSVs (mark source as the CSV + row), add generated long-tail/FAQ-style keywords (mark source as "New (generated)"), and include 2-4 "Next Post Idea" rows for future runs. Save as `<slug>-keyword-cluster.csv` in the project root.

## 3. Research the competing pages

1. `WebSearch` the exact primary keyword.
2. Identify the top 3 *distinct, substantive* organic results (skip near-duplicate pages from the same domain, skip thin pages under ~400 words unless that's genuinely all that's out there).
3. `WebFetch` each one — get format (listicle/guide/service page/etc.), approximate word count, full heading list, and whether it answers the core question near the top.
4. From those three, determine: the topics all three cover (must include), 1-2 topics none of them cover (your differentiation), and the target word count (within 20% of their average).
5. Also search for the cost/duration/"how much"/"how long" version of the query if the primary keyword doesn't already surface that — this is usually where the featured-snippet opening line comes from, and it's the standard the reader actually wants answered first.

## 4. Source images

Read `references/image-sourcing.md` and follow it exactly — real photos first, Pexels fallback, mandatory compression, exact width/height attributes taken from the actual compressed file.

## 5. Write the post

Copy `templates/blog-post-template.html` to `<slug>.html` in the project root. Fill every `{{TOKEN}}`:

| Token | Source |
|---|---|
| `{{PAGE_TITLE}}` | 50-60 char title, keyword near the start |
| `{{META_DESCRIPTION}}` | 150-160 chars, keyword + benefit/number + soft CTA — check the length with a script, don't eyeball it |
| `{{SLUG}}` | `primary-keyword-location`, lowercase, hyphens |
| `{{HEADLINE}}` | The H1 / og:title / schema headline — usually close to the title but without the " | Dumpster Dudes" suffix |
| `{{OG_DESCRIPTION}}` / `{{TWITTER_DESCRIPTION}}` | Punchier, more casual than the meta description — written for social sharing, not search snippets |
| `{{DATE_ISO}}` / `{{DATE_HUMAN}}` | Today's date, `YYYY-MM-DD` and `Mon D, YYYY` |
| `{{BREADCRUMB_LABEL}}` | Short version of the headline for the breadcrumb + schema |
| `{{READ_TIME}}` | word count ÷ 200, rounded, filled in *after* the body is written |
| `{{CATEGORY_TAG}}` | One or two words matching the existing blog.html card tags (Cleanouts, Guides, Pricing, Commercial, etc.) |
| `{{LEDE}}` | One sentence, the "quick answer" compressed further |
| `{{HERO_IMAGE}}` / `{{HERO_IMAGE_ALT}}` / `{{HERO_IMAGE_W}}` / `{{HERO_IMAGE_H}}` | From step 4 |
| `{{FAQ_JSONLD}}` | JSON `{ "@type": "Question", ... }` objects, comma-separated, matching the visible FAQ exactly |
| `{{ARTICLE_BODY}}` | Follow `references/article-body-structure.md` exactly |
| `{{CTA_HEADLINE}}` / `{{CTA_SUBLINE}}` | Short, matches the tone of the other posts' closing CTA banners |

Apply `references/seo-checklist.md` as you go — most of it is template-guaranteed, but title/description length, slug, and word count need a real check every time.

## 6. Validate before publishing

Run these checks — don't skip them, they've caught real bugs before (unclosed tags, mismatched JSON-LD, oversized images):

```bash
# HTML tag balance
python3 -c "
from html.parser import HTMLParser
class Checker(HTMLParser):
    def __init__(self):
        super().__init__(); self.stack=[]; self.void={'img','br','hr','meta','link','input'}
    def handle_starttag(self, tag, attrs):
        if tag not in self.void: self.stack.append(tag)
    def handle_endtag(self, tag):
        if not self.stack: print('extra close', tag); return
        if self.stack[-1] != tag: print('mismatch expected', self.stack[-1], 'got', tag)
        else: self.stack.pop()
c = Checker(); c.feed(open('<slug>.html').read())
print('OK' if not c.stack else ('ISSUES: '+str(c.stack)))
"

# JSON-LD validity
python3 -c "
import re, json
html = open('<slug>.html').read()
blocks = re.findall(r'<script type=\"application/ld\+json\">(.*?)</script>', html, re.S)
for i, b in enumerate(blocks):
    try: print(i, 'OK', json.loads(b).get('@type'))
    except Exception as e: print(i, 'INVALID:', e)
"

# Meta length + word count
python3 -c "
import re
html = open('<slug>.html').read()
title = re.search(r'<title>([^<]+)</title>', html).group(1)
desc = re.search(r'<meta name=\"description\" content=\"([^\"]+)\"', html).group(1)
print('title:', len(title), 'chars')
print('description:', len(desc), 'chars')
start = html.index('<article'); end = html.index('</article>') + 11
text = re.sub('<[^>]+>', ' ', html[start:end])
print('word count:', len(text.split()))
"

# Image sizes
ls -la images/*.jpg | awk '{print $NF, $5}'
```

Fix anything that fails before moving on.

## 7. Publish

1. **Add a card to `blog.html`.** Six placeholder cards from the original site build are still sitting in there with `href="#"` (dead links, no real page behind them): "5 Signs It's Time to Call a Junk Removal Service," "How to Prepare for a Whole-House Cleanout," "Where Does Your Junk Actually Go?," "Shed vs. Deck Demolition: What to Expect," "How Junk Removal Pricing Actually Works," "A Business Owner's Guide to Office Cleanouts." If the new post's topic genuinely matches one of these, **replace that placeholder card in place** (swap its image, tag, title, excerpt, and `href="#"` → the real link) rather than adding a new card on top of a dead one. Otherwise, insert a new card at the top of the `.grid.grid-3` (newest first), following the exact markup pattern of the real basement-cleanout card: `.post-thumb` with `img` + `.post-tag`, `.post-body` with `.post-meta`, `h3`, `p`, and a `.card-link` to the new page. Use the hero image as the thumbnail. Either way, mention to the user how many placeholder cards are left so it doesn't silently become a permanent fixture.

2. **Add the new URL to `sitemap.xml`** — same `<url>` block pattern as the existing entries, `priority` 0.7 for a standard post (adjust if it's a particularly high-value keyword).

3. **Update `refrences/used-keywords.md`** — append the new entry in the established format immediately.

4. **Update `refrences/stats.md`** if the SERP research turned up new pricing/industry data worth keeping for future posts — same pattern as the existing basement-cleanout entry (third-party numbers, clearly labeled, not presented as Dumpster Dudes' own figures).

5. **Update the keyword cluster CSV's `Used In Post` column** if you pulled any cluster keywords from a *previous* post's cluster file rather than generating fresh ones.

## 8. Verify

Serve locally and confirm the new page and its images actually load (don't just assume the file write succeeded):

```bash
(curl -s -o /dev/null http://localhost:8123/index.html 2>/dev/null) || (cd "$(pwd)" && python3 -m http.server 8123 > /tmp/dd_server.log 2>&1 & sleep 1)
curl -s -o /dev/null -w "%{http_code}\n" "http://localhost:8123/<slug>.html"
curl -s -o /dev/null -w "%{http_code}\n" "http://localhost:8123/blog.html"
```

A quick headless screenshot of the new post (see any earlier turn in this project's history for the working Chrome headless invocation pattern) is worth doing to catch anything that reads wrong visually before calling it done.

## Reference files

- `templates/blog-post-template.html` — the locked technical template, fill the `{{TOKENS}}`, never restructure it
- `references/article-body-structure.md` — the required architecture for the creative part of the post
- `references/image-sourcing.md` — real-photo-first, Pexels fallback, compression command
- `references/seo-checklist.md` — what's automatic vs. what needs a decision every time

## A note on the placeholder domain

Every URL in the template (`canonical`, `og:url`, schema `@id`s, sitemap entries) uses `https://www.dumpsterdudes.com`. This was never confirmed as the real production domain — if the user has since told you the real domain, use it instead and flag that you did. If not, keep it consistent with every other page on the site and mention once per session (not every single post) that it's still a placeholder.
