import { useState } from "react";
import styles from "./textbook.module.css";

const green = "#176451", rust = "#984614", blue = "#255599", gold = "#ffc967";
const readings = [3, 2, 7, 10, 19, 26];
const curves = [
  { name: "5x + 1", predict: (x: number) => 5*x+1 },
  { name: "x² + 2", predict: (x: number) => x*x+2 },
  { name: "2ˣ", predict: (x: number) => 2**x },
];
const errors = curves.map(({ predict }) => readings.reduce((sum, v, i) => sum + Math.abs(v-predict(i)), 0));

function Scatterplot({ index }: { index: number }) {
  const { name, predict } = curves[index];
  const x = (t: number) => 46 + 62*t;
  const y = (t: number) => 308 - 8*t;
  const curve = Array.from({ length: 101 }, (_, i) => [x(i/20), y(predict(i/20))].join(",")).join(" ");
  return <svg viewBox="0 0 400 380" aria-hidden="true">
    <text x="200" y="24" fill={green}>Prediction = {name}</text>
    {[0,8,16,24,32].map(v => <g key={v}>
      <path d={`M46 ${y(v)}H366`} stroke={v ? "#bbcfc5" : green} />
      <text x="20" y={y(v)+6}>{v}</text>
    </g>)}
    <path d="M46 42V308" stroke={green} />
    <polyline points={curve} fill="none" stroke={green} strokeWidth="4" />
    {readings.map((v,i) => <g key={i}>
      <path d={`M${x(i)} ${y(v)}V${y(predict(i))}`} stroke="#dc9220" strokeWidth="5" />
      <circle cx={x(i)} cy={y(v)} r="6" fill={blue} stroke="white" strokeWidth="1.5" />
      <text x={x(i)} y="333">{i}</text>
    </g>)}
    <text x="384" y="314">x</text>
    <text x="200" y="367" fill={rust}>Total absolute error = {errors[index]}</text>
  </svg>;
}

const trips = [1, 2, 2, 3, 5, 6, 6, 7];
function Distribution({ index }: { index: number }) {
  const x = (t: number) => 44 + t*40;
  const counts = [0,2,4,6].map(start => trips.filter(v => v >= start && v < start+2).length);
  return <svg viewBox="0 0 400 275" aria-hidden="true">
    <text x="204" y="24">{["One dot per trip", "Trips per interval", "Middle half in the box"][index]}</text>
    <path d="M44 201H364" stroke={green} strokeWidth="2" />
    {Array.from({ length: 9 }, (_, t) => <g key={t}>
      <path d={`M${x(t)} 201v6`} stroke={green} strokeWidth="2"/>
      <text x={x(t)} y="230">{t}</text>
    </g>)}
    {index === 0 && trips.map((v,i) =>
      <circle key={i} cx={x(v)} cy={180-33*(i-trips.indexOf(v))} r="14" fill={blue} />)}
    {index === 1 && counts.map((n,i) => <g key={i}>
      <rect x={x(2*i)} y={201-44*n} width="80" height={44*n} stroke="#fffef9" strokeWidth="2" fill={green} />
      <text x={x(2*i+1)} y={189-44*n}>{n}</text>
    </g>)}
    {index === 2 && <g stroke={green} strokeWidth="4">
      <path d="M84 126H324 M84 106V146 M324 106V146"/>
      <rect x="124" y="91" width="160" height="70" fill="#c6e6d9"/>
      <path d="M204 91V161" stroke={rust} strokeWidth="6"/>
      {[1,2,4,6,7].map(v => <text key={v} stroke="none" x={x(v)} y="74">{v}</text>)}
    </g>}
    <text x="204" y="262">Minutes</text>
  </svg>;
}

function Totals({ index }: { index: number }) {
  return <svg viewBox="0 0 400 249" aria-hidden="true">
    <text x="200" y="24">{["2 players at 60, 6 at 80", "120 + 480 = 600 points", "600 ÷ 8 = 75 points"][index]}</text>
    {Array.from({ length: 8 }, (_, i) => {
      const value = index === 2 ? 75 : i < 2 ? 60 : 80;
      return <g key={i}>
        <rect x={20+i*46} y={196-1.5*value} width="38" height={1.5*value} rx="4"
          fill={index === 2 ? green : i < 2 ? rust : blue} />
        <text x={39+i*46} y={185-1.5*value}>{value}</text>
      </g>;
    })}
    {index === 1 ? <>
      <text x="62" y="227" fill={rust}>120</text>
      <text x="246" y="227" fill={blue}>480</text>
    </> : <text x="200" y="227">{index ? "Same total, equal shares" : "One bar per player"}</text>}
  </svg>;
}

function Sample({ index }: { index: number }) {
  const scale = index ? 10 : 1;
  return <svg viewBox="0 0 400 281" aria-hidden="true">
    <text x="200" y="24">{index ? "School estimate" : "Random sample"}</text>
    {Array.from({ length: 50 }, (_, i) => <circle key={i} cx={47+34*(i%10)} cy={53+28*Math.floor(i/10)}
      r="10" fill={i < 30 ? green : "#d5ded9"} stroke={i < 30 ? green : "#81948d"} />)}
    <text x="200" y="202">{30*scale} / {50*scale} = 60%</text>
    {index === 2 ? <>
      <path d="M60 232H340M60 222V242M340 222V242" stroke={rust} strokeWidth="4" />
      <circle cx="200" cy="232" r="8" fill={green}/>
      <text x="60" y="268">55%</text><text x="200" y="268">60%</text><text x="340" y="268">65%</text>
    </> : <text x="200" y="245" fill={blue}>One dot = {scale} {index ? "students" : "student"}</text>}
  </svg>;
}

