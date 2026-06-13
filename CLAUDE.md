# Lyderių Inkubatorius — website

Static marketing site (plain HTML/CSS/JS, no framework, no build step) for a youth
leadership-camp organization. Live at https://gsulskis.github.io/lyderiu-inkubatorius/ via
GitHub Pages (push to `main` → auto-deploys in ~30s).

## Before doing anything, read `BUILD-PLAYBOOK.md`
It contains the full design system, build workflow, deploy commands, and known gotchas.
For ANY change, follow it. To match the look, treat `assets/css/style.css` as the source of
truth — reuse its tokens/components, don't re-style from scratch.

## Hard rules
- Content is Lithuanian. Keep real facts (dates, prices, names) — never invent; mark unknowns `<!-- TODO -->`.
- One shared `<header>`/`<footer>` block, copied identically across all pages; set the current
  nav link to `class="active"`.
- Design tokens live in `:root` of `assets/css/style.css`. Key colors: bg `#0a0712`,
  lime `#c7f23f` (primary CTA), magenta `#ed2c8e`, holo gradient violet `#7b2ff7`→teal `#2ee6c8`.
  Fonts: Unbounded (headings) + Space Grotesk (body).
- Always verify locally (`python3 -m http.server 8742`) and screenshot before claiming done;
  force `.visible` on `.reveal` elements first or screenshots are blank.

## Pages
index · apie · stovyklos · paskaitos · komanda · kontaktai

## Still open
AI/hi-res photos, MailerLite newsletter embed, contact-form backend, registration flow
(currently links to the old WordPress pages).
