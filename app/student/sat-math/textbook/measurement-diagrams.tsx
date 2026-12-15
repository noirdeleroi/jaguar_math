type View = { alternate: boolean };

const green = "#156044";
const mint = "#cce7d8";
const gold = "#f3c76a";

export const measurementDiagrams = {
  sameArc: {
    labels: ["Center", "On circle"],
    captions: [
      "The gold arc AB spans 120°. With its vertex at the center O, the angle also measures 120°.",
      "Move the vertex to C on the opposite arc. The inscribed angle intercepts the same gold arc AB and measures 60°.",
    ],
    Drawing: SameArc,
  },
  cornerCut: {
    labels: ["Subtract", "Split"],
    captions: [
      "The dashed corner measures 3 by 2 meters. Removing its 6 square meters from 40 leaves 34.",
      "The vertical line splits the floor into a 5 by 5 square and a 3 by 3 square. Adding 25 and 9 gives 34 square meters.",
    ],
    Drawing: CornerCut,
  },
  boxNet: {
    labels: ["Closed", "Open top"],
    captions: [
      "The two gold rectangles are the floor and lid. The other four faces wrap around them. The total area is 22 square units.",
      "The dashed space marks the missing lid. The floor and four walls cover 16 square units.",
    ],
    Drawing: BoxNet,
  },
  coneCompare: {
    labels: ["Cylinder", "Cone"],
    captions: [
      "Every horizontal slice of the cylinder has the full base area. With base area 12 cm² and height 6 cm the volume is 72 cm³.",
      "Keep the same base and height but taper the sides to a point. The cone’s volume is one third as much, or 24 cm³.",
    ],
    Drawing: ConeCompare,
  },
  segmentRatio: {
    labels: ["Halfway", "One third"],
    captions: [
      "The full change is 12 right and 6 up. Move 6 right and 3 up from A to reach the midpoint (7, 4).",
      "Move 4 right and 2 up from A to reach (5, 3). The gold segment is one third of the full trip, leaving twice as far to go.",
    ],
    Drawing: SegmentRatio,
  },
  tubeSection: {
    labels: ["Full disk", "Hollow tube"],
    captions: [
      "The full disk of radius 5 cm has area 25π cm². This includes the space that will become the hole.",
      "Remove the inner disk of radius 3 cm. Only the gold ring contributes material, with area 25π − 9π = 16π cm².",
    ],
    Drawing: TubeSection,
  },
};

function SameArc({ alternate }: View) {
  return <svg viewBox="0 0 400 284" aria-hidden="true">
    <circle cx="200" cy="143" r="108" stroke={green} strokeWidth="3" fill="white" />
    <path d="M106.47 89A108 108 0 0 1 293.53 89" stroke="#c68a1f" strokeWidth="8" fill="none" />
    <path d={alternate ? "M106.47 89L200 251L293.53 89" : "M106.47 89L200 143L293.53 89"}
      fill="none" stroke={green} strokeWidth="3" />
    <path d={alternate ? "M200 251L182 219.82A36 36 0 0 1 218 219.82Z" :
      "M200 143L168.82 125A36 36 0 0 1 231.18 125Z"} fill={mint} stroke={green} strokeWidth="2" />
    <circle cx="200" cy="143" r="5" />
    <text x="219" y="158">O</text>
    <text x="200" y="22">120° arc</text>
    <text x="83" y="83">A</text><text x="317" y="83">B</text>
    <text x="200" y={alternate ? 207 : 96} fontSize="22">{alternate ? "60°" : "120°"}</text>
    {alternate && <text x="200" y="276">C</text>}
  </svg>;
}

function CornerCut({ alternate }: View) {
  return <svg viewBox="0 0 400 272" aria-hidden="true">
    <path d="M56 39H236V111H344V219H56Z" fill={mint} stroke={green} strokeWidth="3" />
    {alternate ? <>
      <rect x="236" y="111" width="108" height="108" fill={gold} stroke={green} strokeWidth="3" />
      <text x="146" y="134" fontSize="23">5 × 5</text>
      <text x="290" y="173" fontSize="23">3 × 3</text>
    </> : <>
      <rect x="236" y="39" width="108" height="72" fill={gold} opacity="0.55" />
      <path d="M236 39H344V111" fill="none" stroke={green} strokeWidth="2.5" strokeDasharray="6 5" />
      <text x="290" y="23">3 m</text><text x="372" y="83">2 m</text>
      <text x="290" y="83">6 m²</text>
      <text x="27" y="137">5 m</text><text x="200" y="211">8 m</text>
    </>}
    <text x="200" y="259" fontSize="23">{alternate ? "25 + 9 = 34 m²" : "40 − 6 = 34 m²"}</text>
  </svg>;
}

