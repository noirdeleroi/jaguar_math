import { evaluateExpression, expressionVariables, extractVariables, parseGraphExpression, type ExprAst, type NamedFunctions, type GraphViewport } from "./engine.ts";
import { fitRegression, regressionTemplate, tablePoints } from "./regression.ts";
import type { Table } from "./DataTable";

export type ExpressionRow = { id: string; expression: string; color: string; visible: boolean; table?: Table };
export type Sheet = { rows: ExpressionRow[]; sliders: Record<string, number> };
export type SavedWorkspace = Sheet & { version: 1; viewport: GraphViewport; square?: boolean; degrees?: boolean };

export function buildSheet({ rows, sliders }: Sheet, degrees: boolean, science: boolean) {
  const functions: NamedFunctions = {};
  const constants: Record<string, number> = {};
  const definitions = new Map<string, ExprAst>();
  const variables = new Set<string>();
  const tables = rows.flatMap(row => row.table ? [row.table] : []);
  const parsedRows = rows.map(row => {
    const data = tablePoints(row.table?.cells ?? []);
    const template = science ? null : regressionTemplate(row.expression);
    const source = template && tables[template.index];
    const fit = template ? fitRegression(tablePoints(source?.cells ?? []), template.model)
      : fitRegression(data, row.table?.model ?? "None");
    if (template && fit.parameters) Object.assign(constants, fit.parameters);
    const expression = row.table || template ? fit.expression : row.expression;
    const parsed = parseGraphExpression(expression);
    if (parsed.kind === "definition") definitions.set(parsed.name, parsed.ast);
    if (parsed.kind === "explicit" && parsed.name) functions[parsed.name] = parsed;
    for (const name of expressionVariables(parsed)) if (name !== "ans") variables.add(name);
    return { row, parsed, data, fit, expression, template };
  });
  for (const name of variables) {
    if (!definitions.has(name) && !science && !Object.hasOwn(constants, name)) constants[name] = sliders[name] ?? 1;
  }
  const env = { x: NaN, y: NaN, degrees, constants, functions };
  // Resolve dependencies even when a variable is defined below its first use.
  for (let i = 0; i < definitions.size; i++) {
    for (const [name, ast] of definitions) {
      constants[name] = evaluateExpression(ast, env);
    }
  }
  const results = parsedRows.map(({ row, parsed, data, fit, expression, template }) => {
    const numeric = parsed.kind === "explicit" && !parsed.name && !/[=<>≤≥{}]/.test(expression)
      && !extractVariables(parsed.ast).has("x") && !extractVariables(parsed.ast).has("y");
    const value = numeric && parsed.kind === "explicit" ? evaluateExpression(parsed.ast, env)
      : parsed.kind === "definition" ? constants[parsed.name] : undefined;
    if (science && Number.isFinite(value)) constants.ans = value!;
    const error = template ? fit.error : parsed.kind === "error" ? parsed.error.message
      : science && !numeric && parsed.kind !== "empty" ? "Use Graphing for equations and variables."
      : value !== undefined && !Number.isFinite(value) ? "Undefined" : undefined;
    const plot = { id: row.id, visible: row.visible, color: row.color, expression: numeric ? "" : expression, data };
    return { row, plot, fit, error, value: error ? undefined : value };
  });
  const parameters = new Set(parsedRows.filter(r => r.template).flatMap(r => Object.keys(r.fit.parameters ?? {})));
  const free = [...variables].filter(name => !definitions.has(name) && !parameters.has(name));
  const adjustable = [...definitions].filter(([, ast]) => ast.type === "number" || (ast.type === "unary" && ast.expr.type === "number")).map(([name]) => name);
  return { results, constants, functions, plotRows: results.map(r => r.plot), sliders: [...free, ...adjustable] };
}

export function displayValue(value: number) {
  return String(Number(value.toPrecision(12)));
}

export function fraction(value: number) {
  if (!Number.isFinite(value) || Math.abs(Math.round(value)-value)<1e-12) return null;
  for (let d = 2; d <= 1000; d++) {
    const n = Math.round(value*d);
    if (n !== 0 && Math.abs(n/d - value) < 1e-12) return n + "/" + d;
  }
  return null;
}
