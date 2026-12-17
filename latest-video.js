/**
 * Single source of truth for the site's "Latest Video" blocks.
 * Update this file to change index.html + videos.html featured video.
 */
(function (root, factory) {
  var data = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = data;
  }
  root.ZAYDIO_LATEST_VIDEO = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  var id = "yJslZC8NPuw";
  return {
    id: id,
    title: "Bubbles",
    description:
      "A bubbly sing-along with Zaydio's animal friends — yaks, dinos, bears, rams, a fox and parrots!",
    url: "https://www.youtube.com/watch?v=" + id,
    embedUrl: "https://www.youtube.com/embed/" + id,
    thumbnailUrl: "https://i.ytimg.com/vi/" + id + "/maxresdefault.jpg",
    thumbnailFallbackUrl: "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg",
    /** Highlight clip for desktop hover preview (seconds). */
    previewStart: 20,
    previewEnd: 30,
    /**
     * Per-language copy. {t} is replaced with the video title.
     * Update the descriptions here whenever the featured video changes.
     */
    i18n: {
      en: { description: null, play: "Play {t} video", alt: "{t} — Zaydio music video", watch: "Watch {t} on YouTube", outNow: "{t} — Out Now!" },
      es: {
        description: "¡Una canción burbujeante para cantar con los amigos animales de Zaydio: yaks, dinosaurios, osos, carneros, un zorro y loros!",
        play: "Reproducir el video de {t}", alt: "{t} — video musical de Zaydio", watch: "Ver {t} en YouTube", outNow: "{t} — ¡Ya disponible!",
      },
      hi: {
        description: "Zaydio के जानवर दोस्तों के साथ एक मस्त सिंग-अलॉन्ग — याक, डायनासोर, भालू, मेढ़े, एक लोमड़ी और तोते!",
        play: "{t} वीडियो चलाएँ", alt: "{t} — Zaydio का म्यूज़िक वीडियो", watch: "YouTube पर {t} देखें", outNow: "{t} — अब आ गया है!",
      },
      he: {
        description: "שיר מבעבע לשיר ביחד עם החברים מעולם החי של Zaydio — יאקים, דינוזאורים, דובים, אילים, שועל ותוכים!",
        play: "הפעלת הקליפ {t}", alt: "{t} — קליפ של Zaydio", watch: "לצפייה ב-{t} ביוטיוב", outNow: "{t} — עכשיו בחוץ!",
      },
    },
  };
});
