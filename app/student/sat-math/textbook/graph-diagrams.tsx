import type { ReactNode } from "react";

type View = { alternate: boolean };

export const graphDiagrams = {
  orderedPair: {
    labels: ["Point (2, 4)", "Point (2, 5)"],
    captions: [
      "The point (2, 4) lies on the line. The coordinates add to 6.",
      "The point (2, 5) is one unit above the line. Its coordinates add to 7, so it fails the equation.",
    ],
    Drawing: OrderedPair,
  },
  slopeSteps: {
    labels: ["Run of 1", "Run of 3"],
    captions: [
      "From (0, 2) to (1, 3), move right 1 and up 1. The slope is 1 divided by 1.",
      "From (0, 2) to (3, 5), move right 3 and up 3. The slope is still 1.",
    ],
    Drawing: Slope,
  },
  lineIntersection: {
    labels: ["At x = 1", "At x = 2"],
    captions: [
      "At input 1 the rising line gives 2 and the falling line gives 4. There are two different heights.",
      "At input 2 both rules give 3. The single shared point is (2, 3).",
    ],
    Drawing: Intersection,
  },
  tableGraph: {
    labels: ["1 minute", "3 minutes"],
    captions: [
      "The highlighted row gives the point (1, 2). After 1 minute, the tank holds 2 liters.",
      "The point (3, 4) matches the third data row. At 3 minutes, the tank holds 4 liters.",
    ],
    Drawing: TableGraph,
  },
  piecewiseBoundary: {
    labels: ["At x = 1", "At x = 2"],
    captions: [
      "At 1 the rising rule applies. Follow the guides to read the output 2.",
      "At 2 the filled point gives 5. The open circle at height 3 belongs to the excluded end of the first piece.",
    ],
    Drawing: Piecewise,
  },
};

const green = "#176451", rust = "#a3461c", gold = "#ffcd72";
const ticks = [0, 1, 2, 3, 4, 5, 6];
const X = (x: number) => 40 + 34 * x;
const Y = (y: number) => 234 - 34 * y;

function Plane({ children, axes = ["x", "y"] }: { children: ReactNode; axes?: [string, string] }) {
  return <svg viewBox="0 0 400 274" aria-hidden="true">
    <rect x={X(0)} y={Y(6)} width="204" height="204" fill="#fffef9" />
    {ticks.map(i => <g key={i}>
      <path d={`M${X(i)} 30v204 M40 ${Y(i)}h204`} stroke="#cdded5" fill="none" />
      <text x={X(i)} y="258">{i}</text>
      {i > 0 && <text x="21" y={Y(i) + 7}>{i}</text>}
    </g>)}
    <path d="M40 23V234H253" fill="none" stroke="#355a4c" strokeWidth="2" />
    <text x="40" y="18" fontStyle="italic">{axes[1]}</text>
    <text x="266" y="241" fontStyle="italic">{axes[0]}</text>
    {children}
  </svg>;
}

function Guide({ x, y }: { x: number; y: number }) {
  return <path d={`M40 ${Y(y)}H${X(x)}V234`} stroke="#725122" strokeWidth="2.5" strokeDasharray="5 4" fill="none" />;
}

function Point({ x, y, open = false, color = "#154d40" }: { x: number; y: number; open?: boolean; color?: string }) {
  return <circle cx={X(x)} cy={Y(y)} r="7" stroke={color} strokeWidth="3" fill={open ? "#fffef9" : gold} />;
}

function OrderedPair({ alternate }: View) {
  const y = alternate ? 5 : 4;
  return <Plane>
    <path d="M40 30L244 234" stroke={green} strokeWidth="4" />
    <Guide x={2} y={y} />
    <Point x={2} y={y} color={alternate ? rust : green} />
    <text x="324" y="80">x + y = 6</text>
    <text x="324" y="125" fontSize="23">2 + {y} = {2 + y}</text>
    <text x="324" y="167" fill={alternate ? rust : green}>{alternate ? "Off the line" : "On the line"}</text>
  </Plane>;
}

function Slope({ alternate }: View) {
  const run = alternate ? 3 : 1;
  return <Plane>
    <path d={`M40 ${Y(2)}H${X(run)}V${Y(2 + run)}Z`} fill="#fce5b5" />
    <path d={`M40 ${Y(2)}H${X(run)}V${Y(2 + run)}`} fill="none" stroke={rust} strokeWidth="3" />
    <path d="M40 166L176 30" stroke={green} strokeWidth="4" />
    <Point x={0} y={2} />
    <Point x={run} y={run + 2} />
    <text x="323" y="70" fill={rust}>Rise = {run}</text>
    <text x="323" y="104" fill={rust}>Run = {run}</text>
    <text x="323" y="162">Slope</text>
    <text x="323" y="192" fontSize="22">{run} / {run} = 1</text>
  </Plane>;
}

function Intersection({ alternate }: View) {
  const x = alternate ? 2 : 1;
  return <Plane>
    <path d="M40 200L210 30" stroke={green} strokeWidth="4" />
    <path d="M40 64L210 234" stroke={rust} strokeWidth="4" />
    <Guide x={x} y={5 - x} />
    <Point x={x} y={5 - x} color={rust} />
    <Point x={x} y={x + 1} />
    <text x="323" y="65">x + 1 = {x + 1}</text>
    <text x="323" y="106" fill={rust}>5 − x = {5 - x}</text>
    <text x="323" y="170" fontSize="21">{alternate ? "(2, 3)" : "No match"}</text>
  </Plane>;
}

function TableGraph({ alternate }: View) {
  const t = alternate ? 3 : 1;
  return <Plane axes={["t", "V"]}>
    <path d="M40 200L210 30" stroke={green} strokeWidth="4" />
    <Guide x={t} y={t + 1} />
    <Point x={t} y={t + 1} />
    <text x="330" y="37">V = 1 + t</text>
    <text x="300" y="78">min</text><text x="360" y="78">L</text>
    {[1, 2, 3, 4].map(i => <g key={i} transform={`translate(0 ${i * 36 + 78})`}>
      <rect x="272" y="-24" width="116" height="34" rx="4" fill={i === t ? gold : "white"} />
      <text x="300">{i}</text><text x="360">{i + 1}</text>
    </g>)}
  </Plane>;
}

function Piecewise({ alternate }: View) {
  return <Plane>
    <path d="M40 200L108 132" stroke={green} strokeWidth="4" />
    <path d="M108 64H244" stroke={rust} strokeWidth="4" />
    <Guide x={alternate ? 2 : 1} y={alternate ? 5 : 2} />
    <Point x={2} y={3} open />
    <circle cx={X(2)} cy={Y(5)} r="7" fill={rust} />
    <Point x={alternate ? 2 : 1} y={alternate ? 5 : 2} color={alternate ? rust : green} />
    <text x="322" y="65" fill={rust}>5 if x ≥ 2</text>
    <text x="322" y="130">x + 1 if x &lt; 2</text>
    <text x="322" y="193" fontSize="22">{alternate ? "f(2) = 5" : "f(1) = 2"}</text>
  </Plane>;
}
