/* Runs in <head>: applies the saved theme before the page paints (dark by default). */
(function () {
  "use strict";
  var root = document.documentElement;
  var theme = "dark";
  try { if (window.localStorage.getItem("theme") === "light") theme = "light"; } catch (e) { /* storage blocked */ }
  root.setAttribute("data-theme", theme);
  root.classList.add("js");

  function label(btn) {
    var light = root.getAttribute("data-theme") === "light";
    var key = light ? "theme.toDark" : "theme.toLight";
    var t = window.i18n && window.i18n.t(key);
    btn.querySelector(".sr-only").textContent = t || (light ? "Switch to dark theme" : "Switch to light theme");
    btn.querySelector(".icon").className = "icon " + (light ? "i-moon" : "i-sun");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    label(btn);
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try { window.localStorage.setItem("theme", next); } catch (e) { /* ignore */ }
      label(btn);
    });
  });
})();
