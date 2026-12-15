/// <reference lib="webworker" />

import { landmarks, type Landmark } from "./landmarks";
import {
  evaluateExpression,
  evaluateRestrictions,
  parseGraphExpression,
  type GraphEnv,
  type NamedFunctions,
  type GraphViewport,
  type ParsedGraphExpression,
} from "./engine";

export type PlotRowInput = { id: string; expression: string; color: string; visible: boolean; data?: { x: number; y: number }[] };
export type PlotRequest = {
  requestId: number;
  width: number;
  height: number;
  viewport: GraphViewport;
  rows: PlotRowInput[];
  constants: Record<string, number>;
  degrees: boolean;
  functions: NamedFunctions;
};

export type PlotPath = { rowId: string; color: string; points: number[]; dashed?: boolean };
export type PlotFill = { rowId: string; color: string; rectangles: number[] };
export type PlotPoint = (Landmark | { rowId: string; rowIds: string[]; color: string; x: number; y: number; kind: "point" }) & { label?: string };
export type PlotResponse = { requestId: number; paths: PlotPath[]; fills: PlotFill[]; points: PlotPoint[]; errors: Record<string, string> };

const workerScope = self as unknown as DedicatedWorkerGlobalScope;

function toScreen(x: number, y: number, width: number, height: number, viewport: GraphViewport) {
  return {
    x: ((x - viewport.xMin) / (viewport.xMax - viewport.xMin)) * width,
    y: ((viewport.yMax - y) / (viewport.yMax - viewport.yMin)) * height,
  };
}

function fromGrid(column: number, row: number, columns: number, rows: number, viewport: GraphViewport) {
  return {
    x: viewport.xMin + (column / columns) * (viewport.xMax - viewport.xMin),
    y: viewport.yMax - (row / rows) * (viewport.yMax - viewport.yMin),
  };
}

function finite(value: number) {
  return Number.isFinite(value) && Math.abs(value) < 1e12;
}

function graphExplicit(
  row: PlotRowInput,
  parsed: Extract<ParsedGraphExpression, { kind: "explicit" }>,
  request: PlotRequest,
) {
  const paths: PlotPath[] = [];

  const samples = Math.max(360, Math.min(1500, Math.round(request.width * 1.65)));
  const xRange = request.viewport.xMax - request.viewport.xMin;
  const yRange = request.viewport.yMax - request.viewport.yMin;
  let current: number[] = [];
  let previous: { x: number; y: number } | null = null;

  const flush = () => {
    if (current.length >= 4) paths.push({ rowId: row.id, color: row.color, points: current });
    current = [];
  };

  const valueAt = (x: number) => {
    const baseEnv: GraphEnv = { x, y: 0, constants: request.constants, degrees: request.degrees, functions: request.functions };
    const y = evaluateExpression(parsed.ast, baseEnv);
    if (!evaluateRestrictions(parsed.restrictions, { ...baseEnv, y })) return Number.NaN;
    return y;
  };

  for (let index = 0; index <= samples; index += 1) {
    const x = request.viewport.xMin + (index / samples) * xRange;
    const y = valueAt(x);
    const discontinuity = previous && finite(y) && Math.abs(y - previous.y) > yRange * 2.2;
    if (!finite(y) || discontinuity) {
      flush(); previous = finite(y) ? { x, y } : null; continue;
    }
    const screen = toScreen(x, y, request.width, request.height, request.viewport);
    if (screen.y < -request.height * 4 || screen.y > request.height * 5) { flush(); previous = { x, y }; continue; }
    current.push(screen.x, screen.y);

    previous = { x, y };
  }
  flush();
  return paths;
}

