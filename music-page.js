(function () {
  var AMAZON_URL = "https://music.amazon.com/artists/B0GGN6CHBL/zaydio";
  var APPLE_ARTIST = "https://music.apple.com/us/artist/zaydio/1868898316";
  var EXTRAS = {
    "3FYu2RhdpG6Cf5FbckfJwp": {
      page_url: "/albums/everybody-sing.html",
      apple_music_url: "https://music.apple.com/us/album/everybody-sing/1874755937",
    },
    "6rvUo2MgTdx0izM1WTOm3h": {
      page_url: "/albums/the-new-abcs.html",
      apple_music_url: "https://music.apple.com/us/album/the-new-abcs/1868899561",
    },
    "3nq1lapyQTbLU5qoLcsebj": {
      page_url: "/albums/sing-along-lullabies.html",
      apple_music_url: "https://music.apple.com/us/album/sing-along-lullabies/1886542245",
    },
    "1phCU3l6j5z0cujrT5Sqzo": {
      page_url: "/albums/island-vibes-lullabies.html",
      apple_music_url: "https://music.apple.com/us/album/island-vibes-lullabies/1895439243",
    },
  };

  var SPOTIFY_ICON =
    '<svg class="music-stream-icon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>';
  var APPLE_ICON =
    '<svg class="music-stream-icon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>';

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function enrich(album) {
    var extra = EXTRAS[album.id] || {};
    return {
      id: album.id,
      name: album.title || album.name,
      release_date: album.release_date,
      total_tracks: album.total_tracks,
      image: album.thumbnail_url || album.image,
      spotify_url: album.spotify_url || ("https://open.spotify.com/album/" + album.id),
      page_url: extra.page_url || "",
      apple_music_url: extra.apple_music_url || APPLE_ARTIST,
      amazon_music_url: AMAZON_URL,
    };
  }

  function yearFrom(date) {
    return String(date || "").slice(0, 4);
  }

  function trackLabel(n) {
    var count = Number(n) || 0;
    return count === 1 ? "1 song" : count + " songs";
  }

  function cardHtml(album) {
    var a = enrich(album);
    var name = escapeHtml(a.name);
    var more = a.page_url
      ? '<a class="music-album-card__more" href="' + escapeHtml(a.page_url) + '">More about this album →</a>'
      : "";
    return (
      '<article class="music-album-card" data-spotify-id="' + escapeHtml(a.id) + '">' +
        '<div class="music-album-card__preview" data-spotify-preview="' + escapeHtml(a.id) + '" data-album-name="' + name + '">' +
          '<img class="music-album-card__cover" src="' + escapeHtml(a.image) + '" alt="' + name + ' album cover" width="640" height="640" loading="lazy" decoding="async">' +
          '<button type="button" class="music-album-card__play">▶ Preview songs</button>' +
        "</div>" +
        '<h2 class="music-album-card__title">' + name + "</h2>" +
        '<p class="music-album-card__meta">' + escapeHtml(yearFrom(a.release_date)) + " · " + escapeHtml(trackLabel(a.total_tracks)) + "</p>" +
        more +
        '<div class="music-album-card__streams">' +
          '<a class="music-stream-btn spotify-btn" href="' + escapeHtml(a.spotify_url) + '" target="_blank" rel="noopener noreferrer">' + SPOTIFY_ICON + "Spotify</a>" +
          '<a class="music-stream-btn apple-btn" href="' + escapeHtml(a.apple_music_url) + '" target="_blank" rel="noopener noreferrer">' + APPLE_ICON + "Apple Music</a>" +
          '<a class="music-stream-btn amazon-btn" href="' + escapeHtml(a.amazon_music_url) + '" target="_blank" rel="noopener noreferrer" aria-label="Listen to ' + name + ' on Amazon Music"><img src="amazon-music.svg" class="music-stream-icon" width="18" height="18" alt="" aria-hidden="true">Amazon Music</a>' +
        "</div>" +
      "</article>"
    );
  }

  function loadSpotifyEmbed(preview) {
    if (!preview || preview.getAttribute("data-loaded") === "1") return;
    var id = preview.getAttribute("data-spotify-preview");
    var name = preview.getAttribute("data-album-name") || "Zaydio";
    if (!id) return;

    var iframe = document.createElement("iframe");
    iframe.src = "https://open.spotify.com/embed/album/" + encodeURIComponent(id);
    iframe.width = "100%";
    iframe.height = "352";
    iframe.loading = "lazy";
    iframe.title = name + " – Zaydio Spotify player";
    iframe.setAttribute("allow", "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture");
    iframe.setAttribute("allowfullscreen", "");
    iframe.style.border = "0";
    iframe.style.borderRadius = "12px";

    preview.innerHTML = "";
    preview.appendChild(iframe);
    preview.setAttribute("data-loaded", "1");
    preview.classList.add("is-playing");
  }

  function bindPreviews(root) {
    (root || document).querySelectorAll("[data-spotify-preview]").forEach(function (preview) {
      if (preview.getAttribute("data-bound") === "1") return;
      preview.setAttribute("data-bound", "1");
      preview.addEventListener("click", function (e) {
        if (e.target.closest("a")) return;
        e.preventDefault();
        loadSpotifyEmbed(preview);
      });
    });
  }

  function renderGrid(albums) {
    var grid = document.getElementById("music-album-grid");
    if (!grid || !albums || !albums.length) return;
    var start = grid.innerHTML.indexOf("<!-- ALBUMS:START -->");
    var end = grid.innerHTML.indexOf("<!-- ALBUMS:END -->");
    var cards = albums.map(cardHtml).join("\n\n");
    if (start !== -1 && end !== -1) {
      grid.innerHTML =
        "<!-- ALBUMS:START -->\n" + cards + "\n<!-- ALBUMS:END -->";
    } else {
      grid.innerHTML = cards;
    }
    bindPreviews(grid);
  }

  function idsSignature(albums) {
    return (albums || []).map(function (a) { return a.id; }).join(",");
  }

  function staticIds() {
    return Array.prototype.map.call(
      document.querySelectorAll("#music-album-grid [data-spotify-id]"),
      function (el) { return el.getAttribute("data-spotify-id"); }
    ).join(",");
  }

  bindPreviews(document);

  fetch("/data/albums.json", { credentials: "same-origin" })
    .then(function (res) {
      if (!res.ok) throw new Error("albums.json " + res.status);
      return res.json();
    })
    .then(function (albums) {
      if (!Array.isArray(albums) || !albums.length) return;
      if (idsSignature(albums) !== staticIds()) {
        renderGrid(albums);
      }
    })
    .catch(function () {
      /* Keep static HTML cards. */
    });
})();
