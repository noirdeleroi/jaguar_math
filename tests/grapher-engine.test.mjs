import assert from "node:assert/strict";
import test from "node:test";

import {
  GRAPH_LIMITS,
  evaluateExpression,
  evaluateRestrictions,
  expressionVariables,
  parseExpression,
  parseGraphExpression,
} from "../app/components/grapher/engine.ts";
import { landmarks, scan } from "../app/components/grapher/landmarks.ts";
import { fitRegression, tablePoints } from "../app/components/grapher/regression.ts";
import { buildSheet, fraction } from "../app/components/grapher/workspace.ts";
import { inspectionPointsForRow, nearestGraphRow, nearestOnGraph } from "../app/components/grapher/graph-interactions.ts";

const env = { x: 0, y: 0, constants: {} };

test("graph parser follows standard exponent and unary precedence", () => {
  const negativeSquare = parseExpression("-2^2");
  const groupedSquare = parseExpression("(-2)^2");
  const negativeExponent = parseExpression("2^-2");
  assert.ok(negativeSquare.ast && groupedSquare.ast && negativeExponent.ast);
  assert.equal(evaluateExpression(negativeSquare.ast, env), -4);
  assert.equal(evaluateExpression(groupedSquare.ast, env), 4);
  assert.equal(evaluateExpression(negativeExponent.ast, env), 0.25);
});

test("graph parser supports implicit multiplication and common functions", () => {
  const parsed = parseExpression("2x+3sin(pi/2)");
  assert.ok(parsed.ast);
  assert.equal(evaluateExpression(parsed.ast, { ...env, x: 4 }), 11);
});

test("graph expressions classify SAT graphing forms", () => {
  assert.equal(parseGraphExpression("y=x^2-4").kind, "explicit");
  assert.equal(parseGraphExpression("x=3").kind, "vertical");
  assert.equal(parseGraphExpression("(2,-4)").kind, "point");
  assert.equal(parseGraphExpression("x^2+y^2=25").kind, "implicit");
  const inequality = parseGraphExpression("y<=2x+3");
  assert.equal(inequality.kind, "implicit");
  if (inequality.kind === "implicit") assert.equal(inequality.operator, "<=");
  assert.equal(parseGraphExpression("a=2").kind, "definition");
});

test("domain restrictions evaluate against the graph environment", () => {
  const parsed = parseGraphExpression("y=sqrt(x){x>=0}");
  assert.equal(parsed.kind, "explicit");
  if (parsed.kind !== "explicit") return;
  assert.equal(evaluateRestrictions(parsed.restrictions, { ...env, x: 3 }), true);
  assert.equal(evaluateRestrictions(parsed.restrictions, { ...env, x: -1 }), false);

  const chained = parseGraphExpression("y=x^2{0<=x<=4}");
  assert.equal(chained.kind, "explicit");
  if (chained.kind !== "explicit") return;
  assert.equal(evaluateRestrictions(chained.restrictions, { ...env, x: 2 }), true);
  assert.equal(evaluateRestrictions(chained.restrictions, { ...env, x: 5 }), false);
});

test("free variables become sliders while x and y stay graph axes", () => {
  const parsed = parseGraphExpression("y=a*x+b");
  assert.deepEqual(expressionVariables(parsed), ["a", "b"]);
});

test("parser rejects oversized and deeply nested hostile input", () => {
  const oversized = parseExpression("1".repeat(GRAPH_LIMITS.maxExpressionLength + 1));
  assert.match(oversized.error?.message ?? "", /too long/i);
  const nested = parseExpression(`${"(".repeat(GRAPH_LIMITS.maxDepth + 5)}1${")".repeat(GRAPH_LIMITS.maxDepth + 5)}`);
  assert.match(nested.error?.message ?? "", /deep/i);
});

test("unsupported syntax and malformed restrictions fail safely", () => {
  assert.equal(parseGraphExpression("x+[1]").kind, "error");
  assert.equal(parseGraphExpression("y=x^2{x=2}").kind, "error");
});

test("clicking near a plotted segment selects its graph", () => {
  const paths = [
    { rowId: "line-a", color: "blue", points: [0, 10, 100, 10] },
    { rowId: "line-b", color: "red", points: [0, 50, 100, 50] },
  ];
  assert.equal(nearestGraphRow(paths, { x: 40, y: 14 }), "line-a");
  assert.equal(nearestGraphRow(paths, { x: 40, y: 30 }), null);
});

test("selected graphs reveal their axis and graph intersections", () => {
  const points = [
    { rowId: "line-a", rowIds: ["line-a"], color: "blue", x: 1, y: 0, kind: "root" },
    { rowId: "line-a:line-b", rowIds: ["line-a", "line-b"], color: "black", x: 2, y: 3, kind: "intersection" },
    { rowId: "line-b", rowIds: ["line-b"], color: "red", x: 0, y: 4, kind: "intercept" },
    { rowId: "point", rowIds: ["line-a"], color: "blue", x: 5, y: 5, kind: "point" },
  ];
  assert.deepEqual(inspectionPointsForRow(points, "line-a").map((point) => point.kind), ["root", "intersection"]);
  assert.deepEqual(inspectionPointsForRow(points, "line-b").map((point) => point.kind), ["intersection", "intercept"]);
});

