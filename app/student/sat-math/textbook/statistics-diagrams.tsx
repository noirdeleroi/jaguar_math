type View = { alternate: boolean };

const green = "#156044";
const mint = "#cce7d8";
const gold = "#f3c76a";

export const statisticsDiagrams = {
  equalShares: {
    labels: ["Collected", "Shared"],
    captions: [
      "The five stacks contain 1, 2, 2, 4 and 6 shells. Together they hold 15 shells.",
      "Move one shell from the fourth stack and three from the fifth to fill the first three stacks. Each friend now has the mean of 3 shells.",
    ],
    Drawing: EqualShares,
  },
  scatterTrend: {
    labels: ["Plants", "Trend line"],
    captions: [
      "Each dot is a plant. The gold dot shows 2 hours of light and a height of 7 cm. The points generally rise toward the right.",
      "The line predicts a height of 11 cm at 4 hours. The two plants at that input fall on opposite sides of the prediction.",
    ],
    Drawing: ScatterTrend,
  },
  surveyInterval: {
    labels: ["±3 points", "±6 points"],
    captions: [
      "A 3-point margin puts the interval from 51% to 57%. Every value is above the 50% mark.",
      "With a 6-point margin, the interval runs from 48% to 60%. It now includes 50%, so a majority is uncertain.",
    ],
    Drawing: SurveyInterval,
  },
  studyGroups: {
    labels: ["Choice", "Random draw"],
    captions: [
      "Students choose their own method. Their previous study habits might help explain a difference in scores.",
      "A shuffled list assigns the first three names to flashcards and the rest to rereading. Each student has an equal chance of either method.",
    ],
    Drawing: StudyGroups,
  },
  signedGap: {
    labels: ["Above", "Below"],
    captions: [
      "At 4 km the model predicts 20 minutes. The trip takes 24 minutes, giving a residual of +4 minutes.",
      "At the same distance a trip takes 16 minutes. The marker is 4 minutes below the line, giving a residual of −4 minutes.",
    ],
    Drawing: SignedGap,
  },
  normalAreas: {
    labels: ["Below 70", "Below 75"],
    captions: [
      "The mean of 70 splits the normal curve into two equal areas. Half the scores lie below 70.",
      "Moving one standard deviation to the right adds about 34% of the area. About 84% of scores lie below 75.",
    ],
    Drawing: NormalAreas,
  },
};

function EqualShares({ alternate }: View) {
  const counts = [1, 2, 2, 4, 6];
  return <svg viewBox="0 0 400 257" aria-hidden="true">
    {counts.map((original, i) => {
      const count = alternate ? 3 : original;
      return <g key={i} transform={`translate(${60 + i * 70} 186)`}>
        {Array.from({ length: count }, (_, j) => <g key={j} transform={`translate(0 ${-28 * j})`}>
          <path d="M-6 0L-19 -14Q-21 -23 -10 -21Q0 -29 10 -21Q21 -23 19 -14L6 0Z"
            stroke={green} strokeWidth="1.6" fill={(alternate ? j >= original : j >= 3) ? gold : mint} />
          <path d="M-3 -3L-10 -16M0 -3V-20M3 -3L10 -16" fill="none" stroke={green} />
        </g>)}
        <text y="28">{count}</text>
      </g>;
    })}
    <path d="M22 104H378" stroke={green} strokeWidth="2" strokeDasharray="5 5" />
    <text x="125" y="37">15 shells</text>
    <text x="200" y="249" fontSize="22">{alternate ? "15 ÷ 5 = 3" : "1 + 2 + 2 + 4 + 6 = 15"}</text>
  </svg>;
}

function ScatterTrend({ alternate }: View) {
  const X = (x: number) => 55 + 51 * x;
  const Y = (y: number) => 222 - 11 * y;
  return <svg viewBox="0 0 400 293" aria-hidden="true">
    <text x="98" y="24">Height (cm)</text>
    {[3, 7, 11, 15].map(y => <g key={y}>
      <path d={`M55 ${Y(y)}H370`} stroke="#bbd6c9" strokeWidth="1.5" />
      <text x="31" y={Y(y) + 6}>{y}</text>
    </g>)}
    <path d="M55 40V222H370" stroke={green} strokeWidth="2" fill="none" />
    {[0, 1, 2, 3, 4, 5, 6].map(x => <text key={x} x={X(x)} y="247">{x}</text>)}
    {alternate && <path d="M106 167L361 57" stroke={green} strokeWidth="3" />}
    {[[1, 4], [1, 6], [2, 7], [3, 8], [3, 11], [4, 9], [4, 13], [5, 12], [6, 14], [6, 16]].map(([x, y]) =>
      <circle key={y} cx={X(x)} cy={Y(y)} r="5.5" fill={green} />)}
    <path d={alternate ? "M55 101H259V222" : "M55 145H157V222"} fill="none"
      stroke="#aa7414" strokeWidth="2.5" strokeDasharray="6 4" />
    <circle cx={alternate ? X(4) : X(2)} cy={alternate ? Y(11) : Y(7)} r="8" fill={gold} stroke={green} strokeWidth="2" />
    <text x="265" y="24">{alternate ? "Model (4, 11)" : "Plant (2, 7)"}</text>
    <text x="210" y="281">Hours of light per day</text>
  </svg>;
}

