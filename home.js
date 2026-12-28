/* Zaydio homepage behavior (Dec 2026 redesign): menu, splash, looping art,
   parallax, confetti, blog topic links. No dependencies. Everything that
   moves is skipped when the visitor has Reduce Motion on. */
(function () {
  "use strict";
  var doc = document;
  var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  var lang = (doc.documentElement.lang || "en").slice(0, 2);

  // ---- Splash screen fade-out -------------------------------------------
  function hideSplash() {
    var splash = doc.getElementById("splash-screen");
    if (!splash) return;
    setTimeout(function () {
      splash.classList.add("fade-out");
      setTimeout(function () { if (splash.parentNode) splash.parentNode.removeChild(splash); }, 500);
    }, mq.matches ? 0 : 1200);
  }
  if (doc.readyState === "complete") hideSplash();
  else window.addEventListener("load", hideSplash);
  // Never leave the splash up if "load" is slow (a stalled video or font).
  setTimeout(hideSplash, 4000);

  // ---- Phone menu -----------------------------------------------------------
  var menuBtn = doc.querySelector(".zh-menu-btn");
  var nav = doc.getElementById("zh-nav");
  if (menuBtn && nav) {
    var setMenu = function (open) {
      nav.classList.toggle("is-open", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    };
    menuBtn.addEventListener("click", function () { setMenu(!nav.classList.contains("is-open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
    doc.addEventListener("click", function (e) {
      if (!e.target.closest(".zh-header")) setMenu(false);
    });
  }

  // ---- Looping art: logo (animated image) and the two video loops -----------
  var loops = [].slice.call(doc.querySelectorAll("video.zh-loop"));
  var logo = doc.querySelector("img[data-loop][data-still]");
  function startLoop(video) {
    if (video.getAttribute("src") || mq.matches) return;
    var small = window.matchMedia && window.matchMedia("(max-width: 700px)").matches;
    video.src = (small && video.getAttribute("data-src-sm")) || video.getAttribute("data-src");
    var p = video.play();
    if (p && p.catch) p.catch(function () {});
  }
  function syncMotion() {
    if (logo) {
      var want = logo.getAttribute(mq.matches ? "data-still" : "data-loop");
      if (logo.getAttribute("src") !== want) logo.setAttribute("src", want);
    }
    loops.forEach(function (video) {
      if (mq.matches) { if (!video.paused) video.pause(); }
      else if (video.getAttribute("src")) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
    });
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { startLoop(entry.target); io.unobserve(entry.target); }
      });
    }, { rootMargin: "300px 0px" });
    loops.forEach(function (video) { io.observe(video); });
  } else {
    loops.forEach(startLoop);
  }
  syncMotion();
  // iOS sometimes needs a touch before muted autoplay starts.
  doc.addEventListener("touchstart", function unlock() {
    syncMotion();
    doc.removeEventListener("touchstart", unlock);
  }, { passive: true });

  // ---- Parallax: layers drift as the page scrolls; the hero follows the mouse
  var layers = [].slice.call(doc.querySelectorAll("[data-plx]"));
  var px = 0, py = 0, raf = 0;
  var finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  function paint() {
    raf = 0;
    var vh = window.innerHeight || 800;
    // Phones and tablets get a gentler drift so layers never crowd the text.
    var scale = (window.innerWidth || 1200) < 992 ? 0.4 : 1;
    for (var i = 0; i < layers.length; i++) {
      var el = layers[i];
      if (mq.matches) { el.style.transform = ""; continue; }
      var parent = el.parentElement;
      if (!parent) continue;
      var rect = parent.getBoundingClientRect();
      if (rect.bottom < -200 || rect.top > vh + 200) continue;
      var depth = (parseFloat(el.getAttribute("data-plx")) || 0) * scale;
      var limit = parseFloat(el.getAttribute("data-plx-max")) || (scale < 1 ? 28 : 80);
      var windowed = el.hasAttribute("data-plx-max");
      var y = -(rect.top + rect.height / 2 - vh / 2) * depth + (windowed ? 0 : py * depth * 60);
      var x = windowed ? 0 : px * depth * 90;
      y = Math.max(-limit, Math.min(limit, y));
      el.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)";
    }
  }
  function ask() { if (!raf) raf = window.requestAnimationFrame(paint); }
  if (layers.length && window.requestAnimationFrame) {
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    if (finePointer) {
      window.addEventListener("pointermove", function (e) {
        px = e.clientX / (window.innerWidth || 1) - 0.5;
        py = e.clientY / (window.innerHeight || 1) - 0.5;
        ask();
      }, { passive: true });
    }
    ask();
  }

  // ---- Confetti: click the logo, the farm animals or Zaydio -----------------
  var COLORS = ["#FF3B30", "#FF9500", "#FFCC00", "#34C759", "#007AFF", "#AF52DE", "#FF6B6B", "#4ECDC4"];
  var SHAPES = ["\u25CF", "\u2605", "\u266A", "\u266B", "\u2665", "\u2726"];
  doc.addEventListener("click", function (e) {
    var hit = e.target.closest ? e.target.closest("[data-confetti]") : null;
    if (!hit) return;
    if (hit.closest("a")) e.preventDefault();
    if (mq.matches || !hit.animate) return;
    for (var i = 0; i < 30; i++) {
      var bit = doc.createElement("span");
      bit.className = "zh-confetti";
      bit.setAttribute("aria-hidden", "true");
      bit.textContent = SHAPES[Math.floor(Math.random() * SHAPES.length)];
      bit.style.left = e.clientX + "px";
      bit.style.top = e.clientY + "px";
      bit.style.fontSize = (12 + Math.random() * 18) + "px";
      bit.style.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      doc.body.appendChild(bit);
      var angle = Math.random() * Math.PI * 2;
      var dist = 80 + Math.random() * 160;
      var dx = Math.cos(angle) * dist;
      var dy = Math.sin(angle) * dist - 40;
      bit.animate([
        { transform: "translate(0,0) scale(1) rotate(0deg)", opacity: 1 },
        { transform: "translate(" + dx + "px," + dy + "px) scale(0.2) rotate(" + (Math.random() * 360) + "deg)", opacity: 0 }
      ], { duration: 600 + Math.random() * 600, easing: "cubic-bezier(0.25,0.46,0.45,0.94)" })
        .onfinish = (function (el) { return function () { el.remove(); }; })(bit);
    }
  });

  // ---- Reduce Motion can change while the page is open ----------------------
  if (mq.addEventListener) {
    mq.addEventListener("change", function () {
      syncMotion();
      if (!mq.matches) loops.forEach(startLoop);
      ask();
    });
  }

  // ---- "Now playing" card shows the newest video's thumbnail ----------------
  function syncNowThumb() {
    var data = window.ZAYDIO_LATEST_VIDEO;
    var thumb = doc.getElementById("zh-now-thumb");
    if (!data || !data.id || !thumb || !/^[\w-]{6,20}$/.test(data.id)) return;
    var src = "https://i.ytimg.com/vi/" + data.id + "/mqdefault.jpg";
    if (thumb.getAttribute("src") !== src) thumb.setAttribute("src", src);
  }
  window.addEventListener("load", function () {
    syncNowThumb();
    setTimeout(syncNowThumb, 1500);
    setTimeout(syncNowThumb, 5000);
  });

  // ---- Topic chips open the blog already filtered ---------------------------
  // The blog's filter matches the tag text on its cards, which differs by language.
  var TOPICS = {
    bedtime: { en: "Bedtime", es: "Hora de dormir", hi: "\u0938\u094B\u0928\u0947 \u0915\u093E \u0938\u092E\u092F", he: "\u05E9\u05E2\u05EA \u05E9\u05D9\u05E0\u05D4" },
    language: { en: "Language", es: "Lenguaje", hi: "\u092D\u093E\u0937\u093E", he: "\u05E9\u05E4\u05D4" },
    learning: { en: "Learning", es: "Aprendizaje", hi: "\u0938\u0940\u0916\u0928\u093E", he: "\u05DC\u05DE\u05D9\u05D3\u05D4" },
    routines: { en: "Routines", es: "Rutinas", hi: "\u0930\u0942\u091F\u0940\u0928", he: "\u05E9\u05D2\u05E8\u05D4" },
    screen: { en: "Screen time", es: "Pantallas", hi: "\u0938\u094D\u0915\u094D\u0930\u0940\u0928 \u091F\u093E\u0907\u092E", he: "\u05D6\u05DE\u05DF \u05DE\u05E1\u05DA" },
    singing: { en: "Singing together", es: "Cantar juntos", hi: "\u0938\u093E\u0925 \u0917\u093E\u0928\u093E", he: "\u05E9\u05E8\u05D9\u05DD \u05D9\u05D7\u05D3" }
  };
  [].forEach.call(doc.querySelectorAll(".zh-chips a[data-topic]"), function (a) {
    var key = a.getAttribute("data-topic");
    var base = (a.getAttribute("href") || "/blog/").split("#")[0];
    if (key === "series") a.setAttribute("href", base + "#topic=" + encodeURIComponent("series:dictionary"));
    else if (TOPICS[key]) a.setAttribute("href", base + "#topic=" + encodeURIComponent(TOPICS[key][lang] || TOPICS[key].en));
  });

  // ---- Signup thank-you ------------------------------------------------------
  if (location.search.indexOf("signedup=1") !== -1) {
    var ok = doc.querySelector(".zh-signup__ok"), form = doc.querySelector(".zh-signup__form");
    if (ok) ok.hidden = false;
    if (form) form.style.display = "none";
  }

  // ---- PWA service worker ----------------------------------------------------
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js").catch(function () {});
  }
})();
