# AGENTS.md: instructions for AI assistants working on this site

## Scope

The personal website of Shynbulat Kazbek, positioned as DevOps: one long Home page (index.html: #top hero,
#about, #skills, #projects, #contact), contact.html (the form) and 404.html, in kk / ru / en. projects.html
was merged into the Home page; .htaccess redirects it to /index.html#projects. Static
files only, hosted on InfinityFree (no build, no backend, no database). Requirements, stories and
design are in `../report.md` §2–§4.

## Commands

- Run locally: `python3 -m http.server 8000` in this folder, open http://localhost:8000/
- Check the submission: `cd .. && python3 tests/check_tsis.py`
- Deploy: upload the contents of this folder to `htdocs/` with the InfinityFree File Manager (see README.md)

## Conventions

- Plain HTML5 + CSS + vanilla JS; React 18 (vendored in `vendor/`, `React.createElement`, no JSX) only for the
  projects board in `js/projects-react.js`. A project change goes into its data array and the static cards in
  index.html. `design.html` must stay script-free (sandboxed iframe) and holds its own three languages. No npm, no external requests (fonts, CDNs, analytics).
- Design: light theme by default (`[data-theme="dark"]` on `<html>` overrides the CSS variables in `:root`);
  off-white background, dark ink, one deep green accent (#0f3d2e) with a small warm dot; 16–24px radii, soft
  shadows. One font, Onest (400/600/800), self-hosted in `fonts/`. Any new font must cover the Kazakh letters
  ә ғ қ ң ө ұ ү һ і (Unbounded, JetBrains Mono and Manrope were rejected for that).
- The saved theme is applied by the inline script in `<head>` (before paint); `js/ui.js` runs the theme button
  (aria-pressed), menu button (aria-expanded), sticky header, active section and scroll reveal.
- Motion (hero rise, floating card, moving dot on the SVG pipeline, scroll reveal, hover lifts) must stop under
  `prefers-reduced-motion`, and content must stay visible without JavaScript and if `ui.js` fails to load
  (`.reveal` hides only under `html.js`, which the head script removes at load when ui.js did not run).
- Shared blocks repeated in all three pages: the header (menu, language switch with `translate="no"`, theme
  button, "Write to me" button, menu button) and the footer (privacy text). Change them in every page.
  Menu links are `#section` on index.html and `index.html#section` with `data-nav` elsewhere.
- CSS and JS links carry `?v=<date>`; bump it in every page when a CSS or JS file changes. Pages themselves are
  sent with `Cache-Control: no-cache` by `.htaccess` (the host would cache them for 30 days).
- `<html>` has `translate="no"` (plus the `notranslate` class and the Google meta): the site has its own three
  languages, and a browser translator must not override the switch or the name.
- Every visible text, title, meta description, alt and aria-label is a key in `i18n/kk.js`,
  `i18n/ru.js` and `i18n/en.js`. Add a key to all three files at once; never hard-code a translation in a page.
- HTML keeps an English fallback inside each `data-i18n` element for visitors without JavaScript.
- Semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page, labels for every form field,
  `alt` on every image, focus must stay visible.
- Code style: 2-space indent, `"use strict"` in each script, CSS variables in `:root`.
- Content rules: only facts the owner gave. Never add a phone, e-mail, address, student ID, grades,
  documents, a photo, or any skill, project or award the owner did not name. No skill bars or percentages.
  Public contacts are GitHub, GitLab, LinkedIn and Telegram @Ow_ek only. No secrets in the source.

## Acceptance criteria

Done when report.md AC-01..AC-08 hold, in short:
- AC-01 Home shows name, KBTU Information Systems bio, DevOps focus, six skill groups.
- AC-02 Choosing a language translates navigation, headings, buttons, title, meta description, alt, and sets html lang.
- AC-03 The switch keeps the current page and, on Home, the current section.
- AC-04 No horizontal scroll at 360 px.
- AC-05 The form shows errors in the active language, sends nothing, and says so when valid.
- AC-06 Keyboard: skip link first, visible focus, labelled fields, axe 0 violations.
- AC-07 Project links in the Projects section open the public repositories.
- AC-08 An unknown address shows the 404 page with a link Home.
