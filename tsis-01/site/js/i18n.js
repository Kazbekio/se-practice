/* Picks the language and applies the texts of i18n/<lang>.js to the page.
   RENDERING: 1) the server sends finished static HTML with English text (no server-side code);
   2) this script runs in the browser and swaps every data-i18n text: client-side rendering of the texts;
   3) it fires "i18n:change", and React (js/projects-react.js) re-renders the projects board;
   4) without JavaScript the English HTML stays readable: progressive enhancement.
   The theme script is not here: it is inline in <head>, so it runs before the first paint. */
(function () {
  "use strict";
  var LANGS = ["kk", "ru", "en"];
  var lang = "en";
  var texts = {};

  function queryLang() {
    var q = new URLSearchParams(window.location.search).get("lang");
    return LANGS.indexOf(q) >= 0 ? q : null;
  }

  function pickLang() {
    var q = queryLang();
    if (q) return q;
    try {
      var saved = window.localStorage.getItem("lang");
      if (LANGS.indexOf(saved) >= 0) return saved;
    } catch (e) { /* storage blocked: ignore */ }
    var browser = (navigator.language || "en").slice(0, 2).toLowerCase();
    return LANGS.indexOf(browser) >= 0 ? browser : "en";
  }

  function t(key) { return Object.prototype.hasOwnProperty.call(texts, key) ? texts[key] : null; }

  /* data-i18n="key" sets the text, data-i18n-alt / -aria / -title set that attribute. */
  function each(attr, set) {
    document.querySelectorAll("[" + attr + "]").forEach(function (el) {
      var v = t(el.getAttribute(attr));
      if (v !== null) set(el, v);
    });
  }

  function apply(next) {
    lang = next;
    texts = (window.I18N && window.I18N[lang]) || {};
    window.i18n = { lang: lang, t: t };

    document.documentElement.lang = lang;
    try { window.localStorage.setItem("lang", lang); } catch (e) { /* ignore */ }

    each("data-i18n", function (el, v) { el.textContent = v; });
    each("data-i18n-alt", function (el, v) { el.setAttribute("alt", v); });
    each("data-i18n-aria", function (el, v) { el.setAttribute("aria-label", v); });
    each("data-i18n-title", function (el, v) { el.setAttribute("title", v); });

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
    /* design.html has no scripts: its language is the #kk / #ru / #en part of the address. */
    document.querySelectorAll("a[data-design]").forEach(function (a) { a.setAttribute("href", "design.html#" + lang); });

    document.dispatchEvent(new CustomEvent("i18n:change", { detail: lang }));
  }

  /* Switch without a reload. The links keep a real ?lang= address, so they also work in a new tab. */
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a[data-lang]") : null;
    if (!a || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    var id = (a.getAttribute("href").split("#")[1]) || "";
    var section = id && document.getElementById(id);
    var before = section ? section.getBoundingClientRect().top : 0;
    window.history.pushState(null, "", a.getAttribute("href"));
    apply(a.getAttribute("data-lang"));
    /* Texts differ in length: keep the section being read in the same place on the screen. */
    if (section) window.scrollBy({ top: section.getBoundingClientRect().top - before, behavior: "instant" });
  });
  window.addEventListener("popstate", function () {
    var q = queryLang();
    if (q && q !== lang) apply(q);
  });

  apply(pickLang());
})();