export const analysisDiagrams = {
  modelErrors: {
    labels: ["Line", "Quadratic", "Exponential"],
    captions: [
      "For inputs 0 through 5, the readings are 3, 2, 7, 10, 19 and 26. The line runs above the middle dots. Its six absolute errors total " + errors[0] + ".",
      "The quadratic misses each reading by just 1. Its total absolute error of " + errors[1] + " is the smallest of the three.",
      "The exponential rises too fast at the end. It predicts 32 instead of 26. Its absolute errors total " + errors[2] + ".",
    ],
    Drawing: Scatterplot,
  },
  distributionViews: {
    labels: ["Dots", "Histogram", "Box plot"],
    captions: [
      "The times are 1, 2, 2, 3, 5, 6, 6 and 7 minutes. Two trips took exactly 2 minutes.",
      "The four bins contain 1, 3, 1 and 3 trips. The second bar combines the two 2s and the 3. That split is hidden.",
      "The middle two values are 3 and 5, so the median is 4. The quartiles are 2 and 6. The IQR is 4 minutes.",
    ],
    Drawing: Distribution,
  },
  groupTotals: {
    labels: ["Groups", "Totals", "Share"],
    captions: [
      "Each player has the same weight. Six of the eight are in the higher-scoring group.",
      "Two shares of 60 give 120 points. Six shares of 80 give 480. The combined total is 600.",
      "Redistributing 600 points equally gives 75 per player. The total stays the same.",
    ],
    Drawing: Totals,
  },
  sampleScale: {
    labels: ["Sample", "School", "Margin"],
    captions: [
      "Of 50 sampled students, 30 cycle to school. Each green dot represents one observed cyclist.",
      "Applying the same 60% rate to 500 students gives an estimate of 300 cyclists. These are estimated counts.",
      "Suppose a survey reports 60% with a margin of 5 percentage points. The endpoints are 55% and 65%, or 275 and 325 out of 500. The margin is supplied separately.",
    ],
    Drawing: Sample,
  },
};

export function ConditionalArea() {
  const [bus, setBus] = useState(40);
  const [view, setView] = useState(0);
  const both = bus/2;
  const other = (100-bus)/4;
  const music = both + other;
  const width = 3.6*bus;
  const remainder = 360-width;
  const counts = [
    ["Music", both, other, music],
    ["No music", bus-both, 100-bus-other, 100-music],
    ["Total", bus, 100-bus, 100],
  ];
  return <figure className={styles.diagram}>
    <div className={styles.switcher}>
      {["Music", "Both", "Given bus"].map((label,i) => <button key={label} type="button"
        aria-pressed={view === i} onClick={() => setView(i)}>{label}</button>)}
    </div>
    <svg viewBox="0 0 400 260" aria-hidden="true">
      <text x={20+width/2} y="24">Bus</text>
      <text x={200+width/2} y="24">Other</text>
      <rect x="20" y="38" width="360" height="160" fill="#dbe6e0"/>
      <rect x="20" y="38" width={width} height="80" fill={gold} />
      <rect x={20+width} y="38" width={remainder} height="40" fill={view ? "#ece4ce" : gold} />
      <path d={`M${20+width} 38V198 M20 118H${20+width} M${20+width} 78H380`} stroke="white" strokeWidth="3"/>
      <text x={20+width/2} y="86">{both}</text>
      <text x={20+width/2} y="166">{bus-both}</text>
      <text x={200+width/2} y="66">{other}</text>
      <text x={200+width/2} y="146">{100-bus-other}</text>
      <rect x="20" y="38" width={view === 2 ? width : 360} height="160" fill="none" stroke={green} strokeWidth="4"/>
      <text x="200" y="239" fill={rust}>{[music+" / 100 = "+music+"%", both+" / 100 = "+both+"%", both+" / "+bus+" = 50%"][view]}</text>
    </svg>
    <label className={styles.slope}>Bus {bus}
      <input type="range" aria-label="Number of bus riders" min="20" max="80" step="20"
        value={bus} onChange={event => setBus(event.target.valueAsNumber)} />
    </label>
    <table className={styles.table}>
      <caption>Students by travel and music</caption>
      <thead><tr>{["Group","Bus","Other","Total"].map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
      <tbody>{counts.map(([label,...cells]) => <tr key={label}>
        <th scope="row">{label}</th>{cells.map((v,i) => <td key={i}>{v}</td>)}
      </tr>)}</tbody>
    </table>
    <figcaption aria-live="polite">Gold marks the event. The green outline marks the denominator. {[
      `Of 100 students, ${both} riders and ${other} others play music. That makes ${music}% overall.`,
      `Of 100 students, ${both} both ride the bus and play music. The joint probability is ${both}%.`,
      `Of the ${bus} bus riders, ${both} play music. The conditional probability stays at 50% as the group changes size.`,
    ][view]}</figcaption>
  </figure>;
}
