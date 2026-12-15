const ink = "#154d40";
const gold = "#ffda8c";
const blue = "#205fac";
const paper = "#fffdf6";

type View = { index: number };

function WordGroups({ index }: View) {
  const parts = [["x","x","+3"], ["x","+3","x","+3"], ["x","x","−3"]][index];
  return <svg viewBox="0 0 400 230" aria-hidden="true">
    <text x="200" y="25">{["Double x, then add 3","Double the sum of x and 3","Three less than twice x"][index]}</text>
    {index === 1 && [18,206].map(x => <rect key={x} x={x} y="48" width="176" height="84" rx="14"
      stroke={blue} strokeWidth="3" strokeDasharray="6 4" fill="none" />)}
    {parts.map((part,i) => <g key={i} transform={`translate(${200 + (i-(parts.length-1)/2)*(index===1 ? 90 : 102)} 90)`}>
      <rect x="-37" y="-30" width="74" height="60" rx="9" fill={part==="x" ? ink : gold} />
      <text y="9" fontSize="26" fill={part==="x" ? "white" : ink}>{part}</text>
    </g>)}
    <text x="200" y="171" fontSize="27">{["2x + 3","2(x + 3)","2x − 3"][index]}</text>
    <text x="200" y="211">{["At x = 5, total = 13","At x = 5, total = 16","At x = 5, total = 7"][index]}</text>
  </svg>;
}

function BoundaryMarks({ index }: View) {
  const left = index===2;
  return <svg viewBox="0 0 400 185" aria-hidden="true">
    <text x="200" y="29" fontSize="26">{["x > 2","x ≥ 2","x ≤ 2"][index]}</text>
    <path d="M20 95H380" stroke={ink} strokeWidth="3" />
    {[-1,0,1,2,3,4,5].map(n => <g key={n} transform={`translate(${200+(n-2)*52} 95)`}>
      <path d="M0 -9V9" stroke={ink} strokeWidth="2.5" />
      <text y="36">{n}</text>
    </g>)}
    <g transform={left ? "translate(400 0) scale(-1 1)" : undefined}>
      <path d="M200 95H365" stroke={blue} strokeWidth="8" />
      <path d="M360 81L387 95L360 109Z" fill={blue} />
    </g>
    <circle cx="200" cy="95" r="11" stroke={blue} strokeWidth="5" fill={index===0 ? paper : blue} />
    <text x="200" y="169">{["Open circle · 2 excluded","Filled circle · 2 included","Filled circle · 2 included"][index]}</text>
  </svg>;
}

function ResponseBoxes({ index }: View) {
  const input = ["5/6",".8333","−0.833"][index];
  const count = index===2 ? 6 : 5;
  return <svg viewBox="0 0 400 185" aria-hidden="true">
    <text x="200" y="28">{["Five sixths","Five sixths as a decimal","Negative five sixths"][index]}</text>
    {Array.from({length:count},(_,i) => <g key={i} transform={`translate(${200+(i-(count-1)/2)*57} 94)`}>
      <rect x="-25" y="-35" width="50" height="70" rx="9" stroke={input[i] ? ink : "#9ab8a9"}
        strokeWidth="2" fill={input[i] === "−" ? gold : input[i] ? "#d5ede2" : paper} />
      <text y="10" fontSize="32">{input[i]}</text>
    </g>)}
    <text x="200" y="169">{input.length} of {count} characters</text>
  </svg>;
}

export const languageDiagrams = {
  wordGroups: {
    labels: ["Then add", "Group", "Less"],
    captions: [
      "Double the number, then add three once. With x equal to five, two fives plus three give thirteen.",
      "Double the entire sum. Each dashed group contains a five and a three, so two groups give sixteen.",
      "Start with twice the number and subtract three. At x equal to five, ten minus three gives seven.",
    ],
    Drawing: WordGroups,
  },
  boundaryMarks: {
    labels: ["Above 2", "At least 2", "At most 2"],
    captions: [
      "Values greater than 2 lie to the right. The open circle leaves 2 out.",
      "At least 2 includes the endpoint. Fill the circle at 2 and keep the arrow pointing right.",
      "At most 2 also includes the endpoint. The arrow points left toward smaller values.",
    ],
    Drawing: BoundaryMarks,
  },
  responseBoxes: {
    labels: ["Fraction", "Decimal", "Negative"],
    captions: [
      "The exact entry 5/6 uses three characters, including the slash. The remaining spaces can stay empty.",
      "Five sixths is a repeating decimal. Omit the leading zero and enter .8333 to fill five spaces.",
      "For negative five sixths, the minus sign gets a sixth space. The entry −0.833 keeps the leading zero.",
    ],
    Drawing: ResponseBoxes,
  },
};
