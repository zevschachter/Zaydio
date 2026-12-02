/**
 * Latest Video player: maxres thumb, desktop hover highlight clip, click-to-play inline.
 * Driven by window.ZAYDIO_LATEST_VIDEO. Auto-inits [data-lv-player] roots.
 */
(function () {
  "use strict";

  var YT_API_SRC = "https://www.youtube.com/iframe_api";
  var ytReadyWaiters = [];
  var ytApiRequested = false;

  function whenYTReady(cb) {
    if (window.YT && window.YT.Player) {
      cb();
      return;
    }
    ytReadyWaiters.push(cb);
    if (ytApiRequested) return;
    ytApiRequested = true;
    var prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () {
      if (typeof prev === "function") {
        try {
          prev();
        } catch (e) {}
      }
      var waiters = ytReadyWaiters.splice(0, ytReadyWaiters.length);
      waiters.forEach(function (fn) {
        try {
          fn();
        } catch (e) {}
      });
    };
    var tag = document.createElement("script");
    tag.src = YT_API_SRC;
    tag.async = true;
    document.head.appendChild(tag);
  }

  function prefersReducedMotion() {
    try {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {
      return false;
    }
  }

  function canHoverPreview() {
    try {
      return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    } catch (e) {
      return true;
    }
  }

  function escapeAttr(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;");
  }

  function initPlayer(root, data) {
    if (!root || !data || !data.id || root.getAttribute("data-lv-ready") === "1") {
      return;
    }
    root.setAttribute("data-lv-ready", "1");

    var title = data.title || "video";
    var previewStart = Number(data.previewStart);
    var previewEnd = Number(data.previewEnd);
    if (!isFinite(previewStart) || previewStart < 0) previewStart = 0;
    if (!isFinite(previewEnd) || previewEnd <= previewStart) previewEnd = previewStart + 10;

    var thumbUrl =
      data.thumbnailUrl ||
      "https://i.ytimg.com/vi/" + data.id + "/maxresdefault.jpg";
    var thumbFallback =
      data.thumbnailFallbackUrl ||
      "https://i.ytimg.com/vi/" + data.id + "/hqdefault.jpg";

    var stage = root.querySelector(".lv-player__stage");
    var button = root.querySelector(".lv-player__thumb");
    var img = root.querySelector(".lv-player__img");
    var previewHost = root.querySelector(".lv-player__preview");
    var fullHost = root.querySelector(".lv-player__full");
    if (!stage || !button || !img || !previewHost || !fullHost) return;

    button.setAttribute("aria-label", "Play " + title + " video");
    img.alt = title + " — Zaydio music video";
    img.width = 1280;
    img.height = 720;
    img.src = thumbUrl;
    img.onerror = function () {
      if (img.src.indexOf("hqdefault.jpg") === -1) {
        img.onerror = null;
        img.src = thumbFallback;
      }
    };

    var reduceMotion = prefersReducedMotion();
    var hoverOk = canHoverPreview() && !reduceMotion;
    var previewPlayer = null;
    var previewReady = false;
    var previewDesired = false;
    var playingFull = false;
    var leaveTimer = null;
    var loopTimer = null;

    function stopLoopWatch() {
      if (loopTimer) {
        window.clearInterval(loopTimer);
        loopTimer = null;
      }
    }

    function startLoopWatch() {
      stopLoopWatch();
      loopTimer = window.setInterval(function () {
        if (!previewPlayer || !previewDesired || playingFull) return;
        try {
          var t = previewPlayer.getCurrentTime();
          if (typeof t === "number" && t >= previewEnd - 0.2) {
            previewPlayer.seekTo(previewStart, true);
          }
        } catch (e) {}
      }, 250);
    }

    function showPreview() {
      previewHost.hidden = false;
      previewHost.setAttribute("aria-hidden", "false");
      previewHost.classList.add("is-visible");
      root.classList.add("is-previewing");
    }

    function hidePreviewVisual() {
      previewHost.classList.remove("is-visible");
      root.classList.remove("is-previewing");
      window.setTimeout(function () {
        if (!previewDesired && !playingFull) {
          previewHost.hidden = true;
          previewHost.setAttribute("aria-hidden", "true");
        }
      }, 350);
    }

    function pausePreview() {
      previewDesired = false;
      stopLoopWatch();
      if (previewPlayer && previewReady) {
        try {
          previewPlayer.pauseVideo();
        } catch (e) {}
      }
      hidePreviewVisual();
    }

    function ensurePreviewPlayer(done) {
      if (previewPlayer) {
        if (done) done();
        return;
      }
      whenYTReady(function () {
        if (previewPlayer || playingFull) {
          if (done) done();
          return;
        }
        var mount = document.createElement("div");
        mount.id = "lv-preview-" + data.id + "-" + Math.random().toString(36).slice(2, 8);
        previewHost.appendChild(mount);
        previewPlayer = new window.YT.Player(mount.id, {
          host: "https://www.youtube-nocookie.com",
          videoId: data.id,
          width: "100%",
          height: "100%",
          playerVars: {
            autoplay: 1,
            mute: 1,
            controls: 0,
            playsinline: 1,
            modestbranding: 1,
            rel: 0,
            start: previewStart,
            end: previewEnd,
            enablejsapi: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: function (event) {
              previewReady = true;
              try {
                event.target.mute();
                event.target.seekTo(previewStart, true);
              } catch (e) {}
              if (previewDesired && !playingFull) {
                try {
                  event.target.playVideo();
                } catch (e2) {}
                startLoopWatch();
              } else {
                try {
                  event.target.pauseVideo();
                } catch (e3) {}
              }
              if (done) done();
            },
            onStateChange: function (event) {
              if (playingFull || !previewDesired) return;
              // 1 = playing
              if (event.data === 1) {
                showPreview();
                startLoopWatch();
              }
              // 0 = ended (hit end=previewEnd) — loop segment
              if (event.data === 0) {
                try {
                  event.target.seekTo(previewStart, true);
                  event.target.playVideo();
                } catch (e) {}
              }
            },
          },
        });
      });
    }

    function startPreview() {
      if (!hoverOk || playingFull) return;
      previewDesired = true;
      if (leaveTimer) {
        window.clearTimeout(leaveTimer);
        leaveTimer = null;
      }
      ensurePreviewPlayer(function () {
        if (!previewDesired || playingFull || !previewPlayer) return;
        try {
          previewPlayer.mute();
          previewPlayer.seekTo(previewStart, true);
          previewPlayer.playVideo();
        } catch (e) {}
        startLoopWatch();
      });
    }

    function scheduleStopPreview() {
      previewDesired = false;
      if (leaveTimer) window.clearTimeout(leaveTimer);
      leaveTimer = window.setTimeout(function () {
        leaveTimer = null;
        if (!previewDesired) pausePreview();
      }, 80);
    }

    function playFull() {
      if (playingFull) return;
      playingFull = true;
      previewDesired = false;
      stopLoopWatch();
      if (leaveTimer) {
        window.clearTimeout(leaveTimer);
        leaveTimer = null;
      }
      if (previewPlayer && previewReady) {
        try {
          previewPlayer.pauseVideo();
        } catch (e) {}
      }
      hidePreviewVisual();
      previewHost.hidden = true;
      button.hidden = true;
      root.classList.add("is-playing-full");
      root.classList.remove("is-previewing");
      fullHost.hidden = false;
      fullHost.innerHTML =
        '<iframe src="https://www.youtube-nocookie.com/embed/' +
        encodeURIComponent(data.id) +
        "?autoplay=1&rel=0&modestbranding=1&playsinline=1\" " +
        'title="' +
        escapeAttr(title) +
        ' — Zaydio music video" ' +
        'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" ' +
        "allowfullscreen></iframe>";
    }

    if (hoverOk) {
      stage.addEventListener("mouseenter", startPreview);
      stage.addEventListener("mouseleave", scheduleStopPreview);
      button.addEventListener("focus", startPreview);
      button.addEventListener("blur", function () {
        // Don't stop if focus moved into the stage (e.g. nothing else focusable)
        window.setTimeout(function () {
          if (!stage.contains(document.activeElement)) scheduleStopPreview();
        }, 0);
      });
    }

    button.addEventListener("click", function (e) {
      e.preventDefault();
      playFull();
    });
  }

  function hydrateMeta(data) {
    if (!data) return;
    var titleEl = document.getElementById("latest-video-title");
    var descEl = document.getElementById("latest-video-description");
    var watchEl = document.getElementById("latest-video-watch");
    var featuredTitle = document.getElementById("featured-video-title");
    var featuredDesc = document.getElementById("featured-video-description");
    var featuredWatch = document.getElementById("featured-video-watch");
    var heroLabel = document.getElementById("hero-now-playing-label");
    var heroTitle = document.getElementById("hero-now-playing-title");
    var watchUrl = data.url || "https://www.youtube.com/watch?v=" + data.id;

    if (titleEl) titleEl.textContent = data.title;
    if (descEl && data.description) descEl.textContent = data.description;
    if (watchEl) {
      watchEl.href = watchUrl;
      watchEl.setAttribute("aria-label", "Watch " + data.title + " on YouTube");
    }
    if (featuredTitle) featuredTitle.textContent = data.title + " — Out Now!";
    if (featuredDesc && data.description) featuredDesc.textContent = data.description;
    if (featuredWatch) {
      featuredWatch.href = watchUrl;
      featuredWatch.textContent = "Watch " + data.title + " on YouTube";
    }
    if (heroTitle) heroTitle.textContent = data.title;
    if (heroLabel) heroLabel.hidden = false;
  }

  function boot() {
    var data = window.ZAYDIO_LATEST_VIDEO;
    hydrateMeta(data);
    if (!data || !data.id) return;
    var roots = document.querySelectorAll("[data-lv-player]");
    for (var i = 0; i < roots.length; i++) {
      initPlayer(roots[i], data);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  window.ZaydioLatestVideoPlayer = { init: boot };
})();
