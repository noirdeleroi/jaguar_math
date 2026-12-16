// Run with node --experimental-strip-types scripts/audit-textbook-links.mjs.
// Live checks are intentionally separate from offline tests. YouTube oEmbed
// verifies the published video and its embed ID, not playback on every network.
import { textbookChapters } from "../data/sat-textbook.ts";
import { chapterVideos } from "../lib/chapter-videos.ts";
import { youtubeEmbedUrl } from "../lib/youtube-embed.ts";
import { foundationsPath, steps } from "../lib/foundations.ts";
import { chapterHref, satCalculatorUrl, textbookPath } from "../lib/textbook-path.ts";

const slugs = new Set(textbookChapters.map(c => c.slug));
const links = new Map();
const problems = [];
let placements = 0;
let related = 0;
function add(url, slug) {
  if (!links.has(url)) links.set(url, new Set());
  links.get(url).add(slug);
}
function checkChapter(slug, source) {
  const url = new URL(chapterHref(slug), "https://example.com");
  if (!slugs.has(slug) || url.searchParams.get("chapter") !== slug || !chapterHref(slug).startsWith(textbookPath + "&")) {
    problems.push(source + " → " + slug);
  }
}

for (const chapter of textbookChapters) {
  checkChapter(chapter.slug, "Index");
  for (const slug of chapter.related ?? []) {
    checkChapter(slug, chapter.slug);
    related++;
  }
  if (chapter.reference) add(chapter.reference.url, chapter.slug);
  if (chapter.drills) add(satCalculatorUrl, chapter.slug);
  for (const video of chapterVideos(chapter)) {
    const original = new URL(video.url);
    if (original.protocol !== "https:" || !["youtu.be", "www.youtube.com", "youtube.com"].includes(original.hostname)) {
      problems.push(chapter.slug + " → " + video.url);
      continue;
    }
    const id = new URL(youtubeEmbedUrl(video.url)).pathname.split("/").at(-1);
    if (!/^[\w-]{11}$/.test(id)) problems.push(video.url);
    add("https://www.youtube.com/watch?v=" + id, chapter.slug);
    placements++;
  }
}
for (const [slug, ...before] of steps) {
  checkChapter(slug, foundationsPath);
  for (const prerequisite of before) checkChapter(prerequisite, slug);
}

const entries = links.entries();
const results = [];
async function worker() {
  for (const [url, chapters] of entries) {
    const video = url.startsWith("https://www.youtube.com/watch?");
    const target = video ? "https://www.youtube.com/oembed?format=json&url=" + encodeURIComponent(url) : url;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const response = await fetch(target, { signal: AbortSignal.timeout(12000) });
        if (!response.ok) throw Error("HTTP " + response.status);
        if (video) {
          const data = await response.json();
          if (!data.title || !data.html?.includes("/embed/" + url.split("v=")[1])) throw Error("Missing embed");
          results.push({ url, title: data.title, channel: data.author_name, chapters: [...chapters] });
        } else {
          if (url.includes(".pdf") && !response.headers.get("content-type")?.includes("pdf")) throw Error("Expected PDF");
          await response.body?.cancel();
        }
        break;
      } catch (error) {
        if (attempt === 2) problems.push(url + " (" + [...chapters].join(", ") + ") " + error.message);
        else await new Promise(resolve => setTimeout(resolve, 1000 * (attempt+1)));
      }
    }
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
if (process.argv.includes("--titles")) {
  for (const result of results) console.log(JSON.stringify(result));
}
console.log({ chapters: slugs.size, related, placements, verifiedVideos: results.length, uniqueLinks: links.size });
if (problems.length) {
  console.error(problems.join("\n"));
  process.exitCode = 1;
}
