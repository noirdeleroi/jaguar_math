import assert from "node:assert/strict";
import test from "node:test";
import { evaluateExpression, parseGraphExpression } from "../app/components/grapher/engine.ts";
import { expansionBatches } from "../data/sat-expansion/bank.mjs";

// Sample the actual calculator inputs independently of the generators. The requested
// features are on the quarter-unit grid in the initial viewport.
const ticks = Array.from({ length: 81 }, (_, i) => i / 4 - 10);
const integers = ticks.filter(Number.isInteger);
function plot(expression) {
  const parsed = parseGraphExpression(expression);
  assert.ok(["vertical", "explicit", "implicit", "point"].includes(parsed.kind), expression);
  return (x, y = 0) => {
    const value = ast => evaluateExpression(ast, { x, y, constants: {} });
    switch (parsed.kind) {
      case "explicit": return value(parsed.ast);
      case "vertical": return value(parsed.ast);
      case "point": return value(parsed.y);
      case "implicit": {
        const difference = value(parsed.left) - value(parsed.right);
        if (parsed.operator === "<=") return difference <= 0;
        if (parsed.operator === ">=") return difference >= 0;
        return difference === 0;
      }
    }
  };
}

function readGraph(key, [f, g]) {
  const crossings = () => ticks.filter(x => f(x) === g(x));
  const zeros = () => ticks.filter(x => f(x) === 0);
  const span = points => points.at(-1) - points[0];
  switch (key) {
    case "A1-1": return zeros()[0];
    case "A1-2": return crossings()[0];
    case "A1-3": return 3 * crossings()[0] - 2;
    case "A2-1": return f(2) - f(0);
    case "A2-2": return ticks.find(y => f(0, y));
    case "A2-3": return zeros()[0] * f(0) / 2;
    case "A3-1": case "D4-1": return f(g());
    case "A3-2": return f(1) - f(2);
    case "A3-3": return integers.filter(x => f(x) <= g(x)).at(-1);
    case "A4-1": return crossings()[0];
    case "A4-2": return g(ticks.find(x => f(x, g(x))));
    case "A4-3": {
      for (const x of ticks) for (const y of ticks) if (f(x, y) && g(x, y)) return 2*y-x;
      break;
    }
    case "A5-1": return ticks.filter(y => f(2, y)).at(-1);
    case "A5-2": return integers.filter(y => f(1, y) && g(1, y)).length;
    case "A5-3": return integers.filter(x => ticks.some(y => f(x, y) && g(x, y))).at(-1);
    case "M1-1": case "M2-1": return zeros().at(-1);
    case "M1-2": return span(zeros());
    case "M1-3": return (f(1) + f(-1) - 2*f(0)) / 2 * zeros().at(-1);
    case "M2-2": case "M3-3": return span(crossings());
    case "M2-3": return crossings().reduce((sum, x) => sum + f(x), 0);
    case "M3-1": return Math.max(...ticks.map(x => f(x)));
    case "M3-2": return crossings()[0];
    case "D4-2": return g() - f(4);
    case "D4-3": return Math.abs(g(4)-8) - Math.abs(f(4)-8);
    case "G4-1": return ticks.filter(x => ticks.some(y => f(x,y))).at(-1);
    case "G4-2": return ticks.find(y => f(g(), y));
    case "G4-3": return span(ticks.filter(y => ticks.some(x => f(x,y) && g(x,y))));
  }
  assert.fail(key);
}

test("SAT graphing answers agree with the preloaded calculator plots", () => {
  const entries = expansionBatches("20261213G").flatMap(batch => batch.entries);
  assert.equal(new Set(entries.map(entry => entry.row[3][3])).size, 300);
  for (const { row, graphExpressions, itemCode } of entries) {
    const [, , representation, , answer, , choices] = row[3];
    assert.equal(representation, "graphing_calculator");
    const key = itemCode.split("-").slice(2, 4).join("-");
    const expected = choices ? choices["ABCD".indexOf(answer)] : answer;
    const result = readGraph(key, graphExpressions.map(plot));
    assert.ok(result === Number(expected), `${itemCode}: plotted ${result}, keyed ${expected}`);
  }
});
