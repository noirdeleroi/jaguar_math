type View = { alternate: boolean };

const green = "#156044";
const mint = "#cce7d8";
const gold = "#f3c76a";

export const eventDiagrams = {
  coinPaths: {
    labels: ["One path", "Both paths"],
    captions: [
      "Heads then tails follows two branches with probability ½ each. Multiplying gives ¼ for the gold path.",
      "Tails then heads adds another ¼. The two gold paths give a total of ½ for exactly one head.",
    ],
    Drawing: CoinPaths,
  },
  ticketFilter: {
    labels: ["All tickets", "Even only"],
    captions: [
      "Two gold tickets, 6 and 8, win among eight possibilities. The probability is 2/8, or ¼.",
      "The odd tickets drop out. Both winners remain among four even tickets, so the chance becomes 2/4, or ½.",
    ],
    Drawing: TicketFilter,
  },
  rateMatch: {
    labels: ["Equal rates", "Move a star"],
    captions: [
      "Two of four gold cards have stars, matching six of twelve overall. Knowing the color leaves the probability unchanged.",
      "Three of four gold cards now have stars. The overall chance stays at ½ while the chance among gold cards rises to ¾.",
    ],
    Drawing: RateMatch,
  },
  choiceTree: {
    labels: ["All outfits", "No gold C"],
    captions: [
      "Each shirt leads to caps A, B and C. The six endpoints represent six different outfits.",
      "Remove the gold shirt with cap C. Three green outfits and two gold outfits leave five possible choices.",
    ],
    Drawing: ChoiceTree,
  },
};

function CoinPaths({ alternate }: View) {
  return <svg viewBox="0 0 400 268" aria-hidden="true">
    <text x="67" y="24">Start</text><text x="188" y="24">Flip 1</text><text x="314" y="24">Flip 2</text>
    {[0, 1].map(i => {
      const y = 85 + 100 * i;
      const active = i === 0 || alternate;
      return <g key={i}>
        <path d={`M67 135L188 ${y}`} stroke={active ? "#b17915" : "#86a291"} strokeWidth={active ? 5 : 2} />
        {[0, 1].map(j => {
          const end = y + (j ? 25 : -25);
          const win = active && i !== j;
          return <g key={j}>
            <path d={`M188 ${y}L290 ${end}`} stroke={win ? "#b17915" : "#86a291"} strokeWidth={win ? 5 : 2} />
            <rect x="281" y={end - 20} width="66" height="40" rx="8" stroke={green} fill={win ? gold : "white"} />
            <text x="314" y={end + 7}>{i ? "T" : "H"}{j ? "T" : "H"}</text>
          </g>;
        })}
        <circle cx="188" cy={y} r="21" fill={active ? gold : mint} stroke={green} strokeWidth="2" />
        <text x="188" y={y + 7}>{i ? "T" : "H"}</text>
      </g>;
    })}
    <circle cx="67" cy="135" r="12" fill={green} />
    <text x="200" y="257" fontSize="23">{alternate ? "¼ + ¼ = ½" : "½ × ½ = ¼"}</text>
  </svg>;
}

function TicketFilter({ alternate }: View) {
  return <svg viewBox="0 0 400 212" aria-hidden="true">
    {Array.from({ length: 8 }, (_, i) => <g key={i} opacity={alternate && i % 2 === 0 ? 0.2 : 1}
      transform={`translate(${62 + (i % 4) * 92} ${45 + Math.floor(i / 4) * 79})`}>
      <path d="M-39 -30H39V-8a8 8 0 0 0 0 16V30H-39V8a8 8 0 0 0 0 -16Z"
        fill={i === 5 || i === 7 ? gold : mint} stroke={green} strokeWidth="2" />
      <text y="9" fontSize="26">{i + 1}</text>
      {alternate && i % 2 === 0 && <path d="M-25 20L25 -20" stroke={green} strokeWidth="3" />}
    </g>)}
    <text x="200" y="195" fontSize="23">{alternate ? "2 winners out of 4" : "2 winners out of 8"}</text>
  </svg>;
}

function RateMatch({ alternate }: View) {
  const stars = alternate ? [0, 1, 2, 5, 7, 8] : [0, 1, 4, 5, 7, 8];
  return <svg viewBox="0 0 400 280" aria-hidden="true">
    {Array.from({ length: 12 }, (_, i) => <g key={i}
      transform={`translate(${87 + (i % 4) * 75} ${38 + Math.floor(i / 4) * 61})`}>
      <rect x="-29" y="-25" width="58" height="50" rx="8" stroke={green} strokeWidth="2" fill={i < 4 ? gold : mint} />
      {stars.includes(i) && <path d="M0 -18L5 -6L18 -5L8 4L11 17L0 10L-11 17L-8 4L-18 -5L-5 -6Z" fill={green} />}
    </g>)}
    <text x="200" y="222">All cards · 6/12 = ½</text>
    <text x="200" y="261">{alternate ? "Gold cards · 3/4 = ¾" : "Gold cards · 2/4 = ½"}</text>
  </svg>;
}

function ChoiceTree({ alternate }: View) {
  return <svg viewBox="0 0 400 263" aria-hidden="true">
    <text x="200" y="26">Choose a shirt, then a cap</text>
    {["Green", "Gold"].map((shirt, i) => <g key={shirt} transform={`translate(${110 + 180 * i} 0)`}>
      {["A", "B", "C"].map((cap, j) => {
        const x = (j - 1) * 54;
        const removed = alternate && i === 1 && j === 2;
        return <g key={cap} opacity={removed ? 0.25 : 1}>
          <path d={`M0 86L${x} 159`} stroke={green} strokeWidth="2" strokeDasharray={removed ? "4 4" : undefined} />
          <circle cx={x} cy="169" r="22" fill="white" stroke={green} strokeWidth="2" />
          <text x={x} y="176">{cap}</text>
          {removed && <path d={`M${x - 16} 185l32 -32`} stroke={green} strokeWidth="4" />}
        </g>;
      })}
      <rect x="-57" y="44" width="114" height="51" rx="10" fill={i ? gold : mint} />
      <text y="77">{shirt}</text>
    </g>)}
    <text x="200" y="238" fontSize="22">{alternate ? "3 + 2 = 5 outfits" : "3 + 3 = 6 outfits"}</text>
  </svg>;
}
