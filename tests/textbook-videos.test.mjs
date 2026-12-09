import assert from "node:assert/strict";
import test from "node:test";
import videoMap from "../data/jaguar_math_skill_youtube_map.json" with { type: "json" };
import { textbookChapters } from "../data/sat-textbook.ts";

test("each textbook chapter has an address and matched library videos", () => {
  const slugs = new Set();
  const assigned = new Set();
  for (const chapter of textbookChapters) {
    assert.ok(!slugs.has(chapter.slug), `Duplicate chapter URL: ${chapter.slug}`);
    slugs.add(chapter.slug);
    assert.ok(chapter.videoSkills.length, `No videos for ${chapter.slug}`);
    for (const skill of chapter.videoSkills) {
      assert.ok(videoMap[skill]?.youtube_video_title, `Missing video for ${skill} in ${chapter.slug}`);
      assigned.add(skill);
    }
  }
  assert.deepEqual([...assigned].sort(), Object.keys(videoMap).sort());
});
