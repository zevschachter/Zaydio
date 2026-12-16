import {
  assert,
  assertEquals,
  assertStringIncludes,
} from "https://deno.land/std@0.208.0/assert/mod.ts";
import { BLOG_POSTS } from "./blog_posts.ts";
import {
  BEGIN_MARKER,
  BLOG_CSS_VERSION,
  alternatesFor,
  BLOG_INDEX_PAGES,
  END_MARKER,
  fileForPath,
  HELPFUL_JS_VERSION,
  helpfulSlugForPath,
  langForPath,
  POST_COMPONENTS,
  postsMissingTranslation,
  renderHelpfulWidget,
  renderLangPill,
  renderLangPillForIndex,
  renderLangPillForPost,
  renderLangSwitch,
  renderSchemaAbout,
} from "./blog_components.ts";
import { syncPostHtml } from "./scripts/sync_blog_components.ts";

const postHtml = new Map<string, string>();
for (const post of BLOG_POSTS) {
  postHtml.set(post.path, await Deno.readTextFile(fileForPath(post.path)));
}

Deno.test("every post in blog_posts.ts has a components entry", () => {
  for (const post of BLOG_POSTS) {
    assert(
      POST_COMPONENTS[post.path],
      `${post.path} is missing from POST_COMPONENTS`,
    );
  }
  assertEquals(
    Object.keys(POST_COMPONENTS).length,
    BLOG_POSTS.length,
    "POST_COMPONENTS has entries for posts that are not in blog_posts.ts",
  );
});

Deno.test("posts are in sync with the generated components", () => {
  for (const post of BLOG_POSTS) {
    const html = postHtml.get(post.path)!;
    assertEquals(
      syncPostHtml(post, html),
      html,
      `${fileForPath(post.path)} is out of date — run \`deno task sync:posts\``,
    );
  }
});

Deno.test("every post renders the like button wired to its own slug", () => {
  for (const post of BLOG_POSTS) {
    const html = postHtml.get(post.path)!;
    // Posts indent the generated block, so compare line by line.
    for (const line of renderHelpfulWidget(post).split("\n")) {
      assertStringIncludes(html, line.trim());
    }
    assertStringIncludes(
      html,
      `data-slug="${helpfulSlugForPath(post.path)}"`,
    );
    assertStringIncludes(html, "zaydio-thumbs-up-256.png");
    assertStringIncludes(html, 'class="blog-helpful-confetti"');
  }
});

Deno.test("language switchers link every translation both ways from one position", () => {
  for (const post of BLOG_POSTS) {
    const html = postHtml.get(post.path)!;
    const alternates = alternatesFor(post);
    if (alternates.length === 0 || post.lang === "en") {
      // No counterpart, or an English post: the language pill is the only switcher.
      assertEquals(
        renderLangSwitch(post),
        "",
        `${post.path} should not render a text switcher`,
      );
      assert(
        !html.includes('class="blog-lang-switch"'),
        `${post.path} still has a text language switcher`,
      );
    } else {
      for (const line of renderLangSwitch(post).split("\n")) {
        assertStringIncludes(html, line);
      }
    }

    for (const alt of alternates) {
      const counterpart = BLOG_POSTS.find((p) => p.path === alt.path);
      assert(counterpart, `${post.path} links to ${alt.path}, which is not a post`);
      assertEquals(counterpart.lang, langForPath(alt.path), `${alt.path} language`);
      assert(
        alternatesFor(counterpart).some((a) => a.path === post.path),
        `${alt.path} does not link back to ${post.path}`,
      );
      // Translations go live together, so a switcher never points at a hidden post.
      assertEquals(counterpart.publishAt, post.publishAt, `${alt.path} publishAt`);
    }

    if (alternates.length === 0 || post.lang === "en") continue;

    // The switcher sits in the generated block, above the signup box and Sources.
    const switchAt = html.indexOf('class="blog-lang-switch"');
    const buttonAt = html.indexOf('class="blog-helpful"');
    assert(
      switchAt > 0 && switchAt < buttonAt,
      `${post.path}: switcher is not immediately above the like button`,
    );
  }
});

