export type Pair = [string, string];
export type DataPoint = { x: number; y: number };
export const MODELS = ["None", "Linear", "Quadratic", "Exponential", "Logarithmic", "Power"] as const;
export type Model = typeof MODELS[number];

export function tablePoints(cells: Pair[]) {
  return cells.flatMap(([x, y]) => x.trim() && y.trim() && Number.isFinite(+x) && Number.isFinite(+y) ? [{ x: +x, y: +y }] : []);
}

export function fitRegression(data: DataPoint[], model: Model): { expression: string; r2?: number; r?: number; error?: string; parameters?: Record<string, number> } {
  const fail = (error: string) => ({ expression: "", error });
  if (model === "None") return { expression: "" };
  const quadratic = model === "Quadratic";
  const logX = model === "Logarithmic" || model === "Power";
  const logY = model === "Exponential" || model === "Power";
  if (data.length < (quadratic ? 3 : 2)) return fail(`Enter at least ${quadratic ? 3 : 2} points.`);
  if (logX && data.some(p => p.x <= 0)) return fail("Use positive x values for this model.");
  if (logY && data.some(p => p.y <= 0)) return fail("Use positive y values for this model.");
  const xs = data.map(p => logX ? Math.log(p.x) : p.x);
  const ys = data.map(p => logY ? Math.log(p.y) : p.y);
  const mean = (values: number[]) => values.reduce((a, b) => a+b, 0) / values.length;
  const dot = (a: number[], b: number[]) => a.reduce((sum, v, i) => sum + v*b[i], 0);
  const mx = mean(xs), my = mean(ys);
  const u = xs.map(x => x - mx), v = ys.map(y => y - my);
  const xx = dot(u, u);
  if (new Set(xs).size < (quadratic ? 3 : 2) || xx === 0) return fail("Use more distinct x values.");
  // Orthogonalize the quadratic term against the intercept and slope.
  const square = u.map(x => x*x - xx/u.length);
  const shift = dot(square, u) / xx;
  const q = square.map((value, i) => value - shift*u[i]);
  const a = quadratic ? dot(q, v) / dot(q, q) : 0;
  const m = dot(u, v) / xx - a * shift;
  const b = m - 2*a*mx;
  const c = my - m*mx + a*(mx*mx - xx/u.length);
  const residuals = u.map((x, i) => v[i] - m*x - a*square[i]);
  const total = dot(v, v);
  const r2 = total === 0 ? undefined : 1 - dot(residuals, residuals)/total;
  const num = (n: number) => String(Number(n.toPrecision(12))).replace("e", "E");
  const term = (n: number) => n < 0 ? num(n) : "+" + num(n);
  let rhs = num(b) + "x" + term(c);
  if (quadratic) rhs = num(a) + "x^2" + term(b) + "x" + term(c);
  if (model === "Logarithmic") rhs = num(b) + "ln(x)" + term(c);
  if (model === "Exponential") rhs = num(Math.exp(c)) + "(" + num(Math.exp(b)) + ")^x";
  if (model === "Power") rhs = num(Math.exp(c)) + "x^(" + num(b) + "){x>0}";
  if (/NaN|Infinity/.test(rhs)) return fail("Values are outside the supported range.");
  const parameters: Record<string, number> = model === "Linear" ? { m: b, b: c }
    : quadratic ? { a, b, c }
    : model === "Logarithmic" ? { a: c, b }
    : { a: Math.exp(c), b: model === "Power" ? b : Math.exp(b) };
  const r = model === "Linear" && total ? dot(u,v) / Math.sqrt(xx*total) : undefined;
  return { expression: "y=" + rhs, r2, r, parameters };
}

const templates: Record<string, Model> = {
  "mx+b": "Linear", "ax^2+bx+c": "Quadratic", "ab^x": "Exponential", "a(b)^x": "Exponential",
  "a+bln(x)": "Logarithmic", "ax^b": "Power",
};

export function regressionTemplate(text: string) {
  const normalized = text.toLowerCase().replace(/[\s_*·×]/g, "").replace(/²/g, "^2");
  const match = /^y(\d+)~(.+)$/.exec(normalized);
  if (!match) return null;
  const model = match[2].replace(/x(\d+)/g, (token, index) => index === match[1] ? "x" : token);
  if (!Object.hasOwn(templates, model) || model === match[2]) return null;
  return { index: Number(match[1]) - 1, model: templates[model] };
}
