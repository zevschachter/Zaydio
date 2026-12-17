#!/usr/bin/env -S deno run --allow-read --allow-write
/**
 * Writes the shared post components (ES switcher + "this helped" button) and
 * the asset cache-bust versions into every blog post listed in `blog_posts.ts`.
 *
 * Posts are standalone HTML with no build step, so this script is the template
 * engine: edit `blog_components.ts`, run `deno task sync:posts`, and every post
 * — existing and future — ends up with identical, correct markup.
 *
 *   deno task sync:posts          # rewrite posts
 *   deno task sync:posts --check  # exit 1 if any post is out of date
 */

import { BLOG_POSTS, type BlogPost } from "../blog_posts.ts";
import {
  BEGIN_MARKER_PREFIX,
  BLOG_CSS_VERSION,
  BLOG_INDEX_PAGES,
  END_MARKER,
  fileForPath,
  HELPFUL_JS_VERSION,
  LANG_PILL_BEGIN_PREFIX,
  LANG_PILL_END,
  LANG_PILL_JS_VERSION,
  POST_COMPONENTS,
  renderLangPillForIndex,
  renderLangPillForPost,
  renderLangPillRegion,
  renderPostComponents,
  renderSchemaAbout,
} from "../blog_components.ts";

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const GENERATED_REGION = new RegExp(
  `^[ \\t]*${escapeRegExp(BEGIN_MARKER_PREFIX)}[\\s\\S]*?${
    escapeRegExp(END_MARKER)
  }[ \\t]*$`,
  "m",
);

const LANG_PILL_REGION = new RegExp(
  `^[ \\t]*${escapeRegExp(LANG_PILL_BEGIN_PREFIX)}[\\s\\S]*?${
    escapeRegExp(LANG_PILL_END)
  }[ \\t]*$`,
  "m",
);

/** First H1 in the page body: fallback spot for pages without a menu bar. */
const FIRST_H1_LINE = /^([ \t]*)<h1[\s>]/m;

/** The menu bar's logo link: the pill goes right after it, inside the navbar. */
const NAV_BRAND_LINE = /^([ \t]*)<a class="navbar-brand[^"]*"[^>]*>[\s\S]*?<\/a>[ \t]*$/m;

/**
 * Write (or refresh) the language pill region. It lives in the menu bar,
 * right after the logo; a page without a menu bar gets it above its first H1.
 * An existing region anywhere else in the page is removed first.
 */
export function withLangPill(html: string, pill: string, file: string): string {
  const existing = LANG_PILL_REGION.exec(html);
  if (existing) {
    const after = html.indexOf("\n", existing.index + existing[0].length);
    // Drop the old region plus one blank line that followed it.
    let tail = html.slice(after + 1);
    if (/^[ \t]*\n/.test(tail)) tail = tail.replace(/^[ \t]*\n/, "");
    html = html.slice(0, existing.index) + tail;
  }
  const brand = NAV_BRAND_LINE.exec(html);
  if (brand) {
    const at = brand.index + brand[0].length;
    return html.slice(0, at) + "\n" + renderLangPillRegion(pill, brand[1]) + html.slice(at);
  }
  const h1 = FIRST_H1_LINE.exec(html);
  if (!h1) throw new Error(`${file}: no menu bar or <h1> to place the language pill in`);
  const indent = h1[1];
  return html.slice(0, h1.index) + renderLangPillRegion(pill, indent) + "\n\n" +
    html.slice(h1.index);
}

/** Pre-template markup: the hand-pasted helpful button and its guide comment. */
const LEGACY_HELPFUL_BLOCK =
  /^([ \t]*)<!-- HELPFUL-BUTTON:[^\n]*\n[\s\S]*?\n[ \t]*<\/div>[ \t]*$/m;

function legacyLangSwitch(altPath: string): RegExp {
  return new RegExp(
    `\\n[ \\t]*<p>[^<\\n]*&rarr;\\s*<a href="${altPath}">[^<\\n]*<\\/a>\\.?<\\/p>[ \\t]*\\n`,
    "g",
  );
}

function indentOf(line: string): string {
  return /^[ \t]*/.exec(line)?.[0] ?? "";
}

/**
 * Anchor for schema insertions. `inLanguage` may or may not be the last
 * property of the BlogPosting, so the trailing comma is optional and gets
 * carried through verbatim — inserted fields always go *before* it and so
 * always end with a comma of their own.
 */
