import { useId } from "react";

type View = { index: number };

export const parabolaDiagrams = {
  secantRate: {
    labels: ["0 to 1", "1 to 2"],
    captions: [
      "From (0, 0) to (1, 1) the gold segment rises 1 unit over a run of 1. Its slope is 1.",
      "From (1, 1) to (2, 4) the run is still 1. The rise is now 3, so this segment is steeper.",
    ],
    Drawing: Secant,
  },
  mirrorPoints: {
    labels: ["1 step away", "2 steps away"],
    captions: [
      "At equal distances from the axis x = 0, the inputs −1 and 1 both give zero.",
      "Move out one more step on each side. The points (−2, 3) and (2, 3) still have equal height.",
    ],
    Drawing: Mirror,
  },
  formFeatures: {
    labels: ["Standard", "Factors", "Vertex"],
    captions: [
      "The constant term 3 gives the vertical intercept (0, 3).",
      "The two factors vanish at 1 and 3. The marked points are the horizontal intercepts.",
      "The square is zero at input 2. This gives the lowest point (2, −1).",
    ],
    Drawing: Forms,
  },
  discriminant: {
    labels: ["c = −1", "c = 0", "c = 1"],
    captions: [
      "The curve crosses the axis twice. The discriminant is positive and the roots are −1 and 1.",
      "The vertex touches the axis at (0, 0). The zero discriminant means one repeated root.",
      "The whole curve lies above the axis. The discriminant is negative, so there are no real roots.",
    ],
    Drawing: Discriminant,
  },
  rootScale: {
    labels: ["a = 1", "a = 2"],
    captions: [
      "The zeros are 1 and 3. Halfway between them the curve reaches (2, −1).",
      "Doubling the multiplier lowers the vertex to (2, −2). Both zeros remain fixed.",
    ],
    Drawing: Scale,
  },
  lineContacts: {
    labels: ["y = 2x", "2x − 1", "2x − 2"],
    captions: [
      "The line crosses the parabola at (0, 0) and (2, 4). Both points satisfy both rules.",
      "The line just touches the curve at (1, 1). This tangent point is away from the vertex.",
      "Lower the line again. The curve stays above it, leaving no shared points.",
    ],
    Drawing: Contacts,
  },
};

type Point = [number, number];
type PlotProps = {
  equation: string;
  feature: string;
  values: string[];
  points: Point[];
  vertex?: Point;
  scale?: number;
  left?: number;
  line?: [Point, Point];
  guide?: [Point, Point];
  secant?: boolean;
};

const green = "#11634d", rust = "#a2431b", gold = "#ffcd72";
const ticks = [0, 1, 2, 3, 4, 5, 6];

