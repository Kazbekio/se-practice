/* Validation-only contact form: checks the fields and sends nothing. */
(function () {
  "use strict";
  var form = document.getElementById("contact-form");
  if (!form) return;
  var t = (window.i18n && window.i18n.t) || function () { return null; };
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(field, key, fallback) {
    var box = document.getElementById(field.id + "-error");
    if (key) {
      box.textContent = t(key) || fallback;
      field.setAttribute("aria-invalid", "true");
    } else {
      box.textContent = "";
      field.removeAttribute("aria-invalid");
    }
  }

  /* A language change happens without a reload: drop messages that are in the old language. */
  document.addEventListener("i18n:change", function () {
    ["name", "email", "message"].forEach(function (id) { setError(document.getElementById(id)); });
    document.getElementById("form-status").textContent = "";
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = document.getElementById("name");
    var email = document.getElementById("email");
    var message = document.getElementById("message");
    var status = document.getElementById("form-status");
    var bad = [];

    if (!name.value.trim()) { setError(name, "err.name", "Please enter your name."); bad.push(name); }
    else setError(name);
    if (!EMAIL.test(email.value.trim())) { setError(email, "err.email", "Please enter a valid e-mail address."); bad.push(email); }
    else setError(email);
    if (message.value.trim().length < 10) { setError(message, "err.message", "The message must be at least 10 characters long."); bad.push(message); }
    else setError(message);

    if (bad.length) {
      status.textContent = "";
      bad[0].focus();
      return;
    }
    status.textContent = t("form.ok") || "The form is filled in correctly, but it sends nothing. Please write to me on LinkedIn, Telegram or GitHub.";
  });
})();
