/* Theme button, mobile menu, sticky header, active section in the menu, scroll reveal.
   The saved theme is applied earlier by the inline script in <head>, before the page paints.
   Motion is skipped under prefers-reduced-motion; without this file every block stays visible. */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var header = document.querySelector(".site-header");
  window.uiReady = true;

  /* Theme: a toggle button, aria-pressed = dark theme on. */
  var themeBtn = document.getElementById("theme-toggle");
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  function paintTheme() {
    var dark = root.getAttribute("data-theme") === "dark";
    themeBtn.setAttribute("aria-pressed", dark ? "true" : "false");
    themeBtn.querySelector(".icon").className = "icon " + (dark ? "i-sun" : "i-moon");
    if (themeMeta) themeMeta.setAttribute("content", dark ? "#0b1310" : "#f6f8f6");
  }
  if (themeBtn) {
    paintTheme();
    themeBtn.addEventListener("click", function () {
      var dark = root.getAttribute("data-theme") !== "dark";
      if (dark) root.setAttribute("data-theme", "dark");
      else root.removeAttribute("data-theme");
      try { window.localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) { /* storage blocked */ }
      paintTheme();
      syncFrame();
    });
  }

  /* design.html runs no scripts in its sandboxed iframe, so this page sets its language and theme. */
  var frame = document.getElementById("design-frame");
  function syncFrame() {
    var doc = frame && frame.contentDocument;
    if (!doc || !doc.querySelector(".design-page")) return;
    doc.documentElement.setAttribute("data-show", document.documentElement.lang);
    doc.documentElement.lang = document.documentElement.lang;
    doc.documentElement.setAttribute("data-theme", root.getAttribute("data-theme") === "dark" ? "dark" : "light");
  }
  if (frame) {
    frame.addEventListener("load", syncFrame);
    document.addEventListener("i18n:change", syncFrame);
    syncFrame();
  }

  /* Header gets a background once the page is scrolled. */
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile menu. */
  var menuBtn = document.getElementById("menu-btn");
  function setMenu(open) {
    header.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.querySelector(".icon").className = "icon " + (open ? "i-x" : "i-menu");
  }
  if (menuBtn) {
    menuBtn.addEventListener("click", function () { setMenu(!header.classList.contains("open")); });
    header.querySelectorAll(".main-nav a").forEach(function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
    });
  }

  /* Active section in the menu (index page only: links that start with #). */
  var links = Array.prototype.slice.call(document.querySelectorAll('.main-nav a[href^="#"]'));
  var current = "";
  function setActive(id) {
    current = id;
    links.forEach(function (a) {
      var on = a.getAttribute("href") === "#" + id;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }
  if (links.length && "IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(function (a) {
      var section = document.getElementById(a.getAttribute("href").slice(1));
      if (section) spy.observe(section);
    });
    var top = document.getElementById("top");
    if (top) spy.observe(top);
  }

  /* Switching language keeps the section the visitor is reading. */
  document.querySelectorAll("a[data-lang]").forEach(function (a) {
    a.addEventListener("click", function () {
      var id = current && current !== "top" ? current : "";
      a.setAttribute("href", a.getAttribute("href").split("#")[0] + (id ? "#" + id : ""));
    });
  });

  /* Staggered fade-up on scroll. */
  document.querySelectorAll(".cards, .projects").forEach(function (list) {
    Array.prototype.forEach.call(list.children, function (el, i) { el.style.setProperty("--d", (i * 0.08) + "s"); });
  });
  var reveal = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    reveal.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    reveal.forEach(function (el) { io.observe(el); });
  }
})();
