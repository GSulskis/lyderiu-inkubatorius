# Brand Website Build Playbook

How to rebuild a site like this one from scratch — with **any** AI model, including cheap ones
(Claude Haiku, GPT-4o-mini, etc.). The trick: this document pre-makes all the hard decisions
(design system, structure, workflow), so the model only has to follow instructions, not invent them.

Two ways to use it:
1. **Paste the Master Prompt** (section 0) into any AI coding chat and answer its questions.
2. **Do it yourself** following sections 1–7 — every command is copy-pasteable.

---

## 0. Master Prompt (copy-paste this into a cheap model)

```
You are building a modern, lively marketing website for an organization.
Build a STATIC site: plain HTML + CSS + vanilla JS. No frameworks, no build step, no npm.

First, ask me for:
- Organization name + one-line description
- The existing website URL (if any) and Instagram/LinkedIn handles
- The list of pages I want

Then:
1. Read the existing site + social profiles. Extract: real text content, services,
   dates/prices, team, testimonials, contact info, and download their photos.
2. Build the pages using the EXACT design system pasted below. Reuse ONE shared
   header and footer on every page (copy the same HTML block).
3. Keep all real content — do not invent facts. If a fact is missing, leave a clear TODO.
4. Serve locally, screenshot every page, and fix anything that looks broken
   BEFORE telling me it's done.

DESIGN SYSTEM (use verbatim — this is what makes it look good):

Vibe: dark background, neon accents, holographic gradients, big bold display type,
"<bracket/>" tech motif, lots of motion (animated gradient blobs, scroll-reveal, hover lifts).

CSS tokens (put in :root):
  --bg:#0a0712; --bg-soft:#120d1f; --surface:#181228; --surface-2:#1f1833;
  --ink:#f5f4f8; --ink-dim:#b7b2c7;
  --lime:#c7f23f;   /* primary CTA / accent */
  --magenta:#ed2c8e; --violet:#7b2ff7; --teal:#2ee6c8;
  --holo: linear-gradient(120deg,#7b2ff7,#2ee6c8);
  --holo-3: linear-gradient(120deg,#7b2ff7,#ed2c8e,#2ee6c8);
  --radius:20px;
Fonts (Google Fonts): "Unbounded" (700, headings/UPPERCASE) + "Space Grotesk" (body).
Buttons: pill-shaped (border-radius:999px). Lime = primary, magenta = secondary,
  ghost (transparent + 1.5px border) = tertiary. All lift on hover (translateY(-3px)).
Headings: Unbounded, uppercase, gradient text via background-clip on key words.
Section kicker label: tiny uppercase lime text wrapped in < /> brackets.
Cards: --surface bg, 1px faint border, --radius corners, lift + lime border on hover.

Components to use: sticky blurred header; hero with animated blurred gradient "blobs"
behind it + live countdown timer; scrolling marquee of keywords; stat row;
image+text "split" sections (alternate sides); card grids; photo gallery with gradient
overlay; quote/testimonial cards; team cards with gradient-ring circular avatars;
partner logo row; gradient CTA banner; newsletter signup; footer with SVG social icons.
Animate sections in on scroll with IntersectionObserver adding a .visible class.

Make it fully responsive (hamburger menu < 820px). Use semantic Lithuanian/English
content exactly as scraped. Verify with screenshots before claiming done.
```

> Tip for cheap models: if it drifts or output looks generic, paste the actual
> `assets/css/style.css` from this repo and say "use this stylesheet verbatim, just
> change the content." The stylesheet IS the design — copying it guarantees the look.

---

## 1. Research the brand (~15 min)

Goal: match the brand's real voice and pull real content. The redesign comes from the
**design system**, not from guessing.

- Open the existing site. If it's behind Cloudflare ("Checking your browser…"), wait ~8s
  before reading/screenshotting.
- Open their **Instagram** and **LinkedIn** — this is usually where the real, current visual
  identity lives (the old website is often years behind). Note dominant colors, fonts, motifs,
  tone, and recurring phrases/taglines.
- Capture into notes: services/programs, dates, prices, locations, team names+roles+bios,
  testimonials (with author names), contact info, social links.
- **Download their photos** so the new site has real imagery (commands in §3).

For this project the brand vibe came from Instagram: dark base, neon lime, holographic
violet→teal gradients, and a `<NEXT GEN LEADERS>` bracket motif. That became the design system.

---

## 2. Project setup

```
mkdir -p ~/dev/SITENAME/assets/{css,js,img}
cd ~/dev/SITENAME
```

