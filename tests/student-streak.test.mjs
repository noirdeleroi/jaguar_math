import assert from "node:assert/strict";
import test from "node:test";
import { gift, milestones, rewards } from "../app/student/streak/rewards.ts";

test("students always get a choice, starting with coffee or tea", () => {
  assert.equal(gift(2, 0).name, "Coffee");
  assert.equal(gift(2, 1).name, "Tea");
  assert.deepEqual(milestones(1), [2, 5, 7, 14, 21, 30]);
  for (const day of milestones(100)) {
    assert.notEqual(gift(day, 0).name, gift(day, 1).name);
    assert.notEqual(gift(day, 0).tile, gift(day, 1).tile);
  }
});

test("unclaimed gifts survive breaks and collected gifts cannot be earned twice", () => {
  const streak = { current_days: 1, best_days: 7, gifts: { 2: 0 } };
  assert.deepEqual(rewards(streak).waiting, [5, 7]);
  assert.equal(rewards(streak).target, 5);
  streak.gifts[5] = 1;
  assert.equal(rewards(streak).target, 7);
  streak.gifts[7] = 0;
  assert.equal(rewards(streak).target, 14);
  assert.equal(rewards({ ...streak, current_days: 5 }).target, 14);
});

test("the next medal is always visible after the first month", () => {
  for (const [best, next] of [[29,30], [30,40], [39,40], [40,50], [99,100], [100,110], [365,370]]) {
    assert.equal(rewards({ best_days: best, gifts: {} }).next, next);
  }
});