function BoxNet({ alternate }: View) {
  return <svg viewBox="0 0 400 261" aria-hidden="true">
    {[[0, 2, 3, 1], [3, 2, 2, 1], [5, 2, 3, 1], [8, 2, 2, 1], [0, 3, 3, 2], [0, 0, 3, 2]].map(([x, y, w, h], i) => {
      const missing = i === 5 && alternate;
      return <g key={i} transform={`translate(${20 + 36 * x} ${18 + 36 * y})`}>
        <rect width={w * 36} height={h * 36} fill={missing ? "none" : h === 2 ? gold : mint}
          stroke={green} strokeWidth="2.5" strokeDasharray={missing ? "6 5" : undefined} />
        <text x={w * 18} y={h * 18 + 7}>{missing ? "Open" : w * h}</text>
      </g>;
    })}
    <text x="252" y="60">Face areas</text>
    <text x="200" y="243" fontSize="22">{alternate ? "6 + 10 = 16" : "6 + 6 + 10 = 22"}</text>
  </svg>;
}

function ConeCompare({ alternate }: View) {
  return <svg viewBox="0 0 400 294" aria-hidden="true">
    <path d={alternate ? "M113 202L184 38L255 202Z" : "M113 202V38H255V202Z"}
      fill={mint} stroke={green} strokeWidth="3" />
    {!alternate && <ellipse cx="184" cy="38" rx="71" ry="20" fill="white" stroke={green} strokeWidth="3" />}
    {[1, 2, 3].map(n => {
      const k = alternate ? n / 4 : 1;
      return <ellipse key={n} cx="184" cy={38 + 41 * n} rx={71 * k} ry={20 * k} fill="none"
        stroke={green} strokeWidth="1.6" strokeDasharray="5 4" />;
    })}
    <ellipse cx="184" cy="202" rx="71" ry="20" fill={gold} stroke={green} strokeWidth="3" />
    <text x="184" y="209">12 cm²</text>
    <path d="M279 38H289V202H279" fill="none" stroke={green} strokeWidth="2.5" />
    <text x="326" y="127">6 cm</text>
    <text x="200" y="270" fontSize="23">{alternate ? "12 × 6 ÷ 3 = 24 cm³" : "12 × 6 = 72 cm³"}</text>
  </svg>;
}

function SegmentRatio({ alternate }: View) {
  const x = alternate ? 148 : 192;
  const y = alternate ? 158 : 136;
  return <svg viewBox="0 0 400 277" aria-hidden="true">
    <path d="M38 15V224H375" fill="none" stroke={green} strokeWidth="2" />
    <text x="25" y="24">y</text><text x="385" y="232">x</text>
    <path d="M60 202L324 70" stroke={green} strokeWidth="4" />
    <path d={`M60 202H${x}V${y}`} stroke={green} fill="none" strokeDasharray="6 4" strokeWidth="2" />
    <path d={`M60 202L${x} ${y}`} stroke="#bd8213" strokeWidth="6" />
    <circle cx="60" cy="202" r="7" /><circle cx="324" cy="70" r="7" />
    <circle cx={x} cy={y} r="9" fill={gold} stroke={green} strokeWidth="2" />
    <text x="88" y="251">A (1, 1)</text><text x="315" y="48">B (13, 7)</text>
    <text x={x - 35} y={y - 20}>{alternate ? "P (5, 3)" : "P (7, 4)"}</text>
    <text x={x - 27} y="195">{alternate ? "+4" : "+6"}</text>
    <text x={x + 23} y={(202 + y) / 2 + 6}>{alternate ? "+2" : "+3"}</text>
  </svg>;
}

function TubeSection({ alternate }: View) {
  return <svg viewBox="0 0 400 269" aria-hidden="true">
    <circle cx="200" cy="115" r="102" fill={alternate ? gold : mint} stroke={green} strokeWidth="3" />
    {alternate && <>
      <circle cx="200" cy="115" r="61.2" fill="white" stroke={green} strokeWidth="2.5" />
      <path d="M200 115V54" stroke={green} strokeWidth="3" />
      <text x="170" y="101">3 cm</text>
    </>}
    <path d="M200 115H302" stroke={green} strokeWidth="3" />
    <circle cx="200" cy="115" r="5" />
    <text x="229" y="140">5 cm</text>
    <text x="200" y="255" fontSize="22">{alternate ? "π(5² − 3²) = 16π cm²" : "π × 5² = 25π cm²"}</text>
  </svg>;
}
