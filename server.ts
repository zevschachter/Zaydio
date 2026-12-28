// Request handler for the site. main.ts serves it; tests call it directly.
import { serveDir } from "https://deno.land/std@0.208.0/http/file_server.ts";
import {
  FALLBACK_REEL_SHORTCODE,
  fetchLatestReel,
  reelFromShortcode,
  type LatestReel,
} from "./instagram.ts";
import { fallbackAlbums, fetchZaydioAlbums, type ZaydioAlbum } from "./albums.ts";
import { buildSitemapXml } from "./sitemap.ts";
import { buildBlogFeedXml } from "./feed.ts";
import { withSecurityHeaders } from "./security_headers.ts";
import { filterSitemapXml, isHiddenPath, renderPublishedHtml } from "./publish_gate.ts";
import { fallbackVideos, fetchChannelVideos, type YouTubeVideo } from "./youtube.ts";
import {
  handleHelpfulGet,
  handleHelpfulPost,
  handleHelpfulStats,
} from "./helpful.ts";

const REEL_CACHE_TTL_MS = 60 * 60 * 1000;
const ALBUM_CACHE_TTL_MS = 60 * 60 * 1000;
const YOUTUBE_CACHE_TTL_MS = 60 * 60 * 1000;
let reelCache: { data: LatestReel; expiresAt: number } | null = null;
let albumCache: { data: ZaydioAlbum[]; expiresAt: number } | null = null;
let youtubeCache: { data: YouTubeVideo[]; expiresAt: number } | null = null;

async function getLatestReel(): Promise<LatestReel> {
  const now = Date.now();
  if (reelCache && reelCache.expiresAt > now) {
    return reelCache.data;
  }

  try {
    const data = await fetchLatestReel();
    reelCache = { data, expiresAt: now + REEL_CACHE_TTL_MS };
    return data;
  } catch {
    return reelFromShortcode(FALLBACK_REEL_SHORTCODE);
  }
}

async function getAlbums() {
  const now = Date.now();
  if (albumCache && albumCache.expiresAt > now) {
    return albumCache.data;
  }

  try {
    const data = await fetchZaydioAlbums();
    albumCache = { data, expiresAt: now + ALBUM_CACHE_TTL_MS };
    return data;
  } catch {
    const data = fallbackAlbums();
    albumCache = { data, expiresAt: now + ALBUM_CACHE_TTL_MS };
    return data;
  }
}

async function getYouTubeVideos() {
  const now = Date.now();
  if (youtubeCache && youtubeCache.expiresAt > now) {
    return youtubeCache.data;
  }

  try {
    const data = await fetchChannelVideos();
    youtubeCache = { data, expiresAt: now + YOUTUBE_CACHE_TTL_MS };
    return data;
  } catch {
    const data = fallbackVideos();
    youtubeCache = { data, expiresAt: now + YOUTUBE_CACHE_TTL_MS };
    return data;
  }
}

async function notFound(): Promise<Response> {
  let body = "Not Found";
  try {
    body = await Deno.readTextFile(new URL("./404.html", import.meta.url));
  } catch {
    // Plain-text fallback.
  }
  return withSecurityHeaders(new Response(body, {
    status: 404,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "Cache-Control": "no-cache, must-revalidate",
    },
  }));
}

/** Serve an HTML document after applying scheduled-publishing rules. */
function htmlResponse(html: string, init: ResponseInit, now: Date): Response {
  return new Response(renderPublishedHtml(html, now), init);
}

