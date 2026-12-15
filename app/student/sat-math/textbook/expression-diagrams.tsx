type View = { alternate: boolean };

const green = "#156044";
const mint = "#cce7d8";
const gold = "#f3c76a";

export const expressionDiagrams = {
  allowedInputs: {
    labels: ["Try 1", "Try 3"],
    captions: [
      "The open circle at 1 marks division by zero. That input can never solve the equation.",
      "At 3 the denominator is 2. Dividing 6 by 2 gives 3, so the filled point marks a solution.",
    ],
    Drawing: AllowedInputs,
  },
  factorGroups: {
    labels: ["Multiply", "Raise a power"],
    captions: [
      "Two factors beside three more give five copies of 2. Add the exponents to get 32.",
      "The outer power repeats the pair three times. With six copies of 2, the value is 64.",
    ],
    Drawing: FactorGroups,
  },
  likeTerms: {
    labels: ["Count bags", "Open bags"],
    captions: [
      "Three bags hold x marbles each. Four loose marbles bring the total to 3x + 4.",
      "Each bag holds 5 marbles. The three bags hold 15, and the four loose marbles bring the total to 19.",
    ],
    Drawing: LikeTerms,
  },
  rootTiles: {
    labels: ["Whole square", "Nine tiles"],
    captions: [
      "The square has area 18, so each edge measures √18.",
      "Each small square has area 2. Three edges of length √2 across the top give a side length of 3√2.",
    ],
    Drawing: RootTiles,
  },
  exponentSteps: {
    labels: ["Positive", "Negative"],
    captions: [
      "The cube root of 8 is 2. Squaring that result gives 4.",
      "The same root and power give 4. The minus in the exponent adds one more step, taking the reciprocal to get ¼.",
    ],
    Drawing: ExponentSteps,
  },
  isolateRoot: {
    labels: ["Full length", "Side only"],
    captions: [
      "A square’s side and an extra strip of length 2 span 5 units together.",
      "Remove the strip. The remaining side is 3 units long, so the square’s area is 9 and x is 8.",
    ],
    Drawing: IsolateRoot,
  },
  sharedUnits: {
    labels: ["Two sizes", "Eighths"],
    captions: [
      "One quarter and one eighth are shaded on strips of equal length.",
      "The quarter covers two eighths. Adding the last eighth gives three eighths altogether.",
    ],
    Drawing: SharedUnits,
  },
};

function AllowedInputs({ alternate }: View) {
  return <svg viewBox="0 0 400 198" aria-hidden="true">
    <text x="200" y="28" fontSize="24">6 / (x − 1) = 3</text>
    <rect x={alternate ? 243 : 107} y="46" width="50" height="74" rx="12" fill={gold} />
    <path d="M35 73H365" stroke={green} strokeWidth="3" />
    {[0, 1, 2, 3, 4].map(n => <g key={n} transform={`translate(${64 + 68 * n} 73)`}>
      <path d="M0 -6V6" stroke={green} strokeWidth="2" />
      <text y="38">{n}</text>
    </g>)}
    <circle cx="132" cy="73" r="9" fill="white" stroke={green} strokeWidth="4" />
    {alternate && <circle cx="268" cy="73" r="10" fill={green} />}
    <text x="200" y="154">{alternate ? "6 / (3 − 1) = 6 / 2 = 3" : "6 / (1 − 1) = 6 / 0"}</text>
    <text x="200" y="183" fill={green}>{alternate ? "Solution" : "Undefined"}</text>
  </svg>;
}

function FactorGroups({ alternate }: View) {
  const groups = alternate ? [2, 2, 2] : [2, 3];
  return <svg viewBox="0 0 400 170" aria-hidden="true">
    <text x="200" y="31" fontSize="26">{alternate ? "(2²)³" : "2² × 2³"}</text>
    {groups.map((n, i) => {
      const x = alternate ? 24 + i * 128 : 53 + i * 146;
      return <g key={i} transform={`translate(${x} 52)`}>
        {i > 0 && <text x={alternate ? -16 : -25} y="36">×</text>}
        <rect width={n * 48} height="56" rx="12" fill={i === 1 ? gold : mint} />
        <text x={n * 24} y="36" fontSize="22">{n === 2 ? "2 × 2" : "2 × 2 × 2"}</text>
      </g>;
    })}
    <text x="200" y="151" fontSize="24">{alternate ? "2⁶ = 64" : "2⁵ = 32"}</text>
  </svg>;
}