const IN_LANGUAGE_LINE = /^([ \t]*)"inLanguage": "(en|es|hi)"(,?)$/m;

/** Insert post-specific schema keywords next to the existing inLanguage field. */
function withKeywords(html: string, keywords: string): string {
  if (/^[ \t]*"keywords":/m.test(html)) return html;
  return html.replace(
    IN_LANGUAGE_LINE,
    (_m, indent: string, lang: string, comma: string) =>
      `${indent}"keywords": "${keywords}",\n${indent}"inLanguage": "${lang}"${comma}`,
  );
}

/**
 * Insert the schema `about` Things when a post lacks them. Posts written before
 * this was templated already carry an equivalent block after `inLanguage`;
 * those are left alone, and `blog_components_test.ts` checks their contents.
 */
function withAbout(html: string, about: string[]): string {
  if (/^[ \t]*"about":/m.test(html)) return html;
  return html.replace(
    IN_LANGUAGE_LINE,
    (_m, indent: string, lang: string, comma: string) =>
      `${renderSchemaAbout(about, indent)}\n${indent}"inLanguage": "${lang}"${comma}`,
  );
}

/** Blog index pages: language pill plus current asset versions. */
export function syncIndexHtml(path: string, html: string): string {
  return withAssetVersions(
    withLangPill(html, renderLangPillForIndex(path), fileForPath(path)),
  );
}

export function withAssetVersions(html: string): string {
  return html
    .replace(
      /\/blog\/blog\.css\?v=[^"']+/g,
      `/blog/blog.css?v=${BLOG_CSS_VERSION}`,
    )
    .replace(
      /\/blog\/helpful\.js\?v=[^"']+/g,
      `/blog/helpful.js?v=${HELPFUL_JS_VERSION}`,
    )
    .replace(
      /\/blog\/lang-pill\.js\?v=[^"']+/g,
      `/blog/lang-pill.js?v=${LANG_PILL_JS_VERSION}`,
    );
}

export function syncPostHtml(post: BlogPost, html: string): string {
  const config = POST_COMPONENTS[post.path];
  if (!config) {
    throw new Error(`No blog_components.ts entry for ${post.path}`);
  }

  let next = html;

  // Retire any pre-template switcher paragraph; the generated block owns it now.
  if (config.altPath) {
    next = next.replace(legacyLangSwitch(config.altPath), "");
  }

  const existing = GENERATED_REGION.exec(next) ??
    LEGACY_HELPFUL_BLOCK.exec(next);
  if (!existing) {
    throw new Error(
      `${
        fileForPath(post.path)
      }: found neither a generated region nor a legacy helpful block`,
    );
  }

  const indent = indentOf(existing[0]);
  next = next.replace(existing[0], () => renderPostComponents(post, indent));

  next = withLangPill(next, renderLangPillForPost(post), fileForPath(post.path));
  next = withKeywords(next, config.keywords);
  next = withAbout(next, config.about);
  return withAssetVersions(next);
}

async function main() {
  const checkOnly = Deno.args.includes("--check");
  const stale: string[] = [];
  const targets: Array<{ file: string; sync: (html: string) => string }> = [
    ...BLOG_POSTS.map((post) => ({
      file: fileForPath(post.path),
      sync: (html: string) => syncPostHtml(post, html),
    })),
    ...BLOG_INDEX_PAGES.map((path) => ({
      file: fileForPath(path),
      sync: (html: string) => syncIndexHtml(path, html),
    })),
  ];

  for (const { file, sync } of targets) {
    const html = await Deno.readTextFile(file);
    const next = sync(html);
    if (next === html) continue;
    stale.push(file);
    if (!checkOnly) await Deno.writeTextFile(file, next);
  }

  if (stale.length === 0) {
    console.log(`All ${targets.length} blog pages are up to date.`);
    return;
  }

  if (checkOnly) {
    console.error("Blog pages out of date — run `deno task sync:posts`:");
    for (const file of stale) console.error(`  ${file}`);
    Deno.exit(1);
  }

  console.log(`Updated ${stale.length} of ${targets.length} blog pages:`);
  for (const file of stale) console.log(`  ${file}`);
}

if (import.meta.main) {
  await main();
}
