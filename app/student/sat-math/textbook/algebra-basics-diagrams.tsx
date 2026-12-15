const green = "#15604e";
const blue = "#225ea1";
const gold = "#ffd37f";
const mint = "#d5eade";

type Step = { index: number };

function TermParts({ index }: Step) {
  return <svg viewBox="0 0 400 204" aria-hidden="true">
    <text x="200" y="29">3 bags and 2 loose beads</text>
    {[0,1,2].map(i => <g key={i} transform={`translate(${34+i*80} 54)`}>
      <path d="M18 0H46L39 14Q85 76 32 76Q-21 76 25 14Z" fill={green} />
      <path d="M20 14H44" stroke={gold} strokeWidth="5" />
      <text x="32" y="56" fill="white" fontSize="26">{["x","4","7"][index]}</text>
    </g>)}
    <text x="278" y="103" fontSize="32">+</text>
    {[320,357].map(x => <circle key={x} cx={x} cy="94" r="14" fill={gold} stroke="#87520f" strokeWidth="2" />)}
    <text x="200" y="182" fontSize="26">{["3x + 2","3 × 4 + 2 = 14","3 × 7 + 2 = 23"][index]}</text>
  </svg>;
}

function PackTiles({ index }: Step) {
  const split = index > 0;
  return <svg viewBox="0 0 400 243" aria-hidden="true">
    <text x="200" y="28" fontSize="24">{["3(x + 2)", "3 × x   +   3 × 2", "3x + 6"][index]}</text>
    {[0,1,2].map(i => <g key={i} transform={`translate(0 ${48+54*i})`}>
      {!split && <rect x="48" width="304" height="50" fill="#fffdf6" stroke="#7d978a" rx="8" />}
      <rect x={split ? 30 : 57} y="6" width="177" height="38" rx="6" fill={green} />
      <text x={split ? 118 : 145} y="32" fill="white" fontSize="25">x</text>
      {[0,1].map(j => <g key={j} transform={`translate(${(split ? 278 : 247)+j*50} 6)`}>
        <rect width="38" height="38" fill={gold} rx="6" />
        <text x="19" y="26">1</text>
      </g>)}
    </g>)}
    {split && <text x="241" y="137" fontSize="31">+</text>}
    <text x="200" y="233">{["3 identical rows","Count each column","3 bars and 6 units"][index]}</text>
  </svg>;
}

function GroupTokens({ index }: Step) {
  const rows = [
    ["x","x","1","x","x","x","1","1"],
    ["x","x","x","x","x","1","1","1"],
    ["5x","3"],
  ][index];
  return <svg viewBox="0 0 400 190" aria-hidden="true">
    <text x="200" y="31" fontSize="24">2x + 1 + 3x + 2</text>
    {rows.map((label,i) => {
      const bar = label.includes("x");
      const width = index===2 ? 124 : 40;
      return <g key={i} transform={`translate(${index===2 ? 38+i*200 : 12+i*48} 99)`}>
        <rect y={bar ? -42 : -20} width={width} height={bar ? 84 : 40} rx="8" fill={bar ? green : gold} />
        <text x={width/2} y="8" fill={bar ? "white" : green} fontSize="24">{label}</text>
      </g>;
    })}
    {index===2 && <text x="200" y="109" fontSize="32">+</text>}
    <text x="200" y="177">{["Read each term","5 variable tiles and 3 units","5x + 3"][index]}</text>
  </svg>;
}

function ClearThirds({ index }: Step) {
  const rows = index===0 ? 1 : 3;
  return <svg viewBox="0 0 400 250" aria-hidden="true">
    <text x="200" y="29" fontSize="24">{["x/3 + 1 = 4","x + 3 = 12","x = 9"][index]}</text>
    {Array.from({length:rows},(_,i) => <g key={i} transform={`translate(0 ${(rows===1?105:48)+i*54})`}>
      <rect x="20" width="104" height="46" rx="6" fill={green} />
      <text x="72" y="30" fill="white">{index===2 ? "3" : "x/3"}</text>
      <text x="200" y="31" fontSize="25">=</text>
      {[144,234,273,312,351].map(x => <g key={x} opacity={index===2 && (x===144 || x===351) ? .28 : 1}>
        <rect x={x} y="7" width="32" height="32" rx="6" fill={gold} />
        <text x={x+16} y="30">1</text>
        {index===2 && (x===144 || x===351) && <path d={`M${x} 39l32 -32`} stroke="#73280e" strokeWidth="4" />}
      </g>)}
    </g>)}
    <text x="200" y="236">{["One copy","Three copies","Remove 3 from each side"][index]}</text>
  </svg>;
}

function PowerSteps({ index }: Step) {
  return <svg viewBox="0 0 400 207" aria-hidden="true">
    {["2²","2¹","2⁰","2⁻¹","2⁻²"].map((base,i) => {
      const current = i===index+2;
      return <g key={i} transform={`translate(${44+i*78} 0)`}>
        <rect x="-33" y="48" width="66" height="114" rx="10" fill={current ? gold : mint} />
        <text y="88" fontSize="28">{base}</text>
        <path d="M-22 103H22" stroke={green} />
        <text y="139" fontSize="24">{["4","2","1","1/2","1/4"][i]}</text>
        {i>0 && <g fill={current ? blue : green}>
          <text x="-39" y="28">÷ 2</text>
          <path d="M-64 179h40v-7l13 10-13 10v-7h-40Z" />
        </g>}
      </g>;
    })}
  </svg>;
}

export const algebraBasicsDiagrams = {
  termParts: {
    labels: ["Unknown", "x = 4", "x = 7"],
    captions: [
      "Each bag holds x beads. The 3 counts bags and the 2 counts loose beads.",
      "With four beads per bag, three bags hold twelve. Add the two loose beads to get fourteen.",
      "With seven beads per bag, the total rises to twenty-three. The two loose beads stay the same.",
    ],
    Drawing: TermParts,
  },
  packTiles: {
    labels: ["Rows", "Split", "Total"],
    captions: [
      "Each row contains one bar worth x and two unit tiles. There are three copies of the whole row.",
      "Separate the bars from the units. Both groups still have three rows.",
      "Count three bars and six units. The total is 3x + 6 for any bar value x.",
    ],
    Drawing: PackTiles,
  },
  groupTokens: {
    labels: ["Start", "Sort", "Combine"],
    captions: [
      "Read from left to right. Two x tiles and one unit come first, then three x tiles and two units.",
      "Move all five x tiles together. The three unit tiles form their own group.",
      "Replace each group by its total. Five copies of x plus three units give 5x + 3.",
    ],
    Drawing: GroupTokens,
  },
  clearThirds: {
    labels: ["Start", "× 3", "− 3"],
    captions: [
      "One third of x and a single unit together equal four units.",
      "Make three copies of both sides. Three thirds form x, the single unit becomes three, and four becomes twelve.",
      "Cross out three units on each side. The three parts of x together equal nine.",
    ],
    Drawing: ClearThirds,
  },
  powerSteps: {
    labels: ["Zero", "−1", "−2"],
    captions: [
      "Move one step right from 2 to the first power. Divide 2 by 2 to get 1 at exponent zero.",
      "Divide 1 by 2. The first negative exponent gives one half.",
      "Divide one half by 2 again. Two to the power of negative two equals one quarter.",
    ],
    Drawing: PowerSteps,
  },
};
