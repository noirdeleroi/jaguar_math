import { evaluateExpression, evaluateRestrictions, type GraphEnv, type GraphViewport, type ParsedGraphExpression } from "./engine.ts";

type Point = { x: number; y: number };
type Curve = {
  id: string;
  color: string;
  parsed: Extract<ParsedGraphExpression, { kind: "explicit" | "vertical" | "implicit" }>;
  segments: number[][];
};
export type Landmark = Point & {
  rowId: string;
  rowIds: string[];
  color: string;
  kind: "root" | "intercept" | "intersection" | "minimum" | "maximum";
};

// Refine sign changes and local extrema separately so a tangent touch isn't lost.
// Verify the residual after refinement to reject jumps across poles.
export function scan(fn: (t: number) => number, min: number, max: number, count: number, extrema = false) {
  const hits: { t: number; kind: "zero" | "minimum" | "maximum" }[] = [];
  const step = (max - min) / count;
  let a = NaN, b = fn(min);
  const zero = (t: number) => {
    if (Math.abs(fn(t)) < 1e-8 && !hits.some(hit => Math.abs(hit.t - t) < step / 10000)) hits.push({ t, kind: "zero" });
  };
  for (let i = 1; i <= count && hits.length < 64; i++) {
    const right = min + step * i;
    const c = fn(right);
    if (Number.isFinite(b) && Number.isFinite(c)) {
      if (b === 0 && c !== 0 && a !== 0) zero(right - step);
      if (i === count && b !== 0 && c === 0) zero(right);
      if (b * c < 0) {
        let lo = right - step, hi = right;
        for (let j = 0; j < 46; j++) {
          const mid = (lo + hi) / 2;
          if (fn(mid) * b > 0) lo = mid;
          else hi = mid;
        }
        zero((lo + hi) / 2);
      }
      if (Number.isFinite(a) && ((a > b && b <= c) || (a < b && b >= c))) {
        const sign = a > b ? 1 : -1;
        let lo = right - 2 * step, hi = right;
        for (let j = 0; j < 55; j++) {
          const l = (2 * lo + hi) / 3, r = (lo + 2 * hi) / 3;
          if (sign * fn(l) < sign * fn(r)) hi = r;
          else lo = l;
        }
        const t = (lo + hi) / 2;
        if (Math.abs(fn(t)) < 1e-9) zero(t);
        else if (extrema && Math.abs(fn(t - step / 100) - fn(t + step / 100)) < Math.abs(a - b) + Math.abs(c - b)) {
          hits.push({ t, kind: sign > 0 ? "minimum" : "maximum" });
        }
      }
    }
    a = b;
    b = c;
  }
  return hits;
}

export function landmarks(curves: Curve[], env: Omit<GraphEnv, "x" | "y">, viewport: GraphViewport, width: number, height: number) {
  const { xMin, xMax, yMin, yMax } = viewport;
  const dx = (xMax - xMin) / width, dy = (yMax - yMin) / height;
  const output: Landmark[] = [];
  const functions = curves.map(({ parsed, ...row }) => {
    const residual = (x: number, y: number) => {
      const at = { ...env, x, y };
      if (!evaluateRestrictions(parsed.restrictions, at)) return NaN;
      if (parsed.kind === "implicit") return evaluateExpression(parsed.left, at) - evaluateExpression(parsed.right, at);
      return (parsed.kind === "explicit" ? y : x) - evaluateExpression(parsed.ast, at);
    };
    const at = (t: number) => {
      if (parsed.kind === "implicit") return { x: NaN, y: NaN };
      const v = evaluateExpression(parsed.ast, { ...env, x: t, y: t });
      const point = parsed.kind === "vertical" ? { x: v, y: t } : { x: t, y: v };
      return evaluateRestrictions(parsed.restrictions, { ...env, ...point }) ? point : { x: NaN, y: NaN };
    };
    return { ...row, residual, at, kind: parsed.kind };
  });
  const add = (p: Point, kind: Landmark["kind"], row: typeof functions[number], other?: typeof row) => {
    if (!(p.x >= xMin && p.x <= xMax && p.y >= yMin && p.y <= yMax)) return;
    const rowIds = other ? [row.id, other.id] : [row.id];
    const found = output.find(q => Math.abs(q.x - p.x) < dx / 10 && Math.abs(q.y - p.y) < dy / 10 && q.rowIds.some(id => rowIds.includes(id)));
    if (found) {
      found.rowIds = [...new Set([...found.rowIds, ...rowIds])];
      if (other) { found.kind = kind; found.color = "#273347"; }
    } else output.push({ ...p, rowId: row.id, rowIds, kind, color: other ? "#273347" : row.color });
  };
  const samples = Math.max(240, Math.min(800, width));
  for (const [i, row] of functions.entries()) {
    if (yMin <= 0 && yMax >= 0) {
      for (const { t } of scan(x => row.residual(x, 0), xMin, xMax, samples)) add({ x: t, y: 0 }, "root", row);
    }
    if (xMin <= 0 && xMax >= 0) {
      for (const { t } of scan(y => row.residual(0, y), yMin, yMax, samples)) add({ x: 0, y: t }, "intercept", row);
    }
    if (row.kind === "explicit") {
      for (const { t, kind } of scan(x => row.at(x).y, xMin, xMax, samples, true)) {
        if (kind !== "zero") add(row.at(t), kind, row);
      }
    }
    for (const other of functions.slice(i + 1)) {
      const [a, b] = row.kind === "implicit" ? [other, row] : [row, other];
      if (a.kind !== "implicit") {
        const diff = (t: number) => {
          const p = a.at(t);
          return b.residual(p.x, p.y);
        };
        const vertical = a.kind === "vertical";
        for (const { t } of scan(diff, vertical ? yMin : xMin, vertical ? yMax : xMax, samples)) {
          add(a.at(t), "intersection", a, b);
        }
      } else {
        // Seed a two-variable Newton solve from contour segments crossing the other relation.
        for (const [u, v, s, t] of a.segments) {
          let x = xMin + u * dx, y = yMax - v * dy;
          const f = b.residual(x, y), g = b.residual(xMin + s * dx, yMax - t * dy);
          if (!(f * g <= 0) || (f === 0 && g === 0)) continue;
          for (let j = 0; j < 10; j++) {
            const l = a.residual(x, y), r = b.residual(x, y);
            const h = dx * 0.001, k = dy * 0.001;
            const lx = (a.residual(x+h, y)-l)/h, ly = (a.residual(x, y+k)-l)/k;
            const rx = (b.residual(x+h, y)-r)/h, ry = (b.residual(x, y+k)-r)/k;
            const det = lx*ry - ly*rx;
            if (!Number.isFinite(det) || Math.abs(det) < 1e-14) break;
            if (Math.max(Math.abs(l), Math.abs(r)) < 1e-10) { add({ x, y }, "intersection", a, b); break; }
            x -= (l*ry - r*ly)/det;
            y -= (r*lx - l*rx)/det;
          }
        }
      }
    }
  }
  return output;
}
