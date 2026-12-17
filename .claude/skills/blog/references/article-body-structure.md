# Article body structure

This is what goes inside `{{ARTICLE_BODY}}` in the template. Unlike the head/header/footer (which are locked, byte-for-byte identical every time), this part is written fresh each post — but it always follows this same architecture. Consistency here is about pattern, not boilerplate.

## Required sequence

1. **Direct-answer opening paragraph** — bolded lead-in that answers the primary query in the first sentence or two (featured-snippet bait). Example pattern:
   `<p><strong>Quick answer:</strong> [direct answer to the main question, with a real number/fact if the query is priced or measurable]. [one sentence on what determines the exact answer]. <em>(one-line self-aware aside — the "we just gave away the answer" bit — see humour.md)</em></p>`
   This aside is the post's **one** joke. Don't add another later (see `refrences/humour.md`: "sprinkle it, don't slather it").

2. **Second paragraph** — the normal, human-voiced intro: names the location/situation, establishes why this is a common problem, previews what the guide covers. This is where the primary keyword appears again naturally.

3. **Table of contents** — right after the intro, before the first H2:
   ```html
   <nav class="toc" aria-label="Table of contents">
     <p class="toc-title">Jump to:</p>
     <ul>
       <li><a href="#section-id">Short label</a></li>
       ...
     </ul>
   </nav>
   ```
   One `<li>` per H2 below, in order, using the same `id` values.

4. **H2 sections** — every `<h2>` gets a unique kebab-case `id` matching its TOC anchor. Cover:
   - Every topic the top-3 competing pages *all* cover (from the SERP research step)
   - 1-2 topics *none* of them cover — this is the differentiation play, not optional
   - A section that maps the primary keyword to a real DIY-vs-pro or cost-factors breakdown (readers doing local-service research almost always want this)
   - A section connecting this post to related services (internal links to `services.html` and/or other blog posts, with descriptive anchor text — never "click here")
   - A "who we serve near X" section with a `.service-area-tags` link list of nearby South Shore towns (reuse the town list from `basement-cleanout-cohasset-ma.html` as the default set, or narrow it if the topic is hyper-local to one town)

5. **Images** — minimum 2 inline (`.article-img` figures with `<figcaption>`), plus the hero. Every image needs `width`, `height`, and `loading="lazy"` (except the hero, which loads eager/without the lazy attribute since it's above the fold). See `references/image-sourcing.md`.

6. **At least one `.pull-cta` callout** — a boxed aside mid-article, either a mini value-prop + button (`<a class="btn btn-primary btn-sm">`) or a real story callout (no button). Pull a real story from `refrences/stories.md` if one fits the topic; don't force it if none genuinely fits.

7. **At least one opinion** — a blunt, confident stance from `refrences/opinions.md`, or a new one in that same voice, worked into the relevant section (usually the cost/process section). Don't hedge it ("we think," "in our opinion") — state it as fact, the way the brand voice always does.

8. **At least 2 external links** to real, verified .gov/.edu/major-authority sources, `target="_blank" rel="noopener noreferrer"`, with descriptive anchor text woven into a sentence (not bare URLs). Verify every URL is real via WebSearch before inserting it — never guess a government URL.

9. **FAQ section** (`<h2 id="faq">Frequently Asked Questions</h2>` + 5-8 `.faq-item` blocks) — must exactly match the FAQPage JSON-LD in the head (same questions, same answers, word-for-word). Pull real "People Also Ask"-style questions from the SERP research, not invented ones.

## Style rules while writing

- Read `refrences/voice.md`, `refrences/humour.md`, `refrences/opinions.md`, `refrences/stories.md`, and `refrences/stats.md` before writing a single sentence. These aren't optional flavor — they're the difference between this reading like Dumpster Dudes and reading like generic AI SEO filler.
- Short paragraphs (1-4 sentences). Bullets and numbered lists wherever a list is genuinely clearer than prose.
- Never fabricate a specific Dumpster Dudes price, job count, or stat that isn't already in `refrences/stats.md` or confirmed by the user. Market/industry ranges from research are fine when framed as "typical" — see how `stats.md` already distinguishes "third-party benchmarks" from "Dumpster Dudes' own numbers."
- Target length: within 20% of the average word count of the top 3 competing pages (measured during SERP research) — not a fixed number.
