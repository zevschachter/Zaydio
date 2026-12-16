(function () {
  var STORAGE_KEY = "zaydio_consent";
  var GA_ID = "G-MKN3YL860F";

  function getConsent() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (_e) {
      return null;
    }
  }

  function setConsent(value) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch (_e) {
      /* ignore */
    }
  }

  function loadScript(src, callback) {
    var s = document.createElement("script");
    s.async = true;
    s.src = src;
    if (callback) s.onload = callback;
    document.head.appendChild(s);
  }

  function initAnalytics() {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("consent", "update", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    window.gtag("config", GA_ID, {
      anonymize_ip: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    // Root-absolute: a relative src resolves against the current directory and
    // 404s on every nested page (/blog/<slug>/, /es/blog/<slug>/, /albums/*).
    loadScript("/analytics.js?v=7.3");
  }

  function enableAnalytics() {
    setConsent("accepted");
    hideBanner();
    loadScript("https://www.googletagmanager.com/gtag/js?id=" + GA_ID, initAnalytics);
  }

  function essentialOnly() {
    setConsent("essential");
    hideBanner();
  }

  function hideBanner() {
    var banner = document.getElementById("consent-banner");
    if (banner) banner.remove();
  }

  function showBanner() {
    if (document.getElementById("consent-banner")) return;

    var banner = document.createElement("div");
    banner.id = "consent-banner";
    banner.className = "consent-banner";
    banner.setAttribute("role", "dialog");
    var COPY = {
      en: ["Cookie preferences", "We use privacy-friendly analytics to improve Zaydio for families. No ads.", "Privacy Policy", "Accept", "Essential only", "/privacy.html"],
      es: ["Preferencias de cookies", "Usamos analíticas respetuosas con la privacidad para mejorar Zaydio para las familias. Sin anuncios.", "Política de privacidad", "Aceptar", "Solo esenciales", "/es/privacy.html"],
      hi: ["कुकी सेटिंग्स", "हम परिवारों के लिए Zaydio को बेहतर बनाने के लिए प्राइवेसी का ध्यान रखने वाले एनालिटिक्स इस्तेमाल करते हैं। कोई विज्ञापन नहीं।", "प्राइवेसी पॉलिसी", "स्वीकार करें", "सिर्फ़ ज़रूरी", "/hi/privacy.html"],
      he: ["העדפות עוגיות", "אנחנו משתמשים בניתוח נתונים ששומר על פרטיות כדי לשפר את Zaydio למשפחות. בלי פרסומות.", "מדיניות פרטיות", "אישור", "רק חיוניות", "/he/privacy.html"],
    };
    var lang = (document.documentElement.lang || "en").slice(0, 2);
    var c = COPY[lang] || COPY.en;
    banner.setAttribute("aria-label", c[0]);
    banner.innerHTML =
      '<p class="consent-banner__text">' + c[1] + ' <a href="' + c[5] + '">' + c[2] + "</a></p>" +
      '<div class="consent-banner__actions">' +
      '<button type="button" class="consent-banner__btn consent-banner__btn--primary" id="consent-accept">' + c[3] + "</button>" +
      '<button type="button" class="consent-banner__btn" id="consent-essential">' + c[4] + "</button>" +
      "</div>";

    document.body.appendChild(banner);
    document.getElementById("consent-accept").addEventListener("click", enableAnalytics);
    document.getElementById("consent-essential").addEventListener("click", essentialOnly);
  }

  window.zaydioConsent = { enableAnalytics: enableAnalytics, essentialOnly: essentialOnly };

  var consent = getConsent();
  if (consent === "accepted") {
    loadScript("https://www.googletagmanager.com/gtag/js?id=" + GA_ID, initAnalytics);
  } else if (consent !== "essential") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", showBanner);
    } else {
      showBanner();
    }
  }
})();