function LikeTerms({ alternate }: View) {
  return <svg viewBox="0 0 400 180" aria-hidden="true">
    <text x="200" y="25">2x + 3 + x + 1</text>
    {[54, 138, 222].map(x => <g key={x} transform={`translate(${x} 50)`}>
      <path d="M-18 -7H18L10 7Q60 77 0 77Q-60 77 -10 7Z" fill={mint} stroke={green} strokeWidth="2" />
      <path d="M-14 7H14" stroke={green} strokeWidth="5" strokeLinecap="round" />
      {alternate ? [[-11, 31], [11, 31], [-16, 56], [0, 48], [16, 56]].map(([cx, cy]) =>
        <circle key={cx} cx={cx} cy={cy} r="7" fill={gold} stroke={green} />)
        : <text y="55" fontSize="26">x</text>}
    </g>)}
    {[0, 1, 2, 3].map(i => <circle key={i} cx={310 + (i % 2) * 35} cy={74 + Math.floor(i / 2) * 35}
      r="12" fill={gold} stroke={green} strokeWidth="2" />)}
    <text x="200" y="165" fontSize="23">{alternate ? "3 × 5 + 4 = 19" : "3x + 4"}</text>
  </svg>;
}

function RootTiles({ alternate }: View) {
  return <svg viewBox="0 0 400 253" aria-hidden="true">
    <text x="200" y="25" fontSize="22">{alternate ? "3 × √2" : "√18"}</text>
    <path d="M101 45V37H299V45" fill="none" stroke={green} strokeWidth="2" />
    <rect x="101" y="49" width="198" height="198" fill={mint} stroke={green} strokeWidth="2" />
    {alternate ? [0, 1, 2].map(row => [0, 1, 2].map(col =>
      <g key={col} transform={`translate(${101 + col * 66} ${49 + row * 66})`}>
        <rect width="66" height="66" fill={row ? mint : gold} stroke={green} strokeWidth="2" />
        <text x="33" y="40">2</text>
      </g>)) : <text x="200" y="155" fontSize="23">Area = 18</text>}
  </svg>;
}

function ExponentSteps({ alternate }: View) {
  const values = alternate ? [8, 2, 4, "¼"] : [8, 2, 4];
  return <svg viewBox="0 0 400 158" aria-hidden="true">
    <text x="200" y="37" fontSize="30">8<tspan dy="-13" fontSize="20">{alternate ? "−2/3" : "2/3"}</tspan></text>
    {values.map((value, i) => <g key={i} transform={`translate(${(alternate ? 35 : 90) + i * 110} 107)`}>
      {i > 0 && <>
        <text x="-55" y="-42">{["", "Cube root", "Square", "Flip"][i]}</text>
        <path d="M-77 0H-34L-43 -8M-34 0L-43 8" fill="none" stroke={green} strokeWidth="3" />
      </>}
      <circle r="29" fill={i === values.length - 1 ? gold : mint} />
      <text y="9" fontSize="26">{value}</text>
    </g>)}
  </svg>;
}

function IsolateRoot({ alternate }: View) {
  return <svg viewBox="0 0 400 257" aria-hidden="true">
    <path d={alternate ? "M50 50V40H230V50" : "M50 50V40H350V50"} stroke={green} fill="none" strokeWidth="3" />
    <text x={alternate ? 140 : 200} y="27">{alternate ? "5 − 2 = 3" : "5"}</text>
    <rect x="50" y="62" width="180" height="180" fill={mint} stroke={green} strokeWidth="2" />
    <rect x="230" y="62" width="120" height="40" fill={alternate ? "none" : gold}
      stroke={green} strokeDasharray={alternate ? "5 5" : undefined} strokeWidth="2" />
    <text x="140" y="90">{alternate ? "3" : "√(x + 1)"}</text>
    <text x="290" y="90">2</text>
    <text x="140" y="167">{alternate ? "x + 1 = 9" : "Area = x + 1"}</text>
    {alternate && <text x="140" y="200">x = 8</text>}
  </svg>;
}

function SharedUnits({ alternate }: View) {
  return <svg viewBox="0 0 400 193" aria-hidden="true">
    {[alternate ? 8 : 4, 8].map((count, row) => <g key={row} transform={`translate(20 ${16 + row * 64})`}>
      {Array.from({ length: count }, (_, i) =>
        <rect key={i} x={i * 280 / count} width={280 / count} height="45"
          fill={i < (row ? 1 : count / 4) ? (row ? gold : mint) : "white"} stroke={green} strokeWidth="2" />)}
      <text x="327" y="30">{row ? "1/8" : alternate ? "2/8" : "1/4"}</text>
    </g>)}
    <text x="200" y="171" fontSize="23">{alternate ? "2/8 + 1/8 = 3/8" : "1/4 + 1/8 = ?"}</text>
  </svg>;
}
