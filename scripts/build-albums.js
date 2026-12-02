#!/usr/bin/env deno run --allow-net --allow-read --allow-write

/**
 * Enrich data/albums.json from Spotify's public oEmbed API (no API keys).
 * Also regenerates the static album cards + JSON-LD in music.html.
 *
 * Source of truth: ordered Spotify album IDs (+ total_tracks) in data/albums.json.
 * To add an album: append { "id": "...", "total_tracks": N } and rebuild.
 *
 * Usage: deno task build:albums
 *    or: deno run --allow-net --allow-read --allow-write scripts/build-albums.js
 */

const ROOT = new URL("..", import.meta.url).pathname;
const ALBUMS_PATH = `${ROOT}/data/albums.json`;
const MUSIC_HTML_PATH = `${ROOT}/music.html`;
const AMAZON_URL = "https://music.amazon.com/artists/B0GGN6CHBL/zaydio";
const APPLE_ARTIST = "https://music.apple.com/us/artist/zaydio/1868898316";

/** Optional site links keyed by Spotify album id. */
const ALBUM_EXTRAS = {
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

/** Default catalog when albums.json is missing. Newest first. */
const DEFAULT_SEED = [
  { id: "1phCU3l6j5z0cujrT5Sqzo", total_tracks: 12 },
  { id: "3FYu2RhdpG6Cf5FbckfJwp", total_tracks: 12 },
  { id: "3nq1lapyQTbLU5qoLcsebj", total_tracks: 14 },
  { id: "6rvUo2MgTdx0izM1WTOm3h", total_tracks: 14 },
];

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function normalizeSeedEntry(entry) {
  if (typeof entry === "string") {
    return { id: entry, total_tracks: 0 };
  }
  if (!entry || typeof entry !== "object" || !entry.id) {
    throw new Error(`Invalid albums.json entry: ${JSON.stringify(entry)}`);
  }
  return {
    id: String(entry.id).trim(),
    total_tracks: Number(entry.total_tracks) || 0,
    release_date: entry.release_date ? String(entry.release_date).slice(0, 10) : undefined,
  };
}

function readSeed() {
  try {
    const raw = JSON.parse(Deno.readTextFileSync(ALBUMS_PATH));
    if (!Array.isArray(raw) || raw.length === 0) {
      console.warn("albums.json empty — using default seed IDs");
      return DEFAULT_SEED.map(normalizeSeedEntry);
    }
    return raw.map(normalizeSeedEntry);
  } catch (err) {
    if (err instanceof Deno.errors.NotFound) {
      console.warn("albums.json missing — using default seed IDs");
      return DEFAULT_SEED.map(normalizeSeedEntry);
    }
    throw err;
  }
}

async function fetchOEmbed(albumId) {
  const albumUrl = `https://open.spotify.com/album/${albumId}`;
  const endpoint =
    `https://open.spotify.com/oembed?url=${encodeURIComponent(albumUrl)}`;
  const res = await fetch(endpoint, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) {
    throw new Error(`oEmbed ${res.status} for ${albumId}: ${await res.text()}`);
  }
  const data = await res.json();
  return {
    title: String(data.title || "").trim(),
    thumbnail_url: String(data.thumbnail_url || "").trim(),
  };
}

function enrich(album) {
  const extra = ALBUM_EXTRAS[album.id] || {};
  return {
    ...album,
    page_url: extra.page_url || "",
    apple_music_url: extra.apple_music_url || APPLE_ARTIST,
    amazon_music_url: AMAZON_URL,
  };
}

function yearFrom(date) {
  return date ? String(date).slice(0, 4) : "";
}

function trackLabel(n) {
  const count = Number(n) || 0;
  return count === 1 ? "1 song" : `${count} songs`;
}

const SPOTIFY_ICON =
  '<svg class="music-stream-icon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>';
const APPLE_ICON =
  '<svg class="music-stream-icon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>';

function renderCard(album) {
  const a = enrich(album);
  const name = escapeHtml(a.title || a.name || "Zaydio album");
  const image = escapeHtml(a.thumbnail_url || a.image || "/ZAYDIOLOGO.webp?v=3");
  const year = yearFrom(a.release_date);
  const meta = year
    ? `${escapeHtml(year)} · ${escapeHtml(trackLabel(a.total_tracks))}`
    : escapeHtml(trackLabel(a.total_tracks));
  const spotify = escapeHtml(a.spotify_url);
  const apple = escapeHtml(a.apple_music_url);
  const amazon = escapeHtml(a.amazon_music_url);
  const id = escapeHtml(a.id);
  const more = a.page_url
    ? `<a class="music-album-card__more" href="${escapeHtml(a.page_url)}">More about this album →</a>`
    : "";

  return `          <article class="music-album-card" data-spotify-id="${id}">
            <div class="music-album-card__preview" data-spotify-preview="${id}" data-album-name="${name}">
              <img class="music-album-card__cover" src="${image}" alt="${name} album cover" width="640" height="640" loading="lazy" decoding="async">
              <button type="button" class="music-album-card__play">▶ Preview songs</button>
            </div>
            <h2 class="music-album-card__title">${name}</h2>
            <p class="music-album-card__meta">${meta}</p>
            ${more}
            <div class="music-album-card__streams">
              <a class="music-stream-btn spotify-btn" href="${spotify}" target="_blank" rel="noopener noreferrer">${SPOTIFY_ICON}Spotify</a>
              <a class="music-stream-btn apple-btn" href="${apple}" target="_blank" rel="noopener noreferrer">${APPLE_ICON}Apple Music</a>
              <a class="music-stream-btn amazon-btn" href="${amazon}" target="_blank" rel="noopener noreferrer" aria-label="Listen to ${name} on Amazon Music"><img src="amazon-music.svg" class="music-stream-icon" width="18" height="18" alt="" aria-hidden="true">Amazon Music</a>
            </div>
          </article>`;
}

function renderJsonLd(albums) {
  const elements = albums.map((album, i) => {
    const a = enrich(album);
    const page = a.page_url
      ? `https://www.zaydio.com${a.page_url}`
      : a.spotify_url;
    const image = (a.thumbnail_url || a.image || "").startsWith("http")
      ? (a.thumbnail_url || a.image)
      : `https://www.zaydio.com${a.thumbnail_url || a.image || "/ZAYDIOLOGO.webp?v=3"}`;
    const item = {
      "@type": "MusicAlbum",
      name: a.title || a.name,
      url: page,
      image,
      numTracks: a.total_tracks,
      byArtist: {
        "@type": "MusicGroup",
        name: "Zaydio",
      },
      sameAs: a.spotify_url,
    };
    if (a.release_date) item.datePublished = a.release_date;
    return {
      "@type": "ListItem",
      position: i + 1,
      item,
    };
  });

  return JSON.stringify(
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.zaydio.com/" },
            { "@type": "ListItem", position: 2, name: "Music", item: "https://www.zaydio.com/music.html" },
          ],
        },
        {
          "@type": "ItemList",
          name: "Zaydio Music Albums",
          itemListElement: elements,
        },
      ],
    },
    null,
    4,
  );
}

