"use client";

import { useState } from "react";
import type { Diagram } from "@/data/sat-textbook";
import { analysisDiagrams, ConditionalArea } from "./analysis-diagrams";
import { algebraDiagrams } from "./algebra-diagrams";
import { advancedDiagrams } from "./advanced-diagrams";
import { HorizontalSlice, reciprocalShift } from "./nonlinear-diagrams";
import { areaDiagrams } from "./area-diagrams";
import { chanceDiagrams } from "./chance-diagrams";
import { coordinateDiagrams } from "./coordinate-diagrams";
import { derivativeDiagrams } from "./derivative-diagrams";
import { distributionDiagrams } from "./distribution-diagrams";
import { eventDiagrams } from "./event-diagrams";
import { expressionDiagrams } from "./expression-diagrams";
import { foundationDiagrams } from "./foundation-diagrams";
import { algebraBasicsDiagrams } from "./algebra-basics-diagrams";
import { gridDiagrams } from "./coordinate-grid";
import { languageDiagrams } from "./math-language-diagrams";
import { arithmeticDiagrams } from "./arithmetic-diagrams";
import { functionDiagrams } from "./function-diagrams";
import { geometryDiagrams } from "./geometry-diagrams";
import { graphDiagrams } from "./graph-diagrams";
import { integralDiagrams } from "./integral-diagrams";
import { limitDiagrams } from "./limit-diagrams";
import { lineDirections } from "./line-directions";
import { measurementDiagrams } from "./measurement-diagrams";
import { modelDiagrams } from "./model-diagrams";
import { numberLineDiagrams } from "./number-line-diagrams";
import { parabolaDiagrams } from "./parabola-diagrams";
import { patternDiagrams } from "./pattern-diagrams";
import { polynomialDiagrams } from "./polynomial-diagrams";
import { precalculusDiagrams } from "./precalculus-diagrams";
import { rateDiagrams } from "./rate-diagrams";
import { sequenceDiagrams } from "./sequence-diagrams";
import { statisticsDiagrams } from "./statistics-diagrams";
import { CalculatorDiagram, isCalculatorPlot } from "./calculator-diagram";
import { triangleTests } from "./triangle-tests";
import { TangentDiagram } from "./tangent-diagram";
import { triangleDiagrams } from "./triangle-diagrams";
import { trigDiagrams } from "./trig-diagrams";
import { vectorDiagrams } from "./vector-diagrams";
import styles from "./textbook.module.css";

const illustrations = {
  ...arithmeticDiagrams,
  ...algebraBasicsDiagrams,
  ...gridDiagrams,
  ...languageDiagrams,
  triangleTests,
  reciprocalShift,
  ...advancedDiagrams,
  ...analysisDiagrams,
  ...algebraDiagrams,
  lineDirections,
  ...areaDiagrams,
  ...chanceDiagrams,
  ...coordinateDiagrams,
  ...derivativeDiagrams,
  ...integralDiagrams,
  ...limitDiagrams,
  ...vectorDiagrams,
  ...sequenceDiagrams,
  ...trigDiagrams,
  ...distributionDiagrams,
  ...eventDiagrams,
  ...geometryDiagrams,
  ...measurementDiagrams,
  ...precalculusDiagrams,
  ...triangleDiagrams,
  ...rateDiagrams,
  ...statisticsDiagrams,
  ...expressionDiagrams,
  ...functionDiagrams,
  ...polynomialDiagrams,
  ...parabolaDiagrams,
  ...patternDiagrams,
  ...foundationDiagrams,
  ...graphDiagrams,
  ...modelDiagrams,
  ...numberLineDiagrams,
  balance: {
    labels: ["Start", "Remove 3 per side"],
    captions: [
      "A bag and three gold counters balance seven counters. What happens if you remove the gold counters from both sides?",
      "The bag balances four counters. Subtracting three from each side kept the scale level.",
    ],
    Drawing: Balance,
  },
  percentBar: {
    labels: ["You save", "You pay"],
    captions: [
      "One of the four equal parts is the discount. You save 25% of 80 dollars, or 20 dollars.",
      "Three of the four equal parts remain. You pay 75% of 80 dollars, or 60 dollars.",
    ],
    Drawing: PercentBar,
  },
  rightTriangle: {
    labels: ["Angle A", "Angle B", "Compare"],
    captions: [
      "From A, the opposite leg measures 3 and the adjacent leg measures 4. The hypotenuse measures 5.",
      "From B, the opposite leg measures 4 and the adjacent leg measures 3. The hypotenuse still measures 5.",
      "The blue leg measures 3. It is opposite A and adjacent to B. Both sine A and cosine B divide 3 by the same hypotenuse, 5.",
    ],
    Drawing: RightTriangle,
  },
};

// With intercept 3 the slider visits the falling, horizontal and parallel views.
const slopeViews = [0, 3, 1];

export default function LessonDiagram({ kind }: { kind: Diagram }) {
  const [index, setIndex] = useState(0);
  if (isCalculatorPlot(kind)) return <CalculatorDiagram key={kind} kind={kind} />;
  if (kind === "circleTangent") return <TangentDiagram />;
  if (kind === "conditionalArea") return <ConditionalArea />;
  if (kind === "targetOutput" || kind === "systemIntersections") {
    return <HorizontalSlice key={kind} systems={kind === "systemIntersections"} />;
  }
  const { labels, captions, Drawing } = illustrations[kind];
  const slope = kind === "solutionCount" && slopeViews.includes(index) ? slopeViews.indexOf(index) - 1 : null;
  const selected = slope === 0 ? 0 : index;
  return <figure className={styles.diagram}>
    <div className={styles.switcher}>
      {labels.map((label, i) => <button key={label} type="button" aria-pressed={i === selected}
        onClick={() => setIndex(i)}>{label}</button>)}
    </div>
    <Drawing alternate={index === 1} index={index} />
    {slope !== null && <label className={styles.slope}>
      k = {slope}
      <input aria-label="Slope of the second line" type="range" min="-1" max="1" step="1"
        value={slope} onChange={event => setIndex(slopeViews[event.target.valueAsNumber + 1])} />
    </label>}
    <figcaption aria-live="polite">{captions[index]}</figcaption>
  </figure>;
}

