/* Picks the language and applies the texts of i18n/<lang>.js to the page. */
(function () {
  "use strict";
  var LANGS = ["kk", "ru", "en"];

  function pickLang() {
    var q = new URLSearchParams(window.location.search).get("lang");
    if (LANGS.indexOf(q) >= 0) return q;
    try {
      var saved = window.localStorage.getItem("lang");
      if (LANGS.indexOf(saved) >= 0) return saved;
    } catch (e) { /* storage blocked: ignore */ }
    var browser = (navigator.language || "en").slice(0, 2).toLowerCase();
    return LANGS.indexOf(browser) >= 0 ? browser : "en";
  }

  var lang = pickLang();
  var texts = (window.I18N && window.I18N[lang]) || {};
  function t(key) { return Object.prototype.hasOwnProperty.call(texts, key) ? texts[key] : null; }

  document.documentElement.lang = lang;
  try { window.localStorage.setItem("lang", lang); } catch (e) { /* ignore */ }

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    var v = t(el.getAttribute("data-i18n"));
    if (v !== null) el.textContent = v;
  });
  document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
    var v = t(el.getAttribute("data-i18n-alt"));
    if (v !== null) el.setAttribute("alt", v);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
    var v = t(el.getAttribute("data-i18n-aria"));
    if (v !== null) el.setAttribute("aria-label", v);
  });

  var page = document.body.getAttribute("data-page");
  var title = t("title." + page);
  if (title !== null) document.title = title;
  var desc = t("desc." + page);
  var meta = document.querySelector('meta[name="description"]');
  if (desc !== null && meta) meta.setAttribute("content", desc);

  document.querySelectorAll("[data-lang]").forEach(function (a) {
    if (a.getAttribute("data-lang") === lang) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  });
  /* Links to other pages carry the language; "index.html#about" becomes "index.html?lang=kk#about". */
  document.querySelectorAll("a[data-nav]").forEach(function (a) {
    var href = a.getAttribute("href");
    var cut = href.indexOf("#");
    var hash = cut >= 0 ? href.slice(cut) : "";
    var path = (cut >= 0 ? href.slice(0, cut) : href).split("?")[0];
    a.setAttribute("href", path + "?lang=" + lang + hash);
  });

  window.i18n = { lang: lang, t: t };
})();
