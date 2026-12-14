type View = { alternate: boolean };

export const patternDiagrams = {
  compareRates: {
    labels: ["Week 0", "Week 3"],
    captions: [
      "A starts at 4 cm and B at 2 cm. A is 2 cm taller.",
      "At week 3, A is 7 cm tall and B is 8 cm tall. B has grown past A.",
    ],
    Drawing: CompareRates,
  },
  linearPrediction: {
    labels: ["Readings", "Prediction"],
    captions: [
      "The tank contains 3 liters at minute 1 and 7 liters at minute 3. These are the two measured values.",
      "At a steady rate the middle reading must be 5 liters. The gold point is a prediction.",
    ],
    Drawing: LinearPrediction,
  },
  rootCheck: {
    labels: ["Try x = −2", "Try x = 3"],
    captions: [
      "Both sides square to 4, but the original sides have opposite signs. Reject −2.",
      "The square root of 9 is 3. The original sides match, so 3 is a solution.",
    ],
    Drawing: RootCheck,
  },
  growthPatterns: {
    labels: ["Squares", "Powers of 2"],
    captions: [
      "Across inputs 0 through 4 the outputs are 0, 1, 4, 9 and 16. Each jump is 2 larger than the one before it.",
      "The outputs are 1, 2, 4, 8 and 16. Each output doubles at the next input.",
    ],
    Drawing: GrowthPatterns,
  },
  growthPeriods: {
    labels: ["Gain 20%", "Lose 20%"],
    captions: [
      "First add 20 points to reach 120. The next gain is 20 percent of 120, or 24 points.",
      "First remove 20 points to reach 80. The next loss is 20 percent of 80, or 16 points.",
    ],
    Drawing: GrowthPeriods,
  },
};

const green = "#176451", gold = "#ffcd72", rust = "#934514";

function CompareRates({ alternate }: View) {
  const t = alternate ? 3 : 0;
  return <svg viewBox="0 0 400 263" aria-hidden="true">
    <text x="93" y="30">A(t) = 4 + t</text>
    <text x="289" y="30">Plant B</text>
    <text x="250" y="61">Week</text><text x="333" y="61">cm</text>
    {[0, 1, 2, 3].map(i => <g key={i} transform={`translate(0 ${87 + 33 * i})`}>
      <rect x="207" y="-21" width="168" height="31" rx="4" fill={i === t ? gold : "white"} />
      <text x="250">{i}</text><text x="333">{2 + 2 * i}</text>
    </g>)}
    {[4 + t, 2 + 2 * t].map((height, i) => <g key={i} transform={`translate(${52 + i * 84} 196)`}>
      <rect x="-27" y={-16 * height} width="54" height={16 * height} fill={i ? gold : green} rx="3" />
      <text y={-16 * height - 9}>{height} cm</text>
      <text y="29">{i ? "B" : "A"}</text>
    </g>)}
    <path d="M13 196H175" stroke={green} strokeWidth="2" />
    <text x="289" y="233">A({t}) = {4 + t} cm</text>
  </svg>;
}

function LinearPrediction({ alternate }: View) {
  const X = (t: number) => 50 + 72 * t;
  const Y = (v: number) => 213 - 21 * v;
  return <svg viewBox="0 0 400 283" aria-hidden="true">
    <text x="57" y="24">Liters</text>
    {[1, 3, 5, 7].map(v => <g key={v}>
      <path d={`M50 ${Y(v)}H338`} stroke="#c6d7cf" />
      <text x="27" y={Y(v) + 6}>{v}</text>
    </g>)}
    {[0, 1, 2, 3, 4].map(t => <g key={t}>
      <path d={`M${X(t)} 45V213`} stroke="#c6d7cf" />
      <text x={X(t)} y="239">{t}</text>
    </g>)}
    <path d="M50 45V213H348" stroke="#55796c" strokeWidth="2" fill="none" />
    <text x="194" y="273">Minutes</text>
    {alternate && <>
      <path d={`M${X(1)} ${Y(3)}L${X(3)} ${Y(7)}`} stroke={green} strokeWidth="4" />
      <path d={`M50 ${Y(5)}H${X(2)}V213`} fill="none" stroke={rust} strokeDasharray="5 4" strokeWidth="2" />
      <circle cx={X(2)} cy={Y(5)} r="8" fill={gold} stroke={rust} strokeWidth="3" />
      <text x="245" y="136" fill={rust}>(2, 5)</text>
    </>}
    {[1, 3].map(t => <g key={t}>
      <circle cx={X(t)} cy={Y(1 + 2 * t)} r="8" fill={green} />
      <text x={X(t) - 3} y={Y(1 + 2 * t) - 19}>({t}, {1 + 2 * t})</text>
    </g>)}
  </svg>;
}

function RootCheck({ alternate }: View) {
  return <svg viewBox="0 0 400 210" aria-hidden="true">
    <text x="200" y="29" fontSize="22">{alternate ? "After squaring   9 = 9" : "After squaring   4 = 4"}</text>
    <text x="200" y="72">Original equation</text>
    <rect x="15" y="92" width="149" height="58" rx="8" fill="white" />
    <rect x="236" y="92" width="149" height="58" rx="8" fill="white" />
    <text x="89" y="129" fontSize="23">{alternate ? "√9 = 3" : "√4 = 2"}</text>
    <text x="311" y="129" fontSize="23">{alternate ? "3" : "−2"}</text>
    <g fill={alternate ? green : rust}>
      <text x="200" y="132" fontSize="34">{alternate ? "=" : "≠"}</text>
      <text x="200" y="190" fontSize="22">{alternate ? "Keep 3" : "Reject −2"}</text>
    </g>
  </svg>;
}

function GrowthPatterns({ alternate }: View) {
  const inputs = [0, 1, 2, 3, 4];
  return <svg viewBox="0 0 400 237" aria-hidden="true">
    <text x="200" y="26" fontSize="22">{alternate ? "Powers of 2" : "Squares"}</text>
    {inputs.map(x => {
      const y = alternate ? 2 ** x : x * x;
      return <g key={x} transform={`translate(${40 + x * 80} 167)`}>
        {x < 4 && <text x="40" y="-118" fill={rust}>{alternate ? "×2" : "+" + (2 * x + 1)}</text>}
        <rect x="-23" y={-y * 6} width="46" height={y * 6} fill={green} rx="3" />
        <text y={-y * 6 - 8}>{y}</text>
        <text y="30">{x}</text>
      </g>;
    })}
    <path d="M8 167H392" stroke={green} strokeWidth="2" />
    <text x="200" y="229">Input x</text>
  </svg>;
}

function GrowthPeriods({ alternate }: View) {
  const scores = alternate ? [100, 80, 64] : [100, 120, 144];
  return <svg viewBox="0 0 400 244" aria-hidden="true">
    <text x="200" y="29" fontSize="22">{alternate ? "Multiply by 0.8" : "Multiply by 1.2"}</text>
    {scores.map((value, i) => <g key={i} transform={`translate(${62 + i * 138} 193)`}>
      <rect x="-37" y={-value * 0.86} width="74" height={value * 0.86} fill={green} rx="4" />
      <text y={-value * 0.86 - 9} fontSize="22">{value}</text>
      <text y="31">{i ? "Round " + i : "Start"}</text>
      {i < 2 && <g fill={rust}>
        <text x="69" y="-64">{alternate ? "−" : "+"}{Math.abs(scores[i + 1] - value)}</text>
        <path d="M47 -44H91l-9 -8m9 8 -9 8" stroke={rust} strokeWidth="3" fill="none" />
      </g>}
    </g>)}
  </svg>;
}
