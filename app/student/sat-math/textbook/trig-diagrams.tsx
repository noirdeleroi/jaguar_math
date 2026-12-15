type View = { alternate: boolean };

const green = "#156044";
const mint = "#cce7d8";
const gold = "#f3c76a";

export const trigDiagrams = {
  inverseCircle: {
    labels: ["+60°", "−60°"],
    captions: [
      "A 60° turn lands on the upper semicircle at x = 1/2. This is the angle arccos returns.",
      "Turning 60° clockwise keeps x = 1/2. The point lies below the horizontal axis, outside the arc used by arccos.",
    ],
    Drawing: InverseCircle,
  },
  sineSolutions: {
    labels: ["Top", "Bottom"],
    captions: [
      "At π/2, sine is 1. Squaring this height gives 1.",
      "At 3π/2, sine is −1. Squaring gives 1 again, so this angle also works.",
    ],
    Drawing: SineSolutions,
  },
  wheelHeight: {
    labels: ["Start", "6 seconds"],
    captions: [
      "The seat starts at the top. The first point of the graph shows a height of 10 meters at 0 seconds.",
      "At 6 seconds the seat is 2 meters above the ground. Another 6 seconds brings it back to the top.",
    ],
    Drawing: WheelHeight,
  },
  unitLengths: {
    labels: ["30°", "60°"],
    captions: [
      "At 30°, the horizontal leg is √3/2 and the vertical leg is 1/2. The radius is 1.",
      "At 60°, cosine drops to 1/2 and sine rises to √3/2. The radius is still 1.",
    ],
    Drawing: UnitLengths,
  },
  trigCurves: {
    labels: ["Sine", "Cosine", "Tangent"],
    captions: [
      "Sine starts at zero, rises to 1 at π/2 and reaches −1 at 3π/2.",
      "Cosine starts at 1, reaches −1 at π and returns to 1 at 2π.",
      "Tangent is zero at 0, π and 2π. At the dashed lines, π/2 and 3π/2, cosine is zero and tangent is undefined.",
    ],
    Drawing: TrigCurves,
  },
  waveShift: {
    labels: ["Base wave", "Shift & stretch"],
    captions: [
      "On y = sin x, the highlighted points are the rising crossing at (0, 0) and the peak at (π/2, 1).",
      "The dashed midline rises to y = 1. The highlighted points move to (π/2, 1) and (π, 3). The amplitude doubles.",
    ],
    Drawing: WaveShift,
  },
  circleSquares: {
    labels: ["Wider", "Taller"],
    captions: [
      "The squared legs are 16/25 and 9/25. Together they equal the square of the unit radius.",
      "Swapping the legs swaps the two squares. The sum stays 1.",
    ],
    Drawing: CircleSquares,
  },
};

function CircleAxes() {
  return <>
    <circle cx="200" cy="132" r="96" fill={mint} fillOpacity=".45" stroke={green} strokeWidth="3" />
    <path d="M75 132H325M200 12V252" stroke={green} strokeWidth="2" opacity=".6" />
  </>;
}

