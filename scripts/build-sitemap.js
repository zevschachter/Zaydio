#!/usr/bin/env deno run --allow-read --allow-write --allow-run

/**
 * Build sitemap.xml with per-URL lastmod from git history (fallback: file mtime).
 * Blog posts prefer datePublished / article:modified_time from HTML or blog_posts.ts.
 *
 * Usage: deno run --allow-read --allow-write --allow-run scripts/build-sitemap.js
 */

import { BLOG_POSTS } from "../blog_posts.ts";

const ROOT = new URL("..", import.meta.url).pathname;
const GIT = "/Applications/Xcode.app/Contents/Developer/usr/bin/git";

const STATIC_PAGES = [
  { loc: "https://www.zaydio.com/", file: "index.html", changefreq: "weekly", priority: "1.0" },
  { loc: "https://www.zaydio.com/parents.html", file: "parents.html", changefreq: "monthly", priority: "0.8" },
  { loc: "https://www.zaydio.com/privacy.html", file: "privacy.html", changefreq: "monthly", priority: "0.7" },
  { loc: "https://www.zaydio.com/videos.html", file: "videos.html", changefreq: "weekly", priority: "0.8" },
  { loc: "https://www.zaydio.com/music.html", file: "music.html", changefreq: "weekly", priority: "0.9" },
  { loc: "https://www.zaydio.com/blog/", file: "blog/index.html", changefreq: "weekly", priority: "0.8" },
  { loc: "https://www.zaydio.com/es/blog/", file: "es/blog/index.html", changefreq: "weekly", priority: "0.7" },
  { loc: "https://www.zaydio.com/hi/blog/", file: "hi/blog/index.html", changefreq: "weekly", priority: "0.7" },
  { loc: "https://www.zaydio.com/hi/bacchon-ko-english-sikhane-wale-gaane/", file: "hi/bacchon-ko-english-sikhane-wale-gaane/index.html", changefreq: "monthly", priority: "0.8" },
  { loc: "https://www.zaydio.com/hi/abc-song-bacchon-ke-liye/", file: "hi/abc-song-bacchon-ke-liye/index.html", changefreq: "monthly", priority: "0.8" },
  { loc: "https://www.zaydio.com/hi/lori-sone-ke-gaane/", file: "hi/lori-sone-ke-gaane/index.html", changefreq: "monthly", priority: "0.8" },
  { loc: "https://www.zaydio.com/hi/screen-time-bacchon-ke-liye/", file: "hi/screen-time-bacchon-ke-liye/index.html", changefreq: "monthly", priority: "0.8" },
  { loc: "https://www.zaydio.com/albums/everybody-sing.html", file: "albums/everybody-sing.html", changefreq: "monthly", priority: "0.9" },
  { loc: "https://www.zaydio.com/albums/the-new-abcs.html", file: "albums/the-new-abcs.html", changefreq: "monthly", priority: "0.9" },
  { loc: "https://www.zaydio.com/albums/sing-along-lullabies.html", file: "albums/sing-along-lullabies.html", changefreq: "monthly", priority: "0.9" },
  { loc: "https://www.zaydio.com/albums/island-vibes-lullabies.html", file: "albums/island-vibes-lullabies.html", changefreq: "monthly", priority: "0.9" },
];

// Translated site pages (built by scripts/localize_site.ts).
const LOCALIZED = [
  ["", "index.html", "weekly", "0.9"],
  ["music.html", "music.html", "weekly", "0.8"],
  ["videos.html", "videos.html", "weekly", "0.7"],
  ["parents.html", "parents.html", "monthly", "0.7"],
  ["privacy.html", "privacy.html", "monthly", "0.5"],
  ["albums/everybody-sing.html", "albums/everybody-sing.html", "monthly", "0.8"],
  ["albums/the-new-abcs.html", "albums/the-new-abcs.html", "monthly", "0.8"],
  ["albums/sing-along-lullabies.html", "albums/sing-along-lullabies.html", "monthly", "0.8"],
  ["albums/island-vibes-lullabies.html", "albums/island-vibes-lullabies.html", "monthly", "0.8"],
];
if (!STATIC_PAGES.some((p) => p.file === "he/blog/index.html")) {
  STATIC_PAGES.push({ loc: "https://www.zaydio.com/he/blog/", file: "he/blog/index.html", changefreq: "weekly", priority: "0.7" });
}
for (const lang of ["es", "hi", "he"]) {
  for (const [path, file, changefreq, priority] of LOCALIZED) {
    STATIC_PAGES.push({ loc: `https://www.zaydio.com/${lang}/${path}`, file: `${lang}/${file}`, changefreq, priority });
  }
}

function isoDate(d) {
  return d.toISOString().slice(0, 10);
}

async function gitLastmod(relPath) {
  try {
    const cmd = new Deno.Command(GIT, {
      args: ["log", "-1", "--format=%cI", "--", relPath],
      cwd: ROOT,
      stdout: "piped",
      stderr: "null",
    });
    const { code, stdout } = await cmd.output();
    if (code !== 0) return null;
    const text = new TextDecoder().decode(stdout).trim();
    if (!text) return null;
    return isoDate(new Date(text));
  } catch {
    return null;
  }
}

async function fileMtime(relPath) {
  try {
    const st = await Deno.stat(`${ROOT}/${relPath}`);
    if (st.mtime) return isoDate(st.mtime);
  } catch {
    /* ignore */
  }
  return isoDate(new Date());
}

function maxDate(...dates) {
  return dates.filter(Boolean).sort().at(-1) || isoDate(new Date());
}

async function lastmodForFile(relPath, preferredDate) {
  const gitDate = await gitLastmod(relPath);
  const mtime = await fileMtime(relPath);
  const preferred = preferredDate && /^\d{4}-\d{2}-\d{2}/.test(preferredDate)
    ? preferredDate.slice(0, 10)
    : null;
  return maxDate(gitDate, mtime, preferred);
}

function pathFromBlogUrl(path) {
  // /blog/slug/ -> blog/slug/index.html
  const trimmed = path.replace(/^\//, "").replace(/\/$/, "");
  return `${trimmed}/index.html`;
}

async function htmlMetaDate(relPath) {
  try {
    const html = await Deno.readTextFile(`${ROOT}/${relPath}`);
    const mod = html.match(/article:modified_time" content="([^"]+)"/);
    const pub = html.match(/article:published_time" content="([^"]+)"/);
    return (mod?.[1] || pub?.[1] || "").slice(0, 10) || null;
  } catch {
    return null;
  }
}

const entries = [];

for (const page of STATIC_PAGES) {
  const lastmod = await lastmodForFile(page.file);
  entries.push({ ...page, lastmod });
}

for (const post of BLOG_POSTS) {
  const file = pathFromBlogUrl(post.path);
  const metaDate = await htmlMetaDate(file);
  const preferred = metaDate || post.datePublished;
  const lastmod = await lastmodForFile(file, preferred);
  entries.push({
    loc: `https://www.zaydio.com${post.path}`,
    changefreq: "monthly",
    priority: "0.8",
    lastmod,
    file,
  });
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map((e) => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`).join("\n")}
</urlset>
`;

await Deno.writeTextFile(`${ROOT}/sitemap.xml`, xml);
console.log(`Wrote sitemap.xml with ${entries.length} URLs`);
for (const e of entries) {
  console.log(`${e.lastmod}  ${e.loc}`);
}
