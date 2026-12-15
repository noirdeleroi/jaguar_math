type View = { alternate: boolean };

const green = "#156044";
const mint = "#cce7d8";
const gold = "#f3c76a";

export const sequenceDiagrams = {
  sequenceSteps: {
    labels: ["Add 2", "Double"],
    captions: [
      "The terms are 3, 5, 7 and 9. The top of each bar rises by the same amount.",
      "The terms are 3, 6, 12 and 24. Each bar is twice as tall as the previous one.",
    ],
    Drawing: SequenceSteps,
  },
  binomialChoices: {
    labels: ["One x", "Two x’s"],
    captions: [
      "Each row picks x from a different factor. The three products add up to 3x.",
      "Each row leaves one factor contributing 1. The three products add up to 3x².",
    ],
    Drawing: BinomialChoices,
  },
  rowElimination: {
    labels: ["Start", "Subtract"],
    captions: [
      "Both rows have 1 in the x column. The bottom equation is x + 2y = 7.",
      "Subtract the top row from the bottom, including the totals. The new row says y = 2.",
    ],
    Drawing: RowElimination,
  },
  halfStrip: {
    labels: ["3 pieces", "5 pieces"],
    captions: [
      "The first three pieces cover seven eighths of the strip. One eighth remains blank.",
      "The fourth and fifth pieces halve the gap twice. The shaded total is 31/32.",
    ],
    Drawing: HalfStrip,
  },
};

function SequenceSteps({ alternate }: View) {
  const terms = alternate ? [3, 6, 12, 24] : [3, 5, 7, 9];
  return <svg viewBox="0 0 400 246" aria-hidden="true">
    {[0, 6, 12, 18, 24].map(value => <g key={value} transform={`translate(0 ${199 - 7 * value})`}>
      <text x="25" y="6">{value}</text>
      <path d="M48 0H378" stroke={green} opacity={value ? 0.2 : 1} strokeWidth="2" />
    </g>)}
    {terms.map((value, i) => <g key={i} transform={`translate(${93 + 80 * i} 199)`}>
      <rect x="-24" y={-7 * value} height={7 * value} width="48" rx="4"
        fill={i === 3 ? gold : mint} stroke={green} strokeWidth="2" />
      <text y={-7 * value - 9}>{value}</text>
      <text y="30">#{i + 1}</text>
    </g>)}
  </svg>;
}

function BinomialChoices({ alternate }: View) {
  return <svg viewBox="0 0 400 248" aria-hidden="true">
    {[0, 1, 2].map(i => <g key={i} transform={`translate(${62 + 85 * i} 29)`}>
      <text>(1+x)</text>
      {[0, 1, 2].map(j => {
        const takeX = alternate ? i !== j : i === j;
        return <g key={j} transform={`translate(0 ${39 + 51 * j})`}>
          <rect x="-30" y="-20" width="60" height="40" rx="7" fill={takeX ? gold : mint} />
          <text y="7">{takeX ? "x" : "1"}</text>
          <text x="43" y="7">{i === 2 ? "=" : "×"}</text>
          {i === 2 && <text x="90" y="7">{alternate ? "x²" : "x"}</text>}
        </g>;
      })}
    </g>)}
    <path d="M30 202H366" stroke={green} strokeWidth="2" />
    <text x="200" y="232">{alternate ? "x² + x² + x² = 3x²" : "x + x + x = 3x"}</text>
  </svg>;
}

function RowElimination({ alternate }: View) {
  return <svg viewBox="0 0 400 238" aria-hidden="true">
    <rect x="66" y="61" width="268" height="46" rx="8" fill={mint} />
    <rect x="66" y="117" width="268" height="46" rx="8" fill={gold} />
    <path d="M76 52H54V172H76 M324 52H346V172H324 M246 52V172"
      stroke={green} strokeWidth="3" fill="none" />
    {["x", "y", "total"].map((name, i) => <g key={name} transform={`translate(${109 + 92 * i} 0)`}>
      <text y="34">{name}</text>
      <text y="91">{[1, 1, 5][i]}</text>
      <text y="147">{(alternate ? [0, 1, 2] : [1, 2, 7])[i]}</text>
    </g>)}
    <text x="200" y="213">{alternate ? "7 − 5 = 2   →   y = 2" : "x + y = 5    •    x + 2y = 7"}</text>
  </svg>;
}

function HalfStrip({ alternate }: View) {
  const count = alternate ? 5 : 3;
  const gap = 2 ** count;
  const edge = 376 - 352 / gap;
  return <svg viewBox="0 0 400 208" aria-hidden="true">
    <text x="200" y="30">Shaded = {gap - 1}/{gap}</text>
    <rect x="24" y="56" width="352" height="74" fill="white" stroke={green} strokeWidth="3" />
    {Array.from({ length: count }, (_, i) => {
      const width = 352 / 2 ** (i + 1);
      return <g key={i}>
        <rect x={376 - width * 2} y="56" width={width} height="74"
          fill={i % 2 ? gold : mint} stroke={green} strokeWidth="2" />
        {i < 3 && <text x={376 - width * 1.5} y="100">1/{2 ** (i + 1)}</text>}
      </g>;
    })}
    <path d={`M${(edge + 376) / 2} 136V156H291`} fill="none" stroke={green} strokeWidth="2" />
    <text x="215" y="163">Gap = 1/{gap}</text>
  </svg>;
}
