import { useState } from "react";
import styles from "./textbook.module.css";

const green = "#176451", blue = "#265aa3", rust = "#9b431b";
const panels = {
  solveIntersection: ["Left side", "Both sides", "Solution"],
  graphSystem: ["First line", "Second line", "Both"],
  readVertex: ["Roots", "Vertex", "After launch"],
  varyConstant: ["Start", "Through P", "Above P"],
  fitModel: ["Data", "Line", "Exponential"],
  compareDomains: ["Fraction", "Simplified", "Compare"],
};
export type CalculatorPlot = keyof typeof panels;

export function isCalculatorPlot(kind: string): kind is CalculatorPlot {
  return Object.hasOwn(panels, kind);
}

function chart(kind: CalculatorPlot, index: number) {
  const fitting = kind === "fitModel";
  const roots = kind === "readVertex";
  const left = fitting ? 0 : roots ? -3 : -2;
  const right = fitting ? 3.5 : roots ? 5 : 6;
  const min = fitting ? 0 : -2;
  const max = fitting ? 28 : roots ? 6 : 8;
  const x = (t: number) => 46 + 316*(t-left)/(right-left);
  const y = (t: number) => 308 - 254*(t-min)/(max-min);
  const xticks = fitting ? [0,1,2,3] : Array.from({ length: 9 }, (_,i) => left+i);
  const yticks = fitting ? [0,6,12,18,24] : roots ? [-2,0,2,4,6] : [-2,0,2,4,6,8];
  const grid = <>
    <rect x="46" y="54" width="316" height="254" fill="#fffef9" />
    {xticks.map(t => <g key={t}>
      <path d={`M${x(t)} 54V308`} stroke={t ? "#d5e2da" : "#5a766b"} strokeWidth={t ? 1 : 2}/>
      <text x={x(t)} y="332" fontSize="17">{t}</text>
    </g>)}
    {yticks.map(t => <g key={t}>
      <path d={`M46 ${y(t)}H362`} stroke={t ? "#d5e2da" : "#5a766b"} strokeWidth={t ? 1 : 2}/>
      <text x="24" y={y(t)+6} fontSize="17">{t}</text>
    </g>)}
    <text x="381" y={y(0)+5}>x</text>
    <text x={x(0)} y="46">y</text>
  </>;
  function dot(input: number, output: number, hollow = false) {
    return <circle key={input} cx={x(input)} cy={y(output)} r={hollow ? 9 : 7}
      stroke={hollow ? rust : "#133e33"} fill={hollow ? "#fffef9" : "#ffcc6b"} strokeWidth="3" />;
  }
  function curve(fn: (t: number) => number, color = green, start = left, end = right, dashed = false) {
    const points = Array.from({ length: 161 }, (_,i) => start+(end-start)*i/160)
      .filter(t => fn(t) >= min && fn(t) <= max)
      .map(t => [x(t),y(fn(t))].join(",")).join(" ");
    return <polyline points={points} fill="none" stroke={color} strokeWidth="4"
      strokeDasharray={dashed ? "8 6" : undefined} />;
  }

  switch (kind) {
    case "solveIntersection":
      return { grid, title: index ? "y = 2x + 1     and     y = 7" : "y = 2x + 1",
        drawing: <>
          {curve(t => 2*t+1)}
          {index > 0 && curve(() => 7, blue)}
          {index === 2 && <>
            <path d={`M${x(3)} ${y(7)}V${y(0)}`} stroke={rust} strokeDasharray="6 4" strokeWidth="3" />
            {dot(3,7)}
          </>}
        </>,
        result: ["Start with the variable side", "Look for the crossing", "(3, 7) gives x = 3"][index],
        caption: [
          "The green line gives the left side of the equation at each input.",
          "The blue line fixes the output at 7. Both sides agree where the lines cross.",
          "Trace down to read the input 3. The shared height is 7. Check that twice 3 plus 1 equals 7.",
        ][index] };
    case "graphSystem":
      return { grid, title: ["y = 2x + 1", "y = 7 − x", "y = 2x + 1     and     y = 7 − x"][index],
        drawing: <>
          {index !== 1 && curve(t => 2*t+1)}
          {index !== 0 && curve(t => 7-t, blue)}
          {index === 2 && dot(2,5)}
        </>,
        result: ["Rise 2 for every step right", "Fall 1 for every step right", "x = 2,   y = 5,   x + y = 7"][index],
        caption: [
          "The first line passes through (0, 1) and (2, 5). Each point on it satisfies the first equation.",
          "The second line passes through (0, 7) and (2, 5). Which point did both lines visit?",
          "The common point is (2, 5). The first coordinate is x. The second is y.",
        ][index] };
    case "readVertex":
      return { grid, title: "y = 4 − (x − 1)²",
        drawing: <>
          {curve(t => 4-(t-1)**2, green, index === 2 ? 0 : left, index === 2 ? 3 : right)}
          {index === 0 && dot(-1,0)}
          {index !== 1 && dot(3,0)}
          {index !== 0 && dot(1,4)}
        </>,
        result: ["Roots at −1 and 3", "Peak at (1, 4)", "0 ≤ x ≤ 3 seconds"][index],
        caption: [
          "The curve crosses the horizontal axis at (−1, 0) and (3, 0). These are the two zeros of the rule.",
          "The highest point is (1, 4). The ball reaches 4 meters at 1 second.",
          "Keep the flight from the start of the clock until landing. The earlier root at −1 is outside this time interval.",
        ][index] };
    case "varyConstant": {
      const a = index;
      return { grid, title: "y = x² " + (a < 0 ? "− " : "+ ") + Math.abs(a),
        drawing: <>
          {curve(t => t*t+a)}
          <path d={`M${x(2)} ${y(0)}V${y(7)}`} stroke={rust} strokeDasharray="5 5" strokeWidth="2" />
          {dot(2,7)}
          <text x={x(2)-50} y={y(7)+6} fill={rust}>P (2, 7)</text>
        </>,
        result: "At x = 2,   y = " + (4+a),
        caption: a === 3 ? "The curve passes through P. Squaring 2 gives 4, then adding 3 gives 7."
          : `With a = ${a}, the curve lies ${Math.abs(3-a)} ${Math.abs(3-a) === 1 ? "unit" : "units"} ${a < 3 ? "below" : "above"} the target at x = 2.` };
    }
    case "fitModel":
      return { grid, title: ["Measured amounts", "y = 6.9x + 0.9", "y = 3 · 2ˣ"][index],
        drawing: <>
          {index === 1 && curve(t => 6.9*t+0.9, blue)}
          {index === 2 && curve(t => 3*2**t)}
          {[3,6,12,24].map((value,i) => dot(i,value))}
        </>,
        result: ["Time in hours", "At 2 hours, the line gives 14.7", "At 2 hours, the curve gives 12"][index],
        caption: [
          "From hour 0 to hour 3 the amounts are 3, 6, 12 and 24. Compare the ratios between successive amounts.",
          "The fitted line misses all four dots. At hour 2 it predicts 2.7 more than the observed amount.",
          "The exponential passes through every point. The initial amount is 3 and it doubles each hour.",
        ][index] };
    case "compareDomains":
      return { grid, title: ["f(x) = (x² − 4) / (x − 2)", "g(x) = x + 2", "Same line, different domains"][index],
        drawing: <>
          {index !== 1 && curve(t => t+2)}
          {index !== 0 && curve(t => t+2, blue, left, right, index === 2)}
          {index !== 1 && dot(2,4,true)}
          {index === 1 && dot(2,4)}
          {index === 2 && <circle cx={x(2)} cy={y(4)} r="4" fill={blue}/>}
        </>,
        result: ["f(2) is undefined", "g(2) = 4", "Only g includes (2, 4)"][index],
        caption: [
          "The open circle marks the excluded input at 2. You may need to test the input to notice this on a calculator.",
          "The simplified rule accepts 2. Its graph includes the point (2, 4).",
          "The dashed line covers the green one. Only the blue rule supplies the dot inside the open circle.",
        ][index] };
  }
}

export function CalculatorDiagram({ kind }: { kind: CalculatorPlot }) {
  const [index, setIndex] = useState(0);
  const slider = kind === "varyConstant";
  const presets = [0,3,4];
  const view = chart(kind, index);
  return <figure className={styles.diagram}>
    <div className={styles.switcher}>
      {panels[kind].map((label,i) => <button key={label} type="button"
        aria-pressed={index === (slider ? presets[i] : i)}
        onClick={() => setIndex(slider ? presets[i] : i)}>{label}</button>)}
    </div>
    <svg viewBox="0 0 400 382" aria-hidden="true">
      <text x="200" y="21" fill={green}>{view.title}</text>
      {view.grid}
      {view.drawing}
      <text x="200" y="368" fill={rust}>{view.result}</text>
    </svg>
    {slider && <label className={styles.slope}>a = {index}
      <input type="range" min="-2" max="4" step="1" value={index} aria-label="Value of a"
        onChange={event => setIndex(event.target.valueAsNumber)} />
    </label>}
    <figcaption aria-live="polite">{view.caption}</figcaption>
  </figure>;
}
