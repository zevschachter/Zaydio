/**
 * IndexNow: tells Bing (and the engines that use IndexNow: Yandex, Seznam,
 * Naver; Bing also feeds DuckDuckGo, Yahoo and ChatGPT search) about new or
 * changed pages right away. Google does not use IndexNow; it reads sitemap.xml.
 *
 * How it runs: main.ts starts a Deno Deploy cron job every 30 minutes.
 *  - Scheduled posts (blog_posts.ts publishAt) are submitted as they go live,
 *    together with their language's blog index and RSS feed.
 *  - The first run after INDEXNOW_SUBMIT_ALL_VERSION changes submits every
 *    live URL in the sitemap once (bump it after a big site-wide update).
 * The key file /<INDEXNOW_KEY>.txt at the site root proves we own the host.
 */
import { BLOG_POSTS, type BlogPost } from "./blog_posts.ts";
import { isPublished, publishInstant, unpublishedPosts } from "./publish_gate.ts";
import { SITEMAP_ENTRIES } from "./sitemap.ts";

export const INDEXNOW_KEY = "7e5c55df7f62ff2cfe608399e759f15a";
export const INDEXNOW_SUBMIT_ALL_VERSION = "2026-12-18";
const HOST = "www.zaydio.com";
const ORIGIN = `https://${HOST}`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

function blogIndexFor(post: BlogPost): string {
  return post.lang === "en" ? "/blog/" : `/${post.lang}/blog/`;
}

/** URLs to submit for posts whose publishAt falls in (from, to]. */
export function urlsGoingLive(from: Date, to: Date): string[] {
  const urls = new Set<string>();
  for (const post of BLOG_POSTS) {
    if (!post.publishAt) continue;
    const t = publishInstant(post);
    if (t > from.getTime() && t <= to.getTime() && isPublished(post, to)) {
      urls.add(ORIGIN + post.path);
      urls.add(ORIGIN + blogIndexFor(post));
      urls.add(ORIGIN + blogIndexFor(post) + "feed.xml");
      urls.add(ORIGIN + (post.lang === "en" ? "/" : `/${post.lang}/`));
    }
  }
  return [...urls];
}

/** Every URL in the sitemap that is live at `now`. */
export function allLiveUrls(now: Date = new Date()): string[] {
  const hidden = new Set(unpublishedPosts(now).map((p) => ORIGIN + p.path));
  return SITEMAP_ENTRIES.map((e) => e.loc).filter((loc) => !hidden.has(loc));
}

export function indexNowBody(urls: string[]) {
  return {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: `${ORIGIN}/${INDEXNOW_KEY}.txt`,
    urlList: urls,
  };
}

export async function submitIndexNow(urls: string[], fetchFn: typeof fetch = fetch): Promise<number> {
  if (urls.length === 0) return 0;
  const res = await fetchFn(ENDPOINT, {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify(indexNowBody(urls.slice(0, 10000))),
  });
  await res.body?.cancel();
  return res.status;
}

/** One cron tick. State lives in Deno KV so each URL is sent once. */
export async function indexNowTick(kv: Deno.Kv, now: Date = new Date(), fetchFn: typeof fetch = fetch) {
  const allKey = ["indexnow", "submit-all", INDEXNOW_SUBMIT_ALL_VERSION];
  if (!(await kv.get(allKey)).value) {
    const status = await submitIndexNow(allLiveUrls(now), fetchFn);
    if (status >= 200 && status < 300) await kv.set(allKey, now.toISOString());
    console.log("IndexNow: submitted all live URLs, status", status);
  }
  const lastKey = ["indexnow", "last-run"];
  const last = (await kv.get<string>(lastKey)).value;
  const from = last ? new Date(last) : new Date(now.getTime() - 60 * 60 * 1000);
  const urls = urlsGoingLive(from, now);
  if (urls.length) {
    const status = await submitIndexNow(urls, fetchFn);
    console.log("IndexNow: submitted", urls.length, "new URLs, status", status);
    if (status < 200 || status >= 300) return; // retry next tick
  }
  await kv.set(lastKey, now.toISOString());
}

/** Start the cron job on Deno Deploy (no-op where Deno.cron is unavailable). */
export function startIndexNowCron() {
  // deno-lint-ignore no-explicit-any
  const cron = (Deno as any).cron;
  if (typeof cron !== "function") return;
  cron("indexnow", "*/30 * * * *", async () => {
    try {
      const kv = await Deno.openKv();
      await indexNowTick(kv);
    } catch (err) {
      console.error("IndexNow tick failed:", err);
    }
  });
}
