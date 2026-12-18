import { assert, assertEquals } from "https://deno.land/std@0.208.0/assert/mod.ts";
import { allLiveUrls, INDEXNOW_KEY, indexNowBody, indexNowTick, urlsGoingLive } from "./indexnow.ts";

Deno.test("IndexNow key file is served from the site root", async () => {
  const text = await Deno.readTextFile(`./${INDEXNOW_KEY}.txt`);
  assertEquals(text.trim(), INDEXNOW_KEY);
  assertEquals(indexNowBody(["x"]).keyLocation, `https://www.zaydio.com/${INDEXNOW_KEY}.txt`);
});

Deno.test("urlsGoingLive picks up posts that just went live, with their blog index", () => {
  const urls = urlsGoingLive(new Date("2026-12-20T23:59:00Z"), new Date("2026-12-21T00:01:00Z"));
  assert(urls.includes("https://www.zaydio.com/blog/slow-tv-calm-videos-for-toddlers/"));
  assert(urls.includes("https://www.zaydio.com/he/blog/"));
  assertEquals(urlsGoingLive(new Date("2026-08-01T00:00:00Z"), new Date("2026-08-01T00:30:00Z")).length, 0);
});

Deno.test("allLiveUrls leaves out scheduled posts", () => {
  const early = allLiveUrls(new Date("2026-12-01T00:00:00Z"));
  assert(!early.includes("https://www.zaydio.com/blog/slow-tv-calm-videos-for-toddlers/"));
  assert(early.includes("https://www.zaydio.com/"));
});

Deno.test("indexNowTick submits everything once, then only new posts", async () => {
  const kv = await Deno.openKv(":memory:");
  const bodies: { urlList: string[] }[] = [];
  const fakeFetch = ((_u: string, init: RequestInit) => {
    bodies.push(JSON.parse(init.body as string));
    return Promise.resolve(new Response("", { status: 200 }));
  }) as typeof fetch;
  await indexNowTick(kv, new Date("2026-12-20T23:50:00Z"), fakeFetch);
  assertEquals(bodies.length, 1);
  await indexNowTick(kv, new Date("2026-12-21T00:10:00Z"), fakeFetch);
  assertEquals(bodies.length, 2);
  assert(bodies[1].urlList.includes("https://www.zaydio.com/blog/slow-tv-calm-videos-for-toddlers/"));
  await indexNowTick(kv, new Date("2026-12-21T00:40:00Z"), fakeFetch);
  assertEquals(bodies.length, 2);
  kv.close();
});
