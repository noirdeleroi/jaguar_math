type View = { alternate: boolean };

const green = "#156044";
const mint = "#cce7d8";
const gold = "#f3c76a";

export const functionDiagrams = {
  missingPoint: {
    labels: ["Hole", "Asymptote"],
    captions: [
      "The height is 1 everywhere except at x = 1. An open circle marks the missing point (1, 1).",
      "The dashed line marks x = 1. Near it the left branch plunges and the right branch rises without bound.",
    ],
    Drawing: MissingPoint,
  },
  peakAndZeros: {
    labels: ["Intercepts", "Peak and slope"],
    captions: [
      "The curve crosses the horizontal axis at −2 and 2. Its vertical intercept is also the peak at (0, 4).",
      "Follow the gold arc from the peak to the right. At (1, 3) the output is still positive even as the graph falls.",
    ],
    Drawing: PeakAndZeros,
  },
  moveVertex: {
    labels: ["Original", "Shifted"],
    captions: [
      "The lowest point of y = x² is (0, 0). One step right takes you to (1, 1).",
      "The dashed curve shows the original. The new vertex is (2, 1), and the point (1, 1) moves to (3, 2).",
    ],
    Drawing: MoveVertex,
  },
  machineOrder: {
    labels: ["Add first", "Double first"],
    captions: [
      "Add 3 to 4 to get 7. Doubling the whole result gives 14.",
      "Double 4 to get 8. Adding 3 afterward gives 11.",
    ],
    Drawing: MachineOrder,
  },
  growthBars: {
    labels: ["Add 5", "Double"],
    captions: [
      "The counts rise from 5 to 10, 15 and 20. Every week adds five members.",
      "The counts rise from 5 to 10, 20 and 40. The gains get bigger each week.",
    ],
    Drawing: GrowthBars,
  },
};

function MissingPoint({ alternate }: View) {
  // One unit spans 55 horizontally and 32 vertically, with x = 1 at pixel 195.
  const branch = (sign: number) => Array.from({ length: 160 }, (_, i) => {
    const distance = sign * (16 + i);
    return `${195 + distance},${130 - 55 * 32 / distance}`;
  }).join(" ");
  return <svg viewBox="0 0 400 283" aria-hidden="true">
    <path d="M12 130H375M140 12V235" stroke="#688c7e" strokeWidth="2" />
    <text x="387" y="137">x</text><text x="122" y="24">y</text>
    <text x="211" y="155">1</text>
    {alternate ? <>
      <path d="M195 13V242" stroke="#ba7e15" strokeWidth="4" strokeDasharray="7 5" />
      {[-1, 1].map(sign => <polyline key={sign} points={branch(sign)} fill="none" stroke={green} strokeWidth="5" />)}
      <text x="248" y="32">x = 1</text>
    </> : <>
      <path d="M20 98H370" stroke={green} strokeWidth="5" />
      <path d="M195 98V130" stroke={green} strokeWidth="2" strokeDasharray="5 4" />
      <circle cx="195" cy="98" r="10" fill="white" stroke={green} strokeWidth="4" />
      <text x="195" y="73">(1, 1)</text>
    </>}
    <text x="200" y="271" fontSize="22">{alternate ? "y = 1 / (x − 1)" : "y = (x − 1) / (x − 1)"}</text>
  </svg>;
}

function PeakAndZeros({ alternate }: View) {
  return <svg viewBox="0 0 400 266" aria-hidden="true">
    <path d="M23 155H367M200 12V226" stroke="#688c7e" strokeWidth="2" />
    <text x="381" y="161">x</text><text x="181" y="19">y</text>
    <path d="M80 222.5Q200 -152.5 320 222.5" stroke={green} strokeWidth="5" fill="none" />
    {alternate ? <>
      <path d="M200 35Q248 35 296 155" fill="none" stroke="#c78b22" strokeWidth="6" />
      <path d="M248 155V65H200" stroke={green} strokeDasharray="5 4" fill="none" strokeWidth="2" />
      <circle cx="248" cy="65" r="8" fill={gold} stroke={green} strokeWidth="2" />
      <text x="291" y="66">(1, 3)</text>
    </> : [104, 296].map(x => <g key={x}>
      <circle cx={x} cy="155" r="8" fill={gold} stroke={green} strokeWidth="2" />
      <text x={x === 104 ? 62 : 338} y="142">{x === 104 ? "(−2, 0)" : "(2, 0)"}</text>
    </g>)}
    <circle cx="200" cy="35" r="8" fill={gold} stroke={green} strokeWidth="2" />
    <text x="246" y="26">(0, 4)</text>
    <text x="200" y="255" fontSize="22">y = 4 − x²</text>
  </svg>;
}

