import {
  absolutePostUrl,
  type BlogLang,
  postsForLang,
  type BlogPost,
} from "./blog_posts.ts";
import { isPublished, publishInstant } from "./publish_gate.ts";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toRfc822(post: BlogPost): string {
  // Scheduled posts carry their exact go-live time.
  if (post.publishAt) return new Date(post.publishAt).toUTCString();
  // Noon UTC keeps calendar dates stable across timezones.
  return new Date(`${post.datePublished}T12:00:00.000Z`).toUTCString();
}

function itemXml(post: BlogPost): string {
  const link = absolutePostUrl(post.path);
  return `  <item>
    <title>${escapeXml(post.title)}</title>
    <link>${escapeXml(link)}</link>
    <description>${escapeXml(post.description)}</description>
    <pubDate>${toRfc822(post)}</pubDate>
    <guid isPermaLink="true">${escapeXml(link)}</guid>
  </item>`;
}

const FEED_CHANNELS: Record<BlogLang, { title: string; link: string; description: string }> = {
  en: {
    title: "Zaydio Blog",
    link: "https://www.zaydio.com/blog/",
    description:
      "Practical songs, play ideas, and honest answers for parents of little kids — from the Zaydio team.",
  },
  es: {
    title: "El Blog de Zaydio",
    link: "https://www.zaydio.com/es/blog/",
    description:
      "Canciones, actividades y respuestas honestas para padres de niños pequeños — del equipo de Zaydio.",
  },
  hi: {
    title: "Zaydio ब्लॉग",
    link: "https://www.zaydio.com/hi/blog/",
    description:
      "छोटे बच्चों के माता-पिता के लिए गाने, खेल के आइडिया और ईमानदार जवाब — Zaydio टीम की ओर से।",
  },
  he: {
    title: "הבלוג של Zaydio",
    link: "https://www.zaydio.com/he/blog/",
    description:
      "שירים, רעיונות למשחק ותשובות כנות להורים לילדים קטנים — מצוות Zaydio.",
  },
};

export function buildBlogFeedXml(
  lang: BlogLang,
  lastBuildDate: Date = new Date(),
): string {
  // Posts whose publishAt is still ahead stay out of the feed.
  const posts = postsForLang(lang)
    .filter((p) => isPublished(p, lastBuildDate))
    .sort((a, b) => publishInstant(b) - publishInstant(a));
  const { title: channelTitle, link: channelLink, description: channelDescription } =
    FEED_CHANNELS[lang];

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(channelTitle)}</title>
    <link>${escapeXml(channelLink)}</link>
    <description>${escapeXml(channelDescription)}</description>
    <language>${lang}</language>
    <lastBuildDate>${lastBuildDate.toUTCString()}</lastBuildDate>
${posts.map(itemXml).join("\n")}
  </channel>
</rss>
`;
}
