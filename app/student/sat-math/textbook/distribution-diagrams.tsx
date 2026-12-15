type View = { alternate: boolean };

const green = "#156044";
const mint = "#cce7d8";
const gold = "#f3c76a";

export const distributionDiagrams = {
  groupedDots: {
    labels: ["Dot plot", "Histogram"],
    captions: [
      "One dot stands for one student. The two dots above 4 show that two students read exactly four books.",
      "The three bars count 3, 2 and 3 students. The last bar groups 4 and 5 together, so it hides the separate counts.",
    ],
    Drawing: GroupedDots,
  },
  spreadDots: {
    labels: ["Machine A", "Machine B"],
    captions: [
      "The counts are 3, 3, 5 and 5. Each bag is one item away from the mean of 4. The range is 2.",
      "The counts are 1, 1, 7 and 7. The mean stays at 4, but each count is now three items away. The range grows to 6.",
    ],
    Drawing: SpreadDots,
  },
  rankTies: {
    labels: ["Below 7", "Up to 7"],
    captions: [
      "Four of ten scores are below 7. Both tied scores are excluded, giving the 40th percentile.",
      "Count the two gold scores of 7 as well. Six of ten scores now qualify, giving the 60th percentile.",
    ],
    Drawing: RankTies,
  },
  boxComparison: {
    labels: ["Medians", "Middle 50%"],
    captions: [
      "Both median markers line up at 20 minutes. Each route has the same midpoint in its ordered times.",
      "The middle half spans 17 to 23 minutes on A and 12 to 28 on B. The boxes have widths of 6 and 16 minutes.",
    ],
    Drawing: BoxComparison,
  },
  sampleFrame: {
    labels: ["Bus stop", "Class list"],
    captions: [
      "At the bus stop all six selected students are riders. The four walkers have no chance of selection.",
      "Randomly draw four riders and two walkers from their lists. The six selected students include one third walkers, just like the class.",
    ],
    Drawing: SampleFrame,
  },
};

function GroupedDots({ alternate }: View) {
  const counts = [1, 2, 1, 1, 2, 1];
  return <svg viewBox="0 0 400 256" aria-hidden="true">
    <text x="200" y="25">{alternate ? "Students per interval" : "One dot per student"}</text>
    {alternate ? [3, 2, 3].map((count, i) => <g key={i} transform={`translate(${44 + 104 * i} 183)`}>
      <rect width="104" y={-42 * count} height={42 * count} fill={i === 1 ? gold : mint} stroke={green} strokeWidth="2" />
      <text x="52" y={-42 * count + 31} fontSize="23">{count}</text>
      <text x="52" y="28">{2 * i} to {2 * i + 1}</text>
    </g>) : counts.map((count, i) => <g key={i} transform={`translate(${70 + 52 * i} 183)`}>
      {Array.from({ length: count }, (_, j) =>
        <circle key={j} cy={-24 - 39 * j} r="16" stroke={green} strokeWidth="2" fill={i === 4 ? gold : mint} />)}
      <text y="28">{i}</text>
    </g>)}
    <path d="M32 183H368" stroke={green} strokeWidth="2" />
    <text x="200" y="246">Books read</text>
  </svg>;
}

