# Deploying the site to InfinityFree (manual steps for me)

Target: https://kazbek-dev.infinityfreeapp.com/ (InfinityFree free plan; HTTPS through the host's
shared certificate for free subdomains).

1. InfinityFree client area → the account of `kazbek-dev.infinityfreeapp.com` → **File Manager**.
2. Open `htdocs/`. Delete the placeholder page that InfinityFree created there.
3. Upload the **contents** of `tsis-01/site/` into `htdocs/` (not the `site` folder itself):
   - `index.html`, `projects.html`, `contact.html`, `404.html`
   - `.htaccess` (hidden file: the File Manager may hide it, check that it is there after upload)
   - folders `css/`, `js/`, `i18n/`, `img/` with their files
   - `README.md` and `AGENTS.md` are not needed on the server.
4. Open https://kazbek-dev.infinityfreeapp.com/ in a browser; the first visit passes the host's
   JavaScript check and may add `?i=1` to the address. That is the host, not the site.
5. Check: Қазақша / Русский / English on every page, the menu, the contact form, a phone-width window,
   and https://kazbek-dev.infinityfreeapp.com/no-such-page.html (must show my 404 page).
6. Screenshots into `tsis-01/evidence/` with these names (PNG): `launch-desktop.png`,
   `launch-mobile.png`, `lang-kk.png`, `lang-ru.png`, `lang-en.png`.

No password, FTP login or token ever goes into this repository.