function Marker({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r="8" fill={gold} stroke={green} strokeWidth="3" />;
}

function InverseCircle({ alternate }: View) {
  const y = 132 + (alternate ? 1 : -1) * 48 * Math.sqrt(3);
  return <svg viewBox="0 0 400 265" aria-hidden="true">
    <CircleAxes />
    <path d="M104 132A96 96 0 0 1 296 132" stroke={green} strokeWidth="7" fill="none" />
    <path d="M248 49V215" stroke={green} strokeWidth="2" strokeDasharray="5 5" />
    <path d={`M200 132L248 ${y}`} stroke={green} strokeWidth="4" />
    <circle cx="248" cy={264 - y} r="6" fill="white" stroke={green} strokeWidth="2" />
    <Marker x={248} y={y} />
    <text x="307" y={y + 6}>{alternate ? "−60°" : "60°"}</text>
    <text x="342" y="121">x = ½</text>
    <text x="183" y="155">0</text>
  </svg>;
}

function SineSolutions({ alternate }: View) {
  const y = alternate ? 228 : 36;
  return <svg viewBox="0 0 400 265" aria-hidden="true">
    <CircleAxes />
    <path d={`M296 132A96 96 0 ${alternate ? 1 : 0} 0 200 ${y}`}
      fill="none" stroke={gold} strokeWidth="9" />
    <path d={`M200 132V${y}`} stroke={green} strokeWidth="5" />
    <Marker x={200} y={y} />
    <text x="322" y="156">0</text><text x="92" y="156">π</text>
    <text x="250" y="30">π/2</text><text x="253" y="250">3π/2</text>
    <text x="144" y={alternate ? 177 : 101}>{alternate ? "y = −1" : "y = 1"}</text>
  </svg>;
}

function WheelHeight({ alternate }: View) {
  const y = alternate ? 183 : 47;
  return <svg viewBox="0 0 400 269" aria-hidden="true">
    <circle cx="88" cy="115" r="68" fill={mint} fillOpacity=".55" stroke={green} strokeWidth="4" />
    <path d="M40 67L136 163M40 163L136 67M88 47V183M20 115H156M51 217L88 115L125 217"
      fill="none" stroke={green} strokeWidth="3" />
    <circle cx="88" cy="115" r="8" fill={green} />
    <path d="M10 217H383M210 27V217" stroke={green} strokeWidth="2" />
    <path d="M210 115H378" stroke={green} strokeDasharray="5 5" strokeWidth="2" />
    <path d={`M88 ${y}H${alternate ? 294 : 210}`} stroke={green} strokeDasharray="5 5" strokeWidth="2" />
    <Marker x={88} y={y} />
    <polyline points={Array.from({ length: 85 }, (_, i) =>
      `${210 + 2 * i},${115 - 68 * Math.cos(Math.PI * i / 42)}`).join(" ")}
      fill="none" stroke={green} strokeWidth="4" />
    <Marker x={alternate ? 294 : 210} y={y} />
    <text x="181" y="38">10</text><text x="181" y="121">6</text><text x="181" y="175">2</text>
    <text x="89" y="251">{alternate ? "2 m" : "10 m"}</text>
    <text x="210" y="245">0 s</text><text x="294" y="245">6 s</text><text x="366" y="245">12 s</text>
  </svg>;
}


function UnitTriangle({ a, b, horizontal, vertical, angle }: {
  a: number; b: number; horizontal: string; vertical: string; angle?: string;
}) {
  const x = 70 + 200 * a;
  const y = 225 - 200 * b;
  return <>
    <path d="M70 25A200 200 0 0 1 270 225M70 14V225H285" stroke={green} fill="none" strokeWidth="3" />
    <path d={`M70 225H${x}V${y}Z`} stroke={green} strokeWidth="4" fill={mint} />
    <path d={`M${x - 17} 225v-17h17`} stroke={green} strokeWidth="2" fill="none" />
    <Marker x={x} y={y} />
    <text x={(70 + x) / 2 - 14} y={(225 + y) / 2 - 14}>1</text>
    {angle && <text x={a < b ? 116 : 148} y="211">{angle}</text>}
    <text x={(70 + x) / 2} y="256">{horizontal}</text>
    <text x={x + (a < b ? 32 : 58)} y={(225 + y) / 2 + 21}>{vertical}</text>
  </>;
}

function UnitLengths({ alternate }: View) {
  const angle = alternate ? Math.PI / 3 : Math.PI / 6;
  return <svg viewBox="0 0 400 278" aria-hidden="true">
    <UnitTriangle a={Math.cos(angle)} b={Math.sin(angle)} angle={alternate ? "60°" : "30°"}
      horizontal={alternate ? "1/2" : "√3/2"} vertical={alternate ? "√3/2" : "1/2"} />
  </svg>;
}

function CircleSquares({ alternate }: View) {
  const [a, b] = alternate ? [3, 4] : [4, 3];
  return <svg viewBox="0 0 400 314" aria-hidden="true">
    <UnitTriangle a={a / 5} b={b / 5} horizontal={a + "/5"} vertical={b + "/5"} />
    <text x="200" y="296">{a * a}/25 + {b * b}/25 = 1</text>
  </svg>;
}

const pi = Math.PI;
const plotX = (angle: number) => 52 + 158 * angle / pi;

function Curve({ height, start = 0, end = 2 * pi }: {
  height: (angle: number) => number; start?: number; end?: number;
}) {
  return <polyline stroke={green} strokeWidth="4" fill="none"
    points={Array.from({ length: 101 }, (_, i) => {
      const angle = start + (end - start) * i / 100;
      return `${plotX(angle)},${height(angle)}`;
    }).join(" ")} />;
}

function WaveAxes({ origin, scale, ticks }: { origin: number; scale: number; ticks: number[] }) {
  return <>
    <path d={`M52 20V225M40 ${origin}H382`} stroke={green} strokeWidth="2" />
    {ticks.map(n => <g key={n} transform={`translate(0 ${origin - scale * n})`}>
      <text x="23" y="6">{n}</text>
      <path d="M52 0H368" stroke={green} opacity=".22" strokeWidth="2" />
    </g>)}
    {["0", "π/2", "π", "3π/2", "2π"].map((name, i) => <g key={name} transform={`translate(${plotX(i * pi / 2)} 0)`}>
      <path d="M0 19V225" stroke={green} opacity=".18" strokeWidth="2" />
      <text y="251">{name}</text>
    </g>)}
  </>;
}

function TrigCurves({ index }: { index: number }) {
  const tangent = index === 2;
  const scale = tangent ? 38 : 80;
  const value = [Math.sin, Math.cos, Math.tan][index];
  const height = (x: number) => 122 - scale * value(x);
  const limit = Math.atan(2.5);
  return <svg viewBox="0 0 400 272" aria-hidden="true">
    <WaveAxes origin={122} scale={scale} ticks={[-1, 1]} />
    {tangent ? <>
      {[131, 289].map(x => <path key={x} d={`M${x} 16V225`} stroke="#a85d0d" strokeWidth="3" strokeDasharray="6 5" />)}
      <Curve height={height} end={limit} />
      <Curve height={height} start={pi - limit} end={pi + limit} />
      <Curve height={height} start={2 * pi - limit} />
    </> : <Curve height={height} />}
    {(tangent ? [0, 2, 4] : [0, 1, 2, 3, 4]).map(i =>
      <Marker key={i} x={plotX(i * pi / 2)} y={height(i * pi / 2)} />)}
  </svg>;
}

function WaveShift({ alternate }: View) {
  const height = (x: number) => 168 - 44 * (alternate ? 2 * Math.sin(x - pi / 2) + 1 : Math.sin(x));
  return <svg viewBox="0 0 400 272" aria-hidden="true">
    <WaveAxes origin={168} scale={44} ticks={[-1, 1, 2, 3]} />
    <path d={alternate ? "M52 124H368" : "M52 168H368"} stroke="#a85d0d" strokeWidth="3" strokeDasharray="6 5" />
    <Curve height={height} />
    {(alternate ? [1, 2] : [0, 1]).map(i =>
      <Marker key={i} x={plotX(i * pi / 2)} y={height(i * pi / 2)} />)}
  </svg>;
}
