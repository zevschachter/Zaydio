import { HINDI_GUIDE_PATHS } from "./sitemap.ts";
import {
  assert,
  assertEquals,
  assertFalse,
  assertStringIncludes,
} from "https://deno.land/std@0.208.0/assert/mod.ts";
import { absolutePostUrl, BLOG_POSTS, type BlogPost } from "./blog_posts.ts";
import {
  filterGatedHtml,
  filterSitemapXml,
  gatePathsIn,
  isHiddenPath,
  isPublished,
  publishDateOf,
  renderHomeBlogItems,
} from "./publish_gate.ts";
import { fileForPath } from "./blog_components.ts";
import { handler } from "./server.ts";

const BASE = "https://www.zaydio.com";

async function get(path: string, now: Date): Promise<{ status: number; body: string }> {
  const res = await handler(new Request(`${BASE}${path}`), now);
  return { status: res.status, body: await res.text() };
}

/** Every page a visitor or crawler could use to discover a post. */
const DISCOVERY_PAGES = [
  "/",
  "/index.html",
  "/blog/",
  "/es/blog/",
  "/hi/blog/",
  ...HINDI_GUIDE_PATHS,
];

function pathVariants(path: string): string[] {
  const bare = path.replace(/\/$/, "");
  return [
    path,
    bare,
    `${path}index.html`,
    `${path}INDEX.HTML`,
    path.toUpperCase(),
    path.replace("/blog/", "//blog//"),
    path.replace("/blog/", "/blog/./"),
    path.replace(/-/g, "%2D"),
  ];
}

/** Temporarily schedule an existing post, restoring it afterwards. */
async function withSchedule(post: BlogPost, publishAt: string, fn: () => Promise<void>) {
  const saved = post.publishAt;
  post.publishAt = publishAt;
  try {
    await fn();
  } finally {
    if (saved === undefined) delete post.publishAt;
    else post.publishAt = saved;
  }
}

Deno.test("isPublished flips exactly at publishAt", () => {
  const post = { ...BLOG_POSTS[0], publishAt: "2026-12-16T08:00:00-08:00" };
  assertFalse(isPublished(post, new Date("2026-12-16T15:59:59.999Z")));
  assert(isPublished(post, new Date("2026-12-16T16:00:00.000Z")));
  assert(isPublished({ ...post, publishAt: undefined }, new Date(0)));
});

Deno.test("filterGatedHtml drops blocks for unknown paths and strips live markers", () => {
  const live = BLOG_POSTS.find((p) => !p.publishAt)!;
  const html = [
    "<ul>",
    `    <!-- gate:${live.path} -->`,
    "    <li>live</li>",
    `    <!-- /gate:${live.path} -->`,
    "    <!-- gate:/blog/not-a-real-post/ -->",
    "    <li>typo</li>",
    "    <!-- /gate:/blog/not-a-real-post/ -->",
    "</ul>",
  ].join("\n");
  assertEquals(filterGatedHtml(html), "<ul>\n    <li>live</li>\n</ul>");
});

Deno.test("a scheduled post is hidden everywhere, then appears at its time", async () => {
  // Use a real post and its real files: pretend it is scheduled for T.
  const post = BLOG_POSTS.find((p) => p.path === "/blog/from-reward-to-routine-songs-for-hard-things/")!;
  const T = "2027-01-01T08:00:00-08:00";
  const before = new Date(Date.parse(T) - 1);
  const after = new Date(Date.parse(T));

  await withSchedule(post, T, async () => {
    for (const variant of pathVariants(post.path)) {
      assertEquals((await get(variant, before)).status, 404, `${variant} should 404 before T`);
    }
    assertFalse((await get("/blog/feed.xml", before)).body.includes(post.path));
    assertFalse((await get("/sitemap.xml", before)).body.includes(absolutePostUrl(post.path)));
    assertFalse((await get("/", before)).body.includes(`href="${post.path}"`));

    const page = await get(post.path, after);
    assertEquals(page.status, 200);
    assertStringIncludes(page.body, "From Reward to Routine | Zaydio");
    assertStringIncludes((await get("/blog/feed.xml", after)).body, absolutePostUrl(post.path));
    assertStringIncludes((await get("/sitemap.xml", after)).body, absolutePostUrl(post.path));
    assertStringIncludes((await get("/", after)).body, `href="${post.path}"`);
  });
});