function SurveyInterval({ alternate }: View) {
  const margin = alternate ? 6 : 3;
  const X = (v: number) => 24 + (v - 46) * 22;
  return <svg viewBox="0 0 400 206" aria-hidden="true">
    <text x="200" y="27">Estimate 54%</text>
    <path d="M24 133H376" stroke={green} strokeWidth="2" />
    <path d="M112 48V144" stroke="#96620c" strokeWidth="3" strokeDasharray="5 5" />
    <rect x={X(54 - margin)} y="84" width={44 * margin} height="18" rx="9" fill={green} />
    {[54 - margin, 54 + margin].map(v => <g key={v}>
      <circle cx={X(v)} cy="93" r="9" fill="white" stroke={green} strokeWidth="3" />
      <text x={X(v)} y="68">{v}%</text>
    </g>)}
    <circle cx="200" cy="93" r="11" fill={gold} stroke={green} strokeWidth="3" />
    {[46, 50, 54, 58, 62].map(n => <g key={n}>
      <path d={`M${X(n)} 127v12`} stroke={green} strokeWidth="2" />
      <text x={X(n)} y="164">{n}%</text>
    </g>)}
    <text x="112" y="195" fill="#885507">Halfway</text>
  </svg>;
}

function StudyGroups({ alternate }: View) {
  const groups = alternate ? ["DAB", "FCE"] : ["ABCF", "DE"];
  return <svg viewBox="0 0 400 230" aria-hidden="true">
    <text x="200" y="25">{alternate ? "Shuffled names" : "Six students"}</text>
    {(alternate ? groups.join("") : "ABCDEF").split("").map((id, i) =>
      <g key={id} transform={`translate(${65 + 54 * i} 62)`}>
        <circle r="20" fill="white" stroke={green} strokeWidth="2" />
        <text y="7">{id}</text>
      </g>)}
    <path d="M200 90V104H103V127M95 119L103 127L111 119M200 104H297V127M289 119L297 127L305 119"
      stroke={green} strokeWidth="3" fill="none" />
    {groups.map((ids, i) => <g key={i} transform={`translate(${103 + i * 194} 138)`}>
      <rect x="-91" width="182" height="84" rx="12" fill={i ? gold : mint} />
      <text y="28">{i ? "Rereading" : "Flashcards"}</text>
      {ids.split("").map((id, j) => <g key={id} transform={`translate(${(j - (ids.length - 1) / 2) * 41} 57)`}>
        <circle r="17" fill="white" />
        <text y="7">{id}</text>
      </g>)}
    </g>)}
  </svg>;
}

function SignedGap({ alternate }: View) {
  const y = alternate ? 129 : 73;
  return <svg viewBox="0 0 400 307" aria-hidden="true">
    <text x="74" y="24">Minutes</text>
    <text x="268" y="24">{alternate ? "16 − 20 = −4" : "24 − 20 = +4"}</text>
    <path d="M55 45V241H373" stroke={green} strokeWidth="2" fill="none" />
    <path d="M55 185L355 59" stroke={green} strokeWidth="4" />
    {[8, 16, 20, 24].map(v => <text key={v} x="31" y={248 - 7 * v}>{v}</text>)}
    <path d={`M55 101H255V241M55 ${y}H255`} stroke="#668c7a" strokeWidth="2" strokeDasharray="5 5" fill="none" />
    <path d={`M255 101V${y}`} stroke="#bd8010" strokeWidth="6" />
    <circle cx="255" cy="101" r="7" fill="white" stroke={green} strokeWidth="3" />
    <circle cx="255" cy={y} r="8" fill={gold} stroke={green} strokeWidth="2" />
    {[0, 2, 4, 6].map(d => <text key={d} x={55 + d * 50} y="268">{d}</text>)}
    <text x="204" y="297">Distance (km)</text>
  </svg>;
}

function NormalAreas({ alternate }: View) {
  // The mean is at x = 200 and each standard deviation spans 50 units.
  const points = Array.from({ length: 181 }, (_, i) => {
    const x = 20 + 2 * i;
    return `${x},${198 - 158 * Math.exp(-0.5 * ((x - 200) / 50) ** 2)}`;
  });
  return <svg viewBox="0 0 400 272" aria-hidden="true">
    <polygon points={`20,198 ${points.slice(0, 91).join(" ")} 200,198`} fill={mint} />
    {alternate && <polygon points={`200,198 ${points.slice(90, 116).join(" ")} 250,198`} fill={gold} />}
    <path d="M20 198H380M200 40V198" stroke={green} strokeWidth="2" fill="none" />
    {alternate && <path d="M250 102V198" stroke={green} strokeWidth="2" />}
    <polyline points={points.join(" ")} stroke={green} strokeWidth="4" fill="none" />
    <text x="166" y="168">50%</text>
    {alternate && <text x="225" y="168" fontSize="17">34%</text>}
    {[60, 65, 70, 75, 80].map(v => <text key={v} x={200 + 10 * (v - 70)} y="224">{v}</text>)}
    <text x="200" y="261" fontSize="22">{alternate ? "About 84% below 75" : "50% below 70"}</text>
  </svg>;
}