export async function handler(req: Request, now: Date = new Date()): Promise<Response> {
  // zaydio.com (no www) -> www.zaydio.com, keeping the path, so old links and
  // Google's non-www URLs land on the right page instead of a 404.
  {
    const u = new URL(req.url);
    if (u.hostname === "zaydio.com") {
      return new Response(null, {
        status: 301,
        headers: { Location: `https://www.zaydio.com${u.pathname}${u.search}` },
      });
    }
  }
  // /home and /home/ are old links to the homepage (Search Console reports them as 404s).
  {
    const u = new URL(req.url);
    if (u.pathname === "/home" || u.pathname === "/home/") {
      return new Response(null, { status: 301, headers: { Location: "https://www.zaydio.com/" } });
    }
  }

  const url = new URL(req.url);

  // Scheduled posts: 404 until their publishAt passes (see publish_gate.ts).
  if (isHiddenPath(url.pathname, now)) {
    return await notFound();
  }

  if (
    url.pathname === "/api/helpful/stats" ||
    url.pathname === "/api/helpful/stats/"
  ) {
    if (req.method === "GET") {
      return withSecurityHeaders(await handleHelpfulStats(req));
    }
    return withSecurityHeaders(
      new Response("Method Not Allowed", { status: 405 }),
    );
  }

  if (url.pathname === "/api/helpful") {
    if (req.method === "GET") {
      return withSecurityHeaders(await handleHelpfulGet(req));
    }
    if (req.method === "POST") {
      return withSecurityHeaders(await handleHelpfulPost(req));
    }
    return withSecurityHeaders(new Response("Method Not Allowed", { status: 405 }));
  }

  if (url.pathname === "/api/albums") {
    const albums = await getAlbums();
    return Response.json(albums, {
      headers: {
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  if (url.pathname === "/api/youtube-videos") {
    const videos = await getYouTubeVideos();
    return Response.json(videos, {
      headers: {
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  if (url.pathname === "/api/latest-reel") {
    const reel = await getLatestReel();
    return Response.json({
      shortcode: reel.shortcode,
      permalink: reel.permalink,
      embedUrl: reel.embedUrl,
      posterUrl: reel.posterUrl,
      videoSrc: reel.videoUrl ? "/api/latest-reel/video" : undefined,
    }, {
      headers: {
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  if (url.pathname === "/api/latest-reel/video") {
    const reel = await getLatestReel();
    if (!reel.videoUrl) {
      return new Response("Video unavailable", { status: 404 });
    }

    const videoResponse = await fetch(reel.videoUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; ZaydioSite/1.0)",
        "Referer": "https://www.instagram.com/",
      },
    });

    if (!videoResponse.ok) {
      return new Response("Failed to fetch video", { status: 502 });
    }

    return new Response(videoResponse.body, {
      headers: {
        "Content-Type": videoResponse.headers.get("Content-Type") || "video/mp4",
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  if (url.pathname === "/sitemap.xml") {
    // Prefer checked-in sitemap.xml (per-URL lastmods from scripts/build-sitemap.js).
    // Fall back to generated XML using blog publish dates + today for static pages.
    try {
      const file = await Deno.readTextFile(new URL("./sitemap.xml", import.meta.url));
      return withSecurityHeaders(new Response(filterSitemapXml(file, now), {
        headers: {
          "Content-Type": "application/xml",
          "Cache-Control": "public, max-age=300",
        },
      }));
    } catch {
      const lastmod = new Date().toISOString().slice(0, 10);
      return withSecurityHeaders(new Response(filterSitemapXml(buildSitemapXml(lastmod), now), {
        headers: {
          "Content-Type": "application/xml",
          "Cache-Control": "public, max-age=300",
        },
      }));
    }
  }

  if (url.pathname === "/blog/feed.xml") {
    return withSecurityHeaders(new Response(buildBlogFeedXml("en", now), {
      headers: {
        "Content-Type": "application/rss+xml; charset=utf-8",
        "Cache-Control": "public, max-age=300",
      },
    }));
  }

  if (
    url.pathname === "/es/blog/feed.xml" || url.pathname === "/hi/blog/feed.xml" ||
    url.pathname === "/he/blog/feed.xml"
  ) {
    const lang = url.pathname.startsWith("/hi/")
      ? "hi"
      : url.pathname.startsWith("/he/")
      ? "he"
      : "es";
    return withSecurityHeaders(new Response(buildBlogFeedXml(lang, now), {
      headers: {
        "Content-Type": "application/rss+xml; charset=utf-8",
        "Cache-Control": "public, max-age=300",
      },
    }));
  }

  // Serve index.html for root path
  if (url.pathname === "/") {
    const file = await Deno.readTextFile("./index.html");
    return withSecurityHeaders(htmlResponse(file, {
      headers: {
        "content-type": "text/html",
        "Cache-Control": "no-cache, must-revalidate",
      },
    }, now));
  }

  // Private stats dashboard (also available via static stats/index.html)
  if (url.pathname === "/stats" || url.pathname === "/stats/") {
    const file = await Deno.readFile("./stats/index.html");
    return withSecurityHeaders(new Response(file, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "Cache-Control": "no-cache, must-revalidate",
      },
    }));
  }

  // Serve all other static files
  const response = await serveDir(req, {
    fsRoot: ".",
    showDirListing: false,
  });
  // Missing files get the friendly 404 page instead of plain "Not Found".
  if (response.status === 404 && (req.method === "GET" || req.method === "HEAD")) {
    return await notFound();
  }
  const secured = withSecurityHeaders(response);
  const contentType = secured.headers.get("content-type") || "";
  // Keep HTML fresh so blog/index and article pages don't stick in browser caches.
  if (contentType.includes("text/html")) {
    const headers = new Headers(secured.headers);
    headers.set("Cache-Control", "no-cache, must-revalidate");
    if (secured.status === 200 && secured.body && req.method !== "HEAD") {
      // The page changes with the clock (gated blocks), so drop validators
      // and length computed from the file on disk.
      headers.delete("etag");
      headers.delete("last-modified");
      headers.delete("content-length");
      return htmlResponse(await secured.text(), {
        status: secured.status,
        statusText: secured.statusText,
        headers,
      }, now);
    }
    return new Response(secured.body, {
      status: secured.status,
      statusText: secured.statusText,
      headers,
    });
  }
  return secured;
}