Deno.test("homepage lists the 3 newest live English posts", () => {
  const html = renderHomeBlogItems(new Date("2026-12-15T12:00:00Z"));
  // Each card links its image and its title to the post.
  const hrefs = [...new Set([...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]))];
  assertEquals(hrefs.length, 3);
  assertEquals((html.match(/class="home-blog-card"/g) ?? []).length, 3);
  for (const href of hrefs) {
    const post = BLOG_POSTS.find((p) => p.path === href)!;
    assertEquals(post.lang, "en");
  }
});

// ---- Every post actually scheduled in blog_posts.ts ----

const scheduled = BLOG_POSTS.filter((p) => p.publishAt);

Deno.test("scheduled posts: publishAt has an offset and matches the visible dates", async () => {
  for (const post of scheduled) {
    assert(/[+-]\d{2}:\d{2}$/.test(post.publishAt!), `${post.path} publishAt needs a UTC offset`);
    assertEquals(post.datePublished, publishDateOf(post.publishAt!), post.path);
    const html = await Deno.readTextFile(fileForPath(post.path));
    assertStringIncludes(html, `"datePublished": "${post.publishAt}"`);
    assertStringIncludes(html, `<time datetime="${post.datePublished}">`);
  }
});

Deno.test("every gate marker names a post in blog_posts.ts", async () => {
  const files = [
    "index.html",
    "blog/index.html",
    "es/blog/index.html",
    ...BLOG_POSTS.map((p) => fileForPath(p.path)),
  ];
  const known = new Set(BLOG_POSTS.map((p) => p.path));
  for (const file of files) {
    const html = await Deno.readTextFile(file);
    for (const path of gatePathsIn(html)) {
      assert(known.has(path), `${file}: gate for unknown path ${path}`);
    }
    assertEquals(
      gatePathsIn(html).length,
      [...html.matchAll(/<!-- \/gate:\S+? -->/g)].length,
      `${file}: unbalanced gate markers`,
    );
  }
});

Deno.test("scheduled posts: nothing leaks before the slot, everything shows after", async () => {
  for (const post of scheduled) {
    const T = Date.parse(post.publishAt!);
    const before = new Date(T - 1);
    const after = new Date(T);
    const index = post.lang === "en" ? "/blog/" : `/${post.lang}/blog/`;
    const feed = `${index}feed.xml`;

    for (const variant of pathVariants(post.path)) {
      assertEquals((await get(variant, before)).status, 404, `${variant} before slot`);
    }
    assertFalse((await get(feed, before)).body.includes(post.path), `${post.path} in feed early`);
    assertFalse(
      filterSitemapXml(await Deno.readTextFile("sitemap.xml"), before).includes(post.path),
      `${post.path} in sitemap early`,
    );
    assertFalse((await get("/sitemap.xml", before)).body.includes(post.path));

    // No page that is live at that moment may mention the slug.
    const livePages = [
      ...DISCOVERY_PAGES,
      ...BLOG_POSTS.filter((p) => isPublished(p, before)).map((p) => p.path),
    ];
    for (const page of livePages) {
      const res = await get(page, before);
      assertEquals(res.status, 200, `${page} should be live`);
      assertFalse(res.body.includes(post.path), `${page} mentions ${post.path} before its slot`);
    }

    assertEquals((await get(post.path, after)).status, 200, `${post.path} after slot`);
    assertStringIncludes((await get(feed, after)).body, absolutePostUrl(post.path));
    assertStringIncludes((await get("/sitemap.xml", after)).body, absolutePostUrl(post.path));
    assertStringIncludes((await get(index, after)).body, `href="${post.path}"`);
  }
});

Deno.test("isHiddenPath ignores live posts and unrelated paths", () => {
  const now = new Date("2026-12-15T12:00:00Z");
  assertFalse(isHiddenPath("/blog/", now));
  assertFalse(isHiddenPath("/blog/why-a-song-can-beat-a-sticker/", now));
  assertFalse(isHiddenPath("/zaydio.css", now));
});

Deno.test("zaydio.com without www redirects to the same page on www", async () => {
  const res = await handler(new Request("https://zaydio.com/albums/the-new-abcs.html?x=1"));
  assertEquals(res.status, 301);
  assertEquals(res.headers.get("location"), "https://www.zaydio.com/albums/the-new-abcs.html?x=1");
});
