import { test } from "node:test";
import assert from "node:assert/strict";
import { nextStep, basics } from "../app/student/today/plan.ts";
import { buildReadiness, streak } from "../lib/sat-readiness.ts";
import { diagnostic, prerequisites } from "../lib/foundations.ts";
import { textbookChapters } from "../data/sat-textbook.ts";
import { chapterVideos } from "../lib/chapter-videos.ts";

const now = Date.UTC(2026, 11, 16, 15);
const first = "Linear equations in one variable";
const second = "Linear equations in two variables";
const empty = { diagnostic: "", lessons: {} };
const catalog = [first, second].flatMap((skill, i) =>
  [2, 2, 3, 3, 4, 4, 2].map((difficulty, j) => ({
    id: i + "-" + j, code: "JMSAT-20261209-A" + (i + 1) + "-" + (j + 1) + "-01", skill, difficulty,
  })));
const event = (q, ok = true, days = 0) => ({ ...q, ok, at: new Date(now - days * 86400000).toISOString() });
function stats(events) {
  return buildReadiness({
    studentId: "student", today: "2026-12-16", activity: [], mocks: [], mockCount: 0,
    groups: events.map(e => ({ topic: e.skill, total: 1, correct: +e.ok, earned: +e.ok,
      difficulty: e.difficulty, source: "practice", age: 0 })),
    runs: { [first]: events.filter(e => e.skill === first).reverse().map(e => ({ ...e, age: 0 })) },
  });
}
const select = (events = [], previous, credits = empty, items = catalog) =>
  nextStep(items, events, stats(events), credits, now, previous);
const topic = events => stats(events).domains[0].topics[0];

test("All 19 SAT topics have exercises, prerequisite lessons and video support", () => {
  for (const { skill } of stats([]).domains.flatMap(d => d.topics)) {
    assert.ok(basics.get(skill)?.length, skill);
    for (const slug of basics.get(skill)) {
      assert.ok(prerequisites.has(slug));
      const chapter = textbookChapters.find(c => c.slug === slug);
      assert.equal(chapter.foundationSets.flat().length, 15);
      assert.ok(chapterVideos(chapter).length);
    }
  }
});

test("Fresh independent streaks increase readiness and advance immediately", () => {
  const events = [];
  let step = select();
  for (const difficulty of [2, 2, 3, 3, 4]) {
    assert.equal(step.skill, first);
    assert.equal(step.level, difficulty);
    assert.ok(!events.some(e => e.id === step.id));
    events.push(event(catalog.find(q => q.id === step.id)));
    step = select(events, { step, correct: true });
  }
  assert.equal(step.skill, second);
  assert.ok(topic(events).readiness - topic(events.slice(0, 4)).readiness > 18);
  assert.ok(topic(events.map(e => ({ ...e, difficulty: 2 }))).readiness < 75);
  assert.equal(streak([...events, event(catalog[0], false)].reverse()), 0);
  assert.equal(streak([events[0], ...events]), 1);
  assert.equal(streak([{ ...events[0], age: 15 }, ...events]), 0);
});

test("Scheduled reviews favor a fresh sibling and keep mock variants out", () => {
  const original = catalog[7];
  const variant = suffix => ({ ...original, id: suffix, code: original.code.slice(0, -2) + suffix });
  const items = [...catalog, variant("09"), variant("10"), variant("02")];
  const due = select([event(original, false, 2)], undefined, empty, items);
  assert.equal(due.kind, "Review");
  assert.equal(due.id, "02");
  assert.equal(select([], undefined, empty, [variant("09")]), null);
});

test("Placement gaps and recent errors select relevant basics, skip credited work and return", () => {
  const answers = diagnostic.map((d, i) => i ? d.key : (d.key + 1) % 4).join("");
  const credits = { diagnostic: answers, lessons: { "signed-integers": { 4: "done" } } };
  const warmup = select([], undefined, credits);
  assert.equal(warmup.chapter, "signed-integers");
  assert.equal(warmup.slot, 5);
  const missed = catalog.slice(0, 2).map(q => event(q, false));
  let step = select(missed);
  assert.equal(step.chapter, "combining-like-terms");
  assert.ok(step.reading);
  const ids = new Set();
  for (let i = 0; i < 3; i++) {
    ids.add(step.id);
    step = select(missed, { step, correct: true });
  }
  assert.equal(ids.size, 3);
  assert.equal(step.skill, first);
  assert.equal(step.slot, undefined);
  assert.equal(step.level, 2);
  step = select(missed);
  for (let i = 0; i < 6; i++) {
    if (i === 2) assert.equal(step.chapter, "distributive-property");
    step = select(missed, { step, correct: false });
  }
  assert.equal(step.skill, first);
  assert.equal(step.slot, undefined);
});
