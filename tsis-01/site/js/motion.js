/* Typing line, scroll reveal. Everything is skipped under prefers-reduced-motion. */
(function () {
  "use strict";
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var reveal = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    reveal.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    reveal.forEach(function (el) { io.observe(el); });
  }

  var out = document.querySelector("[data-type]");
  if (!out || reduced) return;
  var full = out.textContent;
  var sr = document.createElement("span");
  sr.className = "sr-only";
  sr.textContent = full;
  var shown = document.createElement("span");
  shown.setAttribute("aria-hidden", "true");
  out.textContent = "";
  out.appendChild(sr);
  out.appendChild(shown);
  out.classList.add("typing");
  var i = 0;
  function step() {
    i += 1;
    shown.textContent = full.slice(0, i);
    if (i < full.length) window.setTimeout(step, 32);
    else out.classList.remove("typing");
  }
  window.setTimeout(step, 450);
})();
