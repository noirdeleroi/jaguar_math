import test from "node:test";
import { lessonFocus, chapterForSet } from "../data/sat-lesson-focus.ts";
import { focusBatches } from "../data/sat-expansion/lesson-focus.mjs";
import assert from "node:assert/strict";
import { dailyTargets, family, plan, progress } from "../app/student/study/plan.ts";
import { expansionBatches } from "../data/sat-expansion/bank.mjs";
import { geometryBatches } from "../data/sat-expansion/geometry-objectives.mjs";
import { expressionBatches } from "../data/sat-expansion/expression-objectives.mjs";
import { varietyBatches } from "../data/sat-expansion/variety-objectives.mjs";
import { textbookChapters } from "../data/sat-textbook.ts";
import { evaluateExpression, parseGraphExpression } from "../app/components/grapher/engine.ts";
import { analysisBatches } from "../data/sat-expansion/analysis-objectives.mjs";
import { nonlinearBatches } from "../data/sat-expansion/nonlinear-objectives.mjs";
import { advancedBatches } from "../data/sat-expansion/advanced-objectives.mjs";
import { algebraBatches } from "../data/sat-expansion/algebra-objectives.mjs";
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

test("solve all 228 chapter variants and verify the rotated answer positions", () => {
  const prompts = new Set();
  for (const { entries } of focusBatches()) {
    for (const { itemCode, row: [, , , [, , , prompt, key, explanation, choices]] } of entries) {
      const [, , batch, design, variant] = itemCode.split("-");
      const n = Number(variant) + 1;
      const a = n + 5;
      const expected = {
        F1: [
          (a+n)-(n+4-4), (8+2*(a+n)-8)/2-n, Math.floor(2*a/(5-3))+1, (4*a-2*(a+2))/2,
          4+n*6, `$T/${n}-x$`, `$(P-${n})/(a+b)$`, 5-n, `$${50-n}\\le x\\le ${50+n}$`,
          `$(${n},${a}]$`, 5+3*n-9, 2*n/(3-1), (5*a-3*n-5*a)/3,
          ((n+2)**2-n*n)/2, (7-1)/2*5+1-(5+n),
        ],
        F2: [
          6*n/6, (2*a)**2/4, 2*n*n-4*n*n+1, n*a/a, 1-n*n, 1+4*(a-1)/4,
          [0,1,2][Math.sign((2*n-3)-n)+1], (n-1+Math.sqrt((n-1)**2+4*n))/2, 2*n*n-(n*n-n),
          a, Math.max(...Array.from({length:a-1},(_,x)=>x*(2*a-x))), 4*a/4,
          n/1, (-n)*5+2, n+5, (Math.sqrt(2*a*a)-Math.sqrt(8))/Math.SQRT2,
          Math.sqrt(3*n*n*12), n+5, 1+n, a*(-n), 7+n, a, -n, 9*n*3, 10*n*(2**3-4),
          3*n/Math.sqrt(3)/Math.sqrt(3),
        ],
        F3: [
          n/10*100, (20-n)/20*100, 10*n/50*100, 200*10*a/100, (20+2*n)/40*100, n,
          (100-(100-4*n))/2, 18-n+12-n, 50-(22+19-a), 3*a/3*7, a+4-4, 10**3*n,
          30+n, ["25th and 50th","50th and 75th","75th and 100th"][n-2],
          a/0.25, 18+22-(40-n),
        ],
        F4: [
          a*n/a,(180-10*n)/2,n*5*n,6*Math.sqrt(10*n*n/10),360/(2*n),2*6*30*n/360,
          a-5+1,10*n*2,a*a-n*2,8*a+8*n/2,6*n*n,2*(2*5+2*a+5*a),
          2*(n*n+2*n*n+2*n*n),2*n*5,2*3*a*n,a*n**3/n**3,12*a*n/2/(12*a),
          -45*n/180*4,(360+90*n)/180*2,
        ],
      }[batch][Number(design)-1];
      const matches = value => typeof expected === "string" ? value === expected : Math.abs(Number(value)-expected) < 1e-9;
      if (choices) {
        assert.equal(choices.length,4);
        assert.equal(new Set(choices).size,4);
        assert.deepEqual(choices.filter(matches), [choices["ABCD".indexOf(key)]], itemCode);
      } else assert.ok(matches(key), itemCode);
      assert.ok(explanation.length >= 35, itemCode);
      assert.ok(!prompts.has(prompt), itemCode);
      prompts.add(prompt);
    }
  }
  assert.equal(prompts.size, 228);
});

