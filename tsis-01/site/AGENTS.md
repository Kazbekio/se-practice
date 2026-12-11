# AGENTS.md: instructions for AI assistants working on this site

## Scope

The personal website of Shynbulat Kazbek: Home, Projects, Contact, 404, in kk / ru / en. Static
files only, hosted on InfinityFree (no build, no backend, no database). Requirements, stories and
design are in `../report.md` §2–§4.

## Commands

- Run locally: `python3 -m http.server 8000` in this folder, open http://localhost:8000/
- Check the submission: `cd .. && python3 tests/check_tsis.py`
- Deploy: upload the contents of this folder to `htdocs/` with the InfinityFree File Manager (see README.md)

## Conventions

- Plain HTML5 + CSS + vanilla JS. No framework, no npm, no external requests (fonts, CDNs, analytics).
- Design: dark theme by default (`[data-theme="light"]` overrides the CSS variables in `:root`); one accent
  colour; headings in Tektur, terminal and labels in IBM Plex Mono, both self-hosted in `fonts/`. Any new font
  must cover the Kazakh letters ә ғ қ ң ө ұ ү һ і (Unbounded and JetBrains Mono were rejected for that).
- Motion (typing line, pipeline strip, scroll reveal, hover lifts) must stop under `prefers-reduced-motion`, and
  content must stay visible without JavaScript (`.reveal` hides only under `html.js`).
- Shared blocks repeated in all four pages: the header (menu, language switch, theme button) and the footer
  (privacy text, GitHub, GitLab, LinkedIn, Telegram links). Change them in every page.
- Every visible text, title, meta description, alt and aria-label is a key in `i18n/kk.js`,
  `i18n/ru.js` and `i18n/en.js`. Add a key to all three files at once; never hard-code a translation in a page.
- HTML keeps an English fallback inside each `data-i18n` element for visitors without JavaScript.
- Semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page, labels for every form field,
  `alt` on every image, focus must stay visible.
- Code style: 2-space indent, `"use strict"` in each script, CSS variables in `:root`.
- Content rules: only facts the owner gave. Never add a phone, e-mail, address, student ID, grades,
  documents, a photo, or any skill, project or award he did not name. No skill bars or percentages.
  Public contacts are GitHub, GitLab, LinkedIn and Telegram @Ow_ek only. No secrets in the source.

## Acceptance criteria

Done when report.md AC-01..AC-08 hold, in short:
- AC-01 Home shows name, KBTU Information Systems bio, DevOps / DevSecOps focus, six skill groups.
- AC-02 Choosing a language translates navigation, headings, buttons, title, meta description, alt, and sets html lang.
- AC-03 The switch keeps the current page.
- AC-04 No horizontal scroll at 360 px.
- AC-05 The form shows errors in the active language, sends nothing, and says so when valid.
- AC-06 Keyboard: skip link first, visible focus, labelled fields, axe 0 violations.
- AC-07 Project links open the public repositories.
- AC-08 An unknown address shows the 404 page with a link Home.
