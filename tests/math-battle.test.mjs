import assert from "node:assert/strict";
import test from "node:test";
import { samples, checkAnswer, roundResult } from "../app/student/math-battle/samples.ts";

test("the five sample levels have one valid answer each", () => {
  assert.deepEqual(samples.map(q => q.answer), [
    "The number multiplying x", String(7 + 5), String(2 * (25 - 4) / 3),
    String((24 - 8) / (7 - 5)), String(15 / 3),
  ]);
  for (const q of samples) {
    assert.equal(checkAnswer(q, ""), null);
    assert.equal(checkAnswer(q, q.answer), true);
    if (q.choices) {
      assert.equal(new Set(q.choices).size, 4);
      assert.deepEqual(q.choices.filter(v => checkAnswer(q, v)), [q.answer]);
    }
  }
});

test("numeric preview separates malformed input from wrong answers", () => {
  for (const v of ["", " ", "0x8", "8e0", "8a", "8.1.2"]) assert.equal(checkAnswer(samples[3], v), null);
  for (const v of ["8", " 008 ", "8.00", "8,0", "+8"]) assert.equal(checkAnswer(samples[3], v), true);
  for (const v of ["0", "−8", "8.000000000000000001"]) assert.equal(checkAnswer(samples[3], v), false);
});

test("only an unmatched correct answer changes HP", () => {
  for (const a of [true, false]) {
    for (const b of [true, false]) {
      const result = roundResult(a, b);
      assert.equal(result.you, a || !b ? 100 : 80);
      assert.equal(result.cpu, b || !a ? 100 : 80);
    }
  }
});
