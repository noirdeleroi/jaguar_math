import assert from "node:assert/strict";
import test from "node:test";
import { canPlace, changedTiles, land, milestone } from "../app/student/island/model.ts";

test("Build protects coastline, house and dock path and permits moving the current tile", () => {
  const path = { id: "path", pos: 51 };
  assert.equal(land(-1), false);
  assert.equal(land(256), false);
  assert.equal(land(32), false);
  assert.equal(land(33), true);
  assert.equal(canPlace(51, [path], "path"), true);
  for (const position of [0, 51, 71, 88, 105, 120, 248, 255]) assert.equal(canPlace(position, [path], "new"), false);
});
test("Build only sends changed placement fields and skips unchanged or undone edits", () => {
  const flower = { id: "1", kind: "sunflower", growth: 1, pos: 57, flipped: false };
  const stored = { ...flower, pos: null, flipped: true };
  assert.deepEqual(changedTiles([flower], [flower]), []);
  assert.deepEqual(changedTiles([stored], [flower]), [{ id: "1", pos: null, flipped: true }]);
});
test("Companions learn behaviors and mature crops offer harvests", () => {
  const catalog = { bunny: { category: "animals", days: 14 }, apple: { category: "plants", days: 5 } };
  assert.match(milestone({ kind: "bunny", growth: 2 }, catalog), /1 more to follow/);
  assert.match(milestone({ kind: "bunny", growth: 7 }, catalog), /grow up/);
  assert.match(milestone({ kind: "bunny", growth: 14 }, catalog), /Adult/);
  assert.match(milestone({ kind: "apple", growth: 5 }, catalog), /harvest/);
});
