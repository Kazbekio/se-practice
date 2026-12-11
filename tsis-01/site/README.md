# Personal website of Shynbulat Kazbek (TSIS #01)

A small static personal website in **Kazakh, Russian and English**: Home (bio and skills),
Projects, Contact (public profile links and a validation-only form) and a 404 page.
Live at https://kazbek-dev.infinityfreeapp.com/

## Structure

```text
index.html, projects.html, contact.html, 404.html   pages (data-i18n keys + English fallback)
i18n/kk.js, i18n/ru.js, i18n/en.js                  all texts, one file per language
js/theme.js                                         in <head>: dark theme by default, saved light/dark choice
js/i18n.js                                          picks the language, applies the texts
js/motion.js                                        typing line and scroll reveal (off under reduced motion)
js/form.js                                          validation-only contact form
css/style.css                                       mobile-first styles, @font-face, no framework
fonts/                                              Tektur 600, IBM Plex Mono 400 (woff2) + their OFL licences
img/logo.svg, img/icons/                            own SVG monogram; Tabler Icons (MIT) + licence
.htaccess                                           404 page, UTF-8 and font types on Apache
```

The language comes from `?lang=kk|ru|en`, then the saved choice (localStorage), then the browser
language, then English. The switch links are relative (`?lang=ru`), so the visitor stays on the page.
The theme is dark unless the visitor chose light (localStorage `theme`).

## Run locally

No build and no dependencies. From this folder:

```text
python3 -m http.server 8000
```

then open http://localhost:8000/ (the 404 page only works on Apache, where `.htaccess` is read).

## Deploy to InfinityFree

1. Log in to the InfinityFree client area, open the account for `kazbek-dev.infinityfreeapp.com`,
   then **File Manager**.
2. Open `htdocs/`, delete the default placeholder file there (`index2.html` or similar).
3. Upload the **contents** of this folder into `htdocs/`: the four `.html` files, `.htaccess`, and the
   folders `css/`, `js/`, `i18n/`, `img/`, `fonts/` (README.md and AGENTS.md are not needed on the server).
4. Open https://kazbek-dev.infinityfreeapp.com/ and check every page in all three languages.

## Licences

All code and texts are mine (written with Claude Code). Reused parts:

- **Tektur** (headings), Copyright 2023 The Tektur Project Authors, SIL Open Font License 1.1: `fonts/OFL-Tektur.txt`
- **IBM Plex Mono** (terminal, labels), Copyright 2017 IBM Corp., SIL Open Font License 1.1: `fonts/OFL-IBMPlexMono.txt`
- **Tabler Icons** 3.57.0 (GitHub, GitLab, LinkedIn, Telegram, sun, moon, arrow), MIT: `img/icons/LICENSE-tabler-icons.txt`

The font files are the fontsource builds (latin, cyrillic, cyrillic-ext subsets), self-hosted, so no
request goes to a font CDN.
