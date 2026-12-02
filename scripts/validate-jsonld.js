#!/usr/bin/env deno run --allow-read

const files = [
  "index.html",
  "videos.html",
  "parents.html",
  "albums/everybody-sing.html",
  "albums/the-new-abcs.html",
  "albums/sing-along-lullabies.html",
  "albums/island-vibes-lullabies.html",
  "blog/you-dont-have-to-sing-well/index.html",
  "es/blog/cantarle-a-mi-bebe-si-canto-mal/index.html",
];

function collectTypes(o, types = []) {
  if (!o || typeof o !== "object") return types;
  if (Array.isArray(o)) {
    o.forEach((x) => collectTypes(x, types));
    return types;
  }
  if (o["@type"]) types.push(o["@type"]);
  for (const v of Object.values(o)) collectTypes(v, types);
  return types;
}

let failed = 0;
for (const f of files) {
  const html = await Deno.readTextFile(f);
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  console.log(`\n== ${f} (${blocks.length} blocks)`);
  for (const m of blocks) {
    try {
      const data = JSON.parse(m[1]);
      console.log("  OK:", [...new Set(collectTypes(data))].join(", "));
    } catch (e) {
      failed++;
      console.log("  FAIL:", e.message);
    }
  }
}

for (
  const f of [
    "albums/everybody-sing.html",
    "albums/the-new-abcs.html",
    "albums/sing-along-lullabies.html",
    "albums/island-vibes-lullabies.html",
    "privacy.html",
  ]
) {
  const html = await Deno.readTextFile(f);
  const t = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const og = html.match(/og:title" content="([^"]*)"/)?.[1];
  const tw = html.match(/twitter:title" content="([^"]*)"/)?.[1];
  console.log(
    f,
    t === og && og === tw ? "TITLE OK" : `TITLE MISMATCH t=${t} og=${og} tw=${tw}`,
  );
}

console.log(failed ? `\n${failed} JSON-LD parse failures` : "\nAll JSON-LD blocks parse OK");
