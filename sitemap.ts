import { absolutePostUrl, type BlogLang, BLOG_POSTS } from "./blog_posts.ts";

/** Main pages translated by scripts/localize_site.ts (path in English). */
const LOCALIZED_PAGES: Array<{ path: string; priority: string; changefreq: "weekly" | "monthly" }> = [
  { path: "", priority: "0.9", changefreq: "weekly" },
  { path: "music.html", priority: "0.8", changefreq: "weekly" },
  { path: "videos.html", priority: "0.7", changefreq: "weekly" },
  { path: "parents.html", priority: "0.7", changefreq: "monthly" },
  { path: "privacy.html", priority: "0.5", changefreq: "monthly" },
  { path: "albums/everybody-sing.html", priority: "0.8", changefreq: "monthly" },
  { path: "albums/the-new-abcs.html", priority: "0.8", changefreq: "monthly" },
  { path: "albums/sing-along-lullabies.html", priority: "0.8", changefreq: "monthly" },
  { path: "albums/island-vibes-lullabies.html", priority: "0.8", changefreq: "monthly" },
];

function localizedEntries(lang: "es" | "hi" | "he"): SitemapEntry[] {
  return LOCALIZED_PAGES.map((p) => ({
    loc: `https://www.zaydio.com/${lang}/${p.path}`,
    changefreq: p.changefreq,
    priority: p.priority,
  }));
}

/** Hindi guide pages for Indian parents (standalone, not blog posts). */
export const HINDI_GUIDE_PATHS = [
  "/hi/bacchon-ko-english-sikhane-wale-gaane/",
  "/hi/abc-song-bacchon-ke-liye/",
  "/hi/lori-sone-ke-gaane/",
  "/hi/screen-time-bacchon-ke-liye/",
];

export interface SitemapEntry {
  loc: string;
  changefreq: "weekly" | "monthly";
  priority: string;
  /** Optional per-URL lastmod (YYYY-MM-DD). */
  lastmod?: string;
}

function blogEntries(lang: BlogLang): SitemapEntry[] {
  return BLOG_POSTS.filter((p) => p.lang === lang).map((p) => ({
    loc: absolutePostUrl(p.path),
    changefreq: "monthly" as const,
    priority: "0.8",
    lastmod: p.datePublished,
  }));
}

/** Sitemap URLs: static pages + blog posts from blog_posts.ts. */
export const SITEMAP_ENTRIES: SitemapEntry[] = [
  { loc: "https://www.zaydio.com/", changefreq: "weekly", priority: "1.0" },
  { loc: "https://www.zaydio.com/parents.html", changefreq: "monthly", priority: "0.8" },
  { loc: "https://www.zaydio.com/privacy.html", changefreq: "monthly", priority: "0.7" },
  { loc: "https://www.zaydio.com/videos.html", changefreq: "weekly", priority: "0.8" },
  { loc: "https://www.zaydio.com/music.html", changefreq: "weekly", priority: "0.9" },
  { loc: "https://www.zaydio.com/blog/", changefreq: "weekly", priority: "0.8" },
  ...blogEntries("en"),
  { loc: "https://www.zaydio.com/es/blog/", changefreq: "weekly", priority: "0.7" },
  ...blogEntries("es"),
  { loc: "https://www.zaydio.com/hi/blog/", changefreq: "weekly", priority: "0.7" },
  ...blogEntries("hi"),
  { loc: "https://www.zaydio.com/he/blog/", changefreq: "weekly", priority: "0.7" },
  ...blogEntries("he"),
  ...HINDI_GUIDE_PATHS.map((path) => ({
    loc: absolutePostUrl(path),
    changefreq: "monthly" as const,
    priority: "0.8",
  })),
  { loc: "https://www.zaydio.com/albums/everybody-sing.html", changefreq: "monthly", priority: "0.9" },
  { loc: "https://www.zaydio.com/albums/the-new-abcs.html", changefreq: "monthly", priority: "0.9" },
  { loc: "https://www.zaydio.com/albums/sing-along-lullabies.html", changefreq: "monthly", priority: "0.9" },
  { loc: "https://www.zaydio.com/albums/island-vibes-lullabies.html", changefreq: "monthly", priority: "0.9" },
  ...localizedEntries("es"),
  ...localizedEntries("hi"),
  ...localizedEntries("he"),
];

/**
 * Build sitemap XML.
 * - If `lastmod` is a string, use it as the default for entries without their own lastmod.
 * - Prefer each entry's `lastmod` when present (blog publish dates, generated dates).
 */
export function buildSitemapXml(lastmod: string | Record<string, string> = ""): string {
  const fallback = typeof lastmod === "string"
    ? lastmod
    : new Date().toISOString().slice(0, 10);
  const byLoc = typeof lastmod === "object" && lastmod ? lastmod : {};

  const urls = SITEMAP_ENTRIES.map((entry) => {
    const date = byLoc[entry.loc] || entry.lastmod || fallback ||
      new Date().toISOString().slice(0, 10);
    return `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${date}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`;
  }).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}
