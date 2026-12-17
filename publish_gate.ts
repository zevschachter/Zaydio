/**
 * Scheduled publishing.
 *
 * A post in `blog_posts.ts` with a `publishAt` timestamp in the future is
 * hidden at request time until that moment passes:
 *  - its page (and any path under its folder) returns 404;
 *  - it is left out of both RSS feeds and sitemap.xml;
 *  - HTML wrapped in gate markers for it is removed from every page served,
 *    which is how blog index cards, series rows and links between scheduled
 *    posts stay hidden:
 *
 *      <!-- gate:/blog/some-post/ -->
 *      ...markup that mentions or links to /blog/some-post/...
 *      <!-- /gate:/blog/some-post/ -->
 *
 *  - the homepage "From the Blog" list is rendered from the newest published
 *    posts.
 *
 * Nothing needs a redeploy: main.ts checks the clock on every request.
 */

import { posix } from "https://deno.land/std@0.208.0/path/mod.ts";
import { absolutePostUrl, BLOG_POSTS, type BlogPost } from "./blog_posts.ts";
import { POST_TOPICS } from "./blog_topics.ts";

/** Release schedule timezone: visible dates are the publish date here. */
export const PUBLISH_TIME_ZONE = "America/Los_Angeles";

export function isPublished(post: BlogPost, now: Date = new Date()): boolean {
  if (!post.publishAt) return true;
  return Date.parse(post.publishAt) <= now.getTime();
}

export function publishedPosts(now: Date = new Date()): BlogPost[] {
  return BLOG_POSTS.filter((p) => isPublished(p, now));
}

export function unpublishedPosts(now: Date = new Date()): BlogPost[] {
  return BLOG_POSTS.filter((p) => !isPublished(p, now));
}

/** YYYY-MM-DD of an instant in the release timezone. */
export function publishDateOf(publishAt: string): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: PUBLISH_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(publishAt));
  return parts; // en-CA formats as YYYY-MM-DD
}

/** Sort key: the instant a post went (or goes) live. */
export function publishInstant(post: BlogPost): number {
  if (post.publishAt) return Date.parse(post.publishAt);
  // Older posts only carry a date; treat them as live from midnight Pacific.
  return Date.parse(`${post.datePublished}T00:00:00-08:00`);
}

function normalizeRequestPath(pathname: string): string {
  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    // Malformed escapes: compare the raw path.
  }
  const collapsed = decoded.replace(/\\/g, "/").replace(/\/{2,}/g, "/");
  return posix.normalize(collapsed).toLowerCase();
}

/** True when the request path belongs to a post that is not live yet. */
export function isHiddenPath(pathname: string, now: Date = new Date()): boolean {
  const path = normalizeRequestPath(pathname);
  return unpublishedPosts(now).some((post) => {
    const base = post.path.replace(/\/$/, "").toLowerCase();
    return path === base || path.startsWith(`${base}/`);
  });
}

const GATE_RE =
  /[ \t]*<!-- gate:(\S+?) -->[ \t]*\n?([\s\S]*?)[ \t]*<!-- \/gate:\1 -->[ \t]*\n?/g;

/**
 * Drop gated blocks for posts that are not live yet, and strip the markers
 * around blocks that are. A gate naming a path missing from blog_posts.ts is
 * treated as hidden, so a typo can never leak a link early.
 */
export function filterGatedHtml(html: string, now: Date = new Date()): string {
  const live = new Set(publishedPosts(now).map((p) => p.path));
  return html.replace(GATE_RE, (_m, path: string, inner: string) => live.has(path) ? inner : "");
}

/** Every gate path used in a document, for tests. */
export function gatePathsIn(html: string): string[] {
  return [...html.matchAll(/<!-- gate:(\S+?) -->/g)].map((m) => m[1]);
}

export const HOME_BLOG_BEGIN =
  "<!-- BEGIN home-blog-posts: rendered per request by publish_gate.ts from blog_posts.ts -->";
export const HOME_BLOG_END = "<!-- END home-blog-posts -->";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const DATE_LOCALE: Record<string, string> = { en: "en-US", es: "es", hi: "hi-IN", he: "he-IL" };

function visibleDate(post: BlogPost): string {
  return new Intl.DateTimeFormat(DATE_LOCALE[post.lang] ?? "en-US", {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(`${post.datePublished}T12:00:00Z`));
}

/** The 3 newest live posts in `lang`, as homepage list items. */
export function renderHomeBlogItems(
  now: Date = new Date(),
  indent = "                        ",
  lang: BlogPost["lang"] = "en",
): string {
  const posts = publishedPosts(now)
    .filter((p) => p.lang === lang)
    .sort((a, b) => publishInstant(b) - publishInstant(a))
    .slice(0, 3);
  return posts.map((p) => {
    const t = POST_TOPICS[p.path];
    const card = t ? t.card : "/og-image.jpg";
    const lines = [
      `${indent}<li class="home-blog-card">`,
      `${indent}    <a class="home-blog-card__img" href="${p.path}" tabindex="-1" aria-hidden="true"><img src="${card}" alt="" width="600" height="315" loading="lazy" decoding="async"></a>`,
    ];
    if (t) {
      lines.push(`${indent}    <span class="home-blog-card__tag" style="background:${t.color}">${escapeHtml(t.tag)}</span>`);
    }
    lines.push(
      `${indent}    <a class="home-blog-card__title" href="${p.path}">${escapeHtml(p.title)}</a>`,
      `${indent}    <time datetime="${p.datePublished}">${visibleDate(p)}</time>`,
      `${indent}</li>`,
    );
    return lines.join("\n");
  }).join("\n");
}

function withHomeBlogItems(html: string, now: Date): string {
  const start = html.indexOf(HOME_BLOG_BEGIN);
  if (start === -1) return html;
  const end = html.indexOf(HOME_BLOG_END, start);
  if (end === -1) return html;
  const lineStart = html.lastIndexOf("\n", start) + 1;
  const indent = html.slice(lineStart, start);
  // Translated homepages (/es/, /hi/, /he/) list posts in their own language.
  const htmlLang = /<html\b[^>]*\slang="(en|es|hi|he)"/i.exec(html)?.[1] ?? "en";
  return html.slice(0, start + HOME_BLOG_BEGIN.length) + "\n" +
    renderHomeBlogItems(now, indent, htmlLang as BlogPost["lang"]) + "\n" + indent + html.slice(end);
}

/** Every transform applied to an HTML page before it is served. */
export function renderPublishedHtml(html: string, now: Date = new Date()): string {
  return withHomeBlogItems(filterGatedHtml(html, now), now);
}

/** Remove <url> entries for posts that are not live yet. */
export function filterSitemapXml(xml: string, now: Date = new Date()): string {
  const hidden = new Set(unpublishedPosts(now).map((p) => absolutePostUrl(p.path)));
  if (hidden.size === 0) return xml;
  return xml.replace(
    /[ \t]*<url>\s*<loc>([^<]+)<\/loc>[\s\S]*?<\/url>\n?/g,
    (block, loc: string) => hidden.has(loc.trim()) ? "" : block,
  );
}
