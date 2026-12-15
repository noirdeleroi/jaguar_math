import { test } from "node:test";
import assert from "node:assert/strict";
import { buildReadiness } from "../lib/sat-readiness.ts";
import { SAT_DOMAINS } from "../lib/sat-progress.ts";

const data = { today: "2026-12-14", studentId: "test", mocks: [], mockCount: 0, activity: [], groups: [] };
const row = {
  topic: "Linear functions", total: 10, correct: 8, earned: 8,
  difficulty: 3, source: "practice", age: 0,
};
const profile = (...groups) => buildReadiness({ ...data, groups });
const score = overrides => profile({ ...row, ...overrides }).readiness;

test("empty history separates untested topics from wrong answers", () => {
  const empty = profile();
  assert.equal(empty.readiness, 0);
  assert.equal(empty.accuracy, null);
  assert.equal(empty.topicCount, 19);
  assert.equal(empty.covered, 0);
  const missed = profile({ ...row, correct: 0, earned: 0 });
  assert.equal(missed.readiness, 0);
  assert.equal(missed.accuracy, 0);
  assert.equal(missed.covered, 1);
  assert.equal(missed.focus.skill, row.topic);
});

test("weighted coverage respects domain shares, topic boundaries and difficulty range", () => {
  const bank = SAT_DOMAINS.flatMap(d => d.topics.map(t => ({
    ...row, topic: t.mappingTopics.length > 1 ? t.name : t.mappingTopics[0],
    total: 1000, correct: 1000, earned: 1000, difficulty: 4,
  })));
  const full = profile(...bank);
  assert.equal(full.covered, 19);
  assert.equal(full.total, 19000);
  assert.ok(full.readiness > 99 && full.readiness <= 100);
  assert.deepEqual(full.domains.map(d => d.covered), [5, 3, 7, 4]);
  assert.ok(profile(...bank.map(r => ({ ...r, difficulty: 2 }))).readiness <= 75);
  const algebra = profile(...bank.slice(0, 5));
  assert.ok(algebra.readiness > 34 && algebra.readiness <= 35);
  assert.equal(algebra.accuracy, 100);
  assert.ok(score({ total: 1, correct: 1, earned: 1 }) < score({}));
});

test("stronger evidence can move readiness in either direction", () => {
  assert.ok(score({ source: "mock" }) > score({ source: "quiz" }));
  assert.ok(score({ source: "quiz" }) > score({}));
  assert.ok(score({ difficulty: 4 }) > score({}));
  assert.ok(score({ difficulty: 2 }) < score({}));
  assert.ok(score({ age: 60 }) < score({}));
  assert.ok(score({ source: "class", earned: 8.5 }) > score({}));
  const wrong = { ...row, total: 4, correct: 0, earned: 0 };
  assert.ok(profile(row, wrong).readiness < score({}));
  assert.ok(profile(row, { ...wrong, source: "mock" }).readiness < profile(row, wrong).readiness);
  assert.ok(profile(row, { ...wrong, age: 120 }).readiness > profile(row, wrong).readiness);
});

test("split classroom tags and combined bank topic count toward one practice target", () => {
  const combined = SAT_DOMAINS[1].topics[1];
  const result = profile(...[combined.name, ...combined.mappingTopics].map(topic => ({ ...row, topic })));
  assert.equal(result.covered, 1);
  assert.equal(result.total, 30);
  assert.equal(result.domains[1].topics[1].skill, combined.name);
});

test("activity compares two consecutive seven-day windows ending in Bogotá today", () => {
  const result = buildReadiness({ ...data, activity: [0, 6, 7, 13, 14].map(age => ({ age, correct: 1, total: 2 })) });
  assert.deepEqual(result.week.map(d => d.total), [2, 0, 0, 0, 0, 0, 2]);
  assert.equal(result.week[6].day, "Mon");
  assert.equal(result.previous.total, 4);
  assert.equal(result.current.accuracy, 50);
});
