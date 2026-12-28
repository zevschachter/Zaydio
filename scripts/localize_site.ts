#!/usr/bin/env -S deno run --allow-read --allow-write
/**
 * Builds the Spanish, Hindi and Hebrew versions of the main site pages from the
 * English originals, so every page exists in all four languages.
 *
 * English pages stay the source of truth. Translations live in i18n/<lang>.json
 * as { "English text": "translation" }. This script:
 *  - writes <lang>/<page> for every page in PAGES (e.g. es/music.html, he/index.html);
 *  - swaps text, alt/title/aria-label/placeholder, SEO meta tags and JSON-LD
 *    names/descriptions for their translations;
 *  - points internal links at the same language (pages, blog, blog posts);
 *  - sets lang/dir, canonical, og:url/og:locale and a full hreflang set;
 *  - inserts the EN · ES · HI · HE language pill (also into the English pages).
 *
 *   deno task localize            # rebuild every translated page
 *   deno task localize --extract  # write i18n/strings.json and report missing strings
 *
 * After editing an English page: run --extract, add the new strings to each
 * i18n/<lang>.json, then run the build. Untranslated strings stay in English.
 */

import { BLOG_POSTS } from "../blog_posts.ts";
import { alternatesFor, langForPath } from "../blog_components.ts";

export type SiteLang = "en" | "es" | "hi" | "he";
export const LANGS: SiteLang[] = ["en", "es", "hi", "he"];
export const TRANSLATED: SiteLang[] = ["es", "hi", "he"];

/** Source pages (repo-relative). Each gets an es/, hi/ and he/ copy. */
export const PAGES = [
  "index.html",
  "music.html",
  "videos.html",
  "parents.html",
  "privacy.html",
  "albums/everybody-sing.html",
  "albums/the-new-abcs.html",
  "albums/sing-along-lullabies.html",
  "albums/island-vibes-lullabies.html",
];

const ORIGIN = "https://www.zaydio.com";
const LOCALE: Record<SiteLang, string> = { en: "en_US", es: "es_LA", hi: "hi_IN", he: "he_IL" };
const PILL_LABEL: Record<SiteLang, string> = { en: "English", es: "Español", hi: "हिन्दी", he: "עברית" };
const PILL_ARIA: Record<SiteLang, string> = {
  en: "Read in another language",
  es: "Leer en otro idioma",
  hi: "दूसरी भाषा में पढ़ें",
  he: "לקרוא בשפה אחרת",
};
export const LANG_PILL_JS_VERSION = "1";
export const LANG_PILL_CSS_VERSION = "3";

const FONT_LINKS: Partial<Record<SiteLang, string>> = {
  hi: `<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;600;700&display=swap" rel="stylesheet">
    <style>
        :root { --body-font-family: 'DM Sans', 'Noto Sans Devanagari', sans-serif; --heading-font-family: 'Baloo 2', 'Noto Sans Devanagari', sans-serif; }
        html[lang="hi"] h1, html[lang="hi"] h2, html[lang="hi"] h3 { line-height: 1.45; }
        html[lang="hi"] p, html[lang="hi"] li { line-height: 1.8; }
    </style>`,
  he: `<link href="https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;700&family=Varela+Round&display=swap" rel="stylesheet">
    <style>
        :root { --body-font-family: 'Heebo', 'DM Sans', sans-serif; --heading-font-family: 'Varela Round', 'Baloo 2', sans-serif; }
        html[lang="he"] p, html[lang="he"] li { line-height: 1.75; }
    </style>`,
};

/** Site path of a source page: index.html is "/", the rest keep their name. */
export function pagePath(page: string): string {
  return page === "index.html" ? "/" : `/${page}`;
}

/** The same page in another language. */
export function localizedPath(lang: SiteLang, page: string): string {
  if (lang === "en") return pagePath(page);
  return page === "index.html" ? `/${lang}/` : `/${lang}/${page}`;
}

