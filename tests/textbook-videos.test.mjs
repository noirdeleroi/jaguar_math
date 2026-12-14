import assert from "node:assert/strict";
import test from "node:test";
import videoMap from "../data/jaguar_math_skill_youtube_map.json" with { type: "json" };
import skills from "../data/skills.json" with { type: "json" };
import { articleBySkill, textbookChapters } from "../data/sat-textbook.ts";
import { chapterHref, textbookPath } from "../lib/textbook-path.ts";

test("each active Jaguar Math skill has one dedicated article and its own lead video", () => {
  const active = skills.skills.filter(skill => skill.active).map(skill => skill.code);
  const articles = textbookChapters.filter(chapter => chapter.skillCode);
  assert.deepEqual(articles.map(article => article.skillCode).sort(), active.sort());
  for (const article of articles) {
    assert.equal(articleBySkill.get(article.skillCode), chapterHref(article.slug));
    assert.equal(article.videoSkills[0], article.skillCode);
    assert.ok(article.sections.length >= 2 && article.example.steps.length >= 2, article.slug);
    assert.ok(article.check.question && article.check.solution, article.slug);
  }
});

test("each textbook chapter has an address and matched library videos", () => {
  const slugs = new Set();
  const assigned = new Set();
  for (const chapter of textbookChapters) {
    assert.ok(!slugs.has(chapter.slug), `Duplicate chapter URL: ${chapter.slug}`);
    slugs.add(chapter.slug);
    assert.equal(chapterHref(chapter.slug), `${textbookPath}&chapter=${chapter.slug}`);
    assert.ok(chapter.videoSkills.length, `No videos for ${chapter.slug}`);
    for (const skill of chapter.videoSkills) {
      assert.ok(videoMap[skill]?.youtube_video_title, `Missing video for ${skill} in ${chapter.slug}`);
      assigned.add(skill);
    }
  }
  assert.deepEqual([...assigned].sort(), Object.keys(videoMap).sort());
});