function SpreadDots({ alternate }: View) {
  const gap = alternate ? 3 : 1;
  return <svg viewBox="0 0 400 231" aria-hidden="true">
    <text x="200" y="25">Mean = 4</text>
    <path d="M200 36V155" stroke={green} strokeDasharray="6 5" strokeWidth="2" />
    <path d="M23 149H377" stroke={green} strokeWidth="2" />
    {Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${32 + i * 42} 149)`}>
      <path d="M0 -5V5" stroke={green} strokeWidth="2" />
      <text y="28">{i}</text>
    </g>)}
    {[-1, 1].map(sign => {
      const x = 200 + 42 * gap * sign;
      return <g key={sign}>
        <path d={`M200 60H${x}v10`} fill="none" stroke={green} strokeWidth="2" />
        <text x={(200 + x) / 2} y="52">{gap}</text>
        {[91, 126].map(y => <circle key={y} cx={x} cy={y} r="14" stroke={green} strokeWidth="2" fill={gold} />)}
      </g>;
    })}
    <text x="200" y="218">{alternate ? "Range = 7 − 1 = 6" : "Range = 5 − 3 = 2"}</text>
  </svg>;
}

function RankTies({ alternate }: View) {
  return <svg viewBox="0 0 400 178" aria-hidden="true">
    <text x="200" y="26">{alternate ? "Scores of 7 or less" : "Scores below 7"}</text>
    {[2, 4, 5, 6, 7, 7, 8, 8, 9, 10].map((score, i) =>
      <g key={i} transform={`translate(${29 + i * 38} 75)`}>
        <rect x="-17" y="-24" width="34" height="48" rx="7" stroke={score === 7 ? green : "#a5bfb0"}
          strokeWidth={score === 7 ? 2.5 : 1} fill={score < 7 ? mint : score === 7 && alternate ? gold : "white"} />
        <text y="7">{score}</text>
      </g>)}
    <path d={`M12 107v10H${alternate ? 236 : 160}v-10`} fill="none" stroke={green} strokeWidth="3" />
    <text x="200" y="158" fontSize="23">{alternate ? "6 / 10 = 60%" : "4 / 10 = 40%"}</text>
  </svg>;
}

function BoxComparison({ alternate }: View) {
  const X = (v: number) => 222 + (v - 20) * 10;
  return <svg viewBox="0 0 400 254" aria-hidden="true">
    {!alternate && <path d="M222 15V191" stroke={green} strokeDasharray="5 4" strokeWidth="2" />}
    {[[12, 17, 23, 28], [6, 12, 28, 34]].map(([lo, q1, q3, hi], i) =>
      <g key={i} transform={`translate(0 ${58 + 82 * i})`}>
        <text x="28" y="7">{i ? "B" : "A"}</text>
        <path d={`M${X(lo)} -11v22m0 -11H${X(hi)}m0 -11v22`} fill="none" stroke={green} strokeWidth="2" />
        <rect x={X(q1)} y="-20" width={X(q3) - X(q1)} height="40" stroke={green} strokeWidth="2" fill={alternate ? gold : mint} />
        <path d="M222 -20V20" stroke={green} strokeWidth="4" />
        {alternate ? [q1, q3].map(v => <text key={v} x={X(v)} y="-29">{v}</text>)
          : <circle cx="222" r="9" fill={gold} stroke={green} strokeWidth="2" />}
      </g>)}
    <path d="M70 191H374" stroke={green} strokeWidth="2" />
    {[5, 10, 15, 20, 25, 30, 35].map(v => <g key={v}>
      <path d={`M${X(v)} 186v10`} stroke={green} strokeWidth="2" />
      <text x={X(v)} y="217">{v}</text>
    </g>)}
    <text x="218" y="247">Travel time (minutes)</text>
  </svg>;
}

function SampleFrame({ alternate }: View) {
  const selected = alternate ? [0, 2, 5, 7, 8, 11] : [0, 1, 2, 4, 5, 7];
  return <svg viewBox="0 0 400 248" aria-hidden="true">
    <text x="200" y="25">Gold = selected</text>
    {["Bus riders", "Bus riders", "Walkers"].map((label, row) => <g key={row} transform={`translate(0 ${61 + row * 52})`}>
      <text x="73" y="7">{label}</text>
      {[0, 1, 2, 3].map(col => {
        const id = row * 4 + col;
        return <g key={id} transform={`translate(${176 + col * 59} 0)`}>
          <circle r="21" stroke={green} strokeWidth="2" fill={selected.includes(id) ? gold : mint} />
          <text y="7">{id + 1}</text>
        </g>;
      })}
    </g>)}
    <text x="200" y="226">{alternate ? "4 riders + 2 walkers" : "6 riders + 0 walkers"}</text>
  </svg>;
}
