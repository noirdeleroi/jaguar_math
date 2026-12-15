import test from "node:test";
import assert from "node:assert/strict";
import { dailyTargets, family, plan, progress } from "../app/student/study/plan.ts";
import { expansionBatches } from "../data/sat-expansion/bank.mjs";
import { lineCollection, lineReuse, parallelLinesBatch } from "../data/sat-expansion/parallel-lines.mjs";

const items = ["20261209", "20261213", "20261213G"].flatMap((edition) =>
  expansionBatches(edition).flatMap((b) =>
    b.entries.map(({ itemCode, row, collection, graphExpressions }) => ({
      id: itemCode,
      code: itemCode,
      domain: row[0],
      skill: row[1],
      difficulty: row[2],
      type: row[3][6] ? "multiple_choice" : "numeric",
      collections: collection ? [collection] : [],
      graph: !!graphExpressions,
    })),
  ),
);
const now = Date.UTC(2026, 11, 13);
const date = (days) => new Date(now + days * 86400000).toISOString();
const select = (prefs, events = []) => plan(items, events, prefs, now);
const lookup = (ids) => ids.map((id) => items.find((i) => i.id === id));
const event = (item, days, ok = true) => ({ ...item, at: date(days), ok, saved: false, reason: "" });

test("the first daily diagnostic spans all domains and reserves mock variants", () => {
  const questions = lookup(select({ mode: "daily", count: 5 }).ids);
  assert.equal(new Set(questions.map((q) => q.domain)).size, 4);
  assert.equal(
    questions.some((q) => /-(09|10)$/.test(q.code)),
    false,
  );
});

test("daily practice varies difficulty and avoids repeats across all four lengths", () => {
  for (const count of [5, 10, 20, 30]) {
    const first = lookup(select({ mode: "daily", count }).ids);
    const second = select({ mode: "daily", count }, first.map(q => event(q, 0))).ids;
    assert.equal(new Set([...first.map(q => q.id), ...second]).size, count * 2);
    assert.equal(new Set(second.map(family)).size, count);
    assert.equal(first[0].difficulty, 2);
    assert.deepEqual(new Set(first.map(q => q.difficulty)), new Set([2, 3, 4]));
    assert.equal(progress(first.map(q => event(q, 0)), now).focus.length, 0);
  }
});

test("a pattern of misses outweighs an isolated slip, and recent improvement clears focus", () => {
  const one = items[0];
  const other = items.find(q => q.skill !== one.skill);
  const events = [event(one, 0, false), ...Array.from({ length: 3 }, () => event(other, 0, false))];
  const { focus } = progress(events, now);
  assert.deepEqual(focus.map(row => row.skill), [other.skill, one.skill]);
  assert.deepEqual(dailyTargets(30, 0, focus).topics, [other.skill, one.skill, other.skill, other.skill]);
  const fresh = lookup(select({ mode: "daily", count: 5 }, events).ids);
  assert.equal(fresh[0].skill, other.skill);
  assert.equal(fresh[0].difficulty, 2);
  assert.ok(fresh.every(q => ![one, other].some(prior => family(prior.code) === family(q.code))));
  const improved = progress([...events, ...Array.from({ length: 8 }, () => event(other, 0))], now);
  assert.deepEqual(improved.focus.map(row => row.skill), [one.skill]);
  assert.equal(improved.levels.get(other.skill), 4);
});

test("daily reviews use fresh variants, leave room for mixed skills and protect mock items", () => {
  const due = items[0];
  const missed = items.find(q => q.skill !== due.skill);
  const events = [event(due, -2, false), { ...event(missed, -1), reason: "Used help" }];
  const questions = lookup(select({ mode: "daily", count: 10 }, events).ids);
  assert.equal(family(questions[0].code), family(due.code));
  assert.equal(family(questions[2].code), family(missed.code));
  assert.equal(new Set(questions.map(q => family(q.code))).size, 10);
  assert.ok(questions.every(q => q.id !== due.id && q.id !== missed.id));
  assert.ok(dailyTargets(5, 10, progress(events, now).focus).mixed >= 2);
  const exhausted = items.slice(0, 10);
  const result = plan(exhausted, exhausted.map(q => ({ ...event(q, -2), saved: true })),
    { mode: "daily", history: "saved", count: 8 }, now);
  assert.equal(new Set(result.ids).size, 8);
  assert.ok(result.ids.every(code => !/-(09|10)$/.test(code)));
});

test("multi-topic sets interleave chosen skills and enforce filters", () => {
  const topics = ["Percentages", "Linear functions"];
  const questions = lookup(select({ mode: "study", count: 10, level: 3, topics }).ids);
  assert.equal(questions.length, 10);
  questions.forEach((q, i) => {
    assert.equal(q.skill, topics[i % 2]);
    assert.equal(q.difficulty, 3);
  });
  const [saved] = questions;
  assert.deepEqual(
    select({ mode: "study", count: 1, history: "saved" }, [{ ...event(saved, 0), saved: true }]).ids,
    [saved.id],
  );
  assert.ok(lookup(select({ mode: "quiz", count: 10, graph: true }).ids).every((item) => item.graph));
});