Structure:
```
SITENAME/
  index.html  apie.html  stovyklos.html  ...   (one file per page)
  assets/
    css/style.css     (the whole design system — one file)
    js/main.js        (header, mobile menu, scroll-reveal, countdown)
    img/              (downloaded + generated images)
```
No frameworks. No build step. This is what makes it cheap to host and trivial for any model to edit.

---

## 3. Download the brand's existing images

WordPress sites store images at `…/wp-content/uploads/YYYY/MM/name-WxH.png`. Use a real
browser User-Agent or you'll get blocked:

```bash
cd ~/dev/SITENAME/assets/img
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/126 Safari/537.36"
curl -sfL -A "$UA" -O "https://THESITE/wp-content/uploads/2024/02/logo.png"
# Team photos often only exist at one size — if -300x300 gives 404, try -150x150 or the original.
```

If a photo 404s, the size suffix is wrong — try another (`-150x150`, `-1024x599`, or no suffix).

---

## 4. Build

1. Write `assets/css/style.css` first = the design system (tokens + every component).
   **You can copy this repo's `style.css` verbatim** and only change content. That's the
   single highest-leverage move for matching quality on a cheap model.
2. Write `assets/js/main.js`: sticky-header-on-scroll, mobile hamburger toggle,
   IntersectionObserver scroll-reveal, and a countdown timer (`data-countdown="YYYY-MM-DDTHH:mm:ss"`).
3. Build `index.html` fully. Then **copy its `<header>` and `<footer>` into every other page**
   unchanged (set the matching nav link to `class="active"`).
4. Fill each page with the REAL scraped content. Never invent dates/prices/names — leave
   `<!-- TODO: confirm price -->` if unknown.

Page set used here: `index, apie, stovyklos, paskaitos, komanda, kontaktai`.

---

## 5. Verify (do NOT skip — this is where quality is won)

```bash
cd ~/dev/SITENAME
python3 -m http.server 8742   # serve locally; open http://localhost:8742
```

Check every page renders. If you screenshot with an automated browser, the scroll-reveal
elements start invisible (`opacity:0`) — force them visible first so screenshots aren't blank:

```js
// run in the page console / Playwright before screenshotting:
document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
```

Quick health check — all pages 200, all referenced assets exist:
```bash
for p in index apie stovyklos paskaitos komanda kontaktai; do
  echo "$p: $(curl -s -o /dev/null -w '%{http_code}' http://localhost:8742/$p.html)"; done
grep -ho 'assets/[a-zA-Z0-9/_.-]*' *.html | sort -u | while read a; do
  [ -f "$a" ] && echo "OK $a" || echo "MISSING $a"; done
```
Also add a favicon to avoid a console 404: `<link rel="icon" type="image/png" href="assets/img/logo.png">`.

---

## 6. Deploy free with GitHub Pages

```bash
cd ~/dev/SITENAME
git init && git add -A && git commit -m "Initial site"
gh repo create SITENAME --public --source=. --remote=origin --push
gh api -X POST repos/USER/SITENAME/pages -f "source[branch]=main" -f "source[path]=/"
```
Live in ~30–60s at `https://USER.github.io/SITENAME/`. Poll until 200:
```bash
until [ "$(curl -s -o /dev/null -w '%{http_code}' https://USER.github.io/SITENAME/)" = 200 ]; do sleep 10; done; echo LIVE
```

## 7. Update later
```bash
git add -A && git commit -m "Update" && git push   # live link refreshes in ~30s, no re-share needed
```

---

## Gotchas already hit (so you don't re-learn them)

- **Cloudflare gate** on the source site → wait ~8s for JS before reading/screenshotting.
- **Instagram** shows a cookie wall + login modal → dismiss both, or just read the page source.
- **Scroll-reveal blank screenshots** → force-add `.visible` (see §5).
- **WP image size suffixes** → a 404 means wrong `-WxH`; try another size or the original.
- **Team photos are tiny** (≈150px on the old site) → fine as placeholders; replace with
  hi-res or AI-generated images for the final version.
- **`gh` must be authed** (`gh auth status`). Repo must be **public** for free Pages.

---

## Optional: nicer photos

The biggest visual upgrade is real/AI photos. Image generation via the OpenAI **API** is
billed separately from a ChatGPT Plus subscription (needs prepaid credits, ~$0.04–0.17/image).
To avoid that, generate images inside the **ChatGPT web app** (covered by Plus), download them,
drop into `assets/img/`, and `git push`.

---

## Cost note

Hosting is free (GitHub Pages). The only spend is model tokens. A cheap model is fine for
the build **because this playbook removes the hard decisions** — keep this file in the repo
and point the model at it.
```
