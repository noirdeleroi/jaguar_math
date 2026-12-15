type View = { alternate: boolean };

const green = "#156044";
const mint = "#cce7d8";
const gold = "#f3c76a";

export const coordinateDiagrams = {
  oppositePairs: {
    labels: ["Angle A", "Angle B"],
    captions: [
      "The 30° angle at A faces side BC. This is side a, with length 4.",
      "The 45° angle at B faces side AC. This longer side b measures 4√2.",
    ],
    Drawing: OppositePairs,
  },
  complexTurn: {
    labels: ["Start", "Multiply by i"],
    captions: [
      "The point 2 + i is two units right and one unit up. Its distance from zero is √5.",
      "A quarter-turn counterclockwise lands at −1 + 2i. The distance from zero is still √5.",
    ],
    Drawing: ComplexTurn,
  },
  motionSteps: {
    labels: ["1 second", "2 seconds"],
    captions: [
      "From (1, 2), move two units right and one unit up. The robot reaches (3, 3).",
      "Repeat the same step. After two seconds, the robot is at (5, 4).",
    ],
    Drawing: MotionSteps,
  },
  conicSigns: {
    labels: ["Plus", "Minus"],
    captions: [
      "The ellipse reaches 3 units left and right and 2 units up and down from the center.",
      "The hyperbola starts at (−3, 0) and (3, 0). There are no points between those x-values.",
    ],
    Drawing: ConicSigns,
  },
};

function OppositePairs({ alternate }: View) {
  return <svg viewBox="0 0 400 230" aria-hidden="true">
    <path d="M59 185L239 81.08L343 185Z" fill={mint} stroke={green} strokeWidth="3" />
    <path d={alternate ? "M343 185H298A45 45 0 0 1 311.18 153.18Z" : "M59 185H112A53 53 0 0 0 104.9 158.5Z"}
      fill={gold} stroke={green} strokeWidth="2" />
    <path d={alternate ? "M59 185L239 81.08" : "M343 185L239 81.08"}
      stroke={gold} strokeWidth="9" strokeLinecap="round" />
    <text x="41" y="203">A</text><text x="362" y="203">B</text><text x="239" y="60">C</text>
    <text x="146" y="170">30°</text><text x="271" y="165">45°</text>
    <text x="125" y="107">b = 4√2</text><text x="325" y="117">a = 4</text>
  </svg>;
}

function ComplexTurn({ alternate }: View) {
  const x = alternate ? 159 : 282;
  const y = alternate ? 58 : 99;
  return <svg viewBox="0 0 400 261" aria-hidden="true">
    <circle cx="200" cy="140" r={41 * Math.sqrt(5)} stroke={green} fill={mint} opacity=".55" />
    <path d="M28 140H372 M200 16V250" stroke={green} strokeWidth="2" />
    <text x="349" y="166">Real</text><text x="228" y="27">Im</text><text x="184" y="162">0</text>
    {alternate && <path d="M200 140L282 99A91.68 91.68 0 0 0 159 58" stroke={green}
      strokeDasharray="5 5" strokeWidth="3" fill="none" />}
    <path d={`M200 ${y}H${x}V140`} fill="none" stroke={green} strokeWidth="2" strokeDasharray="4 4" />
    <path d={`M200 140L${x} ${y}`} stroke={green} strokeWidth="5" />
    <circle cx={x} cy={y} r="9" fill={gold} stroke={green} strokeWidth="3" />
    <text x={alternate ? 99 : 328} y={alternate ? 55 : 85}>{alternate ? "(−1, 2)" : "(2, 1)"}</text>
    <text x="71" y="207">{alternate ? "−1 + 2i" : "2 + i"}</text>
  </svg>;
}

function MotionSteps({ alternate }: View) {
  const steps = alternate ? 2 : 1;
  return <svg viewBox="0 0 400 268" aria-hidden="true">
    {Array.from({ length: 7 }, (_, i) => <g key={i}>
      <path d={`M${50 + i * 50} 25V225`} stroke={green} opacity={i ? 0.2 : 1} strokeWidth="2" />
      <text x={50 + i * 50} y="251">{i}</text>
      {i > 0 && i <= 4 && <>
        <path d={`M50 ${225 - 50 * i}H360`} stroke={green} opacity=".2" strokeWidth="2" />
        <text x="28" y={232 - i * 50}>{i}</text>
      </>}
    </g>)}
    <path d="M50 225H360" stroke={green} strokeWidth="2" />
    <text x="97" y="101">Start</text>
    {Array.from({ length: steps }, (_, i) => <g key={i} transform={`translate(${100 + 100 * i} ${125 - 50 * i})`}>
      <path d="M0 0H100V-50" stroke={green} strokeDasharray="6 5" strokeWidth="2" fill="none" />
      <path d="M0 0L100 -50" stroke={green} strokeWidth="5" />
      <circle r="6" fill={green} />
      <text x="50" y="25">+2</text><text x="122" y="-16">+1</text>
    </g>)}
    <circle cx={100 + steps * 100} cy={125 - steps * 50} r="9" fill={gold} stroke={green} strokeWidth="3" />
    <text x={alternate ? 344 : 244} y={alternate ? 22 : 62}>{alternate ? "(5, 4)" : "(3, 3)"}</text>
  </svg>;
}

function ConicSigns({ alternate }: View) {
  return <svg viewBox="0 0 400 285" aria-hidden="true">
    <text x="200" y="25">{alternate ? "x²/9 − y²/4 = 1" : "x²/9 + y²/4 = 1"}</text>
    <path d="M14 155H386 M200 44V270" stroke={green} strokeWidth="2" opacity=".65" />
    {alternate ? [-1, 1].map(sign => <polyline key={sign} fill="none" stroke={green} strokeWidth="4"
      points={Array.from({ length: 81 }, (_, i) => {
        const y = (i - 40) / 12;
        return `${200 + sign * 96 * Math.sqrt(1 + y * y / 4)},${155 - 32 * y}`;
      }).join(" ")} />)
      : <ellipse cx="200" cy="155" rx="96" ry="64" stroke={green} fill={mint} fillOpacity=".5" strokeWidth="4" />}
    {[-1, 1].map(sign => <g key={sign}>
      <circle cx={200 + sign * 96} cy="155" r="7" fill={gold} stroke={green} strokeWidth="2" />
      <text x={200 + sign * (alternate ? 74 : 115)} y="181">{sign * 3}</text>
      <text x="177" y={alternate ? 161 - sign * 64 : sign > 0 ? 79 : 244}>{sign * 2}</text>
      <path d={`M194 ${155 - sign * 64}h12`} stroke={green} strokeWidth="3" />
    </g>)}
  </svg>;
}