function patchMusicHtml(albums) {
  let html = Deno.readTextFileSync(MUSIC_HTML_PATH);
  const cards = albums.map(renderCard).join("\n\n");
  const jsonLd = renderJsonLd(albums);

  if (!html.includes("<!-- ALBUMS:START -->") || !html.includes("<!-- ALBUMS:END -->")) {
    throw new Error("music.html missing ALBUMS markers");
  }
  html = html.replace(
    /<!-- ALBUMS:START -->[\s\S]*?<!-- ALBUMS:END -->/,
    `<!-- ALBUMS:START -->\n${cards}\n<!-- ALBUMS:END -->`,
  );

  if (!html.includes("<!-- ALBUMS_JSONLD:START -->")) {
    throw new Error("music.html missing ALBUMS_JSONLD markers");
  }
  html = html.replace(
    /<!-- ALBUMS_JSONLD:START -->[\s\S]*?<!-- ALBUMS_JSONLD:END -->/,
    `<!-- ALBUMS_JSONLD:START -->\n    <script type="application/ld+json">\n${jsonLd}\n    </script>\n    <!-- ALBUMS_JSONLD:END -->`,
  );

  Deno.writeTextFileSync(MUSIC_HTML_PATH, html);
}

async function main() {
  const seed = readSeed();
  const albums = [];

  for (const entry of seed) {
    console.log(`oEmbed ${entry.id}…`);
    const oembed = await fetchOEmbed(entry.id);
    if (!oembed.title) {
      throw new Error(`oEmbed returned empty title for ${entry.id}`);
    }
    const album = {
      id: entry.id,
      title: oembed.title,
      thumbnail_url: oembed.thumbnail_url,
      total_tracks: entry.total_tracks,
      spotify_url: `https://open.spotify.com/album/${entry.id}`,
    };
    if (entry.release_date) album.release_date = entry.release_date;
    albums.push(album);
    console.log(`→ ${album.title}`);
  }

  Deno.mkdirSync(`${ROOT}/data`, { recursive: true });
  Deno.writeTextFileSync(ALBUMS_PATH, JSON.stringify(albums, null, 2) + "\n");
  console.log(`Wrote ${albums.length} albums to data/albums.json`);

  patchMusicHtml(albums);
  console.log("Updated static album cards + JSON-LD in music.html");
}

await main();