Deno.test("translated posts declare hreflang for every language, both ways", () => {
  const base = "https://www.zaydio.com";
  for (const post of BLOG_POSTS) {
    const html = postHtml.get(post.path)!;
    const alternates = alternatesFor(post);

    if (alternates.length === 0) {
      // Untranslated posts must not advertise an alternate that doesn't exist.
      assert(
        !/hreflang="(en|es|hi)"/.test(html),
        `${post.path} has no counterpart but declares hreflang alternates`,
      );
      continue;
    }

    assertStringIncludes(html, `hreflang="${post.lang}" href="${base}${post.path}"`);
    for (const alt of alternates) {
      assertStringIncludes(
        html,
        `hreflang="${langForPath(alt.path)}" href="${base}${alt.path}"`,
      );
    }
    // x-default points at the English original for every set.
    const enPath = post.lang === "en"
      ? post.path
      : alternates.find((a) => langForPath(a.path) === "en")!.path;
    assertStringIncludes(html, `hreflang="x-default" href="${base}${enPath}"`);
  }
});

Deno.test("schema keywords are present, post-specific, and 5-8 terms", () => {
  const seen = new Set<string>();
  for (const post of BLOG_POSTS) {
    const config = POST_COMPONENTS[post.path]!;
    const terms = config.keywords.split(",").map((t) => t.trim());
    assert(
      terms.length >= 5 && terms.length <= 8,
      `${post.path} has ${terms.length} keywords, expected 5-8`,
    );
    assert(
      terms.every((t) => t.length > 0),
      `${post.path} has an empty keyword`,
    );
    assert(
      !seen.has(config.keywords),
      `${post.path} reuses another post's keyword list`,
    );
    seen.add(config.keywords);

    assertStringIncludes(
      postHtml.get(post.path)!,
      `"keywords": "${config.keywords}"`,
    );
  }
});

Deno.test("schema about Things are configured and rendered on every post", () => {
  for (const post of BLOG_POSTS) {
    const config = POST_COMPONENTS[post.path]!;
    const html = postHtml.get(post.path)!;
    assert(
      config.about.length >= 2,
      `${post.path} needs at least 2 schema about Things`,
    );
    assertStringIncludes(html, '"about": [');
    for (const name of config.about) {
      assertStringIncludes(html, `"name": "${name}"`);
    }
  }
});

Deno.test("renderSchemaAbout emits the JSON-LD shape posts already use", () => {
  assertEquals(
    renderSchemaAbout(["Sleep", "Bedtime routines"], "    "),
    [
      '    "about": [',
      "        {",
      '            "@type": "Thing",',
      '            "name": "Sleep"',
      "        },",
      "        {",
      '            "@type": "Thing",',
      '            "name": "Bedtime routines"',
      "        }",
      "    ],",
    ].join("\n"),
  );
});

Deno.test("a brand-new post gets every component from one sync run", () => {
  // A future post only has to carry the markers and a BlogPosting node. Here
  // `inLanguage` is the final property, so schema inserts must not strand a
  // trailing comma.
  const post = BLOG_POSTS[0]!;
  const config = POST_COMPONENTS[post.path]!;
  const skeleton = [
    '<html lang="en">',
    '<link rel="stylesheet" href="/blog/blog.css?v=1">',
    '<script type="application/ld+json">',
    "{",
    '    "@context": "https://schema.org",',
    '    "@graph": [',
    "        {",
    '            "@type": "BlogPosting",',
    '            "headline": "Draft",',
    '            "inLanguage": "en"',
    "        }",
    "    ]",
    "}",
    "</script>",
    "                <h1>Draft</h1>",
    `                ${BEGIN_MARKER}`,
    `                ${END_MARKER}`,
    '<script src="/blog/helpful.js?v=1"></script>',
    "</html>",
  ].join("\n");

  const synced = syncPostHtml(post, skeleton);
  assert(
    synced.indexOf('data-lang-pill') < synced.indexOf("<h1>Draft</h1>"),
    "the language pill is inserted above the H1",
  );

  const json = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/
    .exec(synced)![1];
  const blogPosting = (JSON.parse(json)["@graph"] as Array<
    Record<string, unknown>
  >).find((node) => node["@type"] === "BlogPosting")!;

  assertEquals(blogPosting.keywords, config.keywords);
  assertEquals(
    blogPosting.about,
    config.about.map((name) => ({ "@type": "Thing", name })),
  );
  assertEquals(blogPosting.inLanguage, "en");

  assertStringIncludes(synced, `data-slug="${helpfulSlugForPath(post.path)}"`);
  for (const line of renderLangSwitch(post).split("\n")) {
    assertStringIncludes(synced, line);
  }
  assertStringIncludes(synced, `/blog/blog.css?v=${BLOG_CSS_VERSION}`);
  assertStringIncludes(synced, `/blog/helpful.js?v=${HELPFUL_JS_VERSION}`);
});

