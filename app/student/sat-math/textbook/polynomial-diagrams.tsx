type View = { alternate: boolean };

const green = "#156044";
const mint = "#cce7d8";
const gold = "#f3c76a";

export const polynomialDiagrams = {
  divisionPieces: {
    labels: ["Dividend", "Quotient"],
    captions: [
      "The four pieces inside total x² + 3x + 2. One more unit square brings the full expression to x² + 3x + 3.",
      "Divide by the height x + 1. The width gives the quotient x + 2. The separate square gives remainder 1.",
    ],
    Drawing: DivisionPieces,
  },
  polynomialBox: {
    labels: ["Multiply", "Combine"],
    captions: [
      "Each cell pairs one row with one column. The four areas are x², 3x, x and 3.",
      "The two gold strips contain 3x and x. Their sum gives the middle term 4x.",
    ],
    Drawing: PolynomialBox,
  },
  remainderTest: {
    labels: ["Test x − 2", "Test x − 3"],
    captions: [
      "The graph meets the axis at 2. A remainder of zero means x − 2 is a factor.",
      "At 3 the graph is 5 units above the axis. Division by x − 3 leaves a remainder of 5.",
    ],
    Drawing: RemainderTest,
  },
  crossOrTurn: {
    labels: ["Even power", "Odd power"],
    captions: [
      "Squaring sends both −1 and 1 to 1. The graph touches the axis at zero and turns upward.",
      "Cubing sends −1 to −1 and 1 to 1. The curve flattens at zero but crosses the axis.",
    ],
    Drawing: CrossOrTurn,
  },
};

function AreaGrid({ extra, highlight }: { extra: number; highlight: boolean }) {
  return <>
    <rect width="120" height="120" fill={mint} />
    <rect x="120" width={40 * extra} height="120" fill={highlight ? gold : "white"} />
    <rect y="120" width="120" height="40" fill={highlight ? gold : "white"} />
    <rect x="120" y="120" width={40 * extra} height="40" fill={mint} />
    <rect width={120 + 40 * extra} height="160" fill="none" stroke={green} strokeWidth="3" />
    <path d={`M120 0V160M0 120H${120 + 40 * extra}`} stroke={green} strokeWidth="2" />
    <text x="60" y="-12">x</text><text x={120 + 20 * extra} y="-12">{extra}</text>
    <text x="-21" y="67">x</text><text x="-21" y="147">1</text>
    <text x="60" y="67">x²</text><text x={120 + 20 * extra} y="67">{extra}x</text>
    <text x="60" y="147">x</text><text x={120 + 20 * extra} y="147">{extra}</text>
  </>;
}

function DivisionPieces({ alternate }: View) {
  return <svg viewBox="0 0 400 270" aria-hidden="true">
    <g transform="translate(62 54)">
      <AreaGrid extra={2} highlight={false} />
      <text x="228" y="147">+</text>
      <rect x="256" y="120" width="40" height="40" fill={gold} stroke={green} strokeWidth="2" />
      <text x="276" y="147">1</text>
      {alternate && <>
        <path d="M0 -36V-44H200V-36" stroke={green} strokeWidth="3" fill="none" />
        <text x="276" y="104">Left over</text>
      </>}
    </g>
    <text x="200" y="253" fontSize="23">{alternate ? "(x + 1)(x + 2) + 1" : "x² + 3x + 3"}</text>
  </svg>;
}

function PolynomialBox({ alternate }: View) {
  return <svg viewBox="0 0 400 262" aria-hidden="true">
    <g transform="translate(92 46)"><AreaGrid extra={3} highlight={alternate} /></g>
    <text x="200" y="244" fontSize="23">{alternate ? "x² + 4x + 3" : "x² + 3x + x + 3"}</text>
  </svg>;
}

function RemainderTest({ alternate }: View) {
  const x = alternate ? 332 : 288;
  const y = alternate ? 66 : 156;
  return <svg viewBox="0 0 400 282" aria-hidden="true">
    <path d="M20 156H374M200 18V242" stroke="#688c7e" strokeWidth="2" />
    <text x="388" y="162">x</text><text x="182" y="22">y</text>
    <path d="M54.8 31.98Q200 424.02 345.2 31.98" stroke={green} strokeWidth="5" fill="none" />
    <path d="M112 156V169M288 156V169M332 156V169" stroke={green} strokeWidth="2" />
    <text x="112" y="191">−2</text>
    <text x="288" y="191">2</text><text x="332" y="191">3</text>
    {alternate && <>
      <path d="M200 66H332V156" fill="none" stroke={green} strokeWidth="2" strokeDasharray="6 5" />
      <text x="181" y="73">5</text>
    </>}
    <circle cx={x} cy={y} r="9" fill={gold} stroke={green} strokeWidth="2" />
    <text x={x - 43} y={y - 15}>{alternate ? "(3, 5)" : "(2, 0)"}</text>
    <text x="200" y="272" fontSize="22">{alternate ? "P(3) = 9 − 4 = 5" : "P(2) = 4 − 4 = 0"}</text>
  </svg>;
}

function CrossOrTurn({ alternate }: View) {
  return <svg viewBox="0 0 400 269" aria-hidden="true">
    <path d="M16 137H370M200 10V250" stroke="#688c7e" strokeWidth="2" />
    <text x="384" y="144">x</text><text x="181" y="23">y</text>
    <text x="112" y="31" fontSize="23">{alternate ? "y = x³" : "y = x²"}</text>
    <path d={alternate ? "M72.5 245C157.5 29 242.5 245 327.5 29" : "M47 33.32Q200 240.68 353 33.32"}
      fill="none" stroke={green} strokeWidth="5" />
    {[-1, 1].map(t => {
      const x = 200 + t * 85;
      const y = alternate && t === -1 ? 169 : 105;
      return <g key={t}>
        <path d={`M${x} 137V${y}H200`} fill="none" stroke={green} strokeDasharray="5 5" strokeWidth="2" />
        <circle cx={x} cy={y} r="8" fill={gold} stroke={green} strokeWidth="2" />
        <text x={x + 54 * t} y={y + (y > 137 ? -5 : 11)}>{t === 1 ? "(1, 1)" : alternate ? "(−1, −1)" : "(−1, 1)"}</text>
      </g>;
    })}
  </svg>;
}