test("every shared chapter offers two fresh focused sets and resumes unambiguously", () => {
  const shared = textbookChapters.filter(c => c.practiceTopic &&
    textbookChapters.some(other => other.slug !== c.slug && other.practiceTopic === c.practiceTopic));
  assert.equal(shared.length, 54);
  assert.equal(lessonFocus.size, shared.length);
  const extra = [algebraBatches, advancedBatches, nonlinearBatches, analysisBatches, geometryBatches,
    expressionBatches, varietyBatches, focusBatches].flatMap(build =>
    build().flatMap(b => b.entries.map(({ itemCode, row }) => ({
      id: itemCode, code: itemCode, skill: row[1], difficulty: row[2], collections: [],
    }))));
  const bank = [...items, ...extra];
  const available = new Set(bank.filter(q => !/-(09|10)$/.test(q.code)).map(q => family(q.code)));
  for (const { slug, practiceTopic } of shared) {
    const focus = lessonFocus.get(slug);
    assert.equal(focus.topic, practiceTopic, slug);
    for (const key of focus.families) assert.ok(available.has(key), slug + " " + key);
    for (const other of lessonFocus.values()) {
      if (other !== focus) assert.ok([...focus.families].filter(k => other.families.has(k)).length < 5, slug);
    }
    const prefs = { mode: "learn", chapter: slug, topics: [practiceTopic], count: 5 };
    const first = plan(bank, [], prefs, now).ids;
    const history = bank.filter(q => first.includes(q.id)).map(q => event(q, -1));
    const second = plan(bank, history, prefs, now).ids;
    assert.equal(new Set([...first, ...second]).size, 10, slug);
    assert.equal(new Set([...first, ...second].map(family)).size, Math.min(10, focus.families.size), slug);
    for (const ids of [first, second]) {
      assert.equal(ids.length, 5);
      assert.equal(chapterForSet(new Set(ids.map(family))), slug);
      assert.ok(ids.every(id => !/-(09|10)$/.test(id)));
    }
    const partial = bank.filter(q => family(q.code) !== family(first[0]));
    if (focus.families.size === 5) assert.equal(plan(partial, [], prefs, now).ids.length, 4);
    assert.deepEqual(plan(bank, [], { ...prefs, topics: ["unrelated"] }, now).ids, []);
  }
  const reserve = bank.filter(q => /-(09|10)$/.test(q.code));
  assert.deepEqual(plan(reserve, reserve.map(q => ({ ...event(q,-1), saved: true })), {
    mode: "learn", chapter: "quadratics", topics: ["Quadratics"], count: 5, history: "saved",
  }, now).ids, []);
});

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

test("mock modules balance response types, domains and difficulty under uneven exposure", () => {
  const pool = items.filter(q => /-(09|10)$/.test(q.code));
  const histories = [[], pool, ...[2,3,4].map(level => pool.filter(q => q.difficulty !== level))];
  for (const history of histories) {
    const events = history.map(q => event(q, -1));
    const { ids, standard, challenge } = select({ mode: "mock", count: 44 }, events);
    const sums = [standard, ids, challenge].map(module => {
      assert.equal(module.length, 22);
      const levels = lookup(module).map(q => q.difficulty);
      assert.deepEqual(levels, levels.toSorted());
      return levels.reduce((a,b) => a+b, 0);
    });
    assert.ok(sums[0] < sums[1] && sums[1] < sums[2], sums.join(","));
    for (const route of [standard, challenge]) {
      const full = lookup([...ids, ...route]);
      assert.ok(full.every(q => /-(09|10)$/.test(q.code)));
      assert.equal(new Set(full.map(q => family(q.code))).size, 44);
      assert.equal(full.filter(q => q.type === "numeric").length, 11);
      for (const domain of ["ALGEBRA", "ADVANCED_MATH", "PROBLEM_SOLVING_DATA_ANALYSIS", "GEOMETRY_TRIGONOMETRY"]) {
        assert.equal(full.filter(q => q.domain === domain).length, domain.endsWith("MATH") || domain === "ALGEBRA" ? 15 : 7);
      }
    }
  }
  for (const count of [11, 22]) {
    const { ids, standard, challenge } = select({mode:"mock", count});
    assert.equal(ids.length, count);
    assert.equal(lookup(ids).filter(q => q.type === "numeric").length, count === 11 ? 3 : 5);
    assert.equal(standard, null);
    assert.equal(challenge, null);
  }
});

