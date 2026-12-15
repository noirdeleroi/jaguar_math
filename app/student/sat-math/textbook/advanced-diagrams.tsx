const green = "#126549", rust = "#974417", gold = "#ffd079";
type View = { index: number };

export const advancedDiagrams = {
  commonBase: {
    labels: ["Start", "Rewrite", "Match"],
    captions: [
      "One 4 holds two factors of 2. One 8 holds three. How many groups of two factors make three?",
      "Rewrite both powers with base 2. The exponents count the same kind of factor, so 2x equals 3.",
      "One full pair and half of another pair give three factors of 2. That makes x = 3/2.",
    ],
    Drawing: CommonBase,
  },
  growthClock: {
    labels: ["Every year", "Every 2 years"],
    captions: [
      "Four annual steps of ×1.10 take 100 dollars to 146.41 dollars.",
      "Two steps of ×1.21 give the same balances at years 0, 2 and 4. Only the spacing of the marks changed.",
    ],
    Drawing: GrowthClock,
  },
  matchCurve: {
    labels: ["Shape", "Table", "Rule"],
    captions: [
      "The parabola opens upward and crosses at 1 and 3. Its axis of symmetry is x = 2.",
      "At x = 0 the output is 6. The equal outputs at 1 and 3 sit on either side of the minimum at (2, −2).",
      "The intercept at (0, 6) fixes the multiplier at 2. The rule y = 2(x − 1)(x − 3) matches every row.",
    ],
    Drawing: MatchCurve,
  },
};

function CommonBase({ index }: View) {
  return <svg viewBox="0 0 400 265" aria-hidden="true">
    <text x="200" y="28">Count factors of 2</text>
    {index < 2 ? <>
      {[0, 1].map(i => <g key={i} transform={`translate(${i * 196} 0)`}>
        <rect x="10" y="49" width="184" height="94" rx="13" fill={i ? "#f9e5cc" : "#dcefe6"} />
        <text x="102" y="82" fill={i ? rust : green} fontSize="25">{i ? "8 = 2³" : "4 = 2²"}</text>
        <text x="102" y="122" fontSize="23">{i ? "2 × 2 × 2" : "2 × 2"}</text>
      </g>)}
      <text x="200" y="210" fontSize="37">=</text>
      <text x="90" y="214" fontSize="43" fill={green}>{index ? 2 : 4}
        <tspan dy="-26" fontSize="25">{index ? "2x" : "x"}</tspan></text>
      <text x="300" y="214" fontSize="43" fill={rust}>{index ? 2 : 8}
        {index === 1 && <tspan dy="-26" fontSize="25">3</tspan>}</text>
      <text x="200" y="254">{index ? "Same base, equal exponents" : "Find the missing exponent"}</text>
    </> : <>
      <rect x="24" y="51" width="169" height="86" rx="14" fill="#dcefe6" stroke={green} strokeWidth="2" />
      <rect x="207" y="51" width="169" height="86" rx="14" fill="none" stroke={rust} strokeWidth="2" strokeDasharray="7 5" />
      {[66,151,249].map(x => <g key={x}>
        <circle cx={x} cy="94" r="29" fill={x === 249 ? rust : green} />
        <text x={x} y="103" fill="white" fontSize="26">2</text>
      </g>)}
      <text x="109" y="102" fontSize="25">×</text>
      <text x="108" y="169">One pair</text><text x="291" y="169">Half a pair</text>
      <text x="200" y="223" fontSize="28">2x = 3 → x = 3/2</text>
    </>}
  </svg>;
}

function GrowthClock({ index }: View) {
  const years = index ? [0, 2, 4] : [0, 1, 2, 3, 4];
  const x = (t: number) => 58+73*t;
  const balance = (t: number) => 100*1.1**t;
  const y = (t: number) => 254-(balance(t)-100)*3.8;
  const points = Array.from({ length: 81 }, (_, i) => `${x(i/20)},${y(i/20)}`).join(" ");
  return <svg viewBox="0 0 400 340" aria-hidden="true">
    <text x="200" y="27" fontSize="22">{index ? "2 steps × 1.21 each" : "4 steps × 1.10 each"}</text>
    <text x="58" y="66">Dollars</text>
    <path d="M58 78V273H376" fill="none" stroke="#63776e" strokeWidth="2" />
    <polyline points={points} fill="none" stroke={green} strokeWidth="5" />
    {years.map(t => <g key={t}>
      <path d={`M${x(t)} ${y(t)}V273`} stroke={rust} strokeWidth="2" strokeDasharray="5 5" />
      <circle cx={x(t)} cy={y(t)} r="8" fill={gold} stroke={green} strokeWidth="3" />
      <text x={t === 0 ? 32 : x(t)-6} y={y(t)-19}>{Number(balance(t).toFixed(2))}</text>
      <text x={x(t)} y="299">{t}</text>
    </g>)}
    <text x="201" y="330">Years since deposit</text>
  </svg>;
}

function MatchCurve({ index }: View) {
  const x = (v: number) => 60+70*v;
  const values = [6,0,-2,0,6];
  // The vertex is (2, −2). Reflect the endpoints' height across it for the Bézier control.
  const y = (v: number) => 198-23*v;
  return <svg viewBox="0 0 400 372" aria-hidden="true">
    <text x="200" y="28" fontSize="22">{["Where are the zeros?", "Check a second feature", "y = 2(x − 1)(x − 3)"][index]}</text>
    {[0,1,2,3,4].map(v => <path key={v} d={`M${x(v)} 50V260`} stroke="#c2d8cf" strokeWidth="1.5" />)}
    <path d="M33 198H365 M60 46V260" stroke="#54716a" strokeWidth="2" />
    <text x="380" y="203">x</text><text x="38" y="57">y</text>
    <path d="M60 60Q200 428 340 60" stroke={green} strokeWidth="5" fill="none" />
    {values.map((v,i) => <g key={i}>
      {(v === 0 || index !== 0) && <circle cx={x(i)} cy={y(v)} r="8" fill={v === 0 ? gold : "#ffffff"} stroke={v === 0 ? rust : green} strokeWidth="3" />}
      <text x={i === 0 ? 43 : x(i)} y={i===2 ? 187 : 224}>{i}</text>
    </g>)}
    {index === 0 ? <>
      <text x="200" y="302" fontSize="23">Zeros at 1 and 3</text>
      <text x="200" y="342">Which point tells us the scale?</text>
    </> : <>
      <rect x="12" y="273" width="376" height="86" rx="11" fill="#dcefe6" />
      <text x="40" y="303">x</text><text x="40" y="344">y</text>
      {values.map((v,i) => <g key={i} fill={i === 0 ? rust : green}>
        <text x={92+i*65} y="303">{i}</text><text x={92+i*65} y="344">{v}</text>
      </g>)}
    </>}
  </svg>;
}
