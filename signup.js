/* Email signup: sends the form to Kit in the background, so people stay on the page and
   see the reply in their own language. Without JavaScript the form still posts to Kit. */
(function () {
  var MSG = {
    en: "Almost there! Check your email and tap the link to confirm.",
    es: "¡Ya casi! Revisa tu correo y toca el enlace para confirmar.",
    hi: "बस एक कदम और! अपना ईमेल देखें और confirm करने के लिए लिंक पर टैप करें।",
    he: "כמעט סיימנו! בדקו את האימייל ולחצו על הקישור לאישור."
  };
  var lang = (document.documentElement.lang || "en").slice(0, 2);
  [].forEach.call(document.querySelectorAll('form[action*="app.kit.com/forms/"]'), function (form) {
    form.addEventListener("submit", function (e) {
      if (!window.fetch || !window.FormData) return;
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;
      fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (d && d.status === "quarantined" && /^https:\/\/([a-z0-9-]+\.)*(kit|convertkit)\.com\//.test(d.url || "")) {
            location.href = d.url; // Kit wants a quick "are you human" check
            return;
          }
          if (!d || d.status !== "success") throw new Error("not saved");
          var ok = form.parentNode.querySelector(".zh-signup__ok, .blog-signup-success, .parents-signup__success");
          if (!ok) { ok = document.createElement("p"); form.parentNode.insertBefore(ok, form); }
          ok.textContent = MSG[lang] || MSG.en;
          ok.setAttribute("role", "status");
          ok.hidden = false;
          form.style.display = "none";
        })
        .catch(function () { HTMLFormElement.prototype.submit.call(form); });
    });
  });
})();