function MoveVertex({ alternate }: View) {
  const curve = "M-116 -140Q0 140 116 -140";
  return <svg viewBox="0 0 400 293" aria-hidden="true">
    <path d="M12 224H370M130 18V253" stroke="#688c7e" strokeWidth="2" />
    <text x="383" y="230">x</text><text x="110" y="25">y</text>
    {alternate && <g fill="none" strokeWidth="3">
      <path d={curve} transform="translate(130 224)" stroke="#889e94" strokeDasharray="6 5" />
      <path d="M130 224H246V189M238 201L246 189L254 201" stroke="#bd8010" />
    </g>}
    <g transform={alternate ? "translate(246 189)" : "translate(130 224)"}>
      <path d={curve} fill="none" strokeWidth="5" stroke={green} />
      <circle r="8" fill={gold} stroke={green} strokeWidth="2" />
      <circle cx="58" cy="-35" r="8" fill={gold} stroke={green} strokeWidth="2" />
      <text x="38" y={alternate ? 28 : 29}>{alternate ? "(2, 1)" : "(0, 0)"}</text>
      <text x="105" y="-26">{alternate ? "(3, 2)" : "(1, 1)"}</text>
    </g>
    <text x="262" y="28" fontSize="22">{alternate ? "y = (x − 2)² + 1" : "y = x²"}</text>
    <text x="200" y="284">{alternate ? "Right 2, up 1" : "Start at the origin"}</text>
  </svg>;
}

function MachineOrder({ alternate }: View) {
  const steps = alternate ? ["× 2", "+ 3"] : ["+ 3", "× 2"];
  return <svg viewBox="0 0 400 184" aria-hidden="true">
    <text x="200" y="29" fontSize="23">{alternate ? "f(g(4))" : "g(f(4))"}</text>
    {[4, alternate ? 8 : 7, alternate ? 11 : 14].map((n, i) =>
      <g key={i} transform={`translate(${32 + i * 168} 98)`}>
        <circle r="28" fill="white" stroke={green} strokeWidth="2" />
        <text y="8" fontSize="24">{n}</text>
        {i < 2 && <>
          <path d="M28 0H137L127 -9M137 0L127 9" stroke={green} strokeWidth="3" fill="none" />
          <rect x="44" y="-29" width="74" height="58" rx="10" fill={steps[i] === "+ 3" ? mint : gold} />
          <text x="81" y="8" fontSize="23">{steps[i]}</text>
        </>}
      </g>)}
    <text x="200" y="172" fontSize="22">{alternate ? "2 × 4 + 3 = 11" : "2 × (4 + 3) = 14"}</text>
  </svg>;
}

function GrowthBars({ alternate }: View) {
  return <svg viewBox="0 0 400 265" aria-hidden="true">
    <text x="89" y="28">Members</text>
    {[5, 10, alternate ? 20 : 15, alternate ? 40 : 20].map((v, i) =>
      <g key={i} transform={`translate(${65 + 90 * i} 199)`}>
        <rect x="-30" y={-4 * v} width="60" height={4 * v} fill={i < 2 ? mint : gold}
          stroke={green} strokeWidth="2" rx="3" />
        <text y={-4 * v - 10}>{v}</text>
        <text y="26">{i}</text>
      </g>)}
    <path d="M15 199H385" stroke={green} strokeWidth="2" />
    <text x="200" y="255">Week</text>
  </svg>;
}
