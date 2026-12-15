type View = { alternate: boolean };

const green = "#156044";
const mint = "#cce7d8";
const gold = "#f3c76a";

export const chanceDiagrams = {
  dieCondition: {
    labels: ["All rolls", "Even only"],
    captions: [
      "The gold faces are greater than 3. Three of six equally likely rolls qualify, giving a probability of one half.",
      "The faded faces are ruled out. Of the three even faces, 4 and 6 are gold, so the probability becomes two thirds.",
    ],
    Drawing: DieCondition,
  },
  conditionTable: {
    labels: ["Given bus", "Given sport"],
    captions: [
      "Follow the bus row. Among 30 riders, 18 play a sport. The fraction is 18/30, or 3/5.",
      "Follow the sport column. Among 24 athletes, 18 ride the bus. The fraction is 18/24, or 3/4.",
    ],
    Drawing: ConditionTable,
  },
  overlapCount: {
    labels: ["Both", "Either"],
    captions: [
      "Only the overlap counts. Two students both draw and sing.",
      "Count each shaded region once. Five draw only, two do both and three sing only. Ten students do at least one activity.",
    ],
    Drawing: OverlapCount,
  },
  teamPairs: {
    labels: ["Two roles", "One team"],
    captions: [
      "Read the host first and the timekeeper second. Swapping the roles gives a different assignment, for six assignments in all.",
      "Without distinct jobs, the two orders in each row give the same pair. Three teams remain.",
    ],
    Drawing: TeamPairs,
  },
  prizeShares: {
    labels: ["Payout", "After fee"],
    captions: [
      "One equal section pays 8 points. Three pay zero. The expected payout is 8 divided by 4, or 2 points.",
      "After the 3-point fee, one section nets 5 and the other three lose 3 each. The average net gain is −1 point.",
    ],
    Drawing: PrizeShares,
  },
  coinEvidence: {
    labels: ["Exactly 2", "At least 2"],
    captions: [
      "The three gold sequences have exactly two heads. Each of the eight sequences is equally likely under the fair-coin model.",
      "Include HHH as well. For a test looking for extra heads, 4 of 8 sequences count toward the p-value.",
    ],
    Drawing: CoinEvidence,
  },
};

function DieCondition({ alternate }: View) {
  return <svg viewBox="0 0 400 221" aria-hidden="true">
    {[1, 2, 3, 4, 5, 6].map(n => {
      const active = !alternate || n % 2 === 0;
      const dots = [
        ...(n % 2 ? [[0, 0]] : []),
        ...(n >= 2 ? [[-14, -14], [14, 14]] : []),
        ...(n >= 4 ? [[14, -14], [-14, 14]] : []),
        ...(n === 6 ? [[-14, 0], [14, 0]] : []),
      ];
      return <g key={n} opacity={active ? 1 : 0.2}
        transform={`translate(${105 + (n - 1) % 3 * 95} ${45 + (n > 3 ? 79 : 0)})`}>
        <rect x="-30" y="-30" width="60" height="60" rx="10" stroke={green} strokeWidth="2"
          fill={active && n > 3 ? gold : "white"} />
        {dots.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill={green} />)}
      </g>;
    })}
    <text x="200" y="199" fontSize="22">{alternate ? "2 of 3 even rolls" : "3 of 6 rolls"}</text>
  </svg>;
}

function ConditionTable({ alternate }: View) {
  const rows = [
    ["Travel", "Sport", "No sport", "Total"],
    ["Bus", 18, 12, 30],
    ["Walk", 6, 24, 30],
    ["Total", 24, 36, 60],
  ];
  return <svg viewBox="0 0 400 242" aria-hidden="true">
    {rows.map((row, i) => row.map((cell, j) => {
      const selected = alternate ? j === 1 : i === 1;
      return <g key={j} transform={`translate(${6 + j * 97} ${10 + i * 46})`}>
        <rect width="95" height="44" rx="4"
          fill={i === 1 && j === 1 ? gold : selected ? mint : "white"} />
        <text x="47.5" y="29">{cell}</text>
      </g>;
    }))}
    <rect x={alternate ? 103 : 6} y={alternate ? 10 : 56} width={alternate ? 95 : 386}
      height={alternate ? 182 : 44} rx="5" stroke={green} strokeWidth="3" fill="none" />
    <text x="200" y="229" fontSize="23">{alternate ? "18 / 24 = 3/4" : "18 / 30 = 3/5"}</text>
  </svg>;
}