// Marching squares emits short, unordered edges. Stitch each contour before
// drawing so dashes run continuously across grid cells.
function stitch(paths: PlotPath[], dashed: boolean) {
  const ends = new Map<string, number[]>();
  const key = (x: number, y: number) => Math.round(x*10000) + "," + Math.round(y*10000);
  const attach = (point: string, i: number) => {
    if (!ends.has(point)) ends.set(point, []);
    ends.get(point)!.push(i);
  };
  paths.forEach(({ points: [x,y,u,v] }, i) => { attach(key(x,y), i); attach(key(u,v), i); });
  const used = new Set<number>();
  function extend(x: number, y: number) {
    const chain: number[] = [];
    while (true) {
      const end = key(x,y);
      const i = ends.get(end)?.find(index => !used.has(index));
      if (i === undefined) break;
      used.add(i);
      const [a,b,c,d] = paths[i].points;
      [x,y] = key(a,b) === end ? [c,d] : [a,b];
      chain.push(x,y);
    }
    return chain;
  }
  const result: PlotPath[] = [];
  paths.forEach((path, i) => {
    if (used.has(i)) return;
    used.add(i);
    const [x,y,u,v] = path.points;
    const before = extend(x,y), points = [];
    for (let j = before.length - 2; j >= 0; j -= 2) points.push(before[j], before[j+1]);
    result.push({ ...path, dashed, points: points.concat(path.points, extend(u,v)) });
  });
  return result;
}

function contourAndFill(
  row: PlotRowInput,
  parsed: Extract<ParsedGraphExpression, { kind: "implicit" }>,
  request: PlotRequest,
) {
  const columns = Math.max(64, Math.min(170, Math.round(request.width / 5)));
  const rows = Math.max(48, Math.min(130, Math.round(request.height / 5)));
  const values = new Float64Array((columns + 1) * (rows + 1));
  const allowed = new Uint8Array((columns + 1) * (rows + 1));
  const at = (column: number, gridRow: number) => gridRow * (columns + 1) + column;

  for (let gridRow = 0; gridRow <= rows; gridRow += 1) {
    for (let column = 0; column <= columns; column += 1) {
      const math = fromGrid(column, gridRow, columns, rows, request.viewport);
      const env = { ...math, constants: request.constants, degrees: request.degrees, functions: request.functions };
      allowed[at(column, gridRow)] = evaluateRestrictions(parsed.restrictions, env) ? 1 : 0;
      values[at(column, gridRow)] = evaluateExpression(parsed.left, env) - evaluateExpression(parsed.right, env);
    }
  }

  const paths: PlotPath[] = [];
  const rectangles: number[] = [];
  const isInside = (value: number) => parsed.operator === "<" || parsed.operator === "<=" ? value < 0 : value > 0;
  const inequality = parsed.operator !== "=";

  if (inequality) {
    const cellWidth = request.width / columns;
    const cellHeight = request.height / rows;
    for (let gridRow = 0; gridRow < rows; gridRow += 1) {
      let runStart = -1;
      for (let column = 0; column <= columns; column += 1) {
        const inside = column < columns && allowed[at(column, gridRow)] && isInside(values[at(column, gridRow)]!);
        if (inside && runStart < 0) runStart = column;
        if ((!inside || column === columns) && runStart >= 0) {
          rectangles.push(runStart * cellWidth, gridRow * cellHeight, (column - runStart) * cellWidth + 0.7, cellHeight + 0.7);
          runStart = -1;
        }
      }
    }
  }

  const interpolate = (a: { x: number; y: number }, b: { x: number; y: number }, aValue: number, bValue: number) => {
    const denominator = aValue - bValue;
    const amount = Math.abs(denominator) < 1e-12 ? 0.5 : Math.max(0, Math.min(1, aValue / denominator));
    return { x: a.x + (b.x - a.x) * amount, y: a.y + (b.y - a.y) * amount };
  };

  for (let gridRow = 0; gridRow < rows; gridRow += 1) {
    for (let column = 0; column < columns; column += 1) {
      const indexes = [at(column, gridRow), at(column + 1, gridRow), at(column + 1, gridRow + 1), at(column, gridRow + 1)];
      if (indexes.some((index) => !allowed[index] || !finite(values[index]!))) continue;
      const corners = [
        fromGrid(column, gridRow, columns, rows, request.viewport),
        fromGrid(column + 1, gridRow, columns, rows, request.viewport),
        fromGrid(column + 1, gridRow + 1, columns, rows, request.viewport),
        fromGrid(column, gridRow + 1, columns, rows, request.viewport),
      ];
      const crossings: { x: number; y: number }[] = [];
      const edges = [[0, 1], [1, 2], [2, 3], [3, 0]] as const;
      for (const [a, b] of edges) {
        const aValue = values[indexes[a]]!;
        const bValue = values[indexes[b]]!;
        if ((aValue <= 0 && bValue > 0) || (aValue > 0 && bValue <= 0)) crossings.push(interpolate(corners[a]!, corners[b]!, aValue, bValue));
      }
      if (crossings.length < 2) continue;
      for (let index = 0; index + 1 < crossings.length; index += 2) {
        const start = toScreen(crossings[index]!.x, crossings[index]!.y, request.width, request.height, request.viewport);
        const end = toScreen(crossings[index + 1]!.x, crossings[index + 1]!.y, request.width, request.height, request.viewport);
        paths.push({ rowId: row.id, color: row.color, points: [start.x, start.y, end.x, end.y] });
      }
    }
  }
  return { paths, fill: rectangles.length ? { rowId: row.id, color: row.color, rectangles } : null };
}

