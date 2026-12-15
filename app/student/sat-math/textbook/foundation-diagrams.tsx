type DrawingProps = { alternate: boolean };

export const foundationDiagrams = {
  powerBase: {
    labels: ["−3²", "(−3)²"],
    captions: [
      "Only the 3 is squared. The minus sign on the outside takes the opposite of 9.",
      "The entire group is squared. Both factors are negative, giving a positive product.",
    ],
    Drawing: PowerBase,
  },
  hundredthsGrid: {
    labels: ["Quarters", "Hundredths"],
    captions: [
      "Three of the four equal squares are shaded. Each square is one quarter of the sheet.",
      "Each quarter holds 25 small squares. The same shaded region now covers 75 of the 100 squares.",
    ],
    Drawing: HundredthsGrid,
  },
  powersOfTen: {
    labels: ["Positive power", "Negative power"],
    captions: [
      "Multiply by 10 twice. The 3 moves from the ones place to the hundreds place.",
      "Divide by 10 twice. The 3 moves from the ones place to the hundredths place.",
    ],
    Drawing: PowersOfTen,
  },
  integerLine: {
    labels: ["Add −3", "Subtract −3"],
    captions: [
      "Start at −1 and take three steps left. Adding −3 lands you at −4.",
      "Start at −1 and reverse the move. Subtracting −3 takes you three steps right to 2.",
    ],
    Drawing: IntegerLine,
  },
  fractionStrips: {
    labels: ["Halves & thirds", "Sixths"],
    captions: [
      "The shaded pieces have different lengths. Can you find a smaller unit that fits evenly into both?",
      "The first piece covers three sixths and the second covers two. Together they fill five sixths of one bar.",
    ],
    Drawing: FractionStrips,
  },
  decimalTrade: {
    labels: ["Start", "Trade 1 tenth"],
    captions: [
      "Three ones, four tenths and zero hundredths give 3.40. Can you make seven hundredths available to subtract?",
      "Exchange one tenth for ten hundredths. You still have 3.40, and now you can subtract seven hundredths.",
    ],
    Drawing: DecimalTrade,
  },
};

const green = "#176451", gold = "#ffcd72", copper = "#904510", pale = "#dee8e1";

function PowerBase({ alternate }: DrawingProps) {
  return <svg viewBox="0 0 400 202" aria-hidden="true">
    <rect x={alternate ? 147 : 187} y="10" width={alternate ? 106 : 26} height="44" rx="6" fill={gold} />
    <g fontSize="31" fontFamily="Georgia, serif">
      <text x="200" y="42">{alternate ? "(−3)" : "3"}</text>
      {!alternate && <text x="172" y="42">−</text>}
      <text x={alternate ? 262 : 224} y="30" fontSize="22">2</text>
    </g>
    <path d="M200 55 V69 M154 88 V69 H246 V88" stroke={copper} strokeWidth="2" fill="none" />
    {[154, 246].map(x => <g key={x}>
      <rect x={x - 31} y="88" width="62" height="42" rx="6" fill={gold} />
      <text x={x} y="117" fontSize="24">{alternate ? "−3" : "3"}</text>
    </g>)}
    <text x="200" y="117" fontSize="25">×</text>
    {!alternate && <g fontSize="30"><text x="94" y="118">− (</text><text x="292" y="118">)</text></g>}
    <text x="200" y="179" fontSize="29">{alternate ? "= 9" : "= −9"}</text>
  </svg>;
}

function HundredthsGrid({ alternate }: DrawingProps) {
  return <svg viewBox="0 0 400 226" aria-hidden="true">
    <g transform="translate(12 13)">
      <rect width="200" height="200" fill={pale} />
      <path d="M0 0 H200 V100 H100 V200 H0Z" fill={green} />
      {alternate && Array.from({ length: 9 }, (_, i) => {
        const p = (i + 1) * 20;
        return <path key={p} d={`M0 ${p}h200 M${p} 0v200`} stroke="#a6c6b9" />;
      })}
      <path d="M100 0V200 M0 100H200" stroke="#f5f5eb" strokeWidth="4" />
      {!alternate && <g fill="white" fontSize="27">
        <text x="50" y="59">¼</text><text x="150" y="59">¼</text><text x="50" y="159">¼</text>
      </g>}
    </g>
    <text x="305" y="69" fontSize="30">{alternate ? "75" : "3"}</text>
    <path d="M263 83H347" stroke={green} strokeWidth="3" />
    <text x="305" y="119" fontSize="30">{alternate ? "100" : "4"}</text>
    <text x="305" y="174" fontSize="28" fill={copper}>= 0.75</text>
  </svg>;
}

