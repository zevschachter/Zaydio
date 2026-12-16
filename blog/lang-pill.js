// EN · ES · HI language pill: the highlight glides to the tapped language,
// then the page navigates. Without this script the pill is three plain links.
(function () {
  "use strict";
  const reduceMotion = globalThis.matchMedia &&
    globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const GLIDE_MS = 300;

  function setup(pill) {
    if (pill.dataset.langPillReady) return;
    pill.dataset.langPillReady = "1";
    const thumb = pill.querySelector(".lang-pill-thumb");
    const options = Array.prototype.slice.call(pill.querySelectorAll(".lang-pill-option"));
    if (!thumb || options.length === 0) return;
    const current = pill.querySelector('.lang-pill-option[aria-current="page"]') || options[0];

    function moveTo(option) {
      thumb.style.width = option.offsetWidth + "px";
      thumb.style.transform = "translateX(" + option.offsetLeft + "px)";
      options.forEach(function (o) { o.classList.toggle("is-active", o === option); });
    }

    // Place the thumb under the current language without animating.
    pill.classList.add("no-anim");
    moveTo(current);
    pill.classList.add("is-ready");
    // Force layout, then re-enable the transition.
    void thumb.offsetWidth;
    pill.classList.remove("no-anim");

    options.forEach(function (option) {
      option.addEventListener("click", function (event) {
        if (option === current) { event.preventDefault(); return; }
        // Let modified clicks (new tab, etc.) behave normally.
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        moveTo(option);
        const href = option.getAttribute("href");
        globalThis.setTimeout(function () { globalThis.location.href = href; }, reduceMotion ? 0 : GLIDE_MS);
      });
    });

    // Keep the thumb aligned if fonts load late or the window resizes.
    const realign = function () {
      const active = pill.querySelector(".lang-pill-option.is-active") || current;
      pill.classList.add("no-anim");
      moveTo(active);
      void thumb.offsetWidth;
      pill.classList.remove("no-anim");
    };
    globalThis.addEventListener("resize", realign);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(realign);
    // Coming back with the browser's back button restores the page from cache.
    globalThis.addEventListener("pageshow", function (e) { if (e.persisted) { moveTo(current); } });
  }

  function init() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-lang-pill]"), setup);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