test("mock shortages leave slots empty and never consume ordinary practice", () => {
  const pool = items.filter(q => q.type === "numeric" || !/-(09|10)$/.test(q.code));
  const form = plan(pool, [], { mode: "mock", count: 44 }, now);
  assert.deepEqual([form.ids.length, form.standard.length, form.challenge.length], [5, 6, 6]);
});

test("solve each expression design independently and check that exactly one choice works", () => {
  const [evaluate, rewrite] = expressionBatches();
  for (const batch of [evaluate, rewrite]) {
    for (const { row, itemCode } of batch.entries) {
      const [tag, , , , key, , choices] = row[3];
      const [, design, variant] = itemCode.match(/-(\d)-(\d\d)$/);
      const n = { "01": 2, "02": 3, "09": 4 }[variant];
      const isValue = batch === evaluate;
      assert.equal(tag, isValue ? "ALG.EXPRESSIONS" : "ALG.EQUIVALENT_EXPRESSIONS");
      if (!choices) {
        assert.equal(Number(key), isValue ? (-n)*(-n-2) : (1+n)*5-3*n-2);
        continue;
      }
      const valid = choices.map(choice => {
        const text = choice.replaceAll("$", "");
        // Every candidate is at most quadratic. Three distinct inputs
        // distinguish all polynomials here, including the distractors.
        return [0,1,5].every(x => {
          if (isValue && design === "2") return Number(text) === 2+n*(n+3);
          if (isValue && design === "5") return Number(text) === n*n+9+3*n;
          if (!isValue && design === "2") return text.endsWith("p") && Number(text.slice(0,-1))*100 === 100-5*n;
          const linear = text.match(/^(\d+)x([+-]\d+)?$/);
          const group = text.match(/^(\d+)\(x([+-]\d+)\)(\^2)?([+-]\d+)?$/);
          const value = linear ? Number(linear[1])*x + Number(linear[2] ?? 0)
            : Number(group[1])*(x+Number(group[2]))**(group[3] ? 2 : 1) + Number(group[4] ?? 0);
          const expected = isValue
            ? { 1: (n+4)*x+5-2*x, 4: 10*x-(n*x-7)+2 }
            : { 1: n*x+3*n, 3: (n+4)*(x-2)-3*(x-2), 5: 2*x*x-4*(n+1)*x+2*(n+1)**2+5 };
          return value === expected[design];
        });
      });
      assert.equal(valid.filter(Boolean).length, 1, itemCode);
      assert.equal(valid["ABCD".indexOf(key)], true, itemCode);
    }
  }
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

test("each focused SAT objective has two disjoint sets with one question per design and five reserved variants", () => {
  const codes = new Set();
  for (const { collection, entries, reused } of [...algebraBatches(), ...advancedBatches(), ...nonlinearBatches(), ...analysisBatches(), ...geometryBatches(), ...expressionBatches(), ...varietyBatches()]) {
    const bank = [
      ...items.filter(q => reused.includes(q.code)),
      ...entries.map(({ itemCode, row, graphExpressions }) => ({
        id: itemCode, code: itemCode, domain: row[0], skill: row[1], difficulty: row[2],
        type: row[3][6] ? "multiple_choice" : "numeric", graph: !!graphExpressions,
      })),
    ].map(q => ({ ...q, collections: [collection] }));
    assert.equal(bank.length, 15, collection);
    const prefs = { mode: "learn", topics: [collection], count: 5 };
    const first = plan(bank, [], prefs, now).ids;
    const seen = bank.filter(q => first.includes(q.id)).map(q => event(q, -1));
    const second = plan(bank, seen, prefs, now).ids;
    const reserved = bank.filter(q => q.code.endsWith("-09")).map(q => q.id);
    for (const set of [first, second, reserved]) {
      for (const id of set) {
        assert.ok(!codes.has(id), id);
        codes.add(id);
      }
      const rows = set.map(id => bank.find(q => q.id === id));
      assert.equal(new Set(set.map(family)).size, 5);
      const levels = rows.map(q => q.difficulty);
      assert.deepEqual(set === reserved ? levels.sort() : levels, [2, 2, 3, 3, 4]);
      assert.equal(rows.filter(q => q.type === "numeric").length, 1);
      const graphs = {
        "Choosing a model for a scatterplot": 2,
        "Reading features of graphs": 4,
        "Systems of inequalities": 1,
        "Matching nonlinear graphs, equations and tables": 2,
        "Transforming rational functions": 1,
        "Systems beyond lines and parabolas": 1,
      };
      assert.equal(rows.filter(q => q.graph).length, graphs[collection] ?? 0, collection);
    }
  }
  assert.equal(codes.size, 405);
});

test("verify all 90 variety items, distractors, lesson targets and plotted values", () => {
  const tags = [
    "ALG.POLYNOMIAL_ZEROS", "ALG.RATIONAL_EQUATIONS", "ALG.RATIONAL_EXPONENTS",
    "FUNC.GRAPH_FEATURES", "GEO.PYTHAGOREAN", "PROB.INDEPENDENCE",
  ];
  const close = (a, b) => Math.abs(a-b) < 1e-8;
  const prompts = new Set();
  for (const {collection, entries} of varietyBatches()) {
    const lessons = textbookChapters.filter(c => c.practiceTopic === collection);
    assert.equal(lessons.length, 1, collection);
    assert.equal(new Set(entries.map(e => e.row[3][1])).size, 5);
    for (const {itemCode, row, graphExpressions} of entries) {
      const [, group, design, variant] = itemCode.match(/-V(\d)-(\d)-(\d\d)$/);
      const n = { "01": 2, "02": 3, "09": 4 }[variant];
      const [tag, , , prompt, key, , choices] = row[3];
      assert.equal(tag, tags[group-1]);
      assert.equal(tag, lessons[0].skillCode);
      prompts.add(prompt);
      const plot = graphExpressions && parseGraphExpression(graphExpressions[0]);
      if (plot) assert.equal(plot.kind, "explicit");
      const y = x => evaluateExpression(plot.ast, { x, y: 0, constants: {} });
      const valid = (choices ?? [key]).map(answer => {
        const v = Number(answer);
        switch (group+"-"+design) {
          case "1-1": return Number(answer.slice(2,-1)) === n;
          case "1-2": return v>0 && (2*v-2*n-1)*(v+n+3) === 0;
          case "1-3": return v === n*(n-3)+7;
          case "1-4": return (-n)**3 - v*n + n*n*(n+1) === 0;
          case "1-5": {
            const roots = Array.from({length:21}, (_,i) => i-10)
              .filter(x => (x-n-3)**2*(x*x-n*n) === 0);
            return v === roots.reduce((a,b) => a+b,0);
          }
          case "2-1": return 2*v+2*n === 0;
          case "2-2": return (3*n+3)/(v+2) === 3;
          case "2-3": return answer === "None" && (2*n)**2-4*n*n === 0;
          case "2-4": return close(n/(3*n)+n/v, 1);
          case "2-5": return v+n*(n+4)/v === 2*n+4 && v > n*(n+4)/v;
          case "3-1": return close(v, ((n+1)**3)**(2/3));
          case "3-2": return answer === "$1/"+Math.sqrt(n*n)+"$";
          case "3-3": return close(64**(v/6), 64**(n/3)*8);
          case "3-4": return answer === "$a^{"+Math.round(Math.log2((2**(2*n/3))**1.5))+"}$";
          case "3-5": return close(2**v, 16**((n+1)/2)/Math.cbrt(8));
          case "4-1": return y(0) === v;
          case "4-2": return y(v) > y(v-0.1) && y(v) > y(v+0.1);
          case "4-3": return (v-1+2)*(v-1-2*n) === (v+1+2)*(v+1-2*n);
          case "4-4": {
            const [a,b] = answer.match(/\d+/g).map(Number);
            return y(a)>y(a+1) && y(a+1)>y(b);
          }
          case "4-5": return Math.min(...Array.from({length:4*(n-1)+1},(_,i)=>y(i/4))) === v;
          case "5-1": return v === Math.hypot(3*n,4*n);
          case "5-2": return v**2-(12*n)**2 === (5*n)**2;
          case "5-3": return v>-2 && Math.hypot(v+2,4*n) === 5*n;
          case "5-4": return Math.hypot(v,3*(n+1)) === 5*(n+1);
          case "5-5": return close(v, Math.hypot(2*n,3*n,6*n));
          case "6-1": return close(v, n/20);
          case "6-2": return close(v, (0.7*n/10)/0.7);
          case "6-3": {
            const diff = n*(n+1)*100-40*10*n;
            return answer.includes(diff < 0 ? "lower" : diff > 0 ? "higher" : "equal");
          }
          case "6-4": return close(v*0.5, n/20);
          case "6-5": return close(v, (n*n+2*n*(10-n))/100);
          default: throw Error(itemCode);
        }
      });
      assert.equal(valid.filter(Boolean).length, 1, itemCode);
      assert.equal(valid[choices ? "ABCD".indexOf(key) : 0], true, itemCode);
    }
  }
  assert.equal(prompts.size,90);
});

test("solve all geometry variants from their givens and reject every distractor", () => {
  const published = expansionBatches("20261213").flatMap(b => b.entries);
  const numbers = text => (text.match(/-?\d+/g) ?? []).map(Number);
  const radians = angle => angle*Math.PI/180;
  const close = (x,y) => Math.abs(x-y) < 1e-9;
  let count = 0;
  for (const { entries, reused } of geometryBatches()) {
    for (const { itemCode, row } of [...entries, ...published.filter(e => reused.includes(e.itemCode))]) {
      const [, topic, , prompt, key, , choices] = row[3];
      const [a,b,c,d,e] = numbers(prompt);
      function valid(value) {
        const [x,y] = numbers(value);
        switch (topic) {
          case "Decide what two matching angles guarantee":
            return a+b < 180 && value === "The triangles are similar.";
          case "Distinguish side and included-angle tests": {
            const sides = [...prompt.matchAll(/([ABC]{2})=[DEF]{2}/g)].map(m => m[1]);
            const angle = prompt.match(/\\angle ([ABC])/);
            if (!angle) return sides.length === 3 && value === "SSS";
            return value === "SAS" && sides.length === 2 && sides.every(s => s.includes(angle[1]));
          }
          case "Locate the side between two angles": {
            const [,first,second] = prompt.match(/at ([ABC]) and ([ABC])/);
            const side = prompt.match(/([ABC]{2})=[DEF]{2}/)[1];
            return value === (side.includes(first) && side.includes(second) ? "ASA" : "AAS");
          }
          case "Measure the ambiguity in a side-side-angle construction": {
            const bases = [];
            for (let t=1; t<=c+e; t++) if ((t-c)**2+d*d === e*e) bases.push(t);
            return bases.length === 2 && bases[1]-bases[0] === x;
          }
          case "Force a similarity scale factor of one":
            return { DE:a, EF:b, DF:c }[value.slice(1,3)] === x;
          case "Match the sine of an angle to a cosine":
            return close(Math.sin(radians(a)), (value.includes("cos") ? Math.cos : Math.sin)(radians(x)));
          case "Find the other acute angle": return a+x+90 === 180;
          case "Recover a leg from cosine": return (a*c/b)**2 + x*x === c*c;
          case "Compare complementary ratios across similar triangles":
            return a*a+b*b === c*c && close((a*d/c)/d, x/y);
          case "Solve an acute cofunction equation":
            return a*x+b > 0 && a*x+b < 90 && x+c > 0 && x+c < 90 &&
              close(Math.sin(radians(a*x+b)), Math.cos(radians(x+c)));
          case "Calculate a radius slope from the center": return x*(c-a) === y*(d-b);
          case "Identify a vertical tangent at the right edge":
            return value.startsWith("$x=") && x > -a && (x+a)**2 === e;
          case "Write a tangent through a point of contact": {
            const [,offset,sign,num,den,shift] = value.match(/y([+-]\d+)=(-?)\\frac\{(\d+)\}\{(\d+)\}\(x([+-]\d+)\)/);
            const slope = Number(sign+num)/Number(den);
            return a*a+b*b === e && close(a+slope*b,0) && close(b+Number(offset),slope*(a+Number(shift)));
          }
          case "Find the perpendicular distance to a sloping tangent":
            return x*x*(y ?? 1)*2 === c*c;
          case "Circle tangent to a horizontal line":
            return (b-c)**2 === (d-a)**2 + x*x*e/4;
          default: assert.fail(topic);
        }
      }
      if (choices) assert.deepEqual(choices.filter(valid), [choices["ABCD".indexOf(key)]], itemCode);
      else assert.ok(valid(key), itemCode);
      count++;
    }
  }
  assert.equal(count,45);
});

test("recalculate the data analysis items from observations, counts and intervals", () => {
  const published = ["20261209", "20261213"].flatMap(d => expansionBatches(d).flatMap(b => b.entries));
  const numbers = text => (text.replace("2,000", "2000").match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);
  const sum = list => list.reduce((acc,n) => acc+n, 0);
  const close = (x,y) => Math.abs(x-y) < 1e-8;
  let count = 0;
  for (const { entries, reused } of analysisBatches()) {
    for (const { itemCode, row, graphExpressions } of [...entries, ...published.filter(e => reused.includes(e.itemCode))]) {
      const [, topic, , prompt, key, , choices] = row[3];
      const values = numbers(prompt);
      const [a,b,c,d,e,f,g,h] = values;
      function valid(value) {
        const x = Number(value);
        switch (topic) {
          case "Direction in paired measurements":
            return a<c && c<e && e<g && b>d && d>f && f>h && value === "A negative association";
          case "Select a linear model for paired observations":
          case "Choose a model for a U-shaped pattern": {
            const points = graphExpressions.map(numbers);
            assert.deepEqual(points.flat(), values);
            const rule = value.match(/^\$y=(-?)(2x|x|x\^2|2\^x)([+-]\d+)\$$/);
            assert.ok(rule, value);
            return points.every(([t,v]) => {
              const part = { "2x": 2*t, x: t, "x^2": t*t, "2^x": 2**t }[rule[2]];
              return v === (rule[1] ? -part : part) + Number(rule[3]);
            });
          }
          case "Extend a constant growth factor": return e*e === d*f && x*e === f*f;
          case "Compare two lists of residuals":
            return x === sum(values.slice(0,4).map(Math.abs)) - sum(values.slice(4).map(Math.abs));
          case "Compare the medians of two dot plots": return x === e-b && a<b && b<c && d<e && e<f;
          case "Compare spread with a fixed center": {
            const deviation = set => Math.sqrt(sum(set.map(t => (t-sum(set)/set.length)**2))/set.length);
            const ratio = value.startsWith("$1/") ? 1/numbers(value)[1] : x;
            return close(deviation([a,b,c])*ratio, deviation([d,e,f]));
          }
          case "Count values within a histogram interval":
            return x === values.slice(0,-2).filter(t => values.at(-2)<=t && t<values.at(-1)).length;
          case "Read the middle spread on a box plot": return x === d-b;
          case "Test a value against an upper fence":
            return x > d+1.5*(d-b) && x-1 <= d+1.5*(d-b);
          case "Compute a weighted score": return 100*x === a*b+c*d && b+d === 100;
          case "Combine two unequal groups": return x*(a+c) === a*b+c*d;
          case "Weighted mean from frequencies": return 8*x === 4*a+3*b+c;
          case "Recover a group mean after a class grows": return a*b+c*x === d*e && a+c === d;
          case "Remove a subgroup": return c*d+(a-c)*x === a*b;
          case "Estimate a population mean from a sample total": return x*a === c;
          case "Estimate a population count": return x*a === b*c;
          case "Estimate a percentage from a complementary count": return x*a === 100*(a-b);
          case "Match a sampling frame": return value.includes("complete membership roster");
          case "Convert both uncertainty endpoints to counts": {
            const [lo,hi] = numbers(value);
            return (hi+lo)*50 === a*b && (hi-lo)*50 === c*b;
          }
          case "Probability as a percentage": return x*a === 100*b;
          case "Find a joint probability from two group rates": return x*100 === a*b;
          case "Restrict the denominator": return x*a === 100*b;
          case "Reconstruct a missing two-way table cell":
            return c-x >= 0 && x <= a-b && 100*(c-x) === b*d;
          case "Choose the overlap that makes two events independent": return x*a === b*c;
          default: assert.fail(topic);
        }
      }
      if (choices) assert.deepEqual(choices.filter(valid), [choices["ABCD".indexOf(key)]], itemCode);
      else assert.ok(valid(key), itemCode);
      count++;
    }
  }
  assert.equal(count, 75);
});

test("solve every nonlinear collection item and check each distractor against the prompt", () => {
  const published = expansionBatches("20261213G").flatMap(b => b.entries);
  const numbers = text => (text.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);
  let count = 0;
  for (const { entries, reused } of nonlinearBatches()) {
    for (const { itemCode, row, graphExpressions } of [...entries, ...published.filter(e => reused.includes(e.itemCode))]) {
      const [, topic, , prompt, key, , choices] = row[3];
      const [a, b, c, d, e] = numbers(prompt);
      function valid(value) {
        const [x, y] = numbers(value);
        switch (topic) {
          case "Locate a vertical asymptote": return value.includes("x=") && x+b === 0;
          case "Read a horizontal shift": return value.endsWith("left") && x === c;
          case "Read a vertical shift from a graph": return graphExpressions[0] === "y=1/x" + x;
          case "Recover a reciprocal scale factor": return x/(c+a)+b === d;
          case "Keep both excluded inputs after cancellation": return x !== y && x**b+c === 0 && y**b+c === 0;
          case "Find both inputs for a square": return x !== y && (x+a)**b === c && (y+a)**b === c;
          case "Find an exponential input": return a**x === b;
          case "Check the range before squaring": return value === "No real input" ? b < 0 : Math.sqrt(x+a) === b;
          case "Find a permitted rational input": return x+b !== 0 && (x+a)/(x+b) === c;
          case "Count a repeated input once": return d === e && x === -a-c;
          case "Intersect a line with a circle": return x > 0 && x**b+a**c === d;
          case "Match two quadratic outputs": return x >= 0 && b-x === x;
          case "Two intersections of a V and a line":
            assert.deepEqual(graphExpressions, ["y=abs(x-1)", "y=" + b]);
            return x === (1+b)-(1-b);
          case "Find the upper tangent to a circle": return x > -b && (x+b)**c === d;
          case "Reject an intersection introduced by squaring": return y === x && Math.sqrt(x+a) === y;
          default: assert.fail(topic);
        }
      }
      if (choices) assert.deepEqual(choices.filter(valid), [choices["ABCD".indexOf(key)]], itemCode);
      else assert.ok(valid(key), itemCode);
      count++;
    }
  }
  assert.equal(count, 45);
});

test("solve all 60 Algebra objective variants independently of the stored keys", () => {
  const previous = ["20261209", "20261213G"].flatMap(d => expansionBatches(d).flatMap(b => b.entries));
  for (const { entries, reused } of algebraBatches()) {
    for (const { itemCode, row, graphExpressions } of [...entries, ...previous.filter(e => reused.includes(e.itemCode))]) {
      const [, topic, , prompt, key, , choices] = row[3];
      const nums = s => s.match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
      const [a,b,c,d,e] = nums(prompt);
      const matches = value => {
        const [x,y] = nums(value);
        switch (topic) {
          case "Choose the boundary style":
            return y === b && value.startsWith(prompt.includes("<") ? "Dashed" : "Solid");
          case "Select a half-plane":
            return value === (prompt.includes("<") ? "Below the line" : "Above the line");
          case "Check an ordered pair against two rules":
            return y >= x+a && x+y < b;
          case "Overlap of half-planes": {
            const [low, high] = graphExpressions.map(expr => nums(expr)[0]);
            assert.deepEqual(graphExpressions, ["y>=x"+(low >= 0 ? "+" : "")+low, "y<=-x+"+high]);
            const valid = Array.from({ length: 41 }, (_, i) => i-20).filter(v => v >= 1+low && v <= high-1);
            return x === valid.length;
          }
          case "Two simultaneous resource limits":
            return x === Math.min(a-d, Math.floor((c-d)/b));
          case "Recognize an identity":
            return a === c && a*b === d && value === "Infinitely many";
          case "Recognize a contradiction": {
            const [p,q,r,s] = nums(value);
            return p === r && q !== s;
          }
          case "Choose a slope for one intersection":
            return value.includes("\\ne") && x === a && b !== c;
          case "Match two equations for coincident lines":
            return x*a === c*d && x*b === c*e;
          case "Parallel constraints":
            return x*b === a*d && c*d !== b*e;
          case "Interpret a constant rate":
            return a - 2*x === b;
          case "Identify a starting amount":
            return b > a && value.startsWith("The fixed charge");
          case "Interpret a point with units":
            return x === b && y === a && value.includes("after");
          case "Reset the time origin":
            return x === a+b*c && x+y === a+b*(c+1);
          case "Convert a measured rate to hourly units":
            return x === a && x*3600+y*c === b*3600;
          case "Scale both sides to match a target":
            return x*a === b*c;
          case "Isolate a repeated group":
            return a*x+d === e;
          case "A combination of variables":
            return x*(a+1) === b+d && a === c;
          case "Subtract equations to recover a difference":
            return x*(a-1) === b-d && a === c;
          case "Build a weighted combination": {
            const det = a*c-1;
            return x*det === e*(b*c-d)+nums(prompt)[5]*(a*d-b);
          }
          default: assert.fail(topic);
        }
      };
      if (choices) {
        assert.equal(new Set(choices).size, 4, itemCode);
        assert.deepEqual(choices.filter(matches), [choices["ABCD".indexOf(key)]], itemCode);
      } else assert.ok(matches(key), itemCode);
    }
  }
});


test("independently solve every Advanced Math objective variant", () => {
  const published = expansionBatches("20261213").flatMap(b => b.entries);
  let count = 0;
  const numbers = text => (text.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);
  for (const { entries, reused } of advancedBatches()) {
    for (const { itemCode, row, graphExpressions } of [...entries, ...published.filter(e => reused.includes(e.itemCode))]) {
      count++;
      const [, topic, , prompt, answer, , choices] = row[3];
      const [a,b,c,d,e,f] = numbers(prompt);
      function valid(value) {
        const [x,y,z] = numbers(value);
        switch (topic) {
          case "Count factors of a common base": return a**x === b;
          case "Solve for a reciprocal exponent": return a**(-x) === c;
          case "Write a root as a fractional power": return x*b === c*(y ?? 1);
          case "Match expressions in exponents": return a**(x+b) === c**(x+d);
          case "Find elapsed time from a target amount": return a*b**(x/c) === d;
          case "Read a growth factor from the exponent": return x === b**(d/c);
          case "Compound a monthly factor over a year": {
            let factor = 1;
            for (let month=0; month<12; month++) factor *= 1+a/100;
            const proposed = value.includes("^") ? x**(y/(z ?? 1)) : x*(y ?? 1);
            return Math.abs(factor-proposed) < 1e-10;
          }
          case "Determine a shorter growth period": return (x/c)**(b/d) === a;
          case "Express decay in different time units": {
            const exponent = value.includes("t/") ? b/z : (z ?? 1)*b;
            return x === c && Math.abs(x*y**exponent - c*a/100) < 1e-8;
          }
          case "Reverse decay across multiple periods": return x*(100-a)**(c/b) === d*100**(c/b);
          case "Choose a constant for a repeated root": return (b/2)**2 === x;
          case "Choose a shift with no real roots": return x > 0;
          case "Determine a range for two real roots":
            return value.includes("<") && b*b === 4*x;
          case "Recover a linear coefficient from both roots":
            return [e,f].every(root => a*root**2 + x*root + c === 0);
          case "First integer with no real solutions":
            return c*c - 4*a*x < 0 && c*c - 4*a*(x-1) >= 0;
          case "Match a parabola to three points": {
            assert.deepEqual(graphExpressions, ["("+a+","+b+")", "("+c+","+d+")", "("+e+","+f+")"]);
            const sign = value.startsWith("$y=-") ? -1 : 1;
            return [[a,b],[c,d],[e,f]].every(([t,h]) => sign*(t+x)**y + z === h);
          }
          case "Recognize exponential change in a table":
            return [d,e,f].every((h,t) => (value.includes("^") ? x*y**t : x+y*t) === h);
          case "Find a missing zero from a graph feature": return a*b*(-x) === d;
          case "Identify both asymptotes of a rational graph":
            assert.deepEqual(graphExpressions, ["y=1/(x"+b+")+"+c]);
            return x+b === 0 && y === c;
          case "Distinguish cubics with the same intercepts":
            return value.startsWith("$y=x^2(") && y === -b;
          default: assert.fail(topic);
        }
      }
      if (choices) {
        assert.equal(new Set(choices).size, 4);
        assert.deepEqual(choices.filter(valid), [choices["ABCD".indexOf(answer)]], itemCode);
      } else assert.ok(valid(answer), itemCode);
    }
  }
  assert.equal(count, 60);
});