function sheet(expressions, degrees = false, science = false) {
  const rows = expressions.map((expression, i) => ({ expression, id: String(i), visible: true, color: "blue" }));
  return buildSheet({ rows, sliders: {} }, degrees, science);
}

test("numeric rows evaluate locally and named functions resolve forward references", () => {
  const { results, constants } = sheet(["f(4)", "f(x)=mx+b", "m=b+1", "b=2", "|-2|+√9+2³"]);
  assert.equal(results[0].value, 14);
  assert.equal(results[0].plot.expression, "");
  assert.equal(results[1].plot.expression, "f(x)=mx+b");
  assert.equal(constants.m, 3);
  assert.equal(results[4].value, 13);
  assert.deepEqual(sheet(["y=mx+b"]).sliders, ["b", "m"]);
  assert.equal(sheet(["f(x)=f(x)", "f(2)"]).results[1].error, "Undefined");
  assert.equal(sheet(["1/0"]).results[0].error, "Undefined");
});

test("scientific previous answers and angle units stay consistent", () => {
  const { results } = sheet(["sin(30)", "ans*10", "asin(1)", "tan(90)", "mean(1,2,6)", "median(1,3,2,4)"], true, true);
  assert.equal(fraction(results[0].value), "1/2");
  assert.ok(Math.abs(results[1].value - 5) < 1e-10);
  assert.equal(results[2].value, 90);
  assert.equal(results[3].error, "Undefined");
  assert.equal(results[4].value, 3);
  assert.equal(results[5].value, 2.5);
  assert.equal(sheet(["sin(pi/2)"]).results[0].value, 1);
});

test("five table models fit known data and reject incomplete or invalid domains", () => {
  for (const [model, fn] of [
    ["Linear", x => 2*x-3], ["Quadratic", x => 2*x*x-3*x+1],
    ["Exponential", x => 3*2**x], ["Logarithmic", x => 2*Math.log(x)-4], ["Power", x => 2*x**1.5],
  ]) {
    const data = [1, 2, 3, 5].map(x => ({ x, y: fn(x) }));
    const { expression, r2 } = fitRegression(data, model);
    const parsed = parseGraphExpression(expression);
    assert.equal(parsed.kind, "explicit", expression);
    assert.ok(Math.abs(evaluateExpression(parsed.ast, { ...env, x: 4 }) - fn(4)) < 1e-7, expression);
    assert.ok(r2 > .999999);
  }
  assert.deepEqual(tablePoints([["","3"],["1","2"],["4","oops"]]), [{x:1,y:2}]);
  assert.ok(fitRegression([{x:1,y:1},{x:1,y:2}], "Linear").error);
  assert.ok(fitRegression([{x:-1,y:1},{x:1,y:2}], "Power").error);
});

const view = { xMin: -10, xMax: 10, yMin: -10, yMax: 10 };
function features(...expressions) {
  const curves = expressions.map((expression, i) => ({ id: String(i), parsed: parseGraphExpression(expression), color: "blue", segments: [] }));
  return landmarks(curves, { constants: {} }, view, 500, 500);
}

test("crossings include restricted vertical lines, circles, and tangencies without asymptotes", () => {
  const points = features("x^2+y^2=25", "x=3{y>0}").filter(p => p.kind === "intersection");
  assert.equal(points.length, 1);
  assert.ok(Math.abs(points[0].y-4) < 1e-8);
  assert.deepEqual(points[0].rowIds, ["1", "0"]);
  assert.ok(features("y=(x-1.111)^2+2", "y=2").some(p => p.kind === "intersection" && Math.abs(p.x-1.111)<1e-6));
  assert.equal(scan(x => 1/(x-0.0123), -1, 1, 301).length, 0);
  assert.equal(scan(() => 0, -1, 1, 301).length, 0);
});

test("curve selection exposes extrema and tracing projects onto segments", () => {
  const maximum = features("y=8-(x-1.23)^2").find(p => p.kind === "maximum");
  assert.ok(Math.abs(maximum.x-1.23)<1e-6);
  assert.ok(Math.abs(maximum.y-8)<1e-6);
  const hit = nearestOnGraph([{rowId:"a", points:[0,0,10,10]}], {x:4,y:6});
  assert.deepEqual(hit.screen, {x:5,y:5});
});

test("regression shorthand uses table columns and provides coefficients for further work", () => {
  const rows = [{ expression: "", table: { cells: [["1","3"],["2","5"],["3","7"]], model: "None" } },
    {expression:"y_1 ~ m x_1 + b"}, {expression:"m+b"}];
  const { results, sliders } = buildSheet({rows, sliders:{}}, false, false);
  assert.equal(results[1].plot.expression,"y=2x+1");
  assert.equal(results[2].value, 3);
  assert.deepEqual(sliders, []);
});

test("function calls honor restrictions and recursive references cannot escape the operation limit", () => {
  const { results } = sheet(["f(x)=x^2{0<x<3}", "g(x)=f(x)+1", "g(2)", "g(3)", "h(x)=x{h(x)>0}", "h(2)"]);
  assert.equal(results[2].value, 5);
  assert.equal(results[3].error, "Undefined");
  assert.equal(results[5].error, "Undefined");
  assert.equal(parseGraphExpression("x=y^2").kind, "implicit");
  assert.equal(parseGraphExpression("y=3x-y").kind, "implicit");
});
