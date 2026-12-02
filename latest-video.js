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
  };
});
