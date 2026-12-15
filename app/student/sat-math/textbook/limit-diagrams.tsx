type View = { alternate: boolean };

const green = "#156044";
const mint = "#cce7d8";
const gold = "#f3c76a";

export const limitDiagrams = {
  nearTarget: {
    labels: ["Near", "Closer"],
    captions: [
      "At inputs 1.5 and 2.5 the heights are 2.5 and 3.5. Both are half a unit from 3.",
      "At inputs 1.9 and 2.1 the heights are 2.9 and 3.1. Both are now within a tenth of 3.",
    ],
    Drawing: NearTarget,
  },
  continuityFix: {
    labels: ["Gap", "Repair"],
    captions: [
      "Both sides approach the open circle at (2, 3). The filled dot gives f(2) = 5.",
      "Move the filled dot to (2, 3). The value and the two one-sided limits agree.",
    ],
    Drawing: ContinuityFix,
  },
  factorLimit: {
    labels: ["Quotient", "Cancel"],
    captions: [
      "The graph has a hole at (2, 4). Substituting 2 into the quotient gives 0/0.",
      "Cancel the common factor away from 2. The line still approaches 4 at the excluded input.",
    ],
    Drawing: FactorLimit,
  },
};

function NearTarget({ alternate }: View) {
  const dx = alternate ? 24 : 120;
  const dy = dx / 2;
  return <svg viewBox="0 0 400 256" aria-hidden="true">
    <text x="200" y="24">y = x + 1</text>
    <path d="M30 122H370 M200 43V201" stroke={green} strokeDasharray="6 5" strokeWidth="2" />
    <path d="M44 200L356 44" stroke={green} strokeWidth="4" />
    <circle cx="200" cy="122" r="8" fill="white" stroke={green} strokeWidth="3" />
    <text x="43" y="109">3</text><text x="200" y="225">2</text>
    {[-1, 1].map(s => {
      const x = 200 + s * dx;
      const y = 122 - s * dy;
      return <g key={s}>
        <path d={`M${x} ${y}V201`} stroke={green} strokeWidth="2" />
        <circle cx={x} cy={y} r="8" fill={gold} stroke={green} strokeWidth="2" />
        <text x={alternate ? x + s * 36 : x - 26} y={alternate ? 128 + s * 27 : y - 16}>
          {3 + s * dy / 120}
        </text>
        <text x={x + s * 10} y="245">{2 + s * dx / 240}</text>
      </g>;
    })}
  </svg>;
}

function HoleGraph({ height, fixed = false, displaced = false }: {
  height: number; fixed?: boolean; displaced?: boolean;
}) {
  return <>
    <path d="M60 26V218H361" stroke={green} fill="none" strokeWidth="2" />
    <path d="M60 136H200V218" fill="none" stroke={green} strokeWidth="2" strokeDasharray="6 5" />
    <path d="M60 218L350 48.14" stroke={green} strokeWidth="4" />
    <text x="37" y="143">{height}</text>
    <text x="37" y="225">{height - 2}</text>
    <text x="60" y="244">0</text>
    <text x="200" y="244">2</text>
    <text x="272" y="173">(2, {height})</text>
    <circle cx="200" cy="136" r="9" fill={fixed ? gold : "white"} stroke={green} strokeWidth="3" />
    {displaced && <>
      <circle cx="200" cy="54" r="9" fill={gold} stroke={green} strokeWidth="3" />
      <text x="258" y="60">(2, 5)</text>
    </>}
  </>;
}

function ContinuityFix({ alternate }: View) {
  return <svg viewBox="0 0 400 263" aria-hidden="true">
    <HoleGraph height={3} fixed={alternate} displaced={!alternate} />
  </svg>;
}

function FactorLimit({ alternate }: View) {
  return <svg viewBox="0 0 400 275" aria-hidden="true">
    <HoleGraph height={4} />
    <rect x="85" y="25" width="215" height="48" rx="8" fill={mint} />
    <text x="192" y="56">{alternate ? "x + 2,  x ≠ 2" : "(x² − 4) / (x − 2)"}</text>
  </svg>;
}
