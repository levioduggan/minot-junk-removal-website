# Image sourcing

## Order of preference

1. **Real Dumpster Dudes photos already in `/images`** — check the existing inventory first (`ls images/`). By late 2026 the site has real truck, dumpster, job-site, and team photos. If one is genuinely on-topic for the new post (not a stretch), prefer it — real photos beat stock every time, and it avoids growing the images folder with redundant stock shots.
2. **Pexels**, when nothing real fits. The API key lives in `.env` as `PEXEL_API`. Endpoint:
   ```
   curl -s -H "Authorization: $API_KEY" "https://api.pexels.com/v1/search?query=<query>&per_page=6&orientation=landscape"
   ```
   Pull 2-3 candidates per needed slot, actually look at each one (download a thumbnail and view it) before committing — a previous run picked a hero image that turned out to look like a cluttered alley instead of a basement, and it had to be swapped after visual review. Don't skip the look.

## What to download

- 1 hero image (landscape, works at `.article-hero-img` — roughly 4:3 or wider)
- 2+ inline images for `.article-img` figures, one roughly every 400-600 words of body copy

## Processing — every image, no exceptions

```bash
sips --resampleWidth 1200 -s formatOptions low <file>.jpg
```
This is the exact command used throughout the site; it reliably gets photos under 200KB while staying visually clean at display size. Verify after:
```bash
ls -la images/*.jpg   # confirm each new file is under 200KB
sips -g pixelWidth -g pixelHeight <file>.jpg   # use these exact numbers as the width/height attributes in HTML
```

## Filenames

Descriptive, hyphenated, keyword-relevant — matches the pattern already in `/images` (`basement-junk-pile.jpg`, `job-truck-driveway.jpg`, not `IMG_4021.jpg` or `photo1.jpg`).

## HTML attributes

- Hero image: `width`, `height`, descriptive `alt` — no `loading="lazy"` (it's above the fold).
- Inline images: same, plus `loading="lazy"`.
- Every `.article-img` gets a `<figcaption>` that adds real information (not just repeating the alt text) — see the pattern in `basement-cleanout-cohasset-ma.html`.
