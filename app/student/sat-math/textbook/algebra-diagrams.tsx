const green = "#126549";
const amber = "#a44b10";
const blue = "#245896";
type View = { index: number };

export const algebraDiagrams = {
  sharedRegion: {
    labels: ["First", "Second", "Both"],
    captions: [
      "On or above y = x. Both marked points pass because the solid line is included.",
      "Below y = 4 − x. The open circle at (2, 2) is on the dashed edge, so it fails.",
      "Only the overlap works. The point (1, 1) is included. The corner (2, 2) is excluded.",
    ],
    Drawing: SharedRegion,
  },
  solutionCount: {
    labels: ["Cross", "Parallel", "Same line"],
    captions: [
      "With k = −1 and b = 3, the lines meet once at (1, 2).",
      "With k = 1 and b = 3, the second line stays two units above the first. No point is shared.",
      "With k = 1 and b = 1, both equations give the same line. Every point on it works.",
      "With k = 0 and b = 3, the second line is horizontal. It crosses the first at (2, 3).",
    ],
    Drawing: SolutionCount,
  },
  fareClock: {
    labels: ["Trip start", "Reset at 3 min"],
    captions: [
      "The meter starts at 4 dollars. Three minutes later it reads 10 dollars.",
      "The same ride starts at minute −3 on the new clock. At minute zero the fare is 10 dollars. The slope stays 2 dollars per minute.",
    ],
    Drawing: FareClock,
  },
  expressionBoxes: {
    labels: ["Group", "Subtract 4", "Divide by 3"],
    captions: [
      "Three copies of 2x + 1 and an extra 4 total 25. Each green box has the same value.",
      "Subtract 4 from each side. The three equal boxes now total 21.",
      "Divide each side by 3. A single box, 2x + 1, is worth 7.",
    ],
    Drawing: ExpressionBoxes,
  },
};

// One unit spans 46 pixels on both axes. The plot runs from −1 to 5.
function Grid({ originX = 75 }: { originX?: number }) {
  return <>
    <rect x="44" y="54" width="276" height="276" fill="#fff" />
    {Array.from({ length: 7 }, (_, i) => <path key={i} stroke="#cbdad7"
      d={`M${44+46*i} 54V330 M44 ${54+46*i}H320`} />)}
    <path d="M44 284H326M90 54V330" stroke="#5c7c74" strokeWidth="2" />
    <text x="343" y="290">x</text><text x="72" y="66">y</text><text x={originX} y="306">0</text>
    {[2,4].map(n => <g key={n}>
      <text x={90+46*n} y="308">{n}</text><text x="73" y={290-46*n}>{n}</text>
    </g>)}
  </>;
}

function SharedRegion({ index }: View) {
  return <svg viewBox="0 0 372 350" aria-hidden="true">
    <Grid originX={107} />
    <path d={["M44 330V54H320Z", "M44 54V330H320Z", "M44 54V330L182 192Z"][index]}
      fill={[blue, amber, green][index]} opacity=".2" />
    {index !== 1 && <>
      <text x="96" y="30" fill={blue}>y ≥ x</text>
      <path d="M44 330L320 54" stroke={blue} strokeWidth="4" />
    </>}
    {index !== 0 && <>
      <text x="264" y="30" fill={amber}>y &lt; 4 − x</text>
      <path d="M44 54L320 330" stroke={amber} strokeWidth="4" strokeDasharray="9 6" />
    </>}
    <circle cx="136" cy="238" r="8" stroke={green} strokeWidth="3" fill="#f7c859" />
    <circle cx="182" cy="192" r="8" stroke={index === 0 ? green : amber} strokeWidth="3" fill={index === 0 ? "#f7c859" : "white"} />
    <text x="176" y="258">(1, 1)</text><text x="182" y="144">(2, 2)</text>
  </svg>;
}

function SolutionCount({ index }: View) {
  return <svg viewBox="0 0 372 350" aria-hidden="true">
    <Grid />
    <text x="92" y="30" fill={green}>y = x + 1</text>
    <text x="263" y="30" fill={amber}>{["y = −x + 3", "y = x + 3", "y = x + 1", "y = 3"][index]}</text>
    <path d="M44 284L274 54" stroke={green} strokeWidth={index === 2 ? 9 : 5} />
    <path d={["M44 100L274 330", "M44 192L182 54", "M44 284L274 54", "M44 146H320"][index]}
      stroke={amber} strokeWidth="4" strokeDasharray="12 5" />
    {index === 0 && <>
      <circle cx="136" cy="192" r="8" stroke={green} strokeWidth="3" fill="#f7c859" />
      <text x="211" y="198">(1, 2)</text>
    </>}
    {index === 3 && <>
      <circle cx="182" cy="146" r="8" stroke={green} strokeWidth="3" fill="#f7c859" />
      <text x="235" y="179">(2, 3)</text>
    </>}
  </svg>;
}

function FareClock({ index }: View) {
  const zero = index ? 196 : 64;
  return <svg viewBox="0 0 400 346" aria-hidden="true">
    <text x="200" y="28">{index ? "F = 10 + 2u" : "F = 4 + 2t"}</text>
    <text x="44" y="56">Dollars</text>
    {[4,10,16].map(n => <g key={n}>
      <path d={`M64 ${276-13*n}H328`} stroke="#9caea5" strokeDasharray="5 5" />
      <text x="34" y={282-13*n}>{n}</text>
    </g>)}
    <path d={`M55 276H350 M${zero} 58V276`} stroke="#587871" strokeWidth="2.5" />
    <path d="M64 224L328 68" stroke={green} strokeWidth="5" />
    {[0,3,6].map(t => <g key={t}>
      <circle cx={64+44*t} cy={224-26*t} r={64+44*t === zero ? 10 : 6} fill="#ffcb66" stroke={green} strokeWidth="3" />
      <text x={64+44*t} y="302">{t-3*index}</text>
    </g>)}
    <text x="251" y="166" fill={amber}>({3-3*index}, 10)</text>
    <text x="200" y="335">{index ? "Minutes since reset" : "Minutes since pickup"}</text>
  </svg>;
}

function ExpressionBoxes({ index }: View) {
  const total = [25,21,7][index];
  // Bar widths encode mass at 14 pixels per kilogram.
  const start = 200-7*total;
  return <svg viewBox="0 0 400 247" aria-hidden="true">
    <text x="200" y="30">{["3(2x + 1) + 4 = 25", "3(2x + 1) = 21", "2x + 1 = 7"][index]}</text>
    {Array.from({ length: index === 2 ? 1 : 3 }, (_, i) => <g key={i} transform={`translate(${start+98*i} 55)`}>
      <rect x="2" width="94" height="60" rx="9" fill={green} />
      <text x="49" y="37" fill="white">2x + 1</text>
    </g>)}
    {index === 0 && <><rect x="321" y="55" width="52" height="60" rx="9" fill={amber} />
      <text x="347" y="92" fill="white">4</text></>}
    <text x="200" y="147" fontSize="28">=</text>
    <rect x={start+2} y="164" width={14*total-4} height="60" rx="9" fill="#f5cb77" />
    <text x="200" y="201">{total} kg</text>
  </svg>;
}