test("guesses schedule fresh variants, immediate retries cannot clear the review", () => {
  const source = items[0];
  const events = [{ ...event(source, -1), reason: "I guessed" }];
  assert.equal(progress(events, now).due.length, 1);
  const [next] = lookup(select({ mode: "review", count: 1 }, events).ids);
  assert.notEqual(next.id, source.id);
  assert.equal(family(next.code), family(source.code));
  const attempts = [...events, event(source, 0), event(next, 0), event(source, 0)];
  assert.equal(progress(attempts, now).reviews[0][1].step, 1);
  attempts.push(event(source, 3), event(next, 10), event(source, 24));
  assert.equal(progress(attempts, Date.parse(date(24))).reviews.length, 0);
});

test("both mock routes have 22 distinct items and avoid the first module's families", () => {
  const { ids, standard, challenge } = select({ mode: "mock", count: 44 });
  const first = new Set(ids.map(family));
  for (const route of [standard, challenge]) {
    assert.equal(new Set([...ids, ...route]).size, 44);
    assert.ok(route.every((id) => !first.has(family(id))));
    assert.equal(lookup(route).filter((q) => q.domain === "ALGEBRA").length, 8);
  }
  const sum = (arr) => lookup(arr).reduce((n, item) => n + item.difficulty, 0);
  assert.ok(sum(standard) < sum(challenge));
  assert.equal(select({ mode: "mock", count: 11 }).ids.length, 11);
});

test("the lines lesson draws five distinct designs with fresh variants and no mock items", () => {
  const added = parallelLinesBatch().entries.map(({ itemCode, row, graphExpressions }) => ({
    id: itemCode, code: itemCode, domain: row[0], skill: row[1], difficulty: row[2],
    type: "multiple_choice", collections: [lineCollection], graph: !!graphExpressions,
  }));
  const bank = [...items.map(q => lineReuse.includes(q.code) ? { ...q, collections: [lineCollection] } : q), ...added];
  const questions = bank.filter(q => q.collections.includes(lineCollection));
  assert.equal(questions.length, 15);
  const options = { mode: "learn", topics: [lineCollection], count: 5 };
  const first = plan(bank, [], options, now).ids;
  const second = plan(bank, questions.filter(q => first.includes(q.id)).map(q => event(q, -1)), options, now).ids;
  assert.equal(new Set([...first, ...second]).size, 10);
  for (const set of [first, second]) {
    assert.equal(new Set(set.map(family)).size, 5);
    const selected = set.map(id => questions.find(q => q.id === id));
    assert.deepEqual(selected.map(q => q.difficulty), [2, 2, 3, 3, 4]);
    assert.ok(selected.every(q => q.skill === "Linear equations in two variables" && !q.code.endsWith("-09")));
    assert.equal(selected.filter(q => q.graph).length, 1);
    assert.equal(selected.filter(q => q.type === "numeric").length, 1);
  }
  const incomplete = bank.filter(q => family(q.code) !== family(first[0]));
  assert.equal(plan(incomplete, [], options, now).ids.length, 4);
});

test("all line variants have unique choices and independently checked solutions", () => {
  const questions = [...parallelLinesBatch().entries,
    ...expansionBatches().flatMap(b => b.entries).filter(e => lineReuse.includes(e.itemCode))];
  for (const { itemCode, row, graphExpressions } of questions) {
    const [code, topic, , prompt, answer, , choices] = row[3];
    assert.equal(code, "ALG.LINEAR_EQ_2VAR");
    if (topic === "Perpendicular slope condition") {
      const run = Number(prompt.match(/x\/(\d+)/)[1]);
      assert.equal(-Number(answer) / 4 / run, -1);
      continue;
    }
    const valid = choices.map(value => {
      const text = value.replaceAll("$", "");
      const [a, b, c] = prompt.match(/-?\d+/g).map(Number);
      if (topic === "Horizontal and vertical perpendiculars") {
        return text === (prompt.includes("x=8") ? "y=" + b : "x=" + a);
      }
      if (topic === "Parallel line through a point") {
        const [slope, intercept] = text.match(/-?\d+/g).map(Number);
        return slope === c && slope * a + intercept === b;
      }
      const [num, den = 1] = text.split("/").map(Number);
      if (topic === "Parallel slope from a graph") {
        assert.deepEqual(graphExpressions, ["y=x/" + c + "+1", "(0,1)", "(" + c + ",2)"]);
        return num * (c - a) === den * (2 - b);
      }
      assert.equal(topic, "Perpendicular slope from standard form");
      return num * a === den * b;
    });
    assert.equal(valid.filter(Boolean).length, 1, itemCode);
    assert.equal(valid["ABCD".indexOf(answer)], true, itemCode);
  }
});
