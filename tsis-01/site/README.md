# Personal website of Shynbulat Kazbek (TSIS #01)

A small static personal website in **Kazakh, Russian and English**: Home (bio and skills),
Projects, Contact (public profile links and a validation-only form) and a 404 page.
Live at https://kazbek-dev.infinityfreeapp.com/

## Structure

```text
index.html, projects.html, contact.html, 404.html   pages (data-i18n keys + English fallback)
i18n/kk.js, i18n/ru.js, i18n/en.js                  all texts, one file per language
js/i18n.js                                          picks the language, applies the texts
js/form.js                                          validation-only contact form
css/style.css                                       mobile-first styles, no framework
img/logo.svg                                        own SVG monogram
.htaccess                                           404 page and UTF-8 on Apache
```

The language comes from `?lang=kk|ru|en`, then the saved choice (localStorage), then the browser
language, then English. The switch links are relative (`?lang=ru`), so the visitor stays on the page.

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
   folders `css/`, `js/`, `i18n/`, `img/` (README.md and AGENTS.md are not needed on the server).
4. Open https://kazbek-dev.infinityfreeapp.com/ and check every page in all three languages.

## Licences

All code and texts are mine (written with Claude Code). No template, CSS framework, icon set, web font
or JavaScript library is used; fonts are the visitor's system fonts.
