import { assertEquals, assertStringIncludes } from "https://deno.land/std@0.208.0/assert/mod.ts";
import { BLOG_POSTS, postsForLang } from "./blog_posts.ts";
import { buildBlogFeedXml } from "./feed.ts";
import { HINDI_GUIDE_PATHS, SITEMAP_ENTRIES } from "./sitemap.ts";

Deno.test("blog_posts drive EN, ES, HI and HE feeds", () => {
  const en = postsForLang("en");
  const es = postsForLang("es");
  const hi = postsForLang("hi");
  const he = postsForLang("he");
  assertEquals(en.length + es.length + hi.length + he.length, BLOG_POSTS.length);
  assertEquals(en[0].path, "/blog/slow-tv-calm-videos-for-toddlers/");
  assertEquals(es[0].path, "/es/blog/videos-tranquilos-para-ninos-pequenos/");
  assertEquals(hi[0].path, "/hi/blog/bacchon-ke-liye-slow-tv-shant-videos/");
});

Deno.test("buildBlogFeedXml HI is a Hindi channel that hides scheduled posts", () => {
  const early = buildBlogFeedXml("hi", new Date("2026-12-18T15:59:59.999Z"));
  assertStringIncludes(early, "<language>hi</language>");
  assertStringIncludes(early, "<link>https://www.zaydio.com/hi/blog/</link>");
  // Scheduled routine posts stay out until their time; evergreen Hindi posts are always in.
  assertEquals(early.includes("/hi/blog/bacchon-ki-routine-ke-gaane/"), false);
  assertStringIncludes(early, "https://www.zaydio.com/hi/blog/accha-gaana-zaroori-nahin/");
  const live = buildBlogFeedXml("hi", new Date("2026-12-18T16:00:00.000Z"));
  assertStringIncludes(live, "https://www.zaydio.com/hi/blog/bacchon-ki-routine-ke-gaane/");
});

Deno.test("sitemap blog URLs match blog_posts registry", () => {
  const sitemapBlog = SITEMAP_ENTRIES
    .map((e) => e.loc)
    .filter((loc) => loc.includes("/blog/") && !loc.endsWith("/blog/"));
  for (const path of HINDI_GUIDE_PATHS) {
    assertEquals(SITEMAP_ENTRIES.some((e) => e.loc === `https://www.zaydio.com${path}`), true, path);
  }
  const registry = BLOG_POSTS.map((p) => `https://www.zaydio.com${p.path}`);
  assertEquals(new Set(sitemapBlog), new Set(registry));
  assertEquals(SITEMAP_ENTRIES.length, 148);
});

Deno.test("buildBlogFeedXml EN is valid RSS 2.0", () => {
  const xml = buildBlogFeedXml("en", new Date("2026-08-17T12:00:00.000Z"));
  assertStringIncludes(xml, '<rss version="2.0">');
  assertStringIncludes(xml, "<language>en</language>");
  assertStringIncludes(xml, "<title>Zaydio Blog</title>");
  assertStringIncludes(xml, "https://www.zaydio.com/blog/you-dont-have-to-sing-well/");
  assertStringIncludes(xml, "<guid isPermaLink=\"true\">https://www.zaydio.com/blog/you-dont-have-to-sing-well/</guid>");
  assertStringIncludes(xml, "Babies don&apos;t grade on pitch");
  assertEquals(xml.includes("/es/blog/"), false);
});

Deno.test("buildBlogFeedXml ES is valid RSS 2.0", () => {
  const xml = buildBlogFeedXml("es", new Date("2026-08-17T12:00:00.000Z"));
  assertStringIncludes(xml, "<language>es</language>");
  assertStringIncludes(xml, "<title>El Blog de Zaydio</title>");
  assertStringIncludes(xml, "https://www.zaydio.com/es/blog/cantarle-a-mi-bebe-si-canto-mal/");
  assertEquals(xml.includes("/blog/you-dont-have-to-sing-well/"), false);
});
