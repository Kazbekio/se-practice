# Deploying the site to InfinityFree (manual steps for me)

Target: https://kazbek-dev.infinityfreeapp.com/ (InfinityFree free plan; HTTPS through the host's
shared certificate for free subdomains).

1. InfinityFree client area → the account of `kazbek-dev.infinityfreeapp.com` → **File Manager**.
2. Open `htdocs/` and delete **everything** in it: old pages (`projects.html` too), `.htaccess` and the
   folders `css/`, `js/`, `i18n/`, `img/`, `fonts/`.
3. Upload the **contents** of `tsis-01/site/` into `htdocs/` (not the `site` folder itself):
   - `index.html`, `contact.html`, `404.html`, `design.html`
   - `.htaccess` (hidden file: the File Manager may hide it, check that it is there after upload)
   - folders `css/`, `js/`, `i18n/`, `img/` (with `img/icons/` and `img/diagrams/`), `fonts/`, `vendor/` with all their files
   - `README.md` and `AGENTS.md` are not needed on the server.
   After the upload open each folder in the File Manager and compare it with `site/`: the redesign v1
   upload of 2026-12-12 lost `css/`, `fonts/` and `i18n/`, and the site showed unstyled.
4. Open https://kazbek-dev.infinityfreeapp.com/ in a browser; the first visit passes the host's
   JavaScript check and may add `?i=1` to the address. That is the host, not the site.
5. Turn off the browser's own translator for this site and clear its cached files once: pages opened before
   the no-cache rule in `.htaccess` stay in the browser cache for up to 30 days.
6. Check: Қазақша / Русский / English on every page, the menu anchors, the theme button, the contact form,
   a phone-width window, https://kazbek-dev.infinityfreeapp.com/no-such-page.html (must show my 404 page)
   and https://kazbek-dev.infinityfreeapp.com/projects.html (must jump to the Projects section).
7. Screenshots into `tsis-01/evidence/` with these names (PNG): `launch-desktop.png`,
   `launch-mobile.png`, `lang-kk.png`, `lang-ru.png`, `lang-en.png`.

No password, FTP login or token ever goes into this repository.