Deno.test("posts load the current blog.css and helpful.js versions", () => {
  for (const post of BLOG_POSTS) {
    const html = postHtml.get(post.path)!;
    assertStringIncludes(html, `/blog/blog.css?v=${BLOG_CSS_VERSION}`);
    assertStringIncludes(html, `/blog/helpful.js?v=${HELPFUL_JS_VERSION}`);
  }
});

Deno.test("blog indexes load the current blog.css version", async () => {
  for (const path of BLOG_INDEX_PAGES) {
    const html = await Deno.readTextFile(fileForPath(path));
    assertStringIncludes(html, `/blog/blog.css?v=${BLOG_CSS_VERSION}`);
  }
});

Deno.test("posts without a translation are reported, never invented", () => {
  // Every published post is currently paired; a new untranslated post shows up
  // here until its counterpart lands, and this list is what the checklist reads.
  assertEquals(postsMissingTranslation().map((p) => p.path), []);
});


Deno.test("language pill: every post links each language to its translation or that blog's index", () => {
  const indexFor = { en: "/blog/", es: "/es/blog/", hi: "/hi/blog/", he: "/he/blog/" } as const;
  for (const post of BLOG_POSTS) {
    const pill = renderLangPillForPost(post);
    const hrefs = [...pill.matchAll(/class="lang-pill-option" href="([^"]+)"/g)].map((m) => m[1]);
    assertEquals(hrefs.length, 4, `${post.path}: pill should have 4 options`);
    const byLang = new Map<string, string>([[post.lang, post.path]]);
    for (const alt of alternatesFor(post)) byLang.set(langForPath(alt.path), alt.path);
    (["en", "es", "hi", "he"] as const).forEach((lang, i) => {
      assertEquals(hrefs[i], byLang.get(lang) ?? indexFor[lang], `${post.path}: ${lang} option`);
    });
    assertEquals(
      (pill.match(/aria-current="page"/g) ?? []).length,
      1,
      `${post.path}: exactly one current language`,
    );
    assertStringIncludes(pill, `href="${post.path}" hreflang="${post.lang}" lang="${post.lang}" aria-current="page"`);
  }
});

Deno.test("language pill: every post and blog index carries it above the H1", async () => {
  const pages = [
    ...BLOG_POSTS.map((p) => ({ path: p.path, pill: renderLangPillForPost(p) })),
    ...BLOG_INDEX_PAGES.map((path) => ({ path, pill: renderLangPillForIndex(path) })),
  ];
  for (const { path, pill } of pages) {
    const html = await Deno.readTextFile(fileForPath(path));
    const firstLine = pill.split("\n")[0].trim();
    const pillAt = html.indexOf(firstLine);
    assert(pillAt > 0, `${path}: language pill missing — run \`deno task sync:posts\``);
    assert(pillAt < html.search(/<h1[\s>]/), `${path}: language pill should come before the H1`);
    for (const line of pill.split("\n")) assertStringIncludes(html, line.trim());
  }
});

Deno.test("language pill: fallback links to another blog index carry no hreflang", () => {
  const pill = renderLangPill("en", { en: "/blog/x/" });
  assertStringIncludes(pill, '<a class="lang-pill-option" href="/es/blog/" lang="es">Español</a>');
  assertStringIncludes(pill, '<a class="lang-pill-option" href="/hi/blog/" lang="hi">हिन्दी</a>');
});
