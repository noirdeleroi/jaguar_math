type View = { alternate: boolean };

const green = "#156044";
const mint = "#cce7d8";
const gold = "#f3c76a";

export const integralDiagrams = {
  signedFlow: {
    labels: ["Fill", "Then drain"],
    captions: [
      "The green rectangle has width 2 minutes and height 3 liters per minute. The pump adds 6 liters.",
      "The gold rectangle below the axis contributes −2 liters. The net change is 6 − 2 = 4 liters.",
    ],
    Drawing: SignedFlow,
  },
  areaRate: {
    labels: ["Total", "Current rate"],
    captions: [
      "The triangle represents all 9 liters collected in 3 minutes. Its area is half of 3 × 6.",
      "The right edge is 6 units tall. At minute 3, the flow rate is 6 liters per minute.",
    ],
    Drawing: AreaRate,
  },
  constantFamily: {
    labels: ["C = 0", "C = 3"],
    captions: [
      "At x = 1 the curve y = x² has height 1 and slope 2.",
      "Adding 3 raises the point to (1, 4). The two tangents are parallel, with slope 2.",
    ],
    Drawing: ConstantFamily,
  },
};

function SignedFlow({ alternate }: View) {
  return <svg viewBox="0 0 400 285" aria-hidden="true">
    <rect x="71" y="46" width="190" height="108" fill={mint} />
    {alternate && <>
      <rect x="261" y="154" width="95" height="72" fill={gold} />
      <path d="M261 226H356" stroke={green} strokeWidth="5" />
      <path d="M71 226H261M356 154V226" stroke={green} strokeWidth="2" strokeDasharray="6 5" fill="none" />
      <text x="44" y="232">−2</text>
      <text x="309" y="197">−2 L</text>
    </>}
    <path d="M71 30V239M60 154H378" stroke={green} strokeWidth="2" />
    <path d="M71 46H261" stroke={green} strokeWidth="5" />
    <path d="M261 46V226" stroke={green} strokeDasharray="6 5" strokeWidth="2" />
    <text x="44" y="52">3</text><text x="44" y="160">0</text>
    <text x="167" y="110">+6 L</text>
    <text x="108" y="21">L/min</text>
    {[0, 1, 2, 3].map(i => <text x={71 + 95 * i} y="263" key={i}>{i} min</text>)}
  </svg>;
}

function AreaRate({ alternate }: View) {
  return <svg viewBox="0 0 400 273" aria-hidden="true">
    <path d="M64 24V217H371" fill="none" stroke={green} strokeWidth="2" />
    <path d="M64 217L316 43V217Z" fill={mint} fillOpacity={alternate ? .35 : 1} />
    <path d="M64 43H316" stroke={green} strokeDasharray="5 5" strokeWidth="2" />
    <path d="M316 43V217" stroke={alternate ? gold : green} strokeWidth={alternate ? 10 : 2} />
    <path d="M64 217L316 43" stroke={green} strokeWidth="4" />
    <circle cx="316" cy="43" r="8" fill={gold} stroke={green} strokeWidth="3" />
    <text x="44" y="50">6</text><text x="90" y="21">L/min</text>
    <text x="64" y="249">0</text><text x="316" y="249">3 min</text>
    <text x="229" y="182">{alternate ? "6 L/min" : "9 liters"}</text>
    {alternate && <path d="M276 175H307l-10 -7m10 7 -10 7" fill="none" stroke={green} strokeWidth="3" />}
  </svg>;
}

function ConstantFamily({ alternate }: View) {
  return <svg viewBox="0 0 400 288" aria-hidden="true">
    <path d="M30 237H378M172 12V260" stroke={green} strokeWidth="2" />
    <text x="294" y="30">{alternate ? "y = x² + 3" : "y = x²"}</text>
    {[0, 3].map(c => {
      const selected = c === (alternate ? 3 : 0);
      const y = 237 - c * 28;
      return <g key={c}>
        <path d={`M44 ${y - 112}Q172 ${y + 112} 300 ${y - 112}`}
          stroke={green} strokeWidth={selected ? 4 : 2} strokeDasharray={selected ? undefined : "6 6"} fill="none" />
        <path d={`M204 ${y}l64 -56`} stroke={selected ? gold : green} strokeWidth={selected ? 6 : 2} />
        {selected && <>
          <circle cx="236" cy={y - 28} r="8" fill={gold} stroke={green} strokeWidth="3" />
          <text x="340" y={y - 14}>(1, {1 + c})</text>
        </>}
      </g>;
    })}
    <text x="236" y="267">1</text><text x="151" y="264">0</text>
  </svg>;
}