/** Repo file a localized page is written to. */
export function localizedFile(lang: SiteLang, page: string): string {
  return lang === "en" ? page : `${lang}/${page}`;
}

const PAGE_BY_PATH = new Map<string, string>([
  ...PAGES.map((p) => [pagePath(p), p] as [string, string]),
  ["/index.html", "index.html"],
]);

/** Blog post / index translations: English path -> { lang: path }. */
function blogTargets(): Map<string, Partial<Record<SiteLang, string>>> {
  const map = new Map<string, Partial<Record<SiteLang, string>>>();
  map.set("/blog/", { en: "/blog/", es: "/es/blog/", hi: "/hi/blog/", he: "/he/blog/" });
  for (const post of BLOG_POSTS.filter((p) => p.lang === "en")) {
    const t: Partial<Record<SiteLang, string>> = { en: post.path };
    for (const alt of alternatesFor(post)) t[langForPath(alt.path) as SiteLang] = alt.path;
    map.set(post.path, t);
  }
  return map;
}
const BLOG_TARGETS = blogTargets();

/** Point an internal link at the same page in `lang`, if one exists. */
export function localizeHref(href: string, lang: SiteLang, fromPage: string): string {
  if (/^(#|mailto:|tel:|javascript:|data:)/i.test(href)) return href;
  let url: URL;
  try {
    url = new URL(href, `${ORIGIN}${pagePath(fromPage).replace(/[^/]*$/, "")}`);
  } catch {
    return href;
  }
  if (url.origin !== ORIGIN && url.origin !== "https://zaydio.com") return href;
  const page = PAGE_BY_PATH.get(url.pathname);
  let path: string | undefined;
  if (page) path = localizedPath(lang, page);
  else path = BLOG_TARGETS.get(url.pathname)?.[lang];
  if (!path) return isRelative(href) ? url.pathname + url.search + url.hash : href;
  return path + url.search + url.hash;
}

function isRelative(v: string): boolean {
  return !/^([a-z][a-z0-9+.-]*:|\/|#)/i.test(v);
}

/** Make a relative asset URL absolute so it still resolves under /es/, /hi/, /he/. */
function absolutize(v: string, fromPage: string): string {
  if (!isRelative(v) || v === "") return v;
  return new URL(v, `${ORIGIN}${pagePath(fromPage).replace(/[^/]*$/, "")}`).pathname +
    (v.includes("?") ? "?" + v.split("?")[1] : "");
}

// ---- translation dictionary -------------------------------------------------

export type Dict = Record<string, string>;

const SKIP_WORDS = new Set([
  "Zaydio", "ZAYDIO", "Spotify", "Apple Music", "Amazon Music", "YouTube", "Instagram",
  "TikTok", "Facebook", "WhatsApp", "Linktree", "English", "Español", "RSS", "X",
  "Everybody Sing", "The New ABCs", "Sing Along Lullabies", "Island Vibes Lullabies",
  "Bradley Schachter",
]);

/** Text worth translating: has words, isn't a brand name, URL or code. */
export function translatable(text: string): boolean {
  const t = text.replace(/&[a-z#0-9]+;/gi, " ").trim();
  if (!/[A-Za-z]{2,}/.test(t)) return false;
  if (SKIP_WORDS.has(t)) return false;
  if (/^(https?:|www\.|\/)/.test(t)) return false;
  return true;
}

function lookup(dict: Dict | null, text: string, missing: Set<string>): string {
  const key = text.trim();
  if (!translatable(key)) return text;
  if (!dict) {
    missing.add(key);
    return text;
  }
  const hit = dict[key];
  if (hit === undefined) {
    missing.add(key);
    return text;
  }
  const lead = text.match(/^\s*/)![0];
  const trail = text.match(/\s*$/)![0];
  return lead + hit + trail;
}

// ---- HTML rewriting -----------------------------------------------------------

const TOKEN = /<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>|<svg\b[\s\S]*?<\/svg>|<[^>]+>|[^<]+/gi;
const TEXT_ATTRS = ["alt", "title", "aria-label", "placeholder", "data-title"];
const META_KEYS = new Set([
  "description", "og:title", "og:description", "og:image:alt", "twitter:title",
  "twitter:description", "twitter:image:alt",
]);
const LD_KEYS = new Set(["name", "description", "headline", "text", "alternateName", "caption"]);

function attr(tag: string, name: string): string | null {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`, "i"));
  return m ? m[1] : null;
}

function setAttr(tag: string, name: string, value: string): string {
  const re = new RegExp(`(\\s${name}=")[^"]*(")`, "i");
  return re.test(tag) ? tag.replace(re, (_m, a, b) => a + value + b) : tag;
}

function translateJsonLd(json: string, dict: Dict | null, missing: Set<string>, lang: SiteLang, page: string): string {
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch {
    return json;
  }
  const walk = (v: unknown, key?: string): unknown => {
    if (typeof v === "string") {
      if (key && LD_KEYS.has(key)) return lookup(dict, v, missing);
      if ((key === "url" || key === "@id" || key === "item") && lang !== "en") {
        return localizeHref(v, lang, page).startsWith("/") ? ORIGIN + localizeHref(v, lang, page) : localizeHref(v, lang, page);
      }
      return v;
    }
    if (Array.isArray(v)) return v.map((x) => walk(x, key));
    if (v && typeof v === "object") {
      const o: Record<string, unknown> = {};
      for (const [k, x] of Object.entries(v)) o[k] = walk(x, k);
      if (typeof o.inLanguage === "string") o.inLanguage = lang;
      return o;
    }
    return v;
  };
  const indent = json.match(/\n([ \t]*)\S/)?.[1] ?? "    ";
  return "\n" + JSON.stringify(walk(data), null, 4).split("\n").map((l) => indent + l).join("\n") + "\n" +
    indent.slice(0, Math.max(0, indent.length - 4));
}

/** Rewrite one page into `lang` (lang "en" only refreshes head links and the pill). */
export function localizeHtml(src: string, page: string, lang: SiteLang, dict: Dict | null, missing: Set<string>): string {
  const translate = lang !== "en";
  let inSkip = 0; // depth inside elements we never translate (translate="no")
  const out: string[] = [];
  for (const m of src.matchAll(TOKEN)) {
    let tok = m[0];
    if (tok.startsWith("<!--")) {
      out.push(tok);
      continue;
    }
    if (/^<script\b/i.test(tok)) {
      if (translate && /application\/ld\+json/i.test(tok)) {
        tok = tok.replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>)/i, (_m, a, body, c) =>
          a + translateJsonLd(body, dict, missing, lang, page) + c);
      } else if (translate && !/\ssrc=/i.test(tok)) {
        tok = tok.replace(/(['"])([A-Za-z0-9_-]+\.(?:webp|png|jpe?g|mp4|json|js)(?:\?[^'"]*)?)\1/g, "$1/$2$1");
      } else if (translate) {
        tok = tok.replace(/\ssrc="([^"]*)"/i, (_m, v) => ` src="${absolutize(v, page)}"`);
      }
      out.push(tok);
      continue;
    }
    if (/^<(style|svg)\b/i.test(tok)) {
      out.push(tok);
      continue;
    }
    if (tok.startsWith("<")) {
      if (!translate) {
        out.push(tok);
        continue;
      }
      const isClose = tok.startsWith("</");
      if (!isClose && /\stranslate="no"/i.test(tok) && !tok.endsWith("/>")) inSkip++;
      if (isClose && inSkip > 0 && /^<\/(span|div|p|a|b|strong)>/i.test(tok)) {
        // best effort: translate="no" is only used on short inline elements
      }
      for (const a of TEXT_ATTRS) {
        const v = attr(tok, a);
        if (v !== null) tok = setAttr(tok, a, lookup(dict, v, missing));
      }
      if (/^<meta\b/i.test(tok)) {
        const key = attr(tok, "name") ?? attr(tok, "property");
        if (key && META_KEYS.has(key)) {
          const v = attr(tok, "content");
          if (v !== null) tok = setAttr(tok, "content", lookup(dict, v, missing));
        }
      }
      if (/^<a\b/i.test(tok)) {
        const v = attr(tok, "href");
        // Links with hreflang already point at a specific language: leave them.
        if (v !== null && attr(tok, "hreflang") === null) tok = setAttr(tok, "href", localizeHref(v, lang, page));
      } else if (/^<link\b/i.test(tok)) {
        const v = attr(tok, "href");
        if (v !== null) tok = setAttr(tok, "href", absolutize(v, page));
      }
      for (const a of ["src", "poster", "data-src"]) {
        const v = attr(tok, a);
        if (v !== null) tok = setAttr(tok, a, absolutize(v, page));
      }
      const ss = attr(tok, "srcset");
      if (ss !== null) {
        tok = setAttr(tok, "srcset", ss.split(",").map((part) => {
          const [u, ...rest] = part.trim().split(/\s+/);
          return [absolutize(u, page), ...rest].join(" ");
        }).join(", "));
      }
      const oe = attr(tok, "onerror");
      if (oe !== null) {
        tok = setAttr(tok, "onerror", oe.replace(/this\.src='([^']+)'/, (_m, u) => `this.src='${absolutize(u, page)}'`));
      }
      out.push(tok);
      continue;
    }
    out.push(translate && inSkip === 0 ? lookup(dict, tok, missing) : tok);
  }
  let html = out.join("");
  html = withHead(html, page, lang);
  html = withPill(html, page, lang);
  html = html.replace(/(<a\b[^>]*\bhreflang="([a-z]+)"[^>]*class="[^"]*\bhome-lang-btn\b[^"]*")( aria-current="page")?/g,
    (_m, start: string, l: string) => l === lang ? `${start} aria-current="page"` : start);
  html = withPrivacyNote(html, page, lang);
  return html;
}

// ---- head: lang, canonical, hreflang, og -------------------------------------

function withHead(html: string, page: string, lang: SiteLang): string {
  const dir = lang === "he" ? ' dir="rtl"' : "";
  html = html.replace(/<html\b[^>]*>/i, `<html lang="${lang}"${dir}>`);
  const url = ORIGIN + localizedPath(lang, page);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/i, `$1${url}$2`);
  html = html.replace(/(<meta property="og:url" content=")[^"]*(")/i, `$1${url}$2`);
  // hreflang: replace any existing set with the full four-language set
  html = html.replace(/[ \t]*<link rel="alternate" hreflang="[^"]*" href="[^"]*">\n/gi, "");
  const hreflang = [
    ...LANGS.map((l) => `    <link rel="alternate" hreflang="${l}" href="${ORIGIN}${localizedPath(l, page)}">\n`),
    `    <link rel="alternate" hreflang="x-default" href="${ORIGIN}${pagePath(page)}">\n`,
  ].join("");
  html = html.replace(/([ \t]*<link rel="canonical"[^>]*>\n)/i, `$1${hreflang}`);
  // og:locale + alternates
  html = html.replace(/[ \t]*<meta property="og:locale(:alternate)?" content="[^"]*">\n/gi, "");
  const locales = [`    <meta property="og:locale" content="${LOCALE[lang]}">\n`,
    ...LANGS.filter((l) => l !== lang).map((l) => `    <meta property="og:locale:alternate" content="${LOCALE[l]}">\n`)].join("");
  html = html.replace(/([ \t]*<meta property="og:url"[^>]*>\n)/i, `$1${locales}`);
  // pill stylesheet + language fonts, once
  if (!html.includes("/lang-pill.css")) {
    html = html.replace(/([ \t]*<link href="\/?zaydio\.css[^"]*" rel="stylesheet">\n)/i,
      `$1    <link href="/lang-pill.css?v=${LANG_PILL_CSS_VERSION}" rel="stylesheet">\n`);
  }
  html = html.replace(/\/lang-pill\.css\?v=[^"]+/g, `/lang-pill.css?v=${LANG_PILL_CSS_VERSION}`);
  const fonts = FONT_LINKS[lang];
  if (fonts && !html.includes("<!-- lang-fonts -->")) {
    html = html.replace(/([ \t]*<link href="\/lang-pill\.css[^"]*" rel="stylesheet">\n)/i,
      `$1    <!-- lang-fonts -->\n    ${fonts}\n`);
  }
  // form thank-you links and labels: keep each language on its own page
  if (lang !== "en") {
    html = html.replace(/(name="_next" value="https:\/\/www\.zaydio\.com\/)(?!(?:es|hi|he)\/)/g, `$1${lang}/`);
    html = html.replace(/(name="_subject" value="[^"(]*[^" (])"/g, `$1 (${lang.toUpperCase()})"`);
  }
  return html;
}

// ---- language pill ---------------------------------------------------------------

export const SITE_PILL_BEGIN = "<!-- BEGIN site-lang-pill: generated by scripts/localize_site.ts -->";
export const SITE_PILL_END = "<!-- END site-lang-pill -->";

export function renderSitePill(page: string, lang: SiteLang): string {
  const links = LANGS.map((l) => {
    const cur = l === lang ? ' aria-current="page"' : "";
    return `    <a class="lang-pill-option" href="${localizedPath(l, page)}" hreflang="${l}" lang="${l}"${cur}>${PILL_LABEL[l]}</a>`;
  });
  return [
    `<nav class="lang-pill site-lang-pill" aria-label="${PILL_ARIA[lang]}" data-lang-pill>`,
    `    <span class="lang-pill-thumb" aria-hidden="true"></span>`,
    ...links,
    `</nav>`,
    `<script defer src="/blog/lang-pill.js?v=${LANG_PILL_JS_VERSION}"></script>`,
  ].join("\n");
}

// Translated privacy pages point to the English version as the official one
// until a legal review of the translations is done.
const PRIVACY_NOTE: Record<string, string> = {
  es: 'Esta es una traducción para tu comodidad. La versión oficial es la <a href="/privacy.html" hreflang="en" lang="en">Privacy Policy en inglés</a>; si hay alguna diferencia, prevalece el texto en inglés.',
  hi: 'यह आपकी सुविधा के लिए किया गया अनुवाद है। आधिकारिक संस्करण <a href="/privacy.html" hreflang="en" lang="en">अंग्रेज़ी Privacy Policy</a> है; किसी भी अंतर की स्थिति में अंग्रेज़ी पाठ मान्य होगा।',
  he: 'זהו תרגום לנוחותכם. הגרסה הרשמית היא <a href="/privacy.html" hreflang="en" lang="en">מדיניות הפרטיות באנגלית</a>; בכל מקרה של סתירה, הנוסח באנגלית הוא הקובע.',
};

function withPrivacyNote(html: string, page: string, lang: SiteLang): string {
  if (page !== "privacy.html" || lang === "en") return html;
  const note = PRIVACY_NOTE[lang];
  if (!note || html.includes('class="privacy-translation-note"')) return html;
  return html.replace(
    /(<p class="seo-lead">[\s\S]*?<\/p>)/,
    `$1\n                <p class="privacy-translation-note" style="max-width:640px;margin:12px auto 0;padding:10px 16px;border-radius:12px;background:rgba(255,255,255,.9);color:#1a2744;font-size:.95rem;">${note}</p>`,
  );
}

/** The menu bar's logo link: the pill goes right after it, inside the navbar. */
const NAV_BRAND = /^([ \t]*)<a class="navbar-brand[^"]*"[^>]*>[\s\S]*?<\/a>[ \t]*$/m;

function withPill(html: string, page: string, lang: SiteLang): string {
  // Remove any existing pill (older builds placed it above the page heading).
  const begin = html.indexOf(SITE_PILL_BEGIN);
  if (begin !== -1) {
    const end = html.indexOf(SITE_PILL_END, begin) + SITE_PILL_END.length;
    const lineStart = html.lastIndexOf("\n", begin) + 1;
    const after = html.indexOf("\n", end);
    html = html.slice(0, lineStart) + html.slice(after + 1);
  }
  const m = NAV_BRAND.exec(html);
  if (!m) throw new Error(`${page}: no navbar logo to place the language pill after`);
  const at = m.index + m[0].length;
  return html.slice(0, at) + "\n" + region(page, lang, m[1]) + html.slice(at);
}

function region(page: string, lang: SiteLang, indent: string): string {
  const body = renderSitePill(page, lang).split("\n").map((l) => indent + l).join("\n");
  return `${indent}${SITE_PILL_BEGIN}\n${body}\n${indent}${SITE_PILL_END}`;
}

// ---- blog pages: menus point at the same language ------------------------------

/** In /es/, /hi/, /he/ blog pages and guides, menu links go to that language's pages. */
export function localizeBlogNav(html: string, lang: SiteLang): string {
  return html.replace(/(<a\b[^>]*\shref=")([^"]*)(")/gi, (m, a, href, c) => {
    const page = PAGE_BY_PATH.get(href.split("#")[0].split("?")[0]);
    if (!page) return m;
    return a + localizedPath(lang, page) + href.slice(href.split("#")[0].split("?")[0].length) + c;
  });
}

// ---- main --------------------------------------------------------------------

async function loadDict(lang: SiteLang): Promise<Dict | null> {
  try {
    return JSON.parse(await Deno.readTextFile(`i18n/${lang}.json`));
  } catch {
    return null;
  }
}

async function* walk(dir: string): AsyncGenerator<string> {
  for await (const e of Deno.readDir(dir)) {
    const p = `${dir}/${e.name}`;
    if (e.isDirectory) yield* walk(p);
    else if (e.name.endsWith(".html")) yield p;
  }
}

async function main() {
  const extract = Deno.args.includes("--extract");
  const strings: Record<string, string[]> = {};
  const report: Record<string, number> = {};
  for (const lang of LANGS) {
    const dict = lang === "en" ? null : await loadDict(lang);
    const missing = new Set<string>();
    for (const page of PAGES) {
      const src = await Deno.readTextFile(page);
      if (lang === "en") {
        if (!extract) await Deno.writeTextFile(page, localizeHtml(src, page, "en", null, missing));
        // collect source strings in page order
        const all = new Set<string>();
        localizeHtml(src, page, "es", null, all);
        strings[page] = [...all];
        continue;
      }
      const html = localizeHtml(src, page, lang, dict, missing);
      if (!extract) {
        const file = localizedFile(lang, page);
        await Deno.mkdir(file.replace(/\/[^/]+$/, ""), { recursive: true });
        await Deno.writeTextFile(file, html);
      }
    }
    if (lang !== "en") {
      report[lang] = missing.size;
      if (!extract) {
        for await (const file of walk(lang)) {
          if (PAGES.some((p) => file === `${lang}/${p}`)) continue;
          const html = await Deno.readTextFile(file);
          const next = localizeBlogNav(html, lang);
          if (next !== html) await Deno.writeTextFile(file, next);
        }
      }
    }
  }
  if (extract) {
    await Deno.writeTextFile("i18n/strings.json", JSON.stringify(strings, null, 2) + "\n");
    console.log(`Wrote i18n/strings.json (${Object.values(strings).flat().length} strings)`);
  }
  console.log("Untranslated strings per language:", report);
}

if (import.meta.main) await main();