type DrawingProps = { alternate: boolean };

function Balance({ alternate }: DrawingProps) {
  return <svg viewBox="0 0 400 220" aria-hidden="true">
    <text x="200" y="33" fontSize="29" fontFamily="Georgia, serif">{alternate ? "x = 4" : "x + 3 = 7"}</text>
    <path d="M185 195 L197 65 H203 L215 195Z" fill="#4a786b" />
    <path d="M164 198 H236 M90 64 H310" stroke="#154d40" strokeWidth="8" strokeLinecap="round" />
    <circle cx="200" cy="64" r="11" fill="#ffcd72" stroke="#154d40" strokeWidth="4" />
    {[90, 310].map(x => <g key={x} transform={`translate(${x} 0)`}>
      <path d="M-72 153 L0 64 L72 153" stroke="#829b91" strokeWidth="2" fill="none" />
      <path d="M-76 153 Q-62 178 0 178 T76 153Z" fill="#23614e" />
      <path d="M-76 153 H76" stroke="#154d40" strokeWidth="4" strokeLinecap="round" />
    </g>)}
    <g transform={`translate(${alternate ? 90 : 75} 0)`}>
      <path d="M-13 95 H13 L7 106 C18 117 37 150 10 151 H-10 C-37 150 -18 117 -7 106Z" fill="#247561" />
      <path d="M-8 106 H8" stroke="#ffcd72" strokeWidth="4" strokeLinecap="round" />
      <text y="141" fill="white" fontFamily="Georgia, serif" fontStyle="italic" fontSize="30">x</text>
    </g>
    {[0, 1, 2, 3].map(i => <circle key={i} cx={277 + i * 22} cy="140" r="10" fill="#66bfa5" stroke="#154d40" strokeWidth="2" />)}
    {!alternate && [[112, 140], [134, 140], [123, 119], [288, 119], [310, 119], [332, 119]].map(([x, y]) =>
      <circle key={x} cx={x} cy={y} r="10" fill="#ffcd72" stroke="#965314" strokeWidth="2" />)}
  </svg>;
}

function PercentBar({ alternate }: DrawingProps) {
  return <svg viewBox="0 0 400 197" aria-hidden="true">
    <path d="M18 53 V43 H382 V53" stroke="#729284" strokeWidth="2" fill="none" />
    <text x="200" y="30">100% = $80</text>
    {[0, 1, 2, 3].map(i => {
      const highlighted = alternate ? i > 0 : i === 0;
      return <g key={i} transform={`translate(${18 + i * 92} 63)`}>
        <rect width="88" height="64" rx="6" fill={highlighted ? (alternate ? "#176451" : "#ffcd72") : "#dee8e1"} />
        <text x="44" y="40" fontSize="23" fill={highlighted && alternate ? "white" : "#163d31"}>$20</text>
      </g>;
    })}
    <path d={alternate ? "M110 137 V147 H382 V137" : "M18 137 V147 H106 V137"}
      stroke={alternate ? "#176451" : "#965314"} strokeWidth="3" fill="none" />
    <text x={alternate ? 246 : 67} y="177" fill={alternate ? "#176451" : "#874708"}>
      {alternate ? "75% = $60" : "25% = $20"}
    </text>
  </svg>;
}

function RightTriangle({ alternate, index }: DrawingProps & { index: number }) {
  const compare = index === 2;
  const opposite = "#a3461c", adjacent = "#205cab";
  return <svg viewBox="0 0 400 293" aria-hidden="true">
    <path d="M62 200 H286 V32Z" fill="#e5f2ed" />
    {compare && <path d="M286 32 V80 A48 48 0 0 1 247.6 60.8Z" stroke="#9b6417" strokeWidth="2" fill="#ffda8c" />}
    <path d={alternate ? "M286 32 V80 A48 48 0 0 1 247.6 60.8Z" : "M62 200 L110 164 A60 60 0 0 1 122 200Z"}
      stroke="#9b6417" strokeWidth="2" fill="#ffda8c" />
    <path d="M266 200 V180 H286" stroke="#154d40" strokeWidth="2" fill="none" />
    <g strokeWidth="5" strokeLinecap="round">
      <path d="M62 200 H286" stroke={alternate || compare ? opposite : adjacent} />
      <path d="M286 200 V32" stroke={alternate || compare ? adjacent : opposite} />
      <path d="M62 200 L286 32" stroke="#154d40" />
    </g>
    <text x="40" y="207" fontSize="23">A</text>
    <text x="304" y="30" fontSize="23">B</text>
    <text transform="translate(163 102) rotate(-36.87)">Hypotenuse = 5</text>
    <text x="174" y="234" fill={alternate || compare ? opposite : adjacent}>{compare ? "4" : alternate ? "Opposite = 4" : "Adjacent = 4"}</text>
    <text x="344" y="112" fill={alternate || compare ? adjacent : opposite}>{compare ? "Shared" : alternate ? "Adjacent" : "Opposite"}
      <tspan x="344" dy="25">3</tspan>
    </text>
    <text x="200" y="277" fill={adjacent}>
      {compare ? "sin A = cos B = 3/5" : alternate ? "sin B = 4/5,   cos B = 3/5" : "sin A = 3/5,   cos A = 4/5"}
    </text>
  </svg>;
}
