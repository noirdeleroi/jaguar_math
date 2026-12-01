import assert from "node:assert/strict";
import test from "node:test";
import { normalizeTrimesterComment, trimesterCommentsClipboardText } from "../lib/trimester-comments.ts";

test("comments validate text and preserve readable paragraphs", () => {
  assert.deepEqual(normalizeTrimesterComment("  Emilia is persevering.\r\nKeep practising.  "), { body: "Emilia is persevering.\nKeep practising." });
  for (const invalid of [undefined, null, 15, {}, "   ", "x".repeat(1201)]) assert.ok(normalizeTrimesterComment(invalid).error);
  assert.equal(normalizeTrimesterComment("x".repeat(1200)).body.length, 1200);
});

test("copying comments follows the supplied roster order without shifting blank rows", () => {
  const comments = { b: { body: "Pablo is progressing.\nKeep practising.", updatedAt: "" }, a: { body: "Emilia is persevering.", updatedAt: "" }, test: { body: "Do not copy test students.", updatedAt: "" } };
  assert.equal(trimesterCommentsClipboardText(["a", "missing", "b"], comments), "Emilia is persevering.\n\nPablo is progressing. Keep practising.");
  assert.equal(trimesterCommentsClipboardText([], comments), "");
});
