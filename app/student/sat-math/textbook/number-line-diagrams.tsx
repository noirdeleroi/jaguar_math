type View = { alternate: boolean };

export const numberLineDiagrams = {
  endpoint: {
    labels: ["Less than", "At most"],
    captions: [
      "The open circle leaves out 3. Every number to its left is smaller and is included.",
      "The filled circle includes 3 as well. This is the only point that changes.",
    ],
    Drawing: Endpoint,
  },
  targetDistance: {
    labels: ["Exactly 2", "At most 2"],
    captions: [
      "Start at 3 and travel exactly two steps in either direction. Only 1 and 5 qualify.",
      "Every number from 1 to 5 lies within two steps of 3. Both endpoints and the center count.",
    ],
    Drawing: TargetDistance,
  },
  intervals: {
    labels: ["And", "Or"],
    captions: [
      "Keep the overlap of the first two rows. Numbers above 2 and up to 5 pass both tests.",
      "Keep everything covered by either row. The two rays together cover every real number.",
    ],
    Drawing: Intervals,
  },
  roundingBounds: {
    labels: ["Round down", "Round up"],
    captions: [
      "Three tickets cost more than 12 dollars, so a budget of 12 falls short.",
      "Three tickets cost less than 15 dollars, so a budget of 15 is enough.",
    ],
    Drawing: TicketBounds,
  },
  rootBounds: {
    labels: ["Whole units", "Zoom in"],
    captions: [
      "The square root of 5 lies between 2 and 3. Those endpoints square to 4 and 9.",
      "Now the scale runs from 2.2 to 2.3. The root lies between 2.23 and 2.24.",
    ],
    Drawing: RootBounds,
  },
};

const green = "#176451", rust = "#a3461c", gold = "#ffcd72";
const ticks = [0, 1, 2, 3, 4, 5, 6];
const position = (x: number) => 44 + x * 52;

function Axis({ y, labels = true }: { y: number; labels?: boolean }) {
  return <g transform={`translate(0 ${y})`}>
    <path d="M14 0H386" stroke="#829b91" strokeWidth="2" />
    {ticks.map(n => <g key={n} transform={`translate(${position(n)} 0)`}>
      <path d="M0 -8V8" stroke="#5f8276" strokeWidth="2" />
      {labels && <text y="35" fontSize="20">{n}</text>}
    </g>)}
  </g>;
}

function Dot({ x, y, open = false, color = green }: { x: number; y: number; open?: boolean; color?: string }) {
  return <circle cx={position(x)} cy={y} r="8" strokeWidth="3" stroke={color} fill={open ? "white" : color} />;
}

function Ray({ y, start, left, open, color = green }: { y: number; start: number; left?: boolean; open?: boolean; color?: string }) {
  return <>
    <path d={`M${position(start)} ${y}H${left ? 14 : 386}`} stroke={color} strokeWidth="6" />
    <path d={left ? "M26 -11L8 0L26 11Z" : "M374 -11L392 0L374 11Z"} transform={`translate(0 ${y})`} fill={color} />
    <Dot x={start} y={y} open={open} color={color} />
  </>;
}

function Endpoint({ alternate }: View) {
  return <svg viewBox="0 0 400 145" aria-hidden="true">
    <text x="200" y="39" fontSize="27">{alternate ? "x ≤ 3" : "x < 3"}</text>
    <Axis y={83} />
    <Ray y={83} start={3} left open={!alternate} />
  </svg>;
}

function TargetDistance({ alternate }: View) {
  return <svg viewBox="0 0 400 185" aria-hidden="true">
    <text x="200" y="33" fontSize="24">{alternate ? "|x − 3| ≤ 2" : "|x − 3| = 2"}</text>
    <path d="M200 94V80H96l10 -8m-10 8 10 8 M200 80H304l-10 -8m10 8 -10 8" fill="none" stroke={rust} strokeWidth="3" />
    <text x="148" y="69" fill={rust}>2</text><text x="252" y="69" fill={rust}>2</text>
    <Axis y={124} />
    {alternate && <path d="M96 124H304" stroke={green} strokeWidth="6" />}
    <Dot x={1} y={124} /><Dot x={5} y={124} />
    <path d="M191 98H209L200 111Z" fill={rust} />
  </svg>;
}

function Intervals({ alternate }: View) {
  return <svg viewBox="0 0 400 263" aria-hidden="true">
    <text x="200" y="25">x &gt; 2</text>
    <Axis y={47} labels={false} />
    <Ray y={47} start={2} open />
    <text x="200" y="95" fill={rust}>x ≤ 5</text>
    <Axis y={118} labels={false} />
    <Ray y={118} start={5} left color={rust} />
    <text x="200" y="174">{alternate ? "Or  ·  all real numbers" : "And  ·  (2, 5]"}</text>
    <Axis y={204} />
    {alternate ? <g fill={green}>
      <path d="M14 204H386" stroke={green} strokeWidth="6" />
      <path d="M26 193L8 204L26 215Z M374 193L392 204L374 215Z" />
    </g> : <>
      <path d="M148 204H304" stroke={green} strokeWidth="6" />
      <Dot x={2} y={204} open /><Dot x={5} y={204} />
    </>}
  </svg>;
}

function TicketBounds({ alternate }: View) {
  const x = alternate ? 350 : 50;
  return <svg viewBox="0 0 400 183" aria-hidden="true">
    <text x="200" y="34" fontSize="23">{alternate ? "3 × $5 = $15" : "3 × $4 = $12"}</text>
    <path d="M50 111H350" stroke="#829b91" strokeWidth="3" />
    <path d={`M290 111H${x}`} stroke={green} strokeWidth="7" />
    {[12, 13, 14, 15].map((n, i) => <g key={n} transform={`translate(${50 + 100 * i} 111)`}>
      <path d="M0 -9V9" stroke={green} strokeWidth="2" />
      <text y="39">${n}</text>
    </g>)}
    <circle cx={x} cy="111" r="9" fill={green} />
    <text x="290" y="79" fill={rust}>$14.40</text>
    <path d="M290 85V111" stroke={rust} strokeWidth="2" />
    <circle cx="290" cy="111" r="8" fill={gold} stroke={rust} strokeWidth="3" />
  </svg>;
}

function RootBounds({ alternate }: View) {
  const start = alternate ? 2.2 : 2;
  const span = alternate ? 0.1 : 1;
  const root = 40 + (Math.sqrt(5) - start) * 320 / span;
  return <svg viewBox="0 0 400 189" aria-hidden="true">
    <text x="200" y="32" fontSize="23">{alternate ? "4.84 < 5 < 5.29" : "4 < 5 < 9"}</text>
    <path d="M40 119H360" stroke={green} strokeWidth="3" />
    {Array.from({ length: 11 }, (_, i) => <g key={i} transform={`translate(${40 + 32 * i} 119)`}>
      <path d="M0 -8V8" stroke={green} strokeWidth="2" />
      {i % 2 === 0 && <text y="38" fontSize="17">{+(start + span * i / 10).toFixed(2)}</text>}
    </g>)}
    <text x={root} y="83" fill={rust} fontSize="24">√5</text>
    <path d={`M${root} 90V119`} stroke={rust} strokeWidth="2" />
    <circle cx={root} cy="119" r="8" fill={gold} stroke={rust} strokeWidth="3" />
  </svg>;
}
