import type { CoordinateGrid } from "@/data/sat-textbook";
import styles from "./textbook.module.css";

const ink = "#154d40";
const blue = "#2159a0";
const rust = "#ae451c";
const tick = (n: number) => String(n).replace("-", "−");

export function Grid({ points, scale, guide = false }: CoordinateGrid & { guide?: boolean }) {
  const { xStep = 1, yStep = 1 } = scale ?? {};
  const bottom = scale ? (scale.yStart ?? 0) : -3;
  const left = scale ? 0 : -4;
  const columns = scale ? 6 : 8;
  const rows = scale ? 4 : 6;
  const size = scale ? 49 : 38;
  const x = (value: number) => 48 + size * (value-left) / xStep;
  const y = (value: number) => 32 + size * (rows - (value-bottom) / yStep);
  const xTicks = Array.from({length:columns+1}, (_,i) => left+i*xStep);
  const yTicks = Array.from({length:rows+1}, (_,i) => bottom+i*yStep);
  const right = x(xTicks[columns]);
  const base = y(scale ? bottom : 0);
  const [a,b] = points;
  const ax = x(a[0]), ay = y(a[1]);
  const bx = b ? x(b[0]) : ax, by = b ? y(b[1]) : ay;
  const label = b ? "Segment joining " + points.map(p => "(" + p.join(", ") + ")").join(" and ")
    : "Point at (" + a.join(", ") + ")";
  const description = "Horizontal labels " + xTicks.join(", ") + ". Vertical labels from bottom " + yTicks.join(", ") + ". " + label + ".";
  return <svg className={styles.practiceGrid} viewBox={`0 0 ${right+38} ${y(bottom)+42}`}
    role="img" aria-label={description}>
    <rect x="48" y="32" width={columns*size} height={rows*size} fill="#fffef9" />
    {xTicks.map(v => <path key={v} d={`M${x(v)} 32V${y(bottom)}`} stroke="#b2cdc4" />)}
    {yTicks.map(v => <path key={v} d={`M48 ${y(v)}H${right}`} stroke="#b2cdc4" />)}
    <path d={`M40 ${base}H${right+12} M${x(0)} ${y(bottom)+6}V19`} fill="none" stroke={ink} strokeWidth="2.5" />
    <path d={`M${right+14} ${base}l-11 -6v12Z M${x(0)} 14l-6 11h12Z`} fill={ink} />
    <text x={right+24} y={base+6}>x</text>
    <text x={x(0)+17} y="19">y</text>
    {guide && !b && <path d={`M${ax} ${base}V${ay}H${x(0)}`} fill="none" stroke={rust} strokeDasharray="6 4" strokeWidth="3" />}
    {guide && b && <path d={`M${ax} ${ay}H${bx}V${by}`} stroke={rust} fill="none" strokeWidth="3" strokeDasharray="7 4" />}
    {b && <path d={`M${ax} ${ay}L${bx} ${by}`} stroke={blue} strokeWidth="4" />}
    <g fontSize={scale ? 18 : 17} stroke="#fffef9" strokeWidth="4" paintOrder="stroke" strokeLinejoin="round">
      {xTicks.map(v => <text key={v} x={x(v)+(v===0 && !scale ? -13 : 0)} y={base+22}>{tick(v)}</text>)}
      {yTicks.map(v => v===0 ? null :
        <text key={v} x={x(0)-(scale ? 24 : 16)} y={y(v)+6}>{tick(v)}</text>)}
    </g>
    {points.map(([u,v],i) => <circle key={i} cx={x(u)} cy={y(v)} r="8" stroke="#fffef9" strokeWidth="2.5" fill={b ? blue : rust} />)}
  </svg>;
}

function PlotPoints({ index }: { index: number }) {
  const options: [number,number][] = [[-3,2],[2,-3],[0,2]];
  return <Grid points={[options[index]]} guide />;
}

function SlopeSteps({ index }: { index: number }) {
  const lines: CoordinateGrid[] = [
    { points: [[-2,-1],[2,1]] },
    { points: [[-2,2],[2,-2]] },
    { points: [[2,-2],[2,2]] },
  ];
  return <Grid {...lines[index]} guide />;
}

function AxisScales({ index }: { index: number }) {
  const scales: CoordinateGrid[] = [
    { scale: { xStep: 1, yStep: 1 }, points: [[3,2]] },
    { scale: { xStep: 2, yStep: 5 }, points: [[6,10]] },
    { scale: { xStep: 2, yStep: 5, yStart: 40 }, points: [[6,50]] },
  ];
  return <Grid {...scales[index]} guide />;
}

export const gridDiagrams = {
  plotPoints: {
    labels: ["(−3, 2)", "(2, −3)", "(0, 2)"],
    captions: [
      "Start at the origin. Move 3 units left and 2 up. The point (−3, 2) lies in quadrant II.",
      "Swap the coordinates. Move 2 right and 3 down to reach (2, −3) in quadrant IV.",
      "Zero horizontal movement keeps you on the y-axis. Move 2 up to reach (0, 2).",
    ],
    Drawing: PlotPoints,
  },
  riseAndRunGrid: {
    labels: ["Rising", "Falling", "Vertical"],
    captions: [
      "From (−2, −1) to (2, 1), move 4 right and 2 up. The slope is 2/4, or 1/2.",
      "From (−2, 2) to (2, −2), move 4 right and 4 down. The slope is −4/4, or −1.",
      "Both endpoints have x = 2. The run is zero, so the slope of this vertical line is undefined.",
    ],
    Drawing: SlopeSteps,
  },
  axisScales: {
    labels: ["Ones", "2 and 5", "Start at 40"],
    captions: [
      "The dot is three gaps right and two gaps up. Each gap is worth one unit, so the point is (3, 2).",
      "The dot stays put. Count by twos across and fives up to read (6, 10).",
      "The vertical scale starts at 40. Two gaps add 10 to that starting value. The point is now (6, 50).",
    ],
    Drawing: AxisScales,
  },
};
