import assert from "node:assert/strict";
import test from "node:test";
import { samples, checkAnswer, roundResult } from "../app/student/math-battle/samples.ts";
import { assess, newGame, play, view, recommendation } from "../app/student/math-battle/engine.ts";
import { questions } from "../app/student/math-battle/questions.ts";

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

test("500 distinct prompts have unique choices, numeric keys and worked solutions", () => {
  const seen = new Set();
  for (let n = 3; n <= 12; n++) {
    for (let level = 1; level <= 5; level++) {
      const bank = questions(level, n);
      assert.equal(bank.length, 10);
      for (const item of bank) {
        seen.add(item.prompt);
        assert.ok(item.hint && item.explanation);
        assert.equal(assess(item, item.answer), true);
        if (item.choices) {
          assert.equal(new Set(item.choices).size, 4, item.id);
          assert.equal(item.choices.filter(v => assess(item, v)).length, 1);
        } else {
          assert.match(item.answer, /^-?\d+$/);
          assert.equal(assess(item, String(2 * Number(item.answer)) + "/2"), true);
          assert.equal(assess(item, item.answer + ".000"), true);
          assert.equal(assess(item, item.answer + ".00000000000001"), false);
          for (const invalid of ["", "1/0", "NaN", "4e2", "-"]) assert.equal(assess(item, invalid), null);
        }
      }
    }
    const keys = level => questions(level, n).map(q => q.answer);
    assert.deepEqual(keys(2), [n,n+2,n,2*n,-n,n+5,n+2,2*n,n-2,4*n].map(String));
    assert.deepEqual(keys(4), [2*n,n,n-2,n,n,n,10*n,-4*n,n,n].map(String));
    assert.deepEqual(keys(5), [n,2*n+5,11*n,n+3,n+1,n,3*n-1,12*n,12*n+9,n+1].map(String));
  }
  assert.equal(seen.size, 500);
});

const now = Date.parse("2026-12-15T12:00:00Z");
function match(level, rival, recent = [], timed = false) {
  return { id: String(recent.length), level, rival, finished_at: null, revision: 0,
    game: newGame({ level, rival, timed }, recent, now) };
}
function perfect(m) {
  for (let i = 0; i < 5; i++) {
    if (i) m.game = play(m.game, { move: "next" }, now);
    m.game = play(m.game, { move: "answer", input: m.game.rounds[i].answer }, now);
    assert.equal(play(m.game, { move: "answer", input: "1" }, now), null);
  }
  m.finished_at = new Date(now).toISOString();
  return m;
}
test("each rival's score is set in advance and two matches use ten distinct families", () => {
  for (let level = 1; level <= 5; level++) {
    for (let rival = 0; rival < 3; rival++) {
      const first = match(level, rival);
      const before = view(first);
      assert.deepEqual(Object.keys(before.question).sort(), ["choices", "hint", "prompt"]);
      assert.equal(before.question.hint, null);
      assert.deepEqual(before.review, []);
      const score = view(perfect(first));
      assert.equal(score.cpu, rival + 2);
      assert.equal(score.you, 5);
      assert.equal(score.yourHP, 100);
      assert.equal(score.cpuHP, 40 + 20 * rival);
      const next = perfect(match(level, rival, [first]));
      assert.equal(new Set([...first.game.rounds, ...next.game.rounds].map(r => r.family)).size, 10);
      assert.equal(recommendation([next, first], level, now).suggested, Math.min(5, level + 1));
    }
  }
});

test("pause preserves the deadline, hints stay private and expired rounds cannot score", () => {
  const m = match(1, 0, [], true);
  m.game = play(m.game, { move: "hint" }, now);
  assert.ok(view(m).question.hint);
  m.game = play(m.game, { move: "pause" }, now + 10000);
  assert.equal(view(m).question, null);
  assert.equal(play(m.game, { move: "answer", input: "1" }, now), null);
  m.game = play(m.game, { move: "resume" }, now + 60000);
  assert.equal(m.game.deadline, now + 80000);
  m.game = play(m.game, { move: "answer", input: m.game.rounds[0].answer }, now + 80001);
  assert.equal(view(m).review[0].reason, "timeout");
  assert.equal(view(m).you, 0);
});

test("advice ignores rival strength, duplicate items, help, timeouts and old attempts", () => {
  const first = perfect(match(3, 0));
  const next = perfect(match(3, 2, [first]));
  const advice = () => recommendation([next, first], 3, now);
  assert.equal(recommendation([first, first], 3, now).count, 5);
  assert.equal(advice().suggested, 4);
  next.game.rounds.forEach(r => r.response.correct = false);
  assert.equal(advice().suggested, 3);
  first.game.rounds[0].response.correct = false;
  assert.equal(advice().suggested, 2);
  first.game.rounds[1].hinted = true;
  first.game.rounds[2].response.reason = "timeout";
  first.game.rounds[3].response.reason = "reveal";
  assert.equal(advice().count, 7);
  assert.equal(advice().ready, false);
  assert.equal(recommendation([first, next], 3, now + 31 * 86400000).count, 0);
});
