type View = { alternate: boolean };

const green = "#156044";
const mint = "#cce7d8";
const gold = "#f3c76a";

export const vectorDiagrams = {
  stepCount: {
    labels: ["Step by step", "Direct"],
    captions: [
      "Start at 7. Three jumps of 4 give 11, then 15, then 19.",
      "Jump straight to term 4 by adding 3 × 4 to the starting value of 7.",
    ],
    Drawing: StepCount,
  },
  conjugatePair: {
    labels: ["Original", "Conjugate"],
    captions: [
      "The point for 3 + 2i sits two units above the real axis.",
      "The conjugate 3 − 2i sits two units below the axis. Its real part is still 3.",
    ],
    Drawing: ConjugatePair,
  },
  polarTurn: {
    labels: ["0 radians", "π/2 radians"],
    captions: [
      "At angle zero a radius of 4 reaches (4, 0).",
      "After a quarter-turn counterclockwise the same radius reaches (0, 4).",
    ],
    Drawing: PolarTurn,
  },
  vectorRoute: {
    labels: ["Walk", "Shortcut"],
    captions: [
      "Walk 3 blocks east and 4 north. The two arrows cover 7 blocks.",
      "The single arrow points from the start to (3, 4). This diagonal is 5 blocks long.",
    ],
    Drawing: VectorRoute,
  },
};

function StepCount({ alternate }: View) {
  return <svg viewBox="0 0 400 220" aria-hidden="true">
    {Array.from({ length: alternate ? 1 : 3 }, (_, i) => {
      const width = alternate ? 312 : 104;
      return <g key={i} transform={`translate(${44 + i * width} 90)`}>
        <path d={`M0 0q${width / 2} -90 ${width} 0l-14 -5m14 5v-14`}
          fill="none" stroke={green} strokeWidth="3" strokeLinejoin="round" />
        <text x={width / 2} y="32">{alternate ? "+12" : "+4"}</text>
      </g>;
    })}
    {[7, 11, 15, 19].map((n, i) => <g key={n} transform={`translate(${44 + i * 104} 122)`}>
      <circle r="25" fill={i === 3 ? gold : mint} />
      <text y="7">{n}</text><text y="56">#{i + 1}</text>
    </g>)}
    <text x="200" y="209">{alternate ? "7 + 3 × 4 = 19" : "7 + 4 + 4 + 4 = 19"}</text>
  </svg>;
}

function ConjugatePair({ alternate }: View) {
  return <svg viewBox="0 0 400 255" aria-hidden="true">
    <path d="M38 127H366M99 14V240" stroke={green} strokeWidth="2" />
    <text x="67" y="30">Im</text><text x="341" y="152">Real</text>
    <text x="80" y="150">0</text><text x="204" y="151">3</text>
    <path d="M99 43H225V211H99" stroke={green} strokeDasharray="5 5" strokeWidth="2" fill="none" />
    {[false, true].map(lower => <g key={String(lower)} transform={`translate(0 ${lower ? 211 : 43})`}>
      <text x="69" y="6">{lower ? "−2" : "2"}</text>
      <circle cx="225" r={lower === alternate ? 11 : 6} fill={lower === alternate ? gold : mint} stroke={green} strokeWidth="3" />
      <text x="301" y="6">{lower ? "3 − 2i" : "3 + 2i"}</text>
    </g>)}
  </svg>;
}

function PolarTurn({ alternate }: View) {
  return <svg viewBox="0 0 400 277" aria-hidden="true">
    <path d="M57 229H360M98 261V12" stroke={green} strokeWidth="2" />
    <path d="M98 29A200 200 0 0 1 298 229" fill="none" stroke={green} strokeDasharray="5 6" strokeWidth="2" />
    {alternate && <>
      <path d="M98 229H166A68 68 0 0 0 98 161Z" fill={mint} stroke={green} strokeWidth="2" />
      <text x="193" y="163">π/2</text>
    </>}
    <path d={alternate ? "M98 229V29" : "M98 229H298"} stroke={green} strokeWidth="6" />
    <circle cx={alternate ? 98 : 298} cy={alternate ? 29 : 229} r="10" fill={gold} stroke={green} strokeWidth="3" />
    <text x="79" y="252">0</text>
    <text x={alternate ? 46 : 198} y={alternate ? 36 : 211}>{alternate ? "(0, 4)" : "r = 4"}</text>
    <text x={alternate ? 53 : 321} y={alternate ? 126 : 261}>{alternate ? "r = 4" : "(4, 0)"}</text>
  </svg>;
}

function VectorRoute({ alternate }: View) {
  return <svg viewBox="0 0 400 280" aria-hidden="true">
    {[0, 1, 2, 3, 4].map(i => <g key={i} stroke={green} opacity=".25" strokeWidth="2">
      <path d={`M112 ${36 + i * 48}h144`} />
      {i < 4 && <path d={`M${112 + i * 48} 36v192`} />}
    </g>)}
    <path d="M112 228H256V36" fill="none" stroke={green} strokeWidth={alternate ? 3 : 6}
      strokeDasharray={alternate ? "6 6" : undefined} />
    {alternate ? <>
      <path d="M112 228L256 36" stroke={green} strokeWidth="6" />
      <path d="M256 36l-6 23 -14 -11Z" fill={green} />
      <text x="150" y="122">5</text>
    </> : <path d="M256 228l-21 -10v20ZM256 36l-10 21h20Z" fill={green} />}
    <circle cx="112" cy="228" r="9" fill={gold} stroke={green} strokeWidth="2" />
    <text x="63" y="234">Start</text><text x="256" y="24">(3, 4)</text>
    <text x="184" y="260">3 east</text><text x="308" y="138">4 north</text>
  </svg>;
}