function OverlapCount({ alternate }: View) {
  return <svg viewBox="0 0 400 307" aria-hidden="true">
    <rect x="10" y="6" width="380" height="252" rx="12" stroke="#8cae9c" strokeWidth="2" fill="white" />
    <text x="114" y="36">Draw</text><text x="286" y="36">Sing</text>
    {[140, 260].map(x => <circle key={x} cx={x} cy="133" r="85" fill={alternate ? mint : "none"} />)}
    <path d="M200 72.79A85 85 0 0 1 200 193.21A85 85 0 0 1 200 72.79" fill={gold} />
    {[140, 260].map(x => <circle key={x} cx={x} cy="133" r="85" fill="none" stroke={green} strokeWidth="3" />)}
    <g fontSize="25">
      <text x="112" y="141">5</text><text x="200" y="141">2</text><text x="288" y="141">3</text>
    </g>
    <text x="200" y="245">Neither = 2</text>
    <text x="200" y="294" fontSize="22">{alternate ? "5 + 2 + 3 = 10" : "Both = 2"}</text>
  </svg>;
}

function TeamPairs({ alternate }: View) {
  return <svg viewBox="0 0 400 252" aria-hidden="true">
    <text x="200" y="25">{alternate ? "Two helpers" : "Host → Timekeeper"}</text>
    {[["Ari", "Bo"], ["Ari", "Cam"], ["Bo", "Cam"]].map(([a, b], i) =>
      <g key={i} transform={`translate(200 ${65 + 55 * i})`}>
        {alternate ? <>
          <rect x="-91" y="-23" width="182" height="46" fill={mint} rx="10" />
          <text y="7">{a} + {b}</text>
        </> : <>
          <rect x="-186" y="-23" width="176" height="46" fill={mint} rx="10" />
          <rect x="10" y="-23" width="176" height="46" fill={gold} rx="10" />
          <text x="-98" y="7">{a} → {b}</text>
          <text x="98" y="7">{b} → {a}</text>
        </>}
      </g>)}
    <text x="200" y="237" fontSize="22">{alternate ? "6 ÷ 2 = 3 teams" : "3 × 2 = 6 assignments"}</text>
  </svg>;
}

function PrizeShares({ alternate }: View) {
  return <svg viewBox="0 0 400 249" aria-hidden="true">
    <circle cx="200" cy="102" r="90" fill={mint} />
    <path d="M200 102V12A90 90 0 0 1 290 102Z" fill={gold} />
    <circle cx="200" cy="102" r="90" stroke={green} strokeWidth="3" fill="none" />
    <path d="M110 102H290M200 12V192" stroke={green} strokeWidth="2" />
    {[[239, 70], [161, 70], [161, 151], [239, 151]].map(([x, y], i) =>
      <text key={i} x={x} y={y} fontSize="24">{i === 0 ? (alternate ? "+5" : "8") : (alternate ? "−3" : "0")}</text>)}
    <text x="200" y="232" fontSize="22">{alternate ? "(5 − 3 − 3 − 3) ÷ 4 = −1" : "(8 + 0 + 0 + 0) ÷ 4 = 2"}</text>
  </svg>;
}

function CoinEvidence({ alternate }: View) {
  return <svg viewBox="0 0 400 214" aria-hidden="true">
    <text x="200" y="26">H = heads · T = tails</text>
    {["TTT", "HTT", "THT", "TTH", "HHT", "HTH", "THH", "HHH"].map((flips, i) => {
      const selected = i >= 4 && (i < 7 || alternate);
      return <g key={flips} transform={`translate(${11 + i % 4 * 96} ${44 + Math.floor(i / 4) * 60})`}>
        <rect width="90" height="52" rx="8" fill={selected ? gold : "white"}
          stroke={selected ? green : "#acc6ba"} strokeWidth="2" />
        <text x="45" y="34" fontSize="22" letterSpacing="2">{flips}</text>
      </g>;
    })}
    <text x="200" y="197" fontSize="22">{alternate ? "At least two heads = 4/8" : "Exactly two heads = 3/8"}</text>
  </svg>;
}
