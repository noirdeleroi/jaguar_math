type View = { alternate: boolean };

const green = "#156044";
const mint = "#cce7d8";
const gold = "#f3c76a";

export const rateDiagrams = {
  mixRatio: {
    labels: ["One batch", "Double it"],
    captions: [
      "Two gold cups of juice and three cups of water make five cups. Juice is two fifths of the drink.",
      "Four cups of juice and six of water make ten cups. The share stays the same because 4/10 equals 2/5.",
    ],
    Drawing: MixRatio,
  },
  feeGraph: {
    labels: ["Hourly only", "Add a fee"],
    captions: [
      "The line starts at zero. One hour costs 3 dollars and two hours cost 6, exactly twice as much.",
      "The line now starts at 4 dollars. The cost rises from 7 to 10 dollars when the time doubles, so the total is no longer proportional.",
    ],
    Drawing: FeeGraph,
  },
  unitGrid: {
    labels: ["One edge", "Full area"],
    captions: [
      "Ten tiles, each 10 cm wide, span the 100 cm edge of a square mat.",
      "Ten rows of ten tiles cover the mat. Each tile covers 100 cm², so 100 tiles cover 10,000 cm².",
    ],
    Drawing: UnitGrid,
  },
};

function MixRatio({ alternate }: View) {
  return <svg viewBox="0 0 400 243" aria-hidden="true">
    <text x="96" y="27">Juice</text>
    <text x="265" y="27">Water</text>
    {[0, 1].map(row => <g key={row} opacity={row && !alternate ? 0.25 : 1}>
      {[0, 1, 2, 3, 4].map(i =>
        <g key={i} transform={`translate(${62 + 68 * i} ${42 + row * 65})`}>
          <path d="M-24 0H24L19 51H-19Z" fill="white" stroke={green} strokeWidth="2" />
          {(!row || alternate) && <path d="M-21 11H21L17 49H-17Z" fill={i < 2 ? gold : "#9dd4e2"} />}
        </g>)}
    </g>)}
    <text x="200" y="194">{alternate ? "4 + 6 = 10 cups" : "2 + 3 = 5 cups"}</text>
    <text x="200" y="228" fontSize="23">{alternate ? "4/10 = 2/5 juice" : "2/5 juice"}</text>
  </svg>;
}

function FeeGraph({ alternate }: View) {
  const fee = alternate ? 4 : 0;
  const Y = (cost: number) => 216 - cost * 13;
  return <svg viewBox="0 0 400 283" aria-hidden="true">
    <text x="81" y="24">Dollars</text>
    <text x="276" y="24">{alternate ? "C = 3h + 4" : "C = 3h"}</text>
    <path d="M62 40V216H367" stroke={green} fill="none" strokeWidth="2" />
    <path d={`M62 ${Y(fee)}L344 ${Y(9 + fee)}`} stroke={green} strokeWidth="5" />
    {[0, 1, 2, 3].map(h => {
      const x = 62 + 94 * h;
      const cost = 3 * h + fee;
      return <g key={h}>
        {h > 0 && <path d={`M62 ${Y(cost)}H${x}V216`} stroke="#638873" strokeWidth="2" strokeDasharray="5 5" fill="none" />}
        <circle cx={x} cy={Y(cost)} r="8" fill={gold} stroke={green} strokeWidth="2" />
        <text x="36" y={Y(cost) + 6}>{cost}</text>
        <text x={x} y="242">{h}</text>
      </g>;
    })}
    <text x="208" y="274">Hours</text>
  </svg>;
}

function UnitGrid({ alternate }: View) {
  return <svg viewBox="0 0 400 294" aria-hidden="true">
    <text x="200" y="24">1 m = 100 cm</text>
    <path d="M95 43V35H305V43" stroke={green} strokeWidth="2" fill="none" />
    <rect x="95" y="48" width="210" height="210" fill={alternate ? mint : "white"} />
    <rect x="95" y="48" width="210" height="21" fill={gold} />
    {Array.from({ length: 11 }, (_, i) => <path key={i}
      d={`M95 ${48 + i * 21}h210M${95 + i * 21} 48v210`} stroke={green} strokeWidth="1.4" />)}
    <text x="48" y="65">10 cm</text>
    <path d="M81 48H88V69H81" stroke={green} strokeWidth="2" fill="none" />
    <text x="200" y="285">{alternate ? "10 × 10 = 100 tiles" : "10 tiles in a row"}</text>
  </svg>;
}