function PowersOfTen({ alternate }: DrawingProps) {
  const values = alternate ? ["3.2", "0.32", "0.032"] : ["3.2", "32", "320"];
  return <svg viewBox="0 0 400 160" aria-hidden="true">
    <text x="200" y="34" fontSize="26">{alternate ? "3.2 × 10⁻²" : "3.2 × 10²"}</text>
    {[124, 276].map(x => <g key={x}>
      <text x={x} y="82" fill={copper}>{alternate ? "÷ 10" : "× 10"}</text>
      <path d={`M${x - 22} 108 h44 m-9 -8 l9 8 -9 8`} stroke={copper} strokeWidth="3" fill="none" />
    </g>)}
    {values.map((value, i) => <g key={i} transform={`translate(${48 + i * 152} 108)`}>
      <rect x="-45" y="-27" width="90" height="54" rx="8" fill={i === 2 ? green : pale} />
      <text y="8" fontSize="23" fill={i === 2 ? "white" : green}>{value}</text>
    </g>)}
  </svg>;
}

function IntegerLine({ alternate }: DrawingProps) {
  const end = alternate ? 2 : -4;
  const position = (n: number) => 200 + 39 * (n + 1);
  return <svg viewBox="0 0 400 182" aria-hidden="true">
    <text x="200" y="33" fontSize="25">{alternate ? "−1 − (−3) = 2" : "−1 + (−3) = −4"}</text>
    <path d="M20 118H380" stroke={green} strokeWidth="3" />
    {[-5, -4, -3, -2, -1, 0, 1, 2, 3].map(n => <g key={n} transform={`translate(${position(n)} 118)`}>
      <path d="M0 -8V8" stroke={green} strokeWidth={n === 0 ? 4 : 2} />
      <text y="39" fontSize="21" fill={n === end ? copper : green}>{String(n).replace("-", "−")}</text>
    </g>)}
    <g transform={`translate(200 0) scale(${alternate ? 1 : -1} 1)`} fill="none" stroke={copper} strokeWidth="3">
      {[0, 39, 78].map(x => <path key={x} d={`M${x} 104 q19.5 -75 39 0 m-10 -7 l10 7 5 -11`} />)}
    </g>
    <circle cx="200" cy="118" r="8" fill={green} />
    <circle cx={position(end)} cy="118" r="8" stroke={copper} strokeWidth="3" fill={gold} />
  </svg>;
}

function FractionStrips({ alternate }: DrawingProps) {
  function strip(y: number, label: string, pieces: number, filled: number, color: string) {
    const width = 288 / pieces;
    return <g transform={`translate(94 ${y})`}>
      <text x="-45" y="29" fontSize="22">{label}</text>
      {Array.from({ length: pieces }, (_, i) => <rect key={i} x={i * width} width={width - 3}
        height="44" rx="4" fill={i >= filled ? pale : (color === "both" ? (i < 3 ? green : gold) : color)} />)}
    </g>;
  }
  return <svg viewBox={alternate ? "0 0 400 212" : "0 0 400 140"} aria-hidden="true">
    {alternate ? <>
      {strip(16, "3/6", 6, 3, green)}
      {strip(78, "+ 2/6", 6, 2, gold)}
      <path d="M12 135H380" stroke="#829b91" strokeWidth="2" />
      {strip(148, "= 5/6", 6, 5, "both")}
    </> : <>
      {strip(16, "1/2", 2, 1, green)}
      {strip(78, "+ 1/3", 3, 1, gold)}
    </>}
  </svg>;
}

function DecimalTrade({ alternate }: DrawingProps) {
  const columns = [
    { name: "Ones", count: 3, color: green },
    { name: "Tenths", count: alternate ? 3 : 4, color: copper },
    { name: "Hundredths", count: alternate ? 10 : 0, color: "#205cab" },
  ];
  return <svg viewBox="0 0 400 225" aria-hidden="true">
    <text x="200" y="32" fontSize="27">3.40</text>
    {columns.map(({ name, count, color }, i) => <g key={name} transform={`translate(${70 + 130 * i} 53)`}>
      <rect x="-63" width="126" height="158" rx="7" fill="white" />
      <text y="30" fill={color} fontSize="18">{name}</text>
      <text y="70" fill={color} fontSize="29">{count}</text>
      {Array.from({ length: count }, (_, j) => {
        const rowSize = Math.min(count, 5);
        return <circle key={j} cx={(j % rowSize - (rowSize - 1) / 2) * 22}
          cy={count > 5 ? 101 + Math.floor(j / 5) * 24 : 113} r="9" fill={color} />;
      })}
    </g>)}
  </svg>;
}
