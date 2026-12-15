import { useState } from "react";
import styles from "./textbook.module.css";

const green = "#126549", rust = "#a13e15", blue = "#29569e";
const x = (v: number) => 200 + 39*v;
const y = (v: number) => 178 - 39*v;
const ticks = [-3, -2, -1, 0, 1, 2, 3];

function Plane() {
  return <>
    <rect x="44" y="61" width="312" height="234" fill="#fffef9" />
    {[...ticks, -4, 4].map(t => <g key={t}>
      <path d={`M${x(t)} 61V295`} stroke={t ? "#d3dfd9" : "#5c7771"} strokeWidth={t ? 1 : 2} />
      <text x={x(t)} y="318" fontSize="17">{t}</text>
    </g>)}
    {ticks.map(t => <g key={t}>
      <path d={`M44 ${y(t)}H356`} stroke={t ? "#d3dfd9" : "#5c7771"} strokeWidth={t ? 1 : 2} />
      <text x="24" y={y(t)+6} fontSize="17">{t}</text>
    </g>)}
    <text x="374" y="183">x</text><text x="200" y="50">y</text>
  </>;
}

function Point({ input, output }: { input: number; output: number }) {
  return <circle cx={x(input)} cy={y(output)} r="7.5" fill="#ffd079" stroke="#133e33" strokeWidth="3" />;
}

export const reciprocalShift = {
  labels: ["Start", "Right 2", "Up 1"],
  captions: [
    "The curve approaches x = 0 and y = 0. The gold point is (1, 1).",
    "The vertical guide moves to x = 2. The horizontal guide stays at y = 0. The point is now (3, 1).",
    "Keep the right shift and lift the graph. The guides are x = 2 and y = 1. The point is now (3, 2).",
  ],
  Drawing: Reciprocal,
};

function Reciprocal({ index }: { index: number }) {
  const h = index ? 2 : 0;
  const k = index === 2 ? 1 : 0;
  // Each branch ends at the edge of the plot. Never draw across the missing input.
  function branch(left: boolean) {
    const start = left ? -4 : h + 1/(3-k);
    const end = left ? h - 1/(3+k) : 4;
    return Array.from({ length: 121 }, (_, i) => {
      const t = start + (end-start)*i/120;
      return `${x(t)},${y(k + 1/(t-h))}`;
    }).join(" ");
  }
  return <svg viewBox="0 0 400 367" aria-hidden="true">
    <text x="200" y="23" fontSize="21">{["y = 1/x", "y = 1/(x − 2)", "y = 1/(x − 2) + 1"][index]}</text>
    <Plane />
    <path d={`M${x(h)} 61V295 M44 ${y(k)}H356`} stroke={rust} strokeWidth="3" strokeDasharray="8 6" />
    <g fill="none" stroke={green} strokeWidth="4">
      <polyline points={branch(true)} /><polyline points={branch(false)} />
    </g>
    <Point input={h+1} output={k+1} />
    <text x="200" y="354" fill={rust}>Guides at x = {h} and y = {k}</text>
  </svg>;
}

type Shape = "parabola" | "circle" | "absolute";
const formulas = { parabola: "y = (x − 1)² − 1", circle: "x² + y² = 4", absolute: "y = |x|" };

function inputs(shape: Shape, height: number) {
  const center = shape === "parabola" ? 1 : 0;
  const offset = shape === "parabola" ? Math.sqrt(height+1)
    : shape === "circle" ? Math.sqrt(4-height*height) : height;
  if (!Number.isFinite(offset) || offset < 0) return [];
  return offset === 0 ? [center] : [center-offset, center+offset];
}

function describe(value: number) {
  return Number.isInteger(value) ? String(value) : "≈ " + value.toFixed(2);
}

export function HorizontalSlice({ systems }: { systems: boolean }) {
  const [height, setHeight] = useState(systems ? 2 : 3);
  const [useV, setUseV] = useState(false);
  const shape = !systems ? "parabola" : useV ? "absolute" : "circle";
  const matches = inputs(shape, height);
  const summary = matches.length ? "Inputs" + (matches.length === 1 ? " (one)" : " (two)") + "  " +
    matches.map(describe).join(" and ") : "No real inputs";
  const presets = [-2, -1, 3];
  return <figure className={styles.diagram}>
    <div className={styles.switcher}>
      {systems ? ["Circle", "V shape"].map((label,i) =>
        <button key={label} type="button" aria-pressed={useV === (i===1)}
          onClick={() => setUseV(i===1)}>{label}</button>) :
        ["Below", "Vertex", "Above"].map((label,i) =>
          <button key={label} type="button" aria-pressed={height === presets[i]}
            onClick={() => setHeight(presets[i])}>{label}</button>)}
    </div>
    <svg viewBox="0 0 400 368" aria-hidden="true">
      <text x="130" y="24" fill={green} fontSize="21">{formulas[shape]}</text>
      <text x="311" y="24" fill={rust} fontSize="21">y = {height}</text>
      <Plane />
      <g fill="none" stroke={green} strokeWidth="4.5">
        {shape === "circle" && <circle cx={x(0)} cy={y(0)} r="78" />}
        {shape === "absolute" && <path d={`M${x(-3)} 61L200 178L${x(3)} 61`} />}
        {shape === "parabola" && <path d={`M${x(-1)} 61Q${x(1)} ${y(-5)} ${x(3)} 61`} />}
      </g>
      <path d={`M44 ${y(height)}H356`} stroke={rust} strokeWidth="3" strokeDasharray="10 5" />
      {matches.map(t => <g key={t}>
        <path d={`M${x(t)} ${y(height)}V295`} stroke={blue} strokeWidth="2" strokeDasharray="4 5" />
        <Point input={t} output={height} />
      </g>)}
      <text x="200" y="354" fill={blue}>{summary}</text>
    </svg>
    <label className={styles.slope}>
      y = {height}
      <input type="range" aria-label="Height of the horizontal line" min={systems ? -3 : -2} max="3" step="1"
        value={height} onChange={event => setHeight(event.target.valueAsNumber)} />
    </label>
    <figcaption aria-live="polite">
      At height {height}, {formulas[shape]} {matches.length === 0 ? "does not meet the line."
        : matches.length === 1 ? "meets the line once." : "meets the line twice."}
      {matches.length > 0 && " " + (matches.length === 1 ? "The input is " : "The inputs are ") + matches.map(describe).join(" and ") + "."}
    </figcaption>
  </figure>;
}