function Plot({ equation, feature, values, points, vertex = [0, 0], scale = 1, left = -3, line, guide, secant }: PlotProps) {
  const id = useId();
  const x = (n: number) => 39 + (n - left) * 34;
  const y = (n: number) => 223 - n * 34;
  const [h, k] = vertex;
  // A quadratic Bézier matches the parabola exactly when its control point
  // is the intersection of the tangents at the two symmetric endpoints.
  const span = Math.sqrt((5 - k) / scale);
  const segment = ([[a, b], [c, d]]: [Point, Point]) => `M${x(a)} ${y(b)}L${x(c)} ${y(d)}`;

  return <svg viewBox="0 0 400 330" aria-hidden="true">
    <text x="200" y="28" fontSize="24">{equation}</text>
    <defs><clipPath id={id}><rect x={x(left)} y={y(5)} width="204" height="238" /></clipPath></defs>
    <rect x={x(left)} y={y(5)} width="204" height="238" fill="#fffef9" />
    {ticks.map(i => <g key={i}>
      <path d={`M${x(left + i)} 53v238`} stroke="#cdded5" />
      <text x={x(left + i)} y="317" fontSize="18">{left + i}</text>
    </g>)}
    {[-2, -1, ...ticks.slice(0, 6)].map(i => <g key={i}>
      <path d={`M39 ${y(i)}h204`} stroke="#cdded5" />
      <text x="17" y={y(i) + 6} fontSize="18">{i}</text>
    </g>)}
    <path d={`M${x(0)} 48V291 M39 223H250`} stroke="#55796c" strokeWidth="2" />
    <text x="261" y="229" fontStyle="italic">x</text>
    <text x={x(0)} y="43" fontStyle="italic">y</text>
    <g clipPath={`url(#${id})`} fill="none">
      {guide && <path d={segment(guide)} stroke={rust} strokeWidth="2.5" strokeDasharray="5 4" />}
      <path d={`M${x(h - span)} ${y(5)}Q${x(h)} ${y(2 * k - 5)} ${x(h + span)} ${y(5)}`}
        stroke={green} strokeWidth="4" />
      {line && <path d={segment(line)} stroke={secant ? "#db8714" : rust} strokeWidth={secant ? 6 : 3.5} />}
    </g>
    {points.map(([a, b]) => <circle key={a} cx={x(a)} cy={y(b)} r="7" fill={gold} stroke={rust} strokeWidth="3" />)}
    <text x="326" y="118" fill={rust}>{feature}</text>
    {values.map((value, i) => <text key={value} x="326" y={158 + i * 34} fontSize="21">{value}</text>)}
  </svg>;
}

function Secant({ index }: View) {
  const a = index, b = a + 1;
  const points: [Point, Point] = [[a, a * a], [b, b * b]];
  const rise = b * b - a * a;
  return <Plot equation="y = x²" feature={`Slope = ${rise}`} values={[`Rise ${rise}`, "Run 1"]} points={points}
    line={points} secant guide={[[b, a * a], points[1]]} />;
}

function Mirror({ index }: View) {
  const n = index + 1, height = n * n - 1;
  const points: [Point, Point] = [[-n, height], [n, height]];
  return <Plot equation="y = x² − 1" feature="Equal heights" values={[`(−${n}, ${height})`, `(${n}, ${height})`]}
    vertex={[0, -1]} points={points} guide={points} />;
}

function Forms({ index }: View) {
  const features: { equation: string; feature: string; values: string[]; points: Point[] }[] = [
    { equation: "y = x² − 4x + 3", feature: "y-intercept", values: ["(0, 3)"], points: [[0, 3]] },
    { equation: "y = (x − 1)(x − 3)", feature: "Zeros", values: ["x = 1", "x = 3"], points: [[1, 0], [3, 0]] },
    { equation: "y = (x − 2)² − 1", feature: "Vertex", values: ["(2, −1)"], points: [[2, -1]] },
  ];
  return <Plot {...features[index]} left={-1} vertex={[2, -1]} />;
}

function Discriminant({ index }: View) {
  const points: Point[][] = [[[-1, 0], [1, 0]], [[0, 0]], []];
  return <Plot equation={["y = x² − 1", "y = x²", "y = x² + 1"][index]} vertex={[0, index - 1]}
    feature="Real roots" points={points[index]} values={[["D = 4", "D = 0", "D = −4"][index], ["Two", "One", "None"][index]]} />;
}

function Scale({ index }: View) {
  const a = index + 1;
  return <Plot equation={`y = ${a === 1 ? "" : "2"}(x − 1)(x − 3)`} feature="Vertex" values={[`(2, −${a})`]}
    left={-1} vertex={[2, -a]} scale={a} points={[[1, 0], [3, 0], [2, -a]]} />;
}

function Contacts({ index }: View) {
  const points: Point[][] = [[[0, 0], [2, 4]], [[1, 1]], []];
  const values = [["(0, 0)", "(2, 4)"], ["(1, 1)"], ["None"]];
  return <Plot equation={`y = x²    and    y = 2x${index ? " − " + index : ""}`} feature="Shared points"
    values={values[index]} points={points[index]} line={[[-3, -6 - index], [3, 6 - index]]} />;
}
