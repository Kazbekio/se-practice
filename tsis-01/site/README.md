# Personal website of Shynbulat Kazbek (TSIS #01)

A small static personal website in **Kazakh, Russian and English**: one long Home page (hero, about,
skills, projects, contact links), a Contact page with a validation-only form, and a 404 page.
Live at https://kazbek-dev.infinityfreeapp.com/

## Structure

```text
index.html                          the single Home page: #top, #about, #skills, #projects, #contact
contact.html                        contact links + the validation-only form
404.html                            not-found page (absolute paths: it is served for any missing URL)
i18n/kk.js, i18n/ru.js, i18n/en.js  all texts, one file per language (same keys in all three)
js/i18n.js                          picks the language, applies the texts, adds ?lang to links to other pages
js/ui.js                            theme button, mobile menu, sticky header, active section, scroll reveal
js/form.js                          validation-only contact form
css/style.css                       styles, light theme by default + [data-theme="dark"], @font-face, no framework
fonts/                              Onest 400/600/800 (woff2: latin, cyrillic, cyrillic-ext) + OFL licence
img/logo.svg, img/icons/            own SVG monogram; Tabler Icons (MIT) + licence
.htaccess                           404 page, UTF-8, font type, 301 from the old projects.html to /#projects
```

The language comes from `?lang=kk|ru|en`, then the saved choice (localStorage), then the browser
language, then English. The switch links are relative (`?lang=ru`); on the Home page `ui.js` adds the
section being read (`?lang=ru#projects`). The theme is light unless the visitor chose dark; a small
inline script in `<head>` applies the saved theme before the page paints.

CSS and JS links carry `?v=<date>`: change it in all three pages after editing a CSS or JS file, so
browsers do not keep the old file from their cache (the host caches JS for 30 days).

## Run locally

No build and no dependencies. From this folder:

```text
python3 -m http.server 8000
```

then open http://localhost:8000/ (the 404 page and the projects.html redirect only work on Apache,
where `.htaccess` is read).

## Deploy to InfinityFree

1. Log in to the InfinityFree client area, open the account for `kazbek-dev.infinityfreeapp.com`,
   then **File Manager**.
2. Open `htdocs/` and delete **everything** in it (old pages and folders included).
3. Upload the **whole contents** of this folder into `htdocs/`: `index.html`, `contact.html`,
   `404.html`, `.htaccess` and the folders `css/`, `js/`, `i18n/`, `img/`, `fonts/` with all their
   files. README.md and AGENTS.md are not needed on the server.
4. Check that every folder arrived (open `htdocs/css/`, `fonts/`, `i18n/`, `js/`, `img/icons/`), then
   open https://kazbek-dev.infinityfreeapp.com/ and check every section in all three languages.

## Licences

All code and texts are mine (written with Claude Code). Reused parts:

- **Onest** 400, 600, 800, Copyright 2021 The Onest Project Authors, SIL Open Font License 1.1: `fonts/OFL-Onest.txt`
  (fontsource woff2 builds, self-hosted, so no request goes to a font CDN)
- **Tabler Icons** 3.57.0 (16 icons), MIT: `img/icons/LICENSE-tabler-icons.txt`
