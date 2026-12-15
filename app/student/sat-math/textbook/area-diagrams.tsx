type View = { alternate: boolean };

export const areaDiagrams = {
  factorTiles: {
    labels: ["One product", "Four parts"],
    captions: [
      "The full rectangle has side lengths x + 2 and x + 3. Multiply them to find the area.",
      "The two strips give 3x and 2x. Together with the square and corner, the area is x² + 5x + 6.",
    ],
    Drawing: FactorTiles,
  },
  squareTiles: {
    labels: ["Missing corner", "Fill the gap"],
    captions: [
      "Two strips of area 2x form an L around the square. The gap is 2 units on each side.",
      "The missing area is 4. Adding it completes a square with side length x + 2.",
    ],
    Drawing: SquareTiles,
  },
  fenceArea: {
    labels: ["2 m by 4 m", "3 m by 3 m"],
    captions: [
      "Two sides of 2 m and two of 4 m use all 12 m of fence. Count eight square meters inside.",
      "Each of the four sides is 3 m long. The same fence now surrounds nine square meters.",
    ],
    Drawing: FenceArea,
  },
  distributeArea: {
    labels: ["Whole", "Split"],
    captions: [
      "Multiply the height of 3 by the entire width x + 2.",
      "Both pieces have height 3. Their areas are 3x and 6. The total area stays the same.",
    ],
    Drawing: DistributeArea,
  },
};

const green = "#176451", mint = "#b4dfcb", gold = "#ffcd72", rust = "#914317";

function Tiles({ square, alternate }: View & { square?: boolean }) {
  const extra = square ? 2 : 3;
  const width = 120 + extra * 30;
  const split = square || alternate;
  const missing = square && !alternate;
  return <svg viewBox="0 0 400 292" aria-hidden="true">
    <g transform={`translate(${212 - width / 2} 46)`}>
      {split ? <>
        <text x="60" y="-14">x</text>
        <text x={120 + extra * 15} y="-14">{extra}</text>
        <text x="-21" y="67">x</text>
        <text x="-21" y="157">2</text>
        <g stroke="#fffef9" strokeWidth="2">
          <rect width="120" height="120" fill={green} />
          <rect x="120" width={extra * 30} height="120" fill={mint} />
          <rect y="120" width="120" height="60" fill={mint} />
          <rect x="120" y="120" width={extra * 30} height="60" fill={missing ? "none" : gold}
            stroke={missing ? rust : "white"} strokeDasharray={missing ? "6 4" : undefined} />
        </g>
        <g fontSize="24">
          <text x="60" y="68" fill="white">x²</text>
          <text x={120 + extra * 15} y="68">{extra}x</text>
          <text x="60" y="158">2x</text>
          <text x={120 + extra * 15} y="158" fill={rust}>{missing ? "?" : 2 * extra}</text>
        </g>
      </> : <>
        <text x={width / 2} y="-14">x + 3</text>
        <text transform="translate(-18 90) rotate(-90)">x + 2</text>
        <rect width={width} height="180" fill={green} rx="5" />
        <text x={width / 2} y="98" fontSize="23" fill="white">(x + 2)(x + 3)</text>
      </>}
    </g>
    <text x="200" y="271" fontSize="23">
      {square ? (missing ? "x² + 4x + ?" : "x² + 4x + 4 = (x + 2)²") : (split ? "x² + 3x + 2x + 6" : "Area = length × width")}
    </text>
  </svg>;
}

function FactorTiles({ alternate }: View) {
  return <Tiles alternate={alternate} />;
}

function SquareTiles({ alternate }: View) {
  return <Tiles square alternate={alternate} />;
}

function DistributeArea({ alternate }: View) {
  return <svg viewBox="0 0 400 239" aria-hidden="true">
    <text x="29" y="116" fontSize="23">3</text>
    <rect x="51" y="48" width="294" height="126" rx="4" fill={green} />
    {alternate ? <>
      <rect x="261" y="48" width="84" height="126" fill={gold} />
      <text x="156" y="31">x</text><text x="303" y="31">2</text>
      <text x="156" y="120" fill="white" fontSize="27">3x</text>
      <text x="303" y="120" fontSize="27">6</text>
    </> : <>
      <text x="198" y="31">x + 2</text>
      <text x="198" y="120" fill="white" fontSize="27">3(x + 2)</text>
    </>}
    <text x="200" y="218" fontSize="23">{alternate ? "3x + 6" : "3 × (x + 2)"}</text>
  </svg>;
}

function FenceArea({ alternate }: View) {
  const w = alternate ? 3 : 2, length = 6 - w;
  const unit = 52;
  return <svg viewBox="0 0 400 272" aria-hidden="true">
    <g transform={`translate(${207 - length * unit / 2} ${128 - w * unit / 2})`}>
      <text x={length * unit / 2} y="-15">{length} m</text>
      <text x="-34" y={w * unit / 2 + 7}>{w} m</text>
      {Array.from({ length: length * w }, (_, i) =>
        <rect key={i} x={i % length * unit} y={Math.floor(i / length) * unit}
          width={unit} height={unit} fill={mint} stroke="#fffef9" strokeWidth="2" />)}
      <rect width={length * unit} height={w * unit} stroke={green} strokeWidth="5" fill="none" />
    </g>
    <text x="200" y="250" fontSize="24">Area = {length * w} m²</text>
  </svg>;
}
