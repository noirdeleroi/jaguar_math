const green = "#15604e";
const blue = "#225ea1";
const gold = "#ffd37f";
const paper = "#fffdf6";

function cells(count: number) {
  return Array.from({ length: count }, (_,i) => i);
}

function FactorRows({ index }: { index: number }) {
  const width = [6,4,5][index];
  return <svg viewBox="0 0 400 232" aria-hidden="true">
    <text x="200" y="25">{["2 × 6 = 12", "3 × 4 = 12", "2 × 5 + 2 = 12"][index]}</text>
    <g transform={`translate(${200-width*27} ${index === 0 ? 83 : 52})`}>
      {cells(12).map(i => <g key={i} transform={`translate(${(i%width)*54} ${Math.floor(i/width)*54})`}>
        <rect x="2" y="2" width="50" height="50" rx="9" fill={index===2 && i>=10 ? gold : green} />
        <circle cx="27" cy="27" r="9" fill={index===2 && i>=10 ? "#784319" : "#b6e4cf"} />
      </g>)}
      {index===2 && <text x="187" y="142" fill="#874708">2 left over</text>}
    </g>
  </svg>;
}

function CommonGroups({ index }: { index: number }) {
  if (index === 0) return <svg viewBox="0 0 400 242" aria-hidden="true">
    <text x="200" y="27">8 green + 12 blue</text>
    {cells(4).map(i => <g key={i} transform={`translate(${12+i*96} 48)`}>
      <rect width="86" height="132" rx="15" fill={paper} stroke="#96ac9e" strokeWidth="2" />
      {[25,61].map(x => <circle key={x} cx={x} cy="33" r="14" fill={green} />)}
      {[19,43,67].map(x => <rect key={x} x={x-9} y="71" width="18" height="40" rx="4" fill={blue} />)}
    </g>)}
    <text x="200" y="217">4 identical kits</text>
  </svg>;
  return <svg viewBox="0 0 400 242" aria-hidden="true">
    <text x="200" y="26">Minutes since the start</text>
    <rect x="344" y="42" width="46" height="152" rx="12" fill={gold} />
    {[8,12].map((gap,i) => <g key={gap} transform={`translate(0 ${86+i*77})`}>
      <text x="100" y="-22">Every {gap} min</text>
      <path d="M31 0H367" stroke="#75998b" strokeWidth="3" />
      {cells(24/gap+1).map(j => <circle key={j} cx={31+gap*j*14} cy="0" r="10" fill={i ? blue : green} />)}
    </g>)}
    {[0,8,12,16,24].map(t => <text key={t} x={31+t*14} y="219">{t}</text>)}
  </svg>;
}

function FractionGroups({ index }: { index: number }) {
  const parts = [12,6,3][index];
  return <svg viewBox="0 0 400 220" aria-hidden="true">
    {[12,parts].map((n,i) => <g key={i} transform={`translate(20 ${i*107})`}>
      <text x="180" y="30">{2*n/3} of {n} equal parts</text>
      {cells(n).map(j => <rect key={j} x={j*360/n} y="46" width={360/n} height="48"
        fill={j<2*n/3 ? green : paper} stroke={paper} strokeWidth="3" />)}
      <rect x="0" y="46" width="360" height="48" stroke={green} fill="none" strokeWidth="2"/>
    </g>)}
  </svg>;
}

function SquareAndCube({ index }: { index: number }) {
  return <svg viewBox="0 0 400 284" aria-hidden="true">
    <text x="200" y="25">{index ? "3 layers of 9" : "3 rows of 3"}</text>
    <g transform={index ? "translate(92 105)" : "translate(122 62) scale(1.3)"}>
      {cells(9).map(i => <g key={i}>
        <rect x={40*(i%3)} y={40*Math.floor(i/3)} width="40" height="40" fill={green} stroke={paper} strokeWidth="2" />
        {index===1 && <>
          <rect transform="matrix(1 0 .8 -.5 0 0)" x={40*(i%3)} y={40*Math.floor(i/3)} width="40" height="40" fill={gold} stroke={paper} strokeWidth="2"/>
          <rect transform="matrix(.8 -.5 0 1 120 0)" x={40*(i%3)} y={40*Math.floor(i/3)} width="40" height="40" fill={blue} stroke={paper} strokeWidth="2"/>
        </>}
      </g>)}
    </g>
    <text x="200" y="265">{index ? "3³ = 27 unit cubes" : "3² = 9 unit squares"}</text>
  </svg>;
}

export const arithmeticDiagrams = {
  factorRows: {
    labels: ["6 across", "4 across", "5 across"],
    captions: [
      "Two full rows of six use all 12 tiles. Both 2 and 6 are factors of 12.",
      "Three rows of four work too. The arrangement changes but the total stays 12.",
      "Five tiles per row leaves two tiles in a short row. That rules out 5 as a factor.",
    ],
    Drawing: FactorRows,
  },
  commonGroups: {
    labels: ["Equal kits", "Two timers"],
    captions: [
      "Each kit gets two green counters and three blue blocks. Four is the greatest number of identical kits.",
      "The timers start together at zero. Their first shared ring after that is at 24 minutes.",
    ],
    Drawing: CommonGroups,
  },
  fractionGroups: {
    labels: ["Twelfths", "Sixths", "Thirds"],
    captions: [
      "Eight of the twelve equal pieces are shaded. Watch the right edge of the green region.",
      "Group pieces in pairs. Eight shaded pieces become four shaded pairs, out of six pairs.",
      "Group the original pieces in fours. Two of three groups are green. The shaded length never changed.",
    ],
    Drawing: FractionGroups,
  },
  squareAndCube: {
    labels: ["Square", "Cube"],
    captions: [
      "Three rows with three tiles per row cover nine square units.",
      "Each horizontal layer has nine cubes. Count all three layers, including the cubes hidden from view.",
    ],
    Drawing: SquareAndCube,
  },
};