workerScope.onmessage = (event: MessageEvent<PlotRequest>) => {
  const request = event.data;
  const paths: PlotPath[] = [];
  const fills: PlotFill[] = [];
  const points: PlotPoint[] = [];
  const errors: Record<string, string> = {};
  const curves: Parameters<typeof landmarks>[0] = [];

  for (const row of request.rows.slice(0, 12)) {
    if (!row.visible) continue;
    for (const point of row.data ?? []) {
      points.push({ ...point, rowId: row.id, rowIds: [row.id], color: row.color, kind: "point" });
    }
    if (!row.expression.trim()) continue;
    const parsed = parseGraphExpression(row.expression);
    if (parsed.kind === "error") { errors[row.id] = parsed.error.message; continue; }
    if (parsed.kind === "explicit" || parsed.kind === "vertical" || parsed.kind === "implicit") {
      const segments: number[][] = [];
      curves.push({ id: row.id, color: row.color, parsed, segments });
      if (parsed.kind === "implicit") {
        const result = contourAndFill(row, parsed, request);
        for (const path of result.paths) segments.push(path.points);
        paths.push(...stitch(result.paths, parsed.operator === ">" || parsed.operator === "<"));
        if (result.fill) fills.push(result.fill);
        continue;
      }
    }
    if (parsed.kind === "explicit") {
      paths.push(...graphExplicit(row, parsed, request));
    } else if (parsed.kind === "vertical") {
      const value = evaluateExpression(parsed.ast, { x: 0, y: 0, constants: request.constants, degrees: request.degrees, functions: request.functions });
      if (finite(value)) {
        const samples = 420;
        let current: number[] = [];
        const flush = () => { if (current.length >= 4) paths.push({ rowId: row.id, color: row.color, points: current }); current = []; };
        for (let index = 0; index <= samples; index += 1) {
          const y = request.viewport.yMin + (index / samples) * (request.viewport.yMax - request.viewport.yMin);
          if (!evaluateRestrictions(parsed.restrictions, { x: value, y, constants: request.constants, degrees: request.degrees, functions: request.functions })) { flush(); continue; }
          const screen = toScreen(value, y, request.width, request.height, request.viewport);
          current.push(screen.x, screen.y);
        }
        flush();
      }
    } else if (parsed.kind === "point") {
      const env = { x: 0, y: 0, constants: request.constants, degrees: request.degrees, functions: request.functions };
      const x = evaluateExpression(parsed.x, env);
      const y = evaluateExpression(parsed.y, env);
      if (finite(x) && finite(y) && evaluateRestrictions(parsed.restrictions, { x, y, constants: request.constants, degrees: request.degrees, functions: request.functions })) {
        points.push({ rowId: row.id, rowIds: [row.id], color: row.color, x, y, kind: "point", label: `(${format(x)}, ${format(y)})` });
      }
    }
  }
  const { constants, functions, degrees, viewport, width, height } = request;
  points.push(...landmarks(curves, { constants, functions, degrees }, viewport, width, height).slice(0, 160));
  workerScope.postMessage({ requestId: request.requestId, paths, fills, points, errors } satisfies PlotResponse);
};

function format(value: number) {
  if (Math.abs(value) < 1e-9) return "0";
  return Number(value.toPrecision(5)).toString();
}

export {};
